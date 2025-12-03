# Loan Stats

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

```
├── app/
│   ├── components/          # React components
│   │   ├── Tabs.tsx        # Tab navigation component
│   │   ├── TVLChart.tsx    # TVL chart component
│   │   ├── APYChart.tsx    # APY chart component
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   ├── lib/
│   │   └── api.ts          # API fetching functions
│   ├── types.ts            # TypeScript type definitions
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── package.json
└── tsconfig.json
```

```bash
npm run build
npm start
```