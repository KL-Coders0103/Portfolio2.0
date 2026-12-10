# Lovesh Bodhani — Software Engineering Portfolio

A modern, fully responsive developer portfolio built with Next.js (App Router), Tailwind CSS v4, and TypeScript.

The site features a custom, meticulously crafted design system ("Pine + Apricot + Sand"), dynamic overflow handling for data-heavy sections, and a fully functional contact form powered by Resend.

## ✨ Features

- **Custom Design System:** Built on a warm, accessible color palette with seamless Light & Dark mode support using CSS variables.
- **Dynamic Layouts:** Smart overflow handling (e.g., expandable skill cards, "Load More" project grids, and scrollable experience tabs) ensures the UI never breaks as you add more data.
- **Full Case Studies:** Dedicated, animated case study pages for every project, detailing the Problem, Solution, Architecture, and Outcomes.
- **Working Contact Form:** Serverless API route with Zod validation, rate limiting, honeypot spam protection, and real email delivery via Resend.
- **Smooth Animations:** Subtle, performant scroll and hover animations powered by Framer Motion.
- **SEO Optimized:** Dynamic metadata, JSON-LD structured data, sitemap generation, and OpenGraph tags.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Email:** Resend + Zod
- **Icons:** Lucide React
- **Theming:** next-themes

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/KL-Coders0103/Portfolio2.0.git
cd Portfolio2.0
```

### 2. Install dependencies

```bash
npm install
# or yarn install / pnpm install / bun install
```

### 3. Set up environment variables

Create a `.env.local` file in the root of your project. You will need a free [Resend](https://resend.com) account to power the contact form.

```env
# Resend API Key (get this from https://resend.com/api-keys)
RESEND_API_KEY=re_your_api_key_here

# The email address you want to send from (must be verified on Resend for production)
RESEND_FROM="Portfolio Contact <onboarding@resend.dev>"

# The email address where you want to receive messages
CONTACT_TO="your.email@example.com"

# Your production site URL (used for SEO metadata)
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page will auto-update as you edit the files.

## 📁 Project Structure

```text
src/
├── app/                  # Next.js App Router pages & API routes
│   ├── api/contact/      # Serverless email route
│   ├── projects/[slug]/  # Dynamic case study pages
│   ├── globals.css       # Tailwind v4 theme tokens & base styles
│   └── layout.tsx        # Root layout with ThemeProvider & Navbar
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # Hero, About, Skills, Projects, etc.
│   └── ui/               # Reusable UI primitives (Section, Icons)
├── data/                 # Centralized content (portfolioData, siteConfig)
└── types/                # TypeScript interfaces
```

## 📝 Customizing Content

All content is decoupled from the UI components. To update the portfolio with your own information, simply edit the files in the `src/data/` directory:

- `siteConfig.ts`: Your name, social links, resume URL, and navigation items.
- `portfolioData.ts`: Hero text, About paragraphs, Skills, Experience, Education, and Workflow steps.
- `projectData.ts`: Full details for your projects and case studies.

## ☁️ Deployment

The easiest way to deploy this portfolio is using [Vercel](https://vercel.com/).

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Add the environment variables from your `.env.local` file into the Vercel project settings.
4. Deploy!

**Note on Resend:** In development, you can use `onboarding@resend.dev` to send test emails. For production, you must [verify your custom domain](https://resend.com/domains) on Resend and update the `RESEND_FROM` environment variable.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
