# Portfolio reconstruction notes

## Reference and scope

- Public reference: https://www.wallofportfolios.in/portfolios/dharmesh-nayak/
- Embedded portfolio: https://dharmeshnayak.com/
- Observed at 1440 × 900 and 390 × 844 on 6 December 2026.
- Recreated the profile frame, navigation pattern, dark portfolio hero, project gallery, about cards, and contact composition. All visible identity, project, experience, and education content comes from this repository.

## Observed layout and behavior

- Desktop: 57 px white header; about 236 px fixed white profile sidebar; dark portfolio surface in the remaining width.
- Mobile: header, stacked profile, horizontal Profile / Portfolio / Case studies navigation, then the dark portfolio.
- The reference Profile control opens a centered dialog over a dark backdrop. Portfolio opens the embedded portfolio. Its dark portfolio has a centered serif hero, vertical guide lines, a red circle, project cards, about cards, and a contact section.
- Its search and account features belong to a separate portfolio directory service. The local search instead filters Adarsh's projects. The saved control stores a local browser preference.

## Exact and approximate decisions

- Exact structure: header/sidebar dimensions, mobile stack order, profile dialog pattern, dark project and about card layout, and contact section order.
- Approximate visual details: serif display face, grid texture, red orb, animations, and card imagery. The reference's proprietary visual assets and other person's profile content were not copied.
- React Bits: ShinyText is used for the hero overline. Its registry source is kept in `components/react-bits/ShinyText/`.
- Project images, profile photo, résumé, text, and links are local assets or Adarsh's own project URLs.

## Validation

- `npm run build` passed with Next.js static export.
- Playwright checks at 1440 × 900 and 390 × 844 found no horizontal overflow, page errors, failed requests, or runtime requests to either reference host.
- Verified four project cards, three case studies, Profile dialog open and Escape close, desktop project search, mobile project search, project anchor navigation, and saved state across reload.
- The page is adapted to different personal content and was not measured against a pixel similarity gate. The clone skill's unified pixel verifier was not run because a pixel comparison of different content and media would not be meaningful.
