# 📖 Embassy CRM Style Guide

This style guide defines conventions and best practices for the **Embassy CRM** project.  
It ensures consistency, readability, and scalability across the codebase.

---

## 📂 Project Structure
- Use **feature-based folders** inside `src/` (e.g., `src/contacts`, `src/dashboard`).
- Place shared UI in `src/components/`.
- Keep utilities in `src/lib/` or `src/utils/`.
- Naming conventions:
  - Components → `PascalCase` (`ContactCard.tsx`)
  - Hooks → `camelCase` (`useContacts.ts`)
  - Utilities → `camelCase` (`formatDate.ts`)
  - Styles → `kebab-case` (`button.css`)

---

## 🖊️ Code Style
- **TypeScript**:
  - Always type props and return values.
  - Avoid `any`; prefer `unknown` or proper interfaces.
- **React**:
  - Use **functional components** with hooks.
  - Prefer **server components** unless client interactivity is required.
  - Keep components small and focused (~200 lines max).
- **Imports**:
  - Use `@/` alias from `tsconfig.json` for clean paths.
  - Group imports: external → internal → styles.

---

## 🎨 Styling
- **TailwindCSS**:
  - Use `clsx` + `tailwind-merge` for conditional classes.
  - Define reusable styles in `tailwind.config.js`.
  - Avoid inline utility chaos — keep classes semantic.
- **Themes**:
  - Use `next-themes` for dark/light mode.
  - Store theme tokens in Tailwind config.
- **Icons**:
  - Use `lucide-react` consistently for vector icons.

---

## 📊 Data & State
- **date-fns**:
  - Always format dates with `format()` instead of manual string manipulation.
- **State management**:
  - Local state → `useState`, `useReducer`.
  - Shared state → Context or lightweight store.
- **Charts**:
  - Use `recharts` with Tailwind color palette.

---

## 🧪 Testing & Quality
- Run `npm run lint` before commits.
- Ensure **strict type safety**.
- Accessibility:
  - Use semantic HTML.
  - Add ARIA labels for interactive components.
- Performance:
  - Use `framer-motion` animations sparingly.
  - Optimize images/fonts with Next.js built-ins.

---

## 📖 Documentation
- Each component should include:
  - Prop types documented in TypeScript.
  - JSDoc comments for complex logic.
- Maintain a `docs/` folder for feature guides.

---

## ✅ Git Workflow
- **Commit messages**: Follow (https://www.conventionalcommits.org/) →  
  `feat: add contact form`
- **Branching**:
  - `feature/` for new features
  - `fix/` for bug fixes
  - `chore/` for maintenance

---

## 🎨 Design System
- **Colors**: Define primary, secondary, neutral palette in `tailwind.config.js`.
- **Typography**: Use [Geist](https://vercel.com/font) via `next/font`.
- **Spacing scale**: Stick to Tailwind defaults (`px-2`, `px-4`, `px-8`).
- **Components**: Buttons, cards, modals should follow consistent padding, border-radius, and shadow rules.

---

## 🚀 Deployment
- Use **Vercel** for hosting.
- Ensure environment variables are defined in `.env.local`.
- Run `npm run build` before pushing to production.

---
