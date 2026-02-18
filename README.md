## AVA LMS - Frontend Coach

A modern Next.js admin panel application built with TypeScript, following industry best practices for code quality, validation, and maintainability.

### 📋 Table of Contents

- **Prerequisites**
- **Project Setup**
- **Folder Structure**
- **Coding Standards**
- **Development Workflow**
- **Validation & Linting**
- **TypeScript Configuration**
- **Environment Variables**
- **Available Scripts**
- **Best Practices**
- **Troubleshooting**

### 🚀 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.x or higher) - `https://nodejs.org/`
- **npm** (v10.x or higher) - Comes with Node.js
- **Git** - `https://git-scm.com/`

Verify your installation:

```bash
node --version  # Should be v20.x or higher
npm --version   # Should be v10.x or higher
git --version
```

### 📦 Project Setup

#### **1. Clone the Repository**

```bash
git clone <repository-url>
cd ava-frontend-coach
```

#### **2. Install Dependencies**

```bash
npm install
```

This installs:

- **Next.js 16.1.6**
- **React 19.2.3**
- **TypeScript**
- **ESLint & Prettier**
- **Tailwind CSS**
- **Husky & lint-staged**

#### **3. Environment Variables Setup**

1. Create a `.env.local` file:

```bash
cp .env.local.example .env.local
```

2. Add your values:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=AVA LMS
```

**Important:** `.env.local` is ignored by Git (see `.gitignore`).

#### **4. Run the Development Server**

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

#### **5. Setup Git Hooks (Husky)**

If needed, reinitialize Husky:

```bash
npx husky install
```

This ensures pre-commit checks run automatically.

### 📁 Folder Structure

The project follows the Next.js App Router convention with a structured, scalable layout:

```text
ava-frontend-coach/
├── .husky/
│   └── pre-commit
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/
│   │   │       ├── _components/
│   │   │       │   ├── LoginForm.tsx
│   │   │       │   └── LoginHeader.tsx
│   │   │       ├── actions/
│   │   │       │   └── login.ts
│   │   │       ├── loading.tsx
│   │   │       ├── error.tsx
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/
│   │   │   │   ├── _components/
│   │   │   │   ├── actions/
│   │   │   │   ├── loading.tsx
│   │   │   │   ├── error.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       ├── _components/
│   │   │       ├── actions/
│   │   │       ├── loading.tsx
│   │   │       ├── error.tsx
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── route.ts
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   └── Modal.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Footer.tsx
│   │   │   └── forms/
│   │   │       └── FormField.tsx
│   │   ├── lib/
│   │   │   ├── utils.ts
│   │   │   ├── validations.ts
│   │   │   ├── api.ts
│   │   │   └── constants.ts
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   └── useLocalStorage.ts
│   │   ├── types/
│   │   │   ├── index.ts
│   │   │   ├── user.ts
│   │   │   └── api.ts
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   └── middleware.ts
├── .editorconfig
├── .eslintrc.json
├── .gitignore
├── .lintstagedrc.json
├── .prettierrc
├── .prettierignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

#### **Route Folders**

- **`page.tsx`**: Main page component (index for that route)
- **`layout.tsx`**: Route-level layout
- **`loading.tsx`**: Suspense loading UI
- **`error.tsx`**: Error boundary for the route
- **`not-found.tsx`**: Optional 404 for that route
- **`_components/`**: Route-specific UI components
- **`actions/`**: Server actions related to that route

#### **Shared Components**

- **`app/components/`**: Global components used across multiple routes
  - **`ui/`**: Reusable design system components
  - **`layout/`**: Header, Sidebar, Footer, etc.
  - **`forms/`**: Generic form controls

### 🎨 Coding Standards

#### **TypeScript**

- **Use TypeScript everywhere** (`.ts` / `.tsx`)
- **`strict` mode enabled** for maximum type safety
- Prefer **`interface`** for object shapes and **`type`** for unions/intersections
- Avoid `any` unless absolutely necessary

```typescript
interface User {
  id: string;
  name: string;
  email: string;
}

type UserStatus = 'active' | 'inactive' | 'pending';
```

#### **Naming Conventions**

- **Components**: `PascalCase` (e.g., `UserCard.tsx`)
- **Variables & functions**: `camelCase` (e.g., `fetchUserData`)
- **Types & interfaces**: `PascalCase` (e.g., `UserProfile`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `API_BASE_URL`)

#### **Import Order**

