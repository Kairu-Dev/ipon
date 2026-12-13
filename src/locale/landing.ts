export interface LandingFaqItem {
  question: string;
  answer: string;
}

export interface LandingFeatureItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlight: string;
}

export interface StageshowExpenseChip {
  id: string;
  label: string;
  amount: number;
}

export interface StageshowWalletRow {
  id: string;
  name: string;
  kind: string;
  baseBalance: number;
}

export interface StageshowImportRow {
  id: string;
  merchant: string;
  category: string;
  amount: string;
  source: string;
}

export interface StageshowBudgetBar {
  id: string;
  category: string;
  spent: string;
  limit: string;
  pct: number;
  status: "ok" | "warning";
  badge: string;
}

export const LANDING_COPY = {
  brand: {
    name: "Aking Ipon",
    shortName: "Ipon",
    badge: "Beta",
    tagline: "Intentional Personal Finance & Payday Budgeting for Filipinos",
  },
  seo: {
    title: "Aking Ipon | Filipino Payday Budgeting, GCash Tracker & Savings App",
    titleTemplate: "%s | Aking Ipon",
    description:
      "Track your Safe-to-Spend payday allowance, GCash and Cash wallets, savings goals, and receipts 100% locally in Philippine Pesos (₱). Free personal finance web app for Filipino students and young professionals.",
    ogTitle: "Aking Ipon: Safe-to-Spend Payday Budgeting & GCash Tracker",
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
    showcase: "Preview",
    features: "Features",
    faq: "FAQ",
    signIn: "Sign In",
    getStartedShort: "Get Started",
    getStartedSuffix: " Free",
    themeTogglePrefix: "Switch theme",
    themeLabels: {
      emeraldLight: "Emerald Light",
      emeraldDark: "Emerald Dark",
      charlotteLight: "Charlotte Horizon",
      charlotteDark: "Charlotte Night",
    },
  },
  hero: {
    eyebrow: "Built for Filipino students & young professionals",
    title: "Know exactly what is safe to spend before your next payday.",
    titleBefore: "Know exactly what is ",
    titleEmphasis: "safe to spend",
    titleAfter: " before your next payday.",
    subtitle:
      "Aking Ipon turns your Philippine Peso (₱) income, GCash and Cash wallets, and monthly bills into one calm Safe-to-Spend daily number, with 100% local receipt and statement importing.",
    primaryCta: "Get Started Free",
    secondaryCta: "Sign In",
    trustNote: "Free to use · Philippine Peso (₱) native · Local-first statement parsing",
  },
  stageshow: {
    sectionLabel: "Interactive Aking Ipon product showcase",
    tablistLabel: "Product preview acts",
    pauseLabel: "Pause auto-preview",
    playLabel: "Resume auto-preview",
    acts: [
      {
        id: "horizon",
        index: "01",
        tabLabel: "Horizon",
        caption: "Live Safe-to-Spend payday pacing",
      },
      {
        id: "wallets",
        index: "02",
        tabLabel: "Wallets",
        caption: "Zero-drift GCash, Cash & Bank balances",
      },
      {
        id: "local-import",
        index: "03",
        tabLabel: "Local Import",
        caption: "On-device receipt & bank statement parser",
      },
      {
        id: "goals",
        index: "04",
        tabLabel: "Goals",
        caption: "Savings milestones & quick contributions",
      },
      {
        id: "budget",
        index: "05",
        tabLabel: "Budget",
        caption: "Monthly allocation ring & inline category limits",
      },
    ],
    horizon: {
      cycleLabel: "Day 19 of 30 · 11 days to sahod",
      dailyLabel: "Safe to spend today",
      remainingLabel: "Remaining Balance",
      daysLeft: 11,
      daysShortLabel: "days left",
      baseRemaining: 5335,
      baseProgressPct: 63,
      timelineAriaLabel: "11 days remaining until next payday",
      tryPrompt: "Log Expense (tap to test):",
      resetNote: "Tap again to undo",
      sampleExpenses: [
        { id: "jeep-lunch", label: "+₱145 Jeep & Lunch", amount: 145 },
        { id: "iced-coffee", label: "+₱89 Iced Coffee", amount: 89 },
      ] satisfies StageshowExpenseChip[],
    },
    wallets: {
      heading: "Wallet Balances",
      totalLabel: "Total across wallets",
      driftBadge: "Zero Drift",
      transferButtonDefault: "Preview ₱500 BPI to GCash transfer",
      transferButtonActive: "Reset ₱500 transfer preview",
      transferAmount: 500,
      transferNote: "Logging an internal transfer updates both wallet balances without counting as an expense.",
      items: [
        { id: "gcash", name: "GCash", kind: "E-Wallet", baseBalance: 3420 },
        { id: "cash", name: "Cash on Hand", kind: "Physical", baseBalance: 1150 },
        { id: "maya", name: "Maya Savings", kind: "Digital Bank", baseBalance: 2180 },
        { id: "bpi", name: "BPI Payroll", kind: "Bank Account", baseBalance: 14800 },
      ] satisfies StageshowWalletRow[],
    },
    localImport: {
      heading: "Browser-Local Statement Sandbox",
      privacyBadge: "On-Device · 0 KB Uploaded",
      summaryLine: "Parsed 3 entries locally in 42ms. Review before saving to your ledger.",
      items: [
        {
          id: "imp-1",
          merchant: "Jollibee Taft Ave",
          category: "Food & Dining",
          amount: "-₱189",
          source: "Receipt OCR",
        },
        {
          id: "imp-2",
          merchant: "SM Supermarket",
          category: "Groceries",
          amount: "-₱1,240",
          source: "BPI CSV",
        },
        {
          id: "imp-3",
          merchant: "MRT-3 Beep Load",
          category: "Commute",
          amount: "-₱200",
          source: "GCash PDF",
        },
      ] satisfies StageshowImportRow[],
    },
    goals: {
      goalHeading: "Emergency Fund Milestone",
      goalProgressText: "₱18,500 of ₱25,000",
      goalPct: 74,
      goalNote: "₱6,500 left · On pace for next quarter",
      budgetsHeading: "Inline Monthly Budgets",
      budgets: [
        {
          id: "b-food",
          category: "Food & Dining",
          spent: "₱5,040",
          limit: "₱6,000",
          pct: 84,
          status: "warning",
          badge: "84% · Near limit",
        },
        {
          id: "b-commute",
          category: "Jeep, Bus & MRT",
          spent: "₱1,300",
          limit: "₱2,500",
          pct: 52,
          status: "ok",
          badge: "52% · On track",
        },
      ] satisfies StageshowBudgetBar[],
    },
    budget: {
      heading: "Monthly Budget Allocation",
      monthlyIncome: 15000,
      incomeText: "of ₱15,000 monthly income",
      presetBadge: "50/30/20 Preset",
      adjustButtonDefault: "+₱500 Food limit",
      adjustButtonActive: "Reset Food limit",
      ringAriaLabel: "Monthly income allocated to budgets",
      categories: [
        {
          id: "bud-food",
          category: "Food & Dining",
          spentAmount: 5040,
          baseLimit: 6000,
        },
        {
          id: "bud-rent",
          category: "Rent & Utilities",
          spentAmount: 4500,
          baseLimit: 4500,
        },
        {
          id: "bud-commute",
          category: "Jeep, Bus & MRT",
          spentAmount: 1300,
          baseLimit: 1500,
        },
      ],
    },
  },
  features: {
    heading: "Designed for real Filipino money habits",
    subheading:
      "No bloated bank-linking prompts or generic USD templates. Just the tools you need from allowance day to payday.",
    items: [
      {
        id: "safe-to-spend",
        eyebrow: "Horizon Ring",
        title: "Payday Safe-to-Spend",
        description:
          "See your remaining discretionary budget and daily spending allowance at a glance so you never run short before the 15th or 30th.",
        highlight: "15th to 30th cycle · ₱485 / day safe",
      },
      {
        id: "wallets",
        eyebrow: "Anti-Drift Wallets",
        title: "GCash, Cash & Bank Balances",
        description:
          "Keep separate manual wallets for Cash, GCash, Maya, and bank accounts with no bank logins required. Every expense or transfer you log updates the exact wallet balance.",
        highlight: "Manual tracking · No bank login needed",
      },
      {
        id: "local-import",
        eyebrow: "Zero-Upload Parsing",
        title: "100% Local Receipt & Statement Import",
        description:
          "Scan paper receipts or import bank CSV, Excel, and PDF statements entirely in your browser. Raw rows never leave your device for parsing.",
        highlight: "Browser-only parsing · 0 KB uploaded",
      },
      {
        id: "goals-budgets",
        eyebrow: "Savings Milestones",
        title: "Savings Goals & Contributions",
        description:
          "Set emergency fund or travel targets, log one-tap contributions from your wallets, and track every milestone toward your peso goal.",
        highlight: "Emergency Fund 74% · One-tap contributions",
      },
      {
        id: "monthly-budget",
        eyebrow: "Inline Budgets",
        title: "Smart Monthly Budgets & Presets",
        description:
          "Start from Filipino-ready budget presets, edit category limits inline, and watch your allocation circle catch overspending early.",
        highlight: "80% allocated · 50/30/20 presets",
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
        question: "Does Aking Ipon connect to GCash, Maya, or my bank accounts?",
        answer:
          "No. Aking Ipon never asks for your bank or e-wallet logins, never holds your money, and does not auto-sync transactions. Instead, you set up separate manual balance trackers (payment methods) for Cash, GCash, Maya, and bank accounts, then record expenses manually or import your own statements and receipts locally so each balance stays accurate.",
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
