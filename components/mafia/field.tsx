import { useId } from 'react'
import { cn } from '@/lib/utils'

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string | null
  hint?: string
}

export function Field({ label, error, hint, className, ...props }: FieldProps) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error ?? hint

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          'h-12 w-full rounded-xl border border-input bg-background/70 px-4 text-base text-foreground placeholder:text-muted-foreground/60',
          'outline-none transition-all focus:border-primary focus:shadow-[0_0_24px_-8px_var(--primary)]',
          'aria-invalid:border-destructive',
          className,
        )}
        {...props}
      />
      {message ? (
        <p id={messageId} className={cn('text-sm', error ? 'text-destructive' : 'text-muted-foreground')}>
          {message}
        </p>
      ) : null}
    </div>
  )
}
