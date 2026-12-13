<div align="center">
  <h1>Bezglutenowa Karola</h1>
  <img src="./public/icons/header/bezglutenowakarola-logo.svg" height="90" alt="Bezglutenowa Karola logo" />
  <p><em>A recipe, advice, and recommendation website for people with celiac disease and gluten-free diets.</em></p>
</div>

<div align="center">
  <a href="https://bezglutenowakarola.pl">🌐 Live site</a> •
  <a href="#screenshots">Screenshots</a> •
  <a href="#features">Features</a> •
  <a href="#local-setup">Local setup</a> •
  <a href="#project-structure">Project structure</a>
</div>

---

## About the project

This is a modern website dedicated to healthy, gluten-free, sugar-free, and dairy-free eating. Its main goal is to provide culinary inspiration, information about gluten-free diets, location recommendations, and practical tools for people with celiac disease and those following elimination diets.

The site is built with Next.js using React, TypeScript, and Sass. It includes informational content and interactive features such as recipe search, a gluten-free places map, a product discovery page, and educational sections.

## Screenshots

### Homepage

![Homepage](./screenshots/home.jpg)

### Recipe search and gluten-free places map

<table>
  <tr>
    <td width="50%"><img src="./screenshots/recipes.jpg" alt="Recipe search page" /></td>
    <td width="50%"><img src="./screenshots/map.jpg" alt="Gluten-free places map page" /></td>
  </tr>
  <tr>
    <td align="center"><em>Recipe search</em> (<code>/szukaj-przepisow</code>)</td>
    <td align="center"><em>Gluten-free places map</em> (<code>/bezglutenowe-miejsca</code>)</td>
  </tr>
</table>

### Products, meal planner, and games

<table>
  <tr>
    <td width="33%"><img src="./screenshots/products.jpg" alt="Product catalog page" /></td>
    <td width="33%"><img src="./screenshots/planner.jpg" alt="Meal planner page" /></td>
    <td width="33%"><img src="./screenshots/games.jpg" alt="Games hub page" /></td>
  </tr>
  <tr>
    <td align="center"><em>Products</em> (<code>/produkty</code>)</td>
    <td align="center"><em>Meal planner</em> (<code>/planer-posilkow</code>)</td>
    <td align="center"><em>Games</em> (<code>/gry</code>)</td>
  </tr>
</table>

### Mobile view

<p align="center">
  <img src="./screenshots/mobile-home.jpg" width="260" alt="Homepage on mobile" />
  &nbsp;&nbsp;
  <img src="./screenshots/mobile-map.jpg" width="260" alt="Gluten-free places map on mobile" />
</p>

## Features

### 1. Recipe database and recipe search

- dedicated pages for breakfasts, dinners, snacks, and desserts,
- recipe categories and product-focused discovery,
- search/filter experience for gluten-free recipes,
- clearly organized recipe cards and detailed individual recipe pages.

### 2. Meal planner and weekly organization

- weekly gluten-free meal planning,
- practical organization of dishes across the week,
- a helpfully structured planning flow for everyday eating.

### 3. Product catalog and shopping discovery

- searchable catalog of gluten-free products,
- filters by product name and store or brand,
- product cards with basic metadata and external source links,
- convenient browsing for grocery shopping and product comparisons.

### 4. Map of gluten-free places

- interactive map with location markers,
- search by name, address, city, and country,
- list view with pagination and location jumping,
- recommendations for restaurants, bakeries, cafés, and other places in Poland and Europe.

### 5. Educational content and community resources

- articles about celiac disease and gluten-free living,
- practical advice for everyday life after diagnosis,
- events, workshops, and collaboration opportunities,
- inspiration for eating, traveling, and staying well informed.

### 6. Games and entertainment hub

- dedicated games page at `/gry`,
- lightweight browser games designed for short breaks,
- local score tracking in the browser,
- playful educational and reaction-based experiences around gluten-free living.

### 7. Responsive, modern UI

- mobile-friendly and desktop-friendly layout,
- reusable components and consistent styling,
- SCSS-based design system,
- integration of sliders, icons, and visual content.

## Games available

The site includes a full mini-game section with five games accessible from `/gry`:

- `Łap bezglutenowe produkty` (`/gra-lapacz`) – a timed reaction-catching game where you collect safe gluten-free items and avoid gluten-containing ones.
- `Snake` (`/gra-snake`) – the classic Snake experience with increasing difficulty and score chasing.
- `Bezglutenowy quiz` (`/gra-quiz`) – a knowledge game focused on gluten-free products, ingredients, and healthy choices.
- `Wyścig` (`/gra-wyscig`) – a fast-paced racing challenge built for score-focused play.
- `Karola i bezglutenowa kraina` (`/gra-karola`) – a platformer adventure with jumping, collecting rewards, and progressing through levels.

Each game includes a different gameplay style and is designed to make the gluten-free lifestyle more engaging and fun.

