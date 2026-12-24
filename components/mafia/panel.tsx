import { cn } from '@/lib/utils'

type PanelProps = {
  eyebrow: string
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function Panel({ eyebrow, title, description, children, className }: PanelProps) {
  return (
    <section
      className={cn(
        'mx-auto w-full max-w-md animate-fade-up rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-xl md:p-8',
        'shadow-[0_0_80px_-30px_var(--primary)]',
        className,
      )}
    >
      <p className="font-display text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h1 className="mt-3 text-balance font-display text-2xl font-bold uppercase md:text-3xl">{title}</h1>
      {description ? <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{description}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  )
}