- Built-in modules
- External modules
- Internal modules (`@/*`)
- Relative imports (`../`, `./`)

Example:

```typescript
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from '@/app/components/ui/Button';
import { loginSchema } from '@/app/lib/validations';

import { loginAction } from './actions/login';
```

### 🔍 Validation & Linting

#### **ESLint**

- Based on:
  - `next/core-web-vitals`
  - `@typescript-eslint`
  - `react` & `react-hooks`
  - `jsx-a11y`
  - `import`
  - `prettier`

Commands:

```bash
npm run lint      # Check lint issues
npm run lint:fix  # Auto-fix issues
```

#### **Prettier**

For consistent formatting:

```bash
npm run format
npm run format:check
```

#### **TypeScript**

Type checking:

```bash
npm run type-check
```

#### **Pre-commit Hooks**

- `lint-staged` + Husky:
  - Run ESLint on staged files
  - Run Prettier on staged files
  - Block commits if checks fail

### ⚙️ TypeScript Configuration

- **`strict: true`** – all strict type checks enabled
- **`noUnusedLocals: true`** and **`noUnusedParameters: true`**
- **Path alias**: `@/*` → `./src/*`

Use types for function signatures and props:

```typescript
interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  // ...
}
```

### 🔐 Environment Variables

#### **Rules**

- Client-accessible vars must start with **`NEXT_PUBLIC_`**
- Server-only secrets have **no prefix** and are never used in client components

#### **Usage**

```typescript
// Client component
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Server / Route handlers
const dbUrl = process.env.DATABASE_URL;
```

### 📜 Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server

npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run format       # Format code with Prettier
npm run format:check # Check formatting
npm run type-check   # TypeScript type checking
```

### ✨ Best Practices

- Prefer **Server Components** by default
- Use `'use client'` only when you need:
  - State (`useState`)
  - Effects (`useEffect`)
  - Event handlers (click, input, etc.)
- Colocate route-specific logic under each route folder
- Keep global UI in `app/components`

#### **Server Component Example**

```typescript
export default async function DashboardPage() {
  // Fetch on server
  const data = await fetch('https://example.com/api').then(res => res.json());

  return <div>{data.title}</div>;
}
```

#### **Client Component Example**

```typescript
'use client';

import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### ✅ Login Route Example

Folder:

```text
src/app/(auth)/login/
├── _components/
│   ├── LoginForm.tsx
│   └── LoginHeader.tsx
├── actions/
│   └── login.ts
├── loading.tsx
├── error.tsx
├── layout.tsx
└── page.tsx
```

`page.tsx`:

```typescript
import { LoginForm } from './_components/LoginForm';
import { LoginHeader } from './_components/LoginHeader';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md space-y-6">
        <LoginHeader />
        <LoginForm />
      </div>
    </div>
  );
}
```

`layout.tsx`:

```typescript
import type { ReactNode } from 'react';

interface LoginLayoutProps {
  children: ReactNode;
}

export default function LoginLayout({ children }: LoginLayoutProps) {
  return <div className="min-h-screen bg-gray-50">{children}</div>;
}
```

`loading.tsx`:

```typescript
export default function LoginLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
    </div>
  );
}
```

`error.tsx`:

```typescript
'use client';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LoginError({ error, reset }: ErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-red-600">
          Something went wrong!
        </h2>
        <p className="text-gray-600">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
```

`actions/login.ts`:

```typescript
'use server';

import { redirect } from 'next/navigation';

import { loginSchema } from '@/app/lib/validations';

export async function loginAction(formData: FormData) {
  const rawData = {
    email: formData.get('email'),
    password: formData.get('password'),
  };

  const validatedData = loginSchema.parse(rawData);

  // TODO: Authenticate user with your backend

  redirect('/dashboard');
}
```

### 🐛 Troubleshooting

- **Port in use**: Use `npm run dev -- -p 3001` or kill the old process
- **TypeScript errors**: Run `npm run type-check` and fix reported issues
- **ESLint/Prettier conflicts**: Ensure `prettier` is last in `extends` and rerun `npm run format`
- **Git hooks not running**: Run `npx husky install`

### 🤝 Contributing

1. **Create branch**: `git checkout -b feature/your-feature-name`
2. **Make changes** following coding standards
3. **Run checks**: `npm run lint && npm run type-check && npm run format:check`
4. **Commit**: `git commit -m "Add: your feature description"`
5. **Push & open PR**

### 📝 License

Add your license information here.
