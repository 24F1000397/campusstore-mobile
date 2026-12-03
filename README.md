# CampusStore

CampusStore is a mobile campus-essentials **browsing** app built with Expo, React Native and
TypeScript. Students can explore stationery, snacks, study gear, bottles and room essentials.
It is a browsing interface only — there is no checkout, cart or payment.

## Run the app

```bash
npm install
npx expo start      # scan the QR code with Expo Go, or press a / i / w
npx tsc --noEmit    # typecheck
npx expo lint       # lint
```

## Milestone change log

### Assignment 1 — Static home shell (tag `assignment-1`)

- Moved routes into `src/app/` (Expo Router) and removed the starter-template screens.
- Tabs are now **Home** (`index.tsx`) and **Explore** (`explore.tsx`).
- Home screen: safe-area header with app name, tagline ("Ready for your next class"),
  a horizontal `flexDirection: 'row'` brand row and a campus location row.
- Uncontrolled search `TextInput` with a descriptive placeholder.
- `ScrollView` with the "Shop by Category" title and intro text.
- All styles live in `StyleSheet.create`; every string is inside a `Text`.
