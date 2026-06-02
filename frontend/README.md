# EngOps Dashboard (UI)

Four static dashboard screens. **White** background tokens live in `src/index.css`.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM v7

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## URLs

| Path | Screen |
| --- | --- |
| `/` or `/sprint-risk` | Sprint Risk |
| `/incidents` | Incident Triage |
| `/dependencies` | Dependency Explorer |
| `/unblock` | Unblock Planner |

## Where things live (simple layout)

```
src/
  main.tsx              # Start the app
  router.tsx            # URL → which page to show
  index.css             # Tailwind + theme colors
  layout/RootLayout.tsx # Navbar + page area
  pages/                # One file per screen — text and table rows are hardcoded at the top of each file
  components/           # Small reusable pieces (Badge, Table, …)
```

To change labels or table rows, open the matching file under **`pages/`** and edit the `const …` blocks at the top.
