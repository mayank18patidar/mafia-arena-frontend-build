import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Logo } from './logo'
import { cn } from '@/lib/utils'

type PageShellProps = {
  children: React.ReactNode
  backHref?: string
  className?: string
}

export function PageShell({ children, backHref, className }: PageShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 arena-grid" />
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <Logo />
        {backHref ? (
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </Link>
        ) : null}
      </header>
      <main className={cn('relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-12 md:px-8', className)}>
        {children}
      </main>
    </div>
  )
}
