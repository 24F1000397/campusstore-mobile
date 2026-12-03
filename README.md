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

### Assignment 2 — Controlled search + reusable category grid (tag `assignment-2`)

- Search box is now controlled: `searchQuery` state with `value` / `onChangeText`.
- A **Clear** button appears only while the input is non-empty.
- When `searchQuery.trim()` is non-empty, a "Searching for: ..." preview is shown
  (data is not filtered yet).
- New `src/data/categories.ts` exports the `Category` type and 5 campus categories.
- New reusable `src/components/CategoryCard.tsx` (props: `category: Category`,
  `onPress: (category: Category) => void`) with image, name and an accessible `Pressable`.
- Home renders the grid with `categories.map` + `key={category.id}` in a 2-column
  `flexWrap` layout. Tapping a card shows an `Alert` with that category's name.

### Assignment 3 — Stack + Tabs + dynamic category route (tag `assignment-3`)

- Root `src/app/_layout.tsx` is a `Stack`; `(tabs)/_layout.tsx` keeps the Home / Explore tabs.
- New dynamic route `src/app/category/[id].tsx` — one screen for every category.
- Home uses `useRouter()` and pushes
  `{ pathname: '/category/[id]', params: { id: category.id } }` instead of the A2 alert.
- Category screen reads `id` with typed `useLocalSearchParams<{ id: string }>()` and looks it
  up with `categories.find((item) => item.id === id)`.
- Header title is `category?.name ?? 'Category'`; valid IDs show the name and a
  "Products coming next" placeholder.
- An invalid ID such as `/category/999` shows "Category not found" without crashing.
  The Stack back button returns to Home.

### Assignment 4 — Typed products + filtering + reusable ProductCard (tag `assignment-4`)

- New `src/data/products.ts` exports the `Product` type
  (`id, categoryId, name, price: number, quantity, image`) and 14 campus products,
  2–3 in each of the 5 categories. Every `categoryId` matches a real `Category.id`.
- New reusable `src/components/ProductCard.tsx` (props: `product: Product`,
  `onAdd: (product: Product) => void`): image, name (max 2 lines), pack size, `₹` price
  and an **ADD** `Pressable`.
- Category screen filters with `products.filter((product) => product.categoryId === id)`
  and renders the result with `ScrollView` + `map` (`key={product.id}`).
- **ADD** shows a product-specific "Cart coming soon" `Alert`. There is no cart state.
- Unknown category IDs still show "Category not found".
