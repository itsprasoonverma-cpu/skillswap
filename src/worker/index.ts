import { Hono } from 'hono'

// The Worker in front of the static site. SkillSwap keeps every member,
// booking and ledger entry in the browser, so the API only answers a health
// check. Everything else falls through to the built assets (SPA mode).
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) => c.json({ ok: true }))
app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))
app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
