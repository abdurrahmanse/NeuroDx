# NeuroDx

Portfolio website of the NeuroDx research team. Next.js 16, React 19, Tailwind CSS 4, organised as a modular monolith.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # types, lint, tests
npm run build
```

Copy `.env.example` to `.env.local` to configure the site URL and the contact form.

## Structure

See [docs/architecture.md](docs/architecture.md).

## Editing content

- Team: `content/team.ts`
- Publications: `content/publications.bib`
- Notes: add an `.mdx` file in `content/notes/`
- Research areas and process: `content/research.ts`, `content/process.ts`
- Colours and radius: `shared/styles/tokens.css`
- Application domains: `content/research.ts`; services and FAQ: `content/services.ts`
- Home slider and method orbit: `content/slides.ts`
- Photographs: `public/media/`, listed with licence and source in `content/media.json`
