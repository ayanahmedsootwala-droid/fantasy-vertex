# XYZ Automobiles — Complete Source Archive (v27)

Generated: 5/22/2026, 11:06:25 PM
Version: v27
Total files packaged: 438

## Structure
```
xyz-automobiles/
  index.html
  package.json
  vite.config.ts
  vite.config.dev.ts
  tailwind.config.js
  postcss.config.js
  tsconfig*.json
  components.json
  biome.json
  sgconfig.yml
  pnpm-workspace.yaml
  pnpm-lock.yaml
  .env.example
  README.md
  .gitignore
  src/           → All React/TypeScript/CSS source files
  supabase/      → Supabase config, migrations, edge functions
  .skills/       → Skill definitions and references
  .rules/        → Linting and validation rules
  public/        → Static assets (favicon, logos, SVGs)
```

## Setup
1. `pnpm install`
2. Copy `.env.example` to `.env` and fill in VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY
3. `pnpm dev`
