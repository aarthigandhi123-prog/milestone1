# ShopEase – React E-Commerce Storefront

A responsive e-commerce storefront built with React and the Fake Store API. Users can browse products, search, filter by category, sort by price, view product details and manage a persistent shopping cart.

## Features
- Product listing fetched from Fake Store API
- Loading and error states
- Product details page with dynamic route
- Search by product title
- Category filtering and price sorting
- Add to cart from listing and details pages
- Increase, decrease and remove cart items
- Live cart badge and calculated totals
- Cart persistence using LocalStorage
- Empty cart and 404 states
- Responsive layout for mobile, tablet and desktop
- Demo checkout button

## Tech stack
- React 18
- Vite
- React Router
- Context API
- React Hooks (`useState`, `useEffect`, `useContext`, `useMemo`)
- CSS
- Fake Store API

## Getting started
1. Install Node.js (LTS).
2. Clone or download this repository.
3. Open the project folder in a terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## API
- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/categories`
- `GET https://fakestoreapi.com/products/:id`

The Fake Store API is a demo API. The cart is managed locally in React Context and LocalStorage. Checkout is a demonstration only; no payment is taken.

## Deployment
Deploy the repository using Vercel or Netlify. Build command: `npm run build`. Output directory: `dist`.

For Vercel, the included `vercel.json` provides SPA route fallback support.

## Screenshots
Add your own desktop and mobile screenshots here after running the project:
- `screenshots/desktop.png`
- `screenshots/mobile.png`

## Git commit suggestions
Create regular commits while building. Suggested meaningful commit messages:
1. `chore: create Vite React project`
2. `feat: add app entry point and global styles`
3. `feat: add responsive navigation`
4. `feat: fetch products from Fake Store API`
5. `feat: add reusable product card`
6. `feat: add product search`
7. `feat: add category filter`
8. `feat: add price sorting`
9. `feat: add product details route`
10. `feat: create cart context`
11. `feat: add cart quantity controls`
12. `feat: persist cart with localStorage`
13. `feat: add empty cart and not found pages`
14. `style: improve responsive layouts`
15. `docs: complete README`

## AI usage note
AI tools were used for initial project structure, code guidance, debugging assistance and explanations. The submitted code should be reviewed, tested and understood by the learner before submission.

## Author
Add your name here.
