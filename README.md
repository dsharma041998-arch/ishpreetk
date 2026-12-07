# Ishpreet Kaur — Professional Portfolio

A responsive, Vercel-ready Next.js portfolio for Ishpreet Kaur. Built with Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion, Recharts and Lucide icons.

## Requirements
- Node.js 18.17 or newer (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Create a new GitHub repository.
2. Extract this project and push the contents of this folder to the repository root.
3. Sign in to https://vercel.com and choose **Add New → Project**.
4. Import the GitHub repository.
5. Keep the detected framework as **Next.js**. No custom build command or output directory is required.
6. Select **Deploy**.

Vercel will run `npm install` and `next build` automatically.

## Optional customisation
- Ishpreet's supplied portrait is displayed from `public/ishpreet-portrait.jpg`.
- The CV is available from the contact section at `public/ishpreet-kaur-cv.pdf`.
- Add a verified LinkedIn URL when available.
- The contact form validates fields and opens the visitor's default email app using a `mailto:` link. It does not store or transmit form submissions to a server. For server-side delivery, connect a service such as Resend or Formspree and keep API keys in Vercel Environment Variables.
- Analytics Lab figures are fictional sample data and are labelled as such.

## Project structure
```text
ishpreet-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Notes
- No photograph has been fabricated. The portrait is a designed placeholder.
- No performance metrics, awards, certifications, proficiency levels, or employer outcomes have been invented.
- Power BI, Tableau, SQL and Advanced Excel Analytics are shown as learning goals, not established expertise.


## Certifications & Professional Learning

The portfolio now includes 18 distinct course-completion records from LinkedIn Learning and Ernst & Young Associates LLP, grouped across Business Analysis, Data & Analytics, and Digital & AI. Each certificate card includes a direct download link to its original PDF in `public/certificates/`, alongside the issuing organisation, completion date, and skills covered. Duplicate copies of Python Data Analysis and Information & Media Literacy were consolidated.

The original certificate PDFs and preview images are included in the companion updated project archive supplied with this change.
