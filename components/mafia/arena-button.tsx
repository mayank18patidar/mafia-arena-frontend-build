import Link from 'next/link'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const arenaButtonVariants = cva(
  'group relative inline-flex items-center justify-center gap-2 rounded-xl font-display text-sm font-medium uppercase tracking-widest transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-[0_0_28px_-6px_var(--primary)] hover:shadow-[0_0_40px_-4px_var(--primary)] hover:brightness-110',
        outline:
          'border border-primary/50 bg-card/60 text-foreground backdrop-blur hover:border-accent hover:text-accent hover:shadow-[0_0_28px_-8px_var(--accent)]',
        ghost: 'text-muted-foreground hover:text-foreground',
      },
      size: {
        md: 'h-11 px-5',
        lg: 'h-14 px-8 text-base',
        icon: 'size-10 rounded-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type Variants = VariantProps<typeof arenaButtonVariants>

type ArenaButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & Variants

export function ArenaButton({ className, variant, size, type = 'button', ...props }: ArenaButtonProps) {
  return <button type={type} className={cn(arenaButtonVariants({ variant, size }), className)} {...props} />
}

type ArenaLinkProps = React.ComponentProps<typeof Link> & Variants

export function ArenaLink({ className, variant, size, ...props }: ArenaLinkProps) {
  return <Link className={cn(arenaButtonVariants({ variant, size }), className)} {...props} />
}