## Tech stack

- Next.js 16
- React 19 RC
- TypeScript
- Sass / SCSS
- Leaflet + react-leaflet
- Swiper
- react-icons
- sharp
- next-image-export-optimizer (WebP image generation for the static export)

## Local setup

### Requirements

- Node.js 20.9+
- npm / yarn / pnpm / bun

### Installation

```bash
git clone https://github.com/goldipl/foods-website.git
cd foods-website
npm install
```

### Development mode

```bash
npm run dev
```

Once started, the app is available at:

```text
http://localhost:3000
```

### Production build

```bash
npm run build
```

The build runs `next build` (static export to `out/`) and then `next-image-export-optimizer`, which converts every JPG/PNG (statically imported images and images in `public/img`) into WebP variants at three widths, 1080, 650 and 256 px (never upscaled), plus a 10 px blur placeholder. 1080 px is the largest variant, also for full-width hero images. The widths are set by `images.deviceSizes` and `images.imageSizes` in `next.config.mjs`. The `<ExportedImage />` component serves them via `srcset`, so the browser downloads only the size it needs. Generated files land in `nextImageExportOptimizer/` folders (git-ignored) and are cached by hash, so only new or changed images are processed on later builds. The first build takes several minutes.

In `npm run dev` the WebP variants may not exist yet; the component then falls back to the original image automatically.

Use `ExportedImage` from `next-image-export-optimizer` instead of `next/image` for new images. When the image's rendered width depends on the screen, pass a `sizes` prop that matches its CSS (shared values live in `src/utils/imageSizes.ts`), otherwise the browser picks the variant from the `width` prop and often downloads a larger file than it needs.

### Production server

```bash
npm run start
```

### Additional scripts

```bash
npm run lint
npm run export
```

The project does not include automated unit tests; the key verification step is a local build and linting.

## Project structure

```text
foods-website/
├── public/                       # static assets: images, icons, graphics
│   ├── icons/
│   ├── img/
│   └── ...
├── screenshots/                  # project screenshots
├── src/
│   ├── app/                      # Next.js app configuration
│   ├── components/
│   │   ├── common/               # shared components (header, footer, modal, searchbar)
│   │   ├── games/                # interactive mini-games: catcher, Snake, quiz, race, platformer
│   │   ├── main-page/            # landing page sections
│   │   ├── map/                 # map component and geolocation logic
│   │   ├── recipes/             # recipe lists and search
│   ├── css/                      # external CSS libraries
│   ├── data/                     # recipe, events, hotels, restaurant, and map data
│   ├── fonts/                    # custom fonts
│   ├── pages/                    # application pages (routing)
│   ├── sass/                     # SCSS project styles
│   └── utils/                    # constants and helpers
├── package.json                  # dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── next.config.mjs               # Next.js configuration
├── README.md                     # project documentation
├── LICENSE                       # project license (view only)
└── .gitignore                    # files ignored by Git
```

## Main pages

- `/` — homepage with informational sections and promotions
- `/szukaj-przepisow` — recipe search and all-recipe list
- `/planer-posilkow` — weekly gluten-free meal planner
- `/produkty` — searchable product catalog with filters and external source links
- `/sniadania` — breakfast recipes
- `/obiady` — dinner recipes
- `/przekaski` — snack recipes
- `/desery` — gluten-free desserts
- `/restauracje-w-polsce` — restaurants in Poland
- `/restauracje-w-europie` — restaurants in Europe
- `/hotele` — hotel recommendations
- `/wydarzenia` — events calendar
- `/bezglutenowe-miejsca` — interactive map of locations
- `/artykuly` — article list
- `/gry` — games hub with all available mini-games
- `/gra-lapacz` — timed gluten-free catcher game
- `/gra-snake` — classic Snake game
- `/gra-quiz` — gluten-free knowledge quiz
- `/gra-wyscig` — racing game
- `/gra-karola` — platformer adventure

## Deployment

The project is prepared for deployment on platforms supporting Next.js, primarily:

- Vercel
- Netlify
- other hosts supporting Node.js and Next.js

## License

**View only. All rights reserved.** This repository is public so the project can be reviewed as part of a portfolio. It is not open source. Copying, reproducing, distributing, modifying, deploying or using the code, design or content in any other project, including for AI training, is prohibited without prior written permission. The "Bezglutenowa Karola" name, logo, photos, texts and recipes belong to Karolina Wontorska-Godlewska and may not be reused without permission. See [LICENSE](LICENSE) for the full terms.

## Contact

- Website: [bezglutenowakarola.pl](https://bezglutenowakarola.pl)
- GitHub: [goldipl/foods-website](https://github.com/goldipl/foods-website)
- Project authors: Karolina Wontorska-Godlewska & Marcin Godlewski
- Technical support / maintenance: Marcin Godlewski

---

<div align="center">
  <p>Made with ❤️ for the gluten-free community.</p>
</div>
