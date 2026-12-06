# Adarsh Kadam portfolio

A personal AI engineering portfolio built with Next.js, TypeScript, and CSS. The page presents Adarsh's projects, case studies, education, experience, skills, and contact links in a profile and portfolio layout.

## Development

```bash
npm ci
npm run dev
```

Run `npm run build` to create the static export in `out/`. Pushing to `master` triggers the GitHub Pages workflow in `.github/workflows/deploy.yml`.

Portfolio content is maintained in [`data/portfolio.ts`](data/portfolio.ts). The page is in [`app/page.tsx`](app/page.tsx), with styles in [`app/globals.css`](app/globals.css).

The visual layout was adapted from the public [Wall of Portfolios profile for Dharmesh Nayak](https://www.wallofportfolios.in/portfolios/dharmesh-nayak/) and its embedded portfolio. This is an independent personal site; no reference imagery, logo, or profile content is included. The hero uses the [React Bits ShinyText component](https://reactbits.dev/text-animations/shiny-text), provided under the React Bits MIT + Commons Clause license. Reconstruction notes and validation results are in [`docs/research/RECONSTRUCTION.md`](docs/research/RECONSTRUCTION.md).
