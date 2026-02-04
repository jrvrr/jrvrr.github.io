
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/elementos"
  },
  {
    "renderMode": 2,
    "route": "/menu"
  },
  {
    "renderMode": 2,
    "route": "/breadcrumbs"
  },
  {
    "renderMode": 2,
    "route": "/mapa-sitio"
  },
  {
    "renderMode": 2,
    "route": "/busqueda"
  },
  {
    "renderMode": 2,
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 819, hash: '0a6badb205ef60574ce2d3ad5a4b21bde910980174f0175a4980fc65cffdcc27', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1063, hash: 'bd38e2596d35f94a825d94ac0403489c5497e7f88bde9fcd17f7feafa0988207', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 16150, hash: '4dfc0bb68cc61762c666e07ef5c69356f0b314d1890f3551bdf3df685456cd20', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'menu/index.html': {size: 13459, hash: '36a8cc01547f465f03e02ae096f01697e7f4a12e56a9b78dec3692f79aadce72', text: () => import('./assets-chunks/menu_index_html.mjs').then(m => m.default)},
    'elementos/index.html': {size: 12884, hash: 'f2f886f13192ea33c433dc4b055e6e958cf50a6150708514b3357cc2ffaf8beb', text: () => import('./assets-chunks/elementos_index_html.mjs').then(m => m.default)},
    'mapa-sitio/index.html': {size: 18039, hash: '64451302d1dacf42f22a56157427af93234d7858e50e36a2b4c58577e27a8995', text: () => import('./assets-chunks/mapa-sitio_index_html.mjs').then(m => m.default)},
    'breadcrumbs/index.html': {size: 14009, hash: '7ab9992f5a745f97566ca8faf372a471e365677873f10e552fbbecf038efe544', text: () => import('./assets-chunks/breadcrumbs_index_html.mjs').then(m => m.default)},
    'busqueda/index.html': {size: 18831, hash: '72ce9e3fc4febd8aeaa5fb65ff5580e33b75c9a606657a03e1c6634ec8d85385', text: () => import('./assets-chunks/busqueda_index_html.mjs').then(m => m.default)},
    'styles-MYJFEBJ4.css': {size: 13204, hash: 'VhuLoCO66to', text: () => import('./assets-chunks/styles-MYJFEBJ4_css.mjs').then(m => m.default)}
  },
};
