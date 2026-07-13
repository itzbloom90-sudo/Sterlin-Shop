# Sterlin Shop

A premium boots e-commerce storefront built with React (Next.js) and the Context API for cart state. Dark charcoal/steel-blue theme, Playfair Display + Inter type, and real product photography (free-to-use Unsplash License photos, credited below).

## Features
- Home page with hero, category tiles, and product grids (Men's / Women's)
- Product detail pages (dynamic routes) with size selection, quantity selector, and Add to Cart
- Cart page: shows selected size, update quantities, remove items, subtotal/shipping/total, demo checkout
- "Why You Should Buy From Sterlin Shop" page, linked in the nav
- Cart persists via localStorage (Context API + `useEffect`)
- Fully responsive

## Photo Credits
All product photos are free to use under the [Unsplash License](https://unsplash.com/license) (no attribution legally required, but credited here for transparency):
- Nguyễn Hiệp — men's black leather boots
- Clay Banks — men's brown leather boots
- Clem Onojeghuo — men's brown leather lace-up boots
- Alexander Andrews — men's brown leather lace-up boots
- Rydale Clothing — women's suede knee-high boots
- 1MilliKarat — women's black heeled boots
- Kin Li — women's suede ankle boots
- Kevin Grieve — women's brown leather boots

## Getting Started

```bash
npm i
npm run dev
```

Then visit **http://localhost:3000/Sterlin-Shop** (note the `/Sterlin-Shop` path — see below).

## Why the URL has `/Sterlin-Shop` in it

`next.config.js` sets a `basePath` of `/Sterlin-Shop` so the site works correctly once deployed to GitHub Pages under a repo of that name. This is expected locally too — it's not a bug.

## Project Structure

```
sterlin-shop/
├── components/
│   ├── Header.js
│   ├── Footer.js
│   ├── ProductCard.js
│   └── BootIcon.js        # reusable SVG boot illustrations
├── context/
│   └── CartContext.js     # cart state via Context API + localStorage
├── data/
│   └── products.js        # product catalog
├── pages/
│   ├── _app.js
│   ├── _document.js
│   ├── index.js
│   ├── cart.js
│   └── product/
│       └── [id].js
├── styles/
│   └── globals.css
├── public/
│   └── .nojekyll
├── package.json
└── next.config.js
```

## Deploying to GitHub Pages

1. Create a GitHub repo named exactly **`Sterlin-Shop`** (must match `basePath` in `next.config.js`).
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Sterlin Shop"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/Sterlin-Shop.git
   git push -u origin main
   ```
3. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```
4. In the repo → Settings → Pages → Source: Deploy from a branch → Branch: `gh-pages` → `/ (root)`.
5. Live at: `https://YOUR-USERNAME.github.io/Sterlin-Shop/`
