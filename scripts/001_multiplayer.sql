-- Mafia Arena multiplayer schema.
-- Every table is locked to the server (service_role). Browsers never read these tables directly:
-- all reads and writes go through Next.js server code that verifies the player's session cookie.
begin;

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-HJKMNP-Z2-9]{6}$'),
  status text not null default 'lobby' check (status in ('lobby', 'reveal')),
  host_player_id uuid,
  created_at timestamptz not null default now(),
  started_at timestamptz
);

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 16),
  session_hash text not null check (session_hash ~ '^[0-9a-f]{64}$'),
  is_ready boolean not null default false,
  joined_at timestamptz not null default now(),
  unique (room_id, session_hash)
);
create unique index if not exists players_room_name_key on public.players (room_id, lower(name));
create index if not exists players_room_joined_idx on public.players (room_id, joined_at);

alter table public.rooms drop constraint if exists rooms_host_player_fk;
alter table public.rooms
  add constraint rooms_host_player_fk foreign key (host_player_id)
  references public.players(id) on delete set null deferrable initially deferred;

-- Secret roles live in their own table so no roster query can ever include them.
create table if not exists public.player_roles (
  player_id uuid primary key references public.players(id) on delete cascade,
  room_id uuid not null references public.rooms(id) on delete cascade,
  role text not null check (role in ('mafia', 'doctor', 'detective', 'villager')),
  confirmed_at timestamptz
);
create index if not exists player_roles_room_idx on public.player_roles (room_id);

alter table public.rooms enable row level security;
alter table public.players enable row level security;
alter table public.player_roles enable row level security;

revoke all on public.rooms, public.players, public.player_roles from public, anon, authenticated;
grant select, insert, update, delete on public.rooms, public.players, public.player_roles to service_role;

create or replace function public.create_room(p_code text, p_name text, p_session_hash text)
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  v_room uuid;
  v_player uuid;
begin
  insert into public.rooms (code) values (p_code) returning id into v_room;
  insert into public.players (room_id, name, session_hash, is_ready)
    values (v_room, p_name, p_session_hash, true)
    returning id into v_player;
  update public.rooms set host_player_id = v_player where id = v_room;
  return v_player;
end;
$$;

create or replace function public.join_room(p_code text, p_name text, p_session_hash text)
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  v_room public.rooms;
  v_player uuid;
begin
  select * into v_room from public.rooms where code = p_code for update;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;

  select id into v_player from public.players
    where room_id = v_room.id and session_hash = p_session_hash;
  if found then return v_player; end if;

  if v_room.status <> 'lobby' then raise exception 'GAME_STARTED'; end if;
  if (select count(*) from public.players where room_id = v_room.id) >= 15 then
    raise exception 'ROOM_FULL';
  end if;
  if exists (select 1 from public.players where room_id = v_room.id and lower(name) = lower(p_name)) then
    raise exception 'NAME_TAKEN';
  end if;

  insert into public.players (room_id, name, session_hash)
    values (v_room.id, p_name, p_session_hash)
    returning id into v_player;
  return v_player;
end;
$$;

create or replace function public.set_ready(p_code text, p_session_hash text, p_ready boolean)
returns void
language plpgsql
set search_path = ''
as $$
begin
  update public.players p
    set is_ready = p_ready
    from public.rooms r
    where r.id = p.room_id
      and r.code = p_code
      and r.status = 'lobby'
      and p.session_hash = p_session_hash
      and p.id is distinct from r.host_player_id;
  if not found then raise exception 'NOT_ALLOWED'; end if;
end;
$$;

create or replace function public.leave_room(p_code text, p_session_hash text)
returns void
language plpgsql
set search_path = ''
as $$
declare
  v_room public.rooms;
  v_player uuid;
  v_next_host uuid;
begin
  select * into v_room from public.rooms where code = p_code for update;
  if not found then return; end if;
  if v_room.status <> 'lobby' then raise exception 'GAME_STARTED'; end if;

  delete from public.players
    where room_id = v_room.id and session_hash = p_session_hash
    returning id into v_player;
  if v_player is null or v_player is distinct from v_room.host_player_id then return; end if;

  select id into v_next_host from public.players
    where room_id = v_room.id order by joined_at limit 1;
  if v_next_host is null then
    delete from public.rooms where id = v_room.id;
  else
    update public.rooms set host_player_id = v_next_host where id = v_room.id;
    update public.players set is_ready = true where id = v_next_host;
  end if;
end;
$$;

create or replace function public.start_game(p_code text, p_session_hash text)
returns void
language plpgsql
set search_path = ''
as $$
declare
  v_room public.rooms;
  v_caller uuid;
  v_count int;
  v_mafia int;
begin
  select * into v_room from public.rooms where code = p_code for update;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;

  select id into v_caller from public.players
    where room_id = v_room.id and session_hash = p_session_hash;
  if v_caller is null or v_caller is distinct from v_room.host_player_id then
    raise exception 'NOT_HOST';
  end if;
  if v_room.status <> 'lobby' then raise exception 'GAME_STARTED'; end if;

  select count(*) into v_count from public.players where room_id = v_room.id;
  if v_count < 4 then raise exception 'NOT_ENOUGH_PLAYERS'; end if;
  if exists (
    select 1 from public.players
    where room_id = v_room.id and not is_ready and id <> v_room.host_player_id
  ) then
    raise exception 'NOT_ALL_READY';
  end if;

  v_mafia := greatest(1, v_count / 4);

  -- gen_random_uuid() draws from the server's cryptographic RNG, giving an unpredictable shuffle.
  insert into public.player_roles (player_id, room_id, role)
  select
    s.id,
    v_room.id,
    case
      when s.position <= v_mafia then 'mafia'
      when s.position = v_mafia + 1 then 'doctor'
      when s.position = v_mafia + 2 then 'detective'
      else 'villager'
    end
  from (
    select id, row_number() over (order by gen_random_uuid()) as position
    from public.players
    where room_id = v_room.id
  ) s;

  update public.rooms set status = 'reveal', started_at = now() where id = v_room.id;
end;
$$;

create or replace function public.confirm_role(p_code text, p_session_hash text)
returns void
language plpgsql
set search_path = ''
as $$
begin
  update public.player_roles pr
    set confirmed_at = coalesce(pr.confirmed_at, now())
    from public.players p
    join public.rooms r on r.id = p.room_id
    where pr.player_id = p.id
      and r.code = p_code
      and p.session_hash = p_session_hash;
  if not found then raise exception 'NOT_ALLOWED'; end if;
end;
$$;

revoke all on function
  public.create_room(text, text, text),
  public.join_room(text, text, text),
  public.set_ready(text, text, boolean),
  public.leave_room(text, text),
  public.start_game(text, text),
  public.confirm_role(text, text)
from public, anon, authenticated;

grant execute on function
  public.create_room(text, text, text),
  public.join_room(text, text, text),
  public.set_ready(text, text, boolean),
  public.leave_room(text, text),
  public.start_game(text, text),
  public.confirm_role(text, text)
to service_role;

commit;
