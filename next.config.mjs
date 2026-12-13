const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'export',
  trailingSlash: true,
  images: {
    // Images are optimized at build time by next-image-export-optimizer
    // (see the "build" script), which writes resized WebP variants that the
    // <ExportedImage /> component loads via srcset.
    // The optimizer generates exactly one variant per width listed below
    // (imageSizes + deviceSizes) plus a 10px blur placeholder, so keep the
    // list short: 256 (thumbnails), 650 (cards) and 1080 (large/hero).
    // 1080 is the largest variant: wider images are never generated.
    // When an image is rendered at a responsive width, give <ExportedImage />
    // a `sizes` prop that matches it, so the browser picks the smallest
    // variant that is still sharp on its screen.
    loader: 'custom',
    imageSizes: [256],
    deviceSizes: [650, 1080],
  },
  transpilePackages: ['next-image-export-optimizer'],
  env: {
    // Folder with images referenced by path string (e.g. "/img/...").
    // Statically imported images are picked up from .next/static/media.
    nextImageExportOptimizer_imageFolderPath: 'public/img',
    nextImageExportOptimizer_exportFolderPath: 'out',
    nextImageExportOptimizer_quality: '75',
    nextImageExportOptimizer_storePicturesInWEBP: 'true',
    nextImageExportOptimizer_exportFolderName: 'nextImageExportOptimizer',
    nextImageExportOptimizer_generateAndUseBlurImages: 'true',
    nextImageExportOptimizer_remoteImageCacheTTL: '0',
  },
};

export default nextConfig;
