<div align="center">

# NeuroDx

**Research you can check, run and trust.**

The portfolio website of a five-member computer science research team working on
data science, artificial intelligence, machine learning and deep learning.

[![CI](https://github.com/abdurrahmanse/NeuroDx/actions/workflows/ci.yml/badge.svg)](https://github.com/abdurrahmanse/NeuroDx/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-111111?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-c8102e?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0ea5e9?logo=tailwindcss&logoColor=white)

![Home page in the light theme](docs/screenshots/home-light.jpg)

</div>

|                           Dark theme                           |                 Research areas                  |                    Process                    |
| :------------------------------------------------------------: | :---------------------------------------------: | :-------------------------------------------: |
| ![Home page in the dark theme](docs/screenshots/home-dark.jpg) | ![Research page](docs/screenshots/research.jpg) | ![Process page](docs/screenshots/process.jpg) |

## What is inside

| Section          | What a visitor gets                                                               |
| ---------------- | --------------------------------------------------------------------------------- |
| **Research**     | Sixteen application fields, filterable, each with its questions, methods and data |
| **Services**     | Seven ways to work with the team, each with its own detail page                   |
| **Process**      | Six research stages with detail pages, plus interactive research models           |
| **Publications** | Search, filters and BibTeX export, driven by one `.bib` file                      |
| **Team**         | Member showcase and individual profiles                                           |
| **Notes**        | Methods and checklists written in MDX, with maths and code highlighting           |
| **Contact**      | A three-step enquiry form with validation and rate limiting                       |

## Highlights

- **One design system.** Rajdhani type; white, ink black, signal red and amber; soft depth instead of outlines.
- **Light and dark themes** that open from the toggle in a circular reveal.
- **Motion with purpose.** Page transitions, coverflow, deck, tab and expanding-panel sliders. Reduced-motion settings are respected.
- **Responsive.** Checked at 360, 430, 768, 1024, 1440 and 1920 pixels wide.
- **Crafted details.** Custom pointer and scrollbar, illustrated 404 and error pages.
- **Ready to grow.** A modular monolith with an API client, repositories and hooks prepared for a backend.

## Quick start

Requires Node.js 24.

```bash
git clone https://github.com/abdurrahmanse/NeuroDx.git
cd NeuroDx
npm install
npm run dev          # http://localhost:3000
```

| Command          | Purpose                                  |
| ---------------- | ---------------------------------------- |
| `npm run dev`    | Development server                       |
| `npm run build`  | Production build                         |
| `npm start`      | Serve the production build               |
| `npm run check`  | Type check, lint, format check and tests |
| `npm run format` | Format with Prettier                     |

## Configuration

Copy `.env.example` to `.env.local`.

| Variable                  | Used for                                     |
| ------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`    | Public address, for metadata and the sitemap |
| `NEXT_PUBLIC_API_URL`     | API base address; defaults to `/api/v1`      |
| `NEXT_PUBLIC_DATA_SOURCE` | `local` (default) or `api`                   |
| `BREVO_API_KEY`           | Sending contact messages through Brevo       |
| `CONTACT_TO_EMAIL`        | Where messages arrive                        |
| `CONTACT_FROM_EMAIL`      | The sender address                           |

The contact form needs all three of the last variables. Without them it reports that it is not set up.

## Project structure

```
app/        routes and API handlers
modules/    one folder per feature: domain, data, services, ui
shared/     design system, layout, providers, HTTP helpers
content/    all site data
tests/      unit tests
docs/       architecture and design system
```

Dependencies point one way: `app → modules → shared / content`.
Read more in [Architecture](docs/architecture.md), [Design system](docs/design-system.md) and
[Setup: links, email and deployment](docs/setup.md).

## Editing content

| To change                  | Edit                                       |
| -------------------------- | ------------------------------------------ |
| Team members               | `content/team.ts`                          |
| Publications               | `content/publications.bib`                 |
| Notes                      | Add an `.mdx` file in `content/notes/`     |
| Research fields            | `content/research.ts`                      |
| Services and FAQ           | `content/services.ts`                      |
| Research stages and models | `content/process.ts`, `content/systems.ts` |
| Page titles and home copy  | `content/pages.ts`, `content/home.ts`      |
| Name, links and disclaimer | `content/site.ts`                          |
| Colours and radius         | `shared/styles/tokens.css`                 |

## Built with

Next.js (App Router, Cache Components), React, TypeScript, Tailwind CSS, Motion, Embla, Radix UI,
TanStack Query, React Hook Form, Zod, MDX, Recharts and Vitest.

## Team

**Abdur Rahman** (Team Lead) · Md. Rakib Hasan · Md. Robiul Islam Yousuf · Mohammad Zahid Kamal · Mushfiq Azam

## Credits and notes

- Stock photographs are public domain or CC0; sources are listed in `content/media.json`.
- Team portraits belong to the people shown and are not free to reuse.
- The work presented here is academic research. It is not medical, financial or legal advice.
