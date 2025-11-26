
import { Product, Category, Confederation, Translation, TeamData, Brand, ProductInventory } from './types';

export const GROUPS_LIST = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

export const TEAMS_DB: TeamData[] = [
  // CONCACAF
  { name: 'Canada', confederation: Confederation.CONCACAF, status: 'Host' },
  { name: 'Mexico', confederation: Confederation.CONCACAF, status: 'Host' },
  { name: 'United States', confederation: Confederation.CONCACAF, status: 'Host' },
  { name: 'Panama', confederation: Confederation.CONCACAF, status: 'Qualified' },
  { name: 'Haiti', confederation: Confederation.CONCACAF, status: 'Qualified' },
  { name: 'Curaçao', confederation: Confederation.CONCACAF, status: 'Qualified' },

  // AFC
  { name: 'Japan', confederation: Confederation.AFC, status: 'Qualified' },
  { name: 'Iran', confederation: Confederation.AFC, status: 'Qualified' },
  { name: 'Uzbekistan', confederation: Confederation.AFC, status: 'Qualified' },
  { name: 'South Korea', confederation: Confederation.AFC, status: 'Qualified' },
  { name: 'Jordan', confederation: Confederation.AFC, status: 'Qualified' },
  { name: 'Australia', confederation: Confederation.AFC, status: 'Qualified' },
  { name: 'Qatar', confederation: Confederation.AFC, status: 'Qualified' },
  { name: 'Saudi Arabia', confederation: Confederation.AFC, status: 'Qualified' },

  // OFC
  { name: 'New Zealand', confederation: Confederation.OFC, status: 'Qualified' },

  // CONMEBOL
  { name: 'Argentina', confederation: Confederation.CONMEBOL, status: 'Qualified' },
  { name: 'Brazil', confederation: Confederation.CONMEBOL, status: 'Qualified' },
  { name: 'Ecuador', confederation: Confederation.CONMEBOL, status: 'Qualified' },
  { name: 'Uruguay', confederation: Confederation.CONMEBOL, status: 'Qualified' },
  { name: 'Colombia', confederation: Confederation.CONMEBOL, status: 'Qualified' },
  { name: 'Paraguay', confederation: Confederation.CONMEBOL, status: 'Qualified' },

  // CAF
  { name: 'Morocco', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'Tunisia', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'Egypt', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'Algeria', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'Ghana', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'Cape Verde', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'South Africa', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'Ivory Coast', confederation: Confederation.CAF, status: 'Qualified' },
  { name: 'Senegal', confederation: Confederation.CAF, status: 'Qualified' },

  // UEFA
  { name: 'England', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'France', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Croatia', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Portugal', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Norway', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Germany', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Netherlands', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Belgium', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Austria', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Switzerland', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Spain', confederation: Confederation.UEFA, status: 'Qualified' },
  { name: 'Scotland', confederation: Confederation.UEFA, status: 'Qualified' },
];

const defaultInventory: ProductInventory = {
  home: { 'XS': 5, 'S': 15, 'M': 25, 'L': 25, 'XL': 15, 'XXL': 5 },
  away: { 'XS': 3, 'S': 10, 'M': 15, 'L': 15, 'XL': 10, 'XXL': 3 }
};

const accessoriesInventory: ProductInventory = {
  home: { 'ONESIZE': 100 },
  away: { 'ONESIZE': 50 }
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Mexico 2026 Pro Kit',
    price: 1899, 
    category: Category.MEN,
    image: 'https://picsum.photos/seed/mexico26home/500/500',
    variants: {
      home: 'https://picsum.photos/seed/mexico26home/500/500',
      away: 'https://picsum.photos/seed/mexico26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CONCACAF,
    team: 'Mexico',
    description: 'El Tricolor returns home. Premium player version with advanced breathability.',
    featured: true,
    bestSeller: true,
    brand: Brand.ADIDAS
  },
  {
    id: '2',
    name: 'Argentina 2026 Champions Kit',
    price: 1899,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/arg26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/arg26/500/500',
      away: 'https://picsum.photos/seed/arg26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CONMEBOL,
    team: 'Argentina',
    description: 'Defending the crown. Gold accents celebrating the World Champions.',
    featured: true,
    bestSeller: true,
    brand: Brand.ADIDAS
  },
  {
    id: '3',
    name: 'USA "States" Edition',
    price: 1799,
    category: Category.WOMEN,
    image: 'https://picsum.photos/seed/usa26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/usa26/500/500',
      away: 'https://picsum.photos/seed/usa26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CONCACAF,
    team: 'United States',
    description: 'Classic white with modern hoops representing the 50 states.',
    featured: true,
    bestSeller: true,
    brand: Brand.NIKE
  },
  {
    id: '4',
    name: 'France 2026 Junior',
    price: 1450,
    category: Category.KIDS,
    image: 'https://picsum.photos/seed/fra26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/fra26/500/500',
      away: 'https://picsum.photos/seed/fra26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.UEFA,
    team: 'France',
    description: 'For the future stars. Iconic blue with red details.',
    brand: Brand.NIKE
  },
  {
    id: '5',
    name: 'Brazil Samba Kit',
    price: 1200,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/bra26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/bra26/500/500',
      away: 'https://picsum.photos/seed/bra26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CONMEBOL,
    team: 'Brazil',
    description: 'Vibrant yellow training gear used by the Seleção.',
    bestSeller: true,
    brand: Brand.NIKE
  },
  {
    id: '6',
    name: 'Azteca 2026 Ball',
    price: 3500,
    category: Category.ACCESSORIES,
    image: 'https://picsum.photos/seed/ball26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/ball26/500/500',
      away: ''
    },
    inventory: { ...accessoriesInventory },
    team: 'Equipment',
    description: 'The premium match ball of the finals. High precision flight.',
    featured: true,
    brand: Brand.ADIDAS
  },
  {
    id: '7',
    name: 'Japan "Origami" Kit',
    price: 1750,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/jap26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/jap26/500/500',
      away: 'https://picsum.photos/seed/jap26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.AFC,
    team: 'Japan',
    description: 'Inspired by traditional origami art. Clean and sharp.',
    featured: true,
    brand: Brand.ADIDAS
  },
  {
    id: '8',
    name: 'Senegal "Lions" Kit',
    price: 1699,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/sen26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/sen26/500/500',
      away: 'https://picsum.photos/seed/sen26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CAF,
    team: 'Senegal',
    description: 'Bold colors for the champions of Africa.',
    brand: Brand.PUMA
  },
  {
    id: '9',
    name: 'Canada "Maple" Kit',
    price: 1799,
    category: Category.WOMEN,
    image: 'https://picsum.photos/seed/can26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/can26/500/500',
      away: 'https://picsum.photos/seed/can26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CONCACAF,
    team: 'Canada',
    description: 'Black and Red stylish fit with subtle maple leaf embossing.',
    brand: Brand.NIKE
  },
  {
    id: '10',
    name: 'Spain "La Furia" Kit',
    price: 1850,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/esp26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/esp26/500/500',
      away: 'https://picsum.photos/seed/esp26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.UEFA,
    team: 'Spain',
    description: 'Classic Red. High tech fabric for maximum performance.',
    bestSeller: true,
    brand: Brand.ADIDAS
  },
  {
    id: '11',
    name: 'Curaçao Debut Kit',
    price: 1650,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/cur26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/cur26/500/500',
      away: 'https://picsum.photos/seed/cur26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CONCACAF,
    team: 'Curaçao',
    description: 'Historic first appearance jersey. Blue with yellow trim.',
    brand: Brand.NIKE
  },
  {
    id: '12',
    name: 'Uzbekistan Kit',
    price: 1650,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/uzb26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/uzb26/500/500',
      away: 'https://picsum.photos/seed/uzb26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.AFC,
    team: 'Uzbekistan',
    description: 'White and blue wolves kit. Lightweight material.',
    brand: Brand.GENERIC
  },
  {
    id: '13',
    name: 'Uruguay 1930 Tribute',
    price: 1900,
    category: Category.MEN,
    image: 'https://picsum.photos/seed/uru26/500/500',
    variants: {
      home: 'https://picsum.photos/seed/uru26/500/500',
      away: 'https://picsum.photos/seed/uru26away/500/500'
    },
    inventory: { ...defaultInventory },
    confederation: Confederation.CONMEBOL,
    team: 'Uruguay',
    description: 'Celeste blue honoring the first champions.',
    brand: Brand.PUMA
  }
];

