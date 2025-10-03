export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  groupClasses?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: NavigationItem[];
  link?: string;
  description?: string;
  path?: string;
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'facturas',
    title: 'Facturas',
    type: 'group',
    icon: 'menu',
    children: [
      {
        id: 'envio',
        title: 'Envío',
        type: 'collapse',
        icon: 'receipt_long',
        children: [
          {
            id: 'con-orden-de-compra',
            title: 'Con Orden de Compra',
            type: 'collapse',
            children: [
              {
                id: 'con-cfdi',
                title: 'Con CFDI',
                type: 'item',
                url: '/facturas/envio/con-orden-de-compra/con-cfdi',
                classes: 'nav-item'
              },
              {
                id: 'sin-cfdi',
                title: 'Sin CFDI',
                type: 'item',
                url: '/facturas/envio/con-orden-de-compra/sin-cfdi',
                classes: 'nav-item'
              }
            ]
          },
          {
            id: 'sin-orden-de-compra',
            title: 'Sin Orden de Compra',
            type: 'collapse',
            children: [
              {
                id: 'con-cfdi-sin-oc',
                title: 'Con CFDI',
                type: 'item',
                url: '/facturas/envio/sin-orden-de-compra/con-cfdi',
                classes: 'nav-item'
              },
              {
                id: 'sin-cfdi-sin-oc',
                title: 'Sin CFDI',
                type: 'item',
                url: '/facturas/envio/sin-orden-de-compra/sin-cfdi',
                classes: 'nav-item'
              }
            ]
          }
        ]
      },
      {
        id: 'upload-invoice',
        title: 'Subir Factura',
        type: 'item',
        url: '/facturas/envio/invoice-upload',
        classes: 'nav-item',
        icon: 'upload_file',
        hidden: false
      },
      {
        id: 'consulta',
        title: 'Consulta',
        type: 'item',
        url: '/facturas/consulta',
        classes: 'nav-item',
        icon: 'search',
      },
      {
        id: 'comp-de-pago',
        title: 'Comp. de Pago',
        type: 'item',
        url: '/facturas/comp-de-pago',
        classes: 'nav-item',
        icon: 'task_alt',
      }
    ]
  },
  {
    id: 'sesion',
    title: 'Sesión',
    type: 'group',
    icon: 'group',
    children: [
      {
        id: 'login',
        title: 'Iniciar Sesión',
        type: 'item',
        url: '/login',
        icon: 'login',
        classes: 'nav-item'
      }
    ]
  }
];
