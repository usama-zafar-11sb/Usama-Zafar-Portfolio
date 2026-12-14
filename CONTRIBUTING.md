# Contributing

Thanks for helping improve the Usama Portfolio. The project is a frontend-only React, TypeScript, Vite, and Tailwind CSS application. Its source lives in `client/`.

## Development

```bash
npm install
npm run dev
```

Update bundled content in `client/src/lib/portfolio-data.ts` and static images in `client/public/images`. Keep UI changes responsive, accessible, and consistent with existing Tailwind and Framer Motion patterns.

## Verification

```bash
npm run build
npm run typecheck
```

There is no backend or database. Keep data and behavior self-contained in the frontend.
