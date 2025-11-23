# ChainPay Router

Welcome to ChainPay Router, an application that uses AI to find the most optimal cross-chain payment routes.

This project is a Next.js application built with Firebase Studio, leveraging a modern tech stack to deliver a seamless user experience.

## Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (using App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **AI/Generative:** [Genkit](https://firebase.google.com/docs/genkit)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
*   **Icons:** [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

The main application logic is in `src/app/page.tsx`. This file controls the page state and renders the different components of the application.

The AI-powered route optimization is handled by a Genkit flow defined in `src/ai/flows/optimize-bridge-route.ts`.

### Running the Development Server

To run the app locally, use the following command:

```bash
npm run dev
```

This will start the Next.js development server. Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.
