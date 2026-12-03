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

## Screenshots

### Assignment 1

<p>
  <img src="screenshots/assignment-1/home.jpeg" alt="Assignment 1 home" width="48%">
  <img src="screenshots/assignment-1/explore.jpeg" alt="Assignment 1 Explore" width="48%">
</p>

### Assignment 2

<p>
  <img src="screenshots/assignment-2/search-preview.jpeg" alt="Assignment 2 search preview" width="48%">
  <img src="screenshots/assignment-2/category-alert.jpeg" alt="Assignment 2 category alert" width="48%">
</p>

### Assignment 3

<p>
  <img src="screenshots/assignment-3/category-screen.jpeg" alt="Assignment 3 category screen" width="48%">
  <img src="screenshots/assignment-3/category-not-found.png" alt="Assignment 3 category not found" width="48%">
</p>

### Assignment 4

<p>
  <img src="screenshots/assignment-4/products.jpeg" alt="Assignment 4 products" width="48%">
  <img src="screenshots/assignment-4/add-alert.jpeg" alt="Assignment 4 ADD alert" width="48%">
</p>

### Assignment 5

<p>
  <img src="screenshots/assignment-5/grid.jpeg" alt="Assignment 5 product grid" width="48%">
  <img src="screenshots/assignment-5/empty-category.jpeg" alt="Assignment 5 empty category" width="48%">
</p>

Demo videos (30–60 s each) are linked in [demo-videos/README.md](demo-videos/README.md).
The A3 "Category not found" demo (`/category/999`) is here: [Watch category-not-found demo](https://drive.google.com/file/d/1FpbI-XlrY-RO1vaDqIUDj606jCw7eUzt/view?usp=sharing).

## Navigation flow

```
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── Tabs (src/app/(tabs)/_layout.tsx)
│   ├── Home     (index.tsx)    ── tap a CategoryCard ──┐
│   └── Explore  (explore.tsx)                          │
│                                                       ▼
└── category/[id]  (src/app/category/[id].tsx)  router.push({ pathname: '/category/[id]', params: { id } })
        ├── valid id with products  → 2-column FlatList of ProductCards (ADD → alert)
        ├── valid id, no products   → ListEmptyComponent ("No products here yet")
        └── unknown id (e.g. 999)   → "Category not found" view
    Back (Stack header) → returns to Home with tabs
```

## Folder tree

```
src/
  app/
    _layout.tsx          # root Stack
    +html.tsx            # web-only HTML shell
    +not-found.tsx       # unmatched routes
    (tabs)/
      _layout.tsx        # Home / Explore tabs
      index.tsx          # Home: header, search, category grid
      explore.tsx        # Explore tab
    category/
      [id].tsx           # dynamic category screen (FlatList)
  components/
    CategoryCard.tsx     # reusable category card (onPress callback)
    ProductCard.tsx      # reusable product card (onAdd callback)
  data/
    categories.ts        # Category type + 6 categories
    products.ts          # Product type + 14 products
screenshots/
  assignment-1/ … assignment-5/   # 2 screenshots per milestone
demo-videos/
  README.md              # links to the demo video of each milestone
```

## TypeScript models

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};

type Product = {
  id: string;
  categoryId: string; // must match a Category.id
  name: string;
  price: number;      // numeric in data; "₹" is added in the UI
  quantity: string;   // pack size, e.g. "750 ml"
  image: string;
};

type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps = { product: Product; onAdd: (product: Product) => void };
```

## Test scenarios

| # | Scenario | Steps | Expected result |
| - | --- | --- | --- |
| 1 | Home renders | Open the app | Header (name, tagline, location), search box, category grid visible |
| 2 | Controlled search | Type `  pens ` | "Searching for: pens" preview appears (trimmed); **Clear** button visible |
| 3 | Clear search | Tap **Clear** | Input empties, preview and Clear button disappear |
| 4 | Whitespace only | Type spaces only | Clear button shows, no preview (trim is empty) |
| 5 | Category routing | Tap each of the 6 cards | Opens `/category/<id>`; header title is that category's name |
| 6 | Product filtering | Open Stationery | Only the 3 stationery products, 2 per row, header says "3 items available" |
| 7 | No wrong items | Open Snacks, Study Gear, Bottles, Room Essentials | Each shows only its own products |
| 8 | ADD alert | Tap **ADD** on "Insulated Steel Bottle" | Alert: "Insulated Steel Bottle can't be added yet — the cart is coming soon." |
| 9 | Valid empty category | Open **Lab Essentials** (id 6) | "No products here yet" empty state (ListEmptyComponent) |
| 10 | Invalid category | Open `/category/999` | Separate "Category not found" view, no crash |
| 11 | Back navigation | Press Back on any category screen | Returns to Home; tabs still visible |
| 12 | Tabs | Switch Home ↔ Explore | Both tabs work; search text on Home is kept |
| 13 | Image fallback | Turn off internet, reload | Cards show a text placeholder instead of a blank image |

Opening the invalid route (scenario 10):

- Web: `npx expo start --web`, then go to `http://localhost:8081/category/999`
- Android emulator: `adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8081/--/category/999"`
- iOS simulator: `xcrun simctl openurl booted "exp://127.0.0.1:8081/--/category/999"`

> `Alert.alert` is a native dialog and does nothing on web. Test the alerts on a phone or emulator.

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

### Assignment 5 — FlatList catalog + empty/invalid states + polish (tag `assignment-5`)

- Category screen now uses a `FlatList` instead of `ScrollView` + `map`:
  `data={categoryProducts}`, `renderItem={({ item }) => ...}`, `keyExtractor={(item) => item.id}`,
  `numColumns={2}` and `columnWrapperStyle` for even 2-per-row cards.
- `ListHeaderComponent` shows the category label, name and item count.
- `ListEmptyComponent` explains that a **valid** category has no products yet. A sixth
  category, **Lab Essentials** (id `6`), deliberately has no products so this can be tested.
- An unknown ID returns a separate "Category not found" view (red badge), so the empty state and
  the invalid state look different.
- Polish: `CategoryCard` and `ProductCard` show a text placeholder if a remote image fails to load
  (`onError` + `useState`, no extra library).
- README now covers the navigation flow, folder tree, TypeScript models, test scenarios and screenshots.
- ADD still only shows the product-specific alert. There is no cart.
