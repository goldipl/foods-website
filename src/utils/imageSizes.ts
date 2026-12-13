// `sizes` values for <ExportedImage /> shared by several components.
// Each one mirrors the rendered width of the image set in the SCSS file named
// above it: update both together, or the browser will download a variant that
// is too small (blurry) or too large (wasted bytes).

// .listing-v1-slot in src/sass/listings/_listing_v1.scss
export const LISTING_CARD_IMAGE_SIZES = "(max-width: 992px) 45vw, 294px";

// .home-section .listing-v1 in src/sass/main-page/_home_sections.scss:
// a swipeable row on phones, 3 columns on tablets and a bento grid on desktop,
// where every 4th card starts with a large 2x2 tile followed by a tall one.
export const homeListingCardImageSizes = (index: number) => {
  const desktop = index % 4 === 0 ? "606px" : index % 4 === 1 ? "470px" : "294px";
  return `(max-width: 560px) 78vw, (max-width: 760px) 72vw, (max-width: 1100px) 31vw, ${desktop}`;
};

// .articles-grid in src/sass/common/_articles.scss
// (one column on phones, inside the 16px padding of .articles-page__listing)
export const ARTICLE_CARD_IMAGE_SIZES =
  "(max-width: 760px) calc(100vw - 32px), (max-width: 1100px) 50vw, 400px";

// .articles-preview__grid in src/sass/main-page/_articles_preview.scss
// (2 columns on phones too)
export const ARTICLE_PREVIEW_CARD_IMAGE_SIZES =
  "(max-width: 1100px) 50vw, 400px";

// .articles-page__hero-image and .products-page__hero-image (72% of the
// hero art box) in src/sass/common/_articles.scss and _products.scss
export const PAGE_HERO_ART_IMAGE_SIZES =
  "(max-width: 760px) 53vw, (max-width: 1228px) 25vw, 310px";
