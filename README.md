# 🍔 Food Ordering App

A food delivery app built with **React Native, Expo Router, NativeWind and Zustand**: browse a menu, search and filter by category, customize a dish, and check out from a cart. It runs on iOS, Android and the **web**, and works with no backend at all in demo mode.

**Live demo:** https://rishi-food-ordering.vercel.app

> Demo account (prefilled on the sign-in screen): `demo@foodapp.dev` / `demo1234`. You can also sign up with any email; demo accounts and your cart are kept in your browser's localStorage.

<p align="center">
  <img src="docs/screenshots/sign-in.png" width="200" alt="Sign in" />
  <img src="docs/screenshots/home.png" width="200" alt="Home" />
  <img src="docs/screenshots/search.png" width="200" alt="Search and category filter" />
</p>
<p align="center">
  <img src="docs/screenshots/product.png" width="200" alt="Product customization" />
  <img src="docs/screenshots/cart.png" width="200" alt="Cart and payment summary" />
  <img src="docs/screenshots/profile.png" width="200" alt="Profile" />
</p>

## Features

- **Auth:** sign up, sign in, log out; protected routes redirect to sign-in
- **Home:** promo cards that open a pre-filtered search
- **Search:** text search plus category chips, both kept in the URL (`/search?category=pizzas&query=...`)
- **Product details:** rating, calories and protein, topping and side customizations, quantity, live total
- **Cart:** quantities, per-line customizations, delivery fee and discount, order placement; saved across reloads
- **Profile:** user details, cart count, log out
- **Two backends, one UI:** Appwrite when configured, otherwise a local demo backend

## What I built on top of the tutorial

The original tutorial app needs an Appwrite project and targets mobile. To ship it as a live web demo I:

- Added a **data-layer switch** (`lib/api.ts`): if `EXPO_PUBLIC_APPWRITE_PROJECT_ID` is not set, the app uses `lib/mock-backend.ts`, a local backend seeded from `lib/data.ts` with localStorage auth and a demo user
- Built the **product details** and **profile** screens (the profile was a placeholder)
- Fixed sign-in and sign-up not updating the auth store, which sent users back to the sign-in screen
- Made it **work on the web**: replaced `Alert.alert` (a no-op on web), transformed `import.meta` used by zustand middleware, fixed icon sizing under react-native-web, and gave desktop screens a phone-width layout
- Removed Sentry and the committed `.env`; moved all Appwrite IDs to environment variables
- Persisted the cart, added cart line keys per customization, an empty state and a working "Order Now"
- Bundled resized menu images (about 250 KB each instead of 3 to 4 MB)
- Deployed the static Expo web export to Vercel with an SPA rewrite

## Tech stack

| Area | Tools |
| --- | --- |
| App | React Native 0.79, Expo SDK 53, Expo Router 5, TypeScript |
| Styling | NativeWind 4 (Tailwind CSS) |
| State | Zustand 5 (with `persist` for the cart) |
| Backend | Appwrite (optional) or the built-in demo backend |
| Web and hosting | react-native-web, `expo export --platform web`, Vercel |

## Run locally

```bash
git clone https://github.com/rishijoshi123/food-ordering-app.git
cd food-ordering-app
npm install
npm run web        # or: npm run android / npm run ios
```

No configuration is needed: without a `.env`, the app starts in demo mode.

To use your own Appwrite project, copy `.env.example` to `.env`, fill in the project, database and collection IDs, and run `seed()` from `lib/seed.ts` once to load the menu.

### Production web build

```bash
npx expo export --platform web   # outputs dist/
npx serve -s dist                # preview the build
```

`vercel.json` runs the same export on Vercel and rewrites all routes to `index.html`.

## Project structure

```
app/
  (auth)/          sign-in, sign-up and their layout
  (tabs)/          home, search, cart, profile (tab bar layout)
  product/[id].tsx product details and customizations
  _layout.tsx      fonts, auth bootstrap, web container
components/        MenuCard, CartItem, Filter, SearchBar, CustomButton, ...
lib/
  api.ts           chooses the backend (Appwrite or demo)
  appwrite.ts      Appwrite backend
  mock-backend.ts  local demo backend
  data.ts          menu, categories and customizations seed data
store/             Zustand stores (auth, cart)
public/menu/       bundled menu images
```

## Acknowledgements

Based on the [JavaScript Mastery](https://www.youtube.com/@javascriptmastery) React Native food ordering tutorial by Adrian Hajdin ([adrianhajdin/food_ordering](https://github.com/adrianhajdin/food_ordering)). The demo mode, product and profile screens, web support and deployment are my additions. Menu images are from [Vecteezy](https://www.vecteezy.com/) (free license), as in the original project.

## License

[MIT](LICENSE), for my changes in this fork. The original tutorial code belongs to its author.
