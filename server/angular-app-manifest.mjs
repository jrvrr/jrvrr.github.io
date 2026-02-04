
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/jrvrr.github.io/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/jrvrr.github.io"
  },
  {
    "renderMode": 2,
    "route": "/jrvrr.github.io/elementos"
  },
  {
    "renderMode": 2,
    "route": "/jrvrr.github.io/menu"
  },
  {
    "renderMode": 2,
    "route": "/jrvrr.github.io/breadcrumbs"
  },
  {
    "renderMode": 2,
    "route": "/jrvrr.github.io/mapa-sitio"
  },
  {
    "renderMode": 2,
    "route": "/jrvrr.github.io/busqueda"
  },
  {
    "renderMode": 2,
    "route": "/jrvrr.github.io/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 835, hash: '384ef5c339472138864e5b595bf374d849220dae5fd9d6d4523957b0a6117266', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1079, hash: 'f6e33e26d193ab68f1faefd90ff3de2c01ca6c126ac94cf8eec04670227cf9ad', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'elementos/index.html': {size: 13012, hash: '1ac590f22777d420049bd78ae6203fa1350e503275889679eaceff6b5349f80e', text: () => import('./assets-chunks/elementos_index_html.mjs').then(m => m.default)},
    'mapa-sitio/index.html': {size: 18167, hash: '5ba7c0b4ba1df654af2f483d1abb5cb713ad2597e9a9f5bbd39e4b4b2a633826', text: () => import('./assets-chunks/mapa-sitio_index_html.mjs').then(m => m.default)},
    'breadcrumbs/index.html': {size: 14137, hash: '7e0b781d1368817729e816b7726b3956e49d7b59fc49c6a42e4f00ba095126c6', text: () => import('./assets-chunks/breadcrumbs_index_html.mjs').then(m => m.default)},
    'menu/index.html': {size: 13587, hash: '7be58f79b219ab43764c5876254327f1d0d17570caddf2ffea498474b3c339f4', text: () => import('./assets-chunks/menu_index_html.mjs').then(m => m.default)},
    'index.html': {size: 16262, hash: '46e32300a344a1365b8b2b753d070cae374c5dead33018b77e92f9706a0ab1c9', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'busqueda/index.html': {size: 19055, hash: '207be8bba08950ee65c564a21630d47129318eb2381826d299b0897f837f273d', text: () => import('./assets-chunks/busqueda_index_html.mjs').then(m => m.default)},
    'styles-MYJFEBJ4.css': {size: 13204, hash: 'VhuLoCO66to', text: () => import('./assets-chunks/styles-MYJFEBJ4_css.mjs').then(m => m.default)}
  },
};
