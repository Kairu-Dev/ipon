export interface LandingFaqItem {
  question: string;
  answer: string;
}

export interface LandingFeatureItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

export const LANDING_COPY = {
  brand: {
    name: "Aking Ipon",
    shortName: "Ipon",
    tagline: "Intentional Personal Finance & Payday Budgeting for Filipinos",
  },
  seo: {
    title: "Aking Ipon — Filipino Payday Budgeting, GCash Tracker & Savings App",
    titleTemplate: "%s | Aking Ipon",
    description:
      "Track your Safe-to-Spend payday allowance, GCash and Cash wallets, savings goals, and receipts 100% locally in Philippine Pesos (₱). Free personal finance web app for Filipino students and young professionals.",
    ogTitle: "Aking Ipon — Safe-to-Spend Payday Budgeting & GCash Tracker",
    ogDescription:
      "Know what is safe to spend before your next payday. Track ₱ wallets, inline budgets, savings goals, and 100% local receipt & statement imports.",
    keywords: [
      "Aking Ipon",
      "Ipon app",
      "Filipino personal finance",
      "Philippines budget tracker",
      "GCash expense tracker",
      "Safe to Spend payday budgeting",
      "peso savings tracker",
      "student budget app Philippines",
      "local receipt scanner",
    ],
  },
  nav: {
    signIn: "Sign In",
    getStarted: "Get Started Free",
  },
  hero: {
    eyebrow: "Built for Filipino students & young professionals",
    title: "Know exactly what is safe to spend before your next payday.",
    subtitle:
      "Aking Ipon turns your Philippine Peso (₱) income, GCash and Cash wallets, and monthly bills into one calm Safe-to-Spend daily number—with 100% local receipt and statement importing.",
    primaryCta: "Get Started Free",
    secondaryCta: "Sign In",
    trustNote: "Free to use · Philippine Peso (₱) native · Local-first statement parsing",
  },
  metrics: [
    {
      label: "Payday Horizon",
      value: "₱ Safe-to-Spend",
      detail: "Daily allowance synced to your 15th/30th or custom payday cycle.",
    },
    {
      label: "Wallet Anti-Drift",
      value: "GCash + Cash + Bank",
      detail: "Separate balances stay reconciled without manual spreadsheet math.",
    },
    {
      label: "Statement Privacy",
      value: "100% Local",
      detail: "CSV, XLSX, PDF, and receipt OCR run directly inside your browser.",
    },
  ],
  features: {
    heading: "Designed for real Filipino money habits",
    subheading:
      "No bloated bank-linking prompts or generic USD templates—just the tools you need from allowance day to payday.",
    items: [
      {
        id: "safe-to-spend",
        eyebrow: "Horizon Ring",
        title: "Payday Safe-to-Spend",
        description:
          "See your remaining discretionary budget and daily spending allowance at a glance so you never run short before the 15th or 30th.",
      },
      {
        id: "wallets",
        eyebrow: "Anti-Drift Wallets",
        title: "GCash, Cash & Bank Balances",
        description:
          "Track every peso across Cash, GCash, Maya, and bank accounts with instant balance updates and transfer support.",
      },
      {
        id: "local-import",
        eyebrow: "Zero-Upload Parsing",
        title: "100% Local Receipt & Statement Import",
        description:
          "Scan paper receipts or import bank CSV, Excel, and PDF statements entirely in your browser—raw rows never leave your device for parsing.",
      },
      {
        id: "goals-budgets",
        eyebrow: "Inline Control",
        title: "Savings Goals & Smart Budgets",
        description:
          "Set emergency fund or travel targets, adjust category budgets inline, and catch overspending before it breaks your month.",
      },
    ] satisfies LandingFeatureItem[],
  },
  faq: {
    heading: "Frequently Asked Questions",
    subheading: "Clear answers on how Aking Ipon handles payday budgeting, wallets, and privacy.",
    items: [
      {
        question: "What is Aking Ipon?",
        answer:
          "Aking Ipon is a free personal finance and savings web app built for Filipino students and young professionals. It calculates your Safe-to-Spend payday allowance in Philippine Pesos (₱) and tracks expenses, budgets, wallets, and savings goals in one place.",
      },
      {
        question: "How does Safe-to-Spend payday budgeting work?",
        answer:
          "Safe-to-Spend subtracts your committed bills, savings targets, and already-logged spending from your income for the current payday cycle, then divides what remains across the days until your next payday. You always know how much you can comfortably spend today without dipping into rent or savings.",
      },
      {
        question: "Does Aking Ipon support GCash, Maya, and Cash wallets?",
        answer:
          "Yes. You can create and track separate Philippine Peso wallets for Cash, GCash, Maya, and bank accounts so every expense or transfer updates the exact wallet balance and prevents account drift.",
      },
      {
        question: "Is my bank statement or receipt data sent to an AI or external server?",
        answer:
          "No. Aking Ipon parses CSV, Excel (XLSX), PDF statements, and receipt photos 100% locally inside your browser using deterministic parsing and client-side OCR. Only the final transactions you review and choose to save are stored in your private account.",
      },
      {
        question: "Is Aking Ipon free for Filipino students?",
        answer:
          "Yes. Aking Ipon is completely free to use for budgeting, tracking GCash and Cash expenses, scanning receipts, and managing savings goals.",
      },
    ] satisfies LandingFaqItem[],
  },
  ctaBanner: {
    title: "Start your next payday with clarity.",
    subtitle: "Create a free account in seconds and set up your Philippine Peso wallets and Safe-to-Spend horizon.",
    primaryCta: "Get Started Free",
    secondaryCta: "Sign In",
  },
  footer: {
    copyright: "Aking Ipon · Intentional Personal Finance for Filipinos",
    llmsLabel: "AI & LLM Summary",
    loginLabel: "Sign In",
    signUpLabel: "Get Started",
  },
} as const;
