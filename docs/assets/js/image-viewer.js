import PhotoSwipeLightbox from '../vendor/photoswipe/photoswipe-lightbox.esm.min.js';

// Each link opens one diagram, including the matching caption link.
const lightbox = new PhotoSwipeLightbox({
  gallery: '.case-study-flow a[data-pswp-width]',
  pswpModule: () => import('../vendor/photoswipe/photoswipe.esm.min.js'),
  closeTitle: '閉じる',
  zoomTitle: '拡大・縮小',
  arrowPrevTitle: '前の図',
  arrowNextTitle: '次の図',
  errorMsg: '画像を読み込めませんでした。',
});

lightbox.init();