export const CAROUSEL_IMAGES = [
  {
    id: 'slide-0',
    url: 'https://picsum.photos/seed/wc2026host/1920/800',
    title: { en: 'The World Is Coming', es: 'El Mundo Viene' },
    subtitle: { en: 'The Passion Returns Home', es: 'La Pasión Regresa a Casa' }
  },
  {
    id: 'slide-1',
    url: 'https://picsum.photos/seed/wcstadium/1920/800',
    title: { en: 'Premium Collection', es: 'Colección Premium' },
    subtitle: { en: 'Support your nation in style', es: 'Apoya a tu nación con estilo' }
  },
  {
    id: 'slide-2',
    url: 'https://picsum.photos/seed/wcfans/1920/800',
    title: { en: 'United As One', es: 'Unidos Como Uno' },
    subtitle: { en: '48 Teams. One Dream.', es: '48 Equipos. Un Sueño.' }
  }
];

export const TEXTS: Translation = {
  nav_men: { en: 'Men', es: 'Hombres' },
  nav_women: { en: 'Women', es: 'Mujeres' },
  nav_kids: { en: 'Kids', es: 'Niños' },
  nav_accessories: { en: 'Accessories', es: 'Accesorios' },
  nav_groups: { en: 'Groups', es: 'Grupos' },
  nav_confed: { en: 'Confederations', es: 'Confederaciones' },
  login: { en: 'Login', es: 'Ingresar' },
  signup: { en: 'Sign Up', es: 'Registro' },
  cart: { en: 'Cart', es: 'Carrito' },
  search: { en: 'Search teams, jerseys...', es: 'Buscar equipos, jerseys...' },
  hero_cta: { en: 'Shop The Collection', es: 'Ver Colección' },
  featured: { en: 'Best Sellers', es: 'Más Vendidos' },
  newsletter_title: { en: 'Join the Locker Room', es: 'Únete al Vestidor' },
  newsletter_desc: { en: 'Get early access to limited drops for Mexico, USA and Canada.', es: 'Acceso anticipado a lanzamientos limitados de México, EUA y Canadá.' },
  subscribe: { en: 'Subscribe', es: 'Suscribirse' },
  admin_portal: { en: 'Admin Portal', es: 'Portal Admin' },
  payment_methods: { en: 'Secure Payment Methods', es: 'Métodos de Pago Seguros' },
  ai_assistant: { en: 'AI Scout', es: 'Scout IA' },
  ask_ai: { en: 'Ask Gemini about fit or history...', es: 'Pregunta a Gemini sobre tallas o historia...' },
  checkout: { en: 'Secure Checkout', es: 'Pago Seguro' },
  total: { en: 'Total', es: 'Total' },
  empty_cart: { en: 'Your cart is waiting for kickoff', es: 'Tu carrito espera el silbatazo' },
  add_to_cart: { en: 'Add to Cart', es: 'Agregar' },
  generate_desc: { en: 'Auto-Generate Description', es: 'Auto-Generar Descripción' },
  admin_dashboard: { en: 'Command Center', es: 'Centro de Mando' },
  sales_overview: { en: 'Live Sales Data', es: 'Ventas en Vivo' },
  secure_badge: { en: '256-bit SSL Encrypted', es: 'Encriptación SSL 256-bit' },
  teams: { en: 'Teams', es: 'Equipos' },
  order_history: { en: 'Order History', es: 'Historial de Pedidos' },
  shipping_address: { en: 'Shipping Address', es: 'Dirección de Envío' },
  payment_details: { en: 'Payment Method', es: 'Método de Pago' },
  place_order: { en: 'Place Order', es: 'Realizar Pedido' },
  login_required: { en: 'Please login to continue', es: 'Por favor inicia sesión para continuar' },
  login_desc: { en: 'Access your orders and faster checkout.', es: 'Accede a tus pedidos y pago rápido.' },
  status_processing: { en: 'Processing', es: 'Procesando' },
  status_shipped: { en: 'Shipped', es: 'Enviado' },
  status_delivered: { en: 'Delivered', es: 'Entregado' },
  status_cancelled: { en: 'Cancelled', es: 'Cancelado' },
  brand_size_guide: { en: 'Brand Size Guide', es: 'Guía de Tallas por Marca' },
  select_brand: { en: 'Sizing varies by brand', es: 'Las tallas varían por marca' },
  inventory: { en: 'Inventory', es: 'Inventario' },
  site_settings: { en: 'Website Settings', es: 'Configuración Sitio' },
  stock: { en: 'Stock', es: 'Existencias' },
  actions: { en: 'Actions', es: 'Acciones' },
  edit: { en: 'Edit', es: 'Editar' },
  delete: { en: 'Delete', es: 'Borrar' },
  add_product: { en: 'Add Product', es: 'Agregar Producto' },
  dark_mode: { en: 'Dark Mode', es: 'Modo Oscuro' },
  light_mode: { en: 'Light Mode', es: 'Modo Claro' }
};
