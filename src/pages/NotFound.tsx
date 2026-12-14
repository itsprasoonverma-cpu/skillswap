import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { NOT_FOUND } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="py-20">
      <Container narrow>
        <p className="font-hand text-[26px] text-cyan">404</p>
        <h1 className="mt-2 font-display text-[44px] leading-tight font-extrabold text-yellow sm:text-[60px]">{NOT_FOUND.title}</h1>
        <p className="mt-4 text-[18px] text-muted">{NOT_FOUND.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/">{NOT_FOUND.home}</Button>
          <Button to="/marketplace" variant="outline">
            {NOT_FOUND.market}
          </Button>
        </div>
      </Container>
    </section>
  )
}
