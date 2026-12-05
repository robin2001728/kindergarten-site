import { Container, PlaceholderMedia } from './ui'

/** B11 tagline moment: the shared word-highlight moment handles reduced motion and per-word color. */
export function TaglineReveal({ lines, label }: { lines: string[]; label: string }) {
  return (
    <section aria-label={label} data-moment="word-highlight" className="min-h-svh py-16 md:py-24">
      <Container className="grid items-center gap-8 lg:grid-cols-2">
        <p className="mo-wh__text heading-4 text-stone-900 md:heading-3">
          {lines.map((line, i) => <span key={i} className="block">{line}</span>)}
        </p>
        <PlaceholderMedia label="园所环境照片" ratio="aspect-[4/3] md:aspect-[4/5]" />
      </Container>
    </section>
  )
}
