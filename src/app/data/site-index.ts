export type SiteItemType = 'pagina' | 'seccion';

export interface SiteItem {
    id: string;
    tittle: string;
    description: string;
    path: string;
    type: SiteItemType;
    section: string;
    keywords: string[];
    otro?: string;

};

export const SITE_INDEX: SiteItem[] = [
    {
        id: 'inicio',
        tittle: 'Inicio',
        description: 'Página princial del sitio de practica.',
        path: '/',
        type: 'seccion',
        section: 'Estructura del sitio',
        keywords: ['inicio', 'home', 'principal', 'estructura'],
        otro: 'asdasd',
    },
    {
        id: 'elementos',
        tittle: 'Elementos del sitio',
        description: ' Identifica los elementos que componen un sitio web.',
        path: '/elementos',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['elementos', 'sitio', 'header', 'footer', 'main', 'layout'],
    },
    {
        id: 'menu',
        tittle: 'Menú',
        description: 'Elementos principales del menu web y su usabilidad.',
        path: '/menu',
        type: 'pagina',
        section: 'Navegación',
        keywords: ['menu', 'navegacion', 'navbar', 'links', 'persistente'],
    },
    {
        id: 'breadcrumbs',
        tittle: 'Breadcrumbs',
        description: 'Describe el funcionamiento y utilidad de los breadcumbs.',
        path: '/breadcrumbs',
        type: 'pagina',
        section: 'Navegación',
        keywords: ['breadcrumbs', 'migas', 'ruta', 'navegacion', 'ux'],
    },
    {
        id: 'mapa',
        tittle: 'Mapa del sitio',
        description: 'Diseño del mapa del sitio y relacion con la navegación.',
        path: '/mapa',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['mapa', 'sitio', 'sitemap', 'estructura', 'rutas'],
    },
    {
        id: 'error404',
        tittle: 'Error 404',
        description: 'Página para rutas no existentes (404).',
        path: '/no-existe',
        type: 'seccion',
        section: 'Errores',
        keywords: ['404', 'error', 'no encontrado', 'ruta'],
    },

]