import { Button } from '@/components/ui/Button'

export function LoadError({ message }: { message: string }) {
  return (
    <div role="alert" className="max-w-md mx-auto px-4 py-24 text-center">
      <h1 className="font-heading text-lg font-bold text-ink-primary mb-2">Your journal did not load</h1>
      <p className="text-sm text-ink-secondary mb-6">{message} Your saved decisions are not affected.</p>
      <Button onClick={() => window.location.reload()}>Try again</Button>
    </div>
  )
}
