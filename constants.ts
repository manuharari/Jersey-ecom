

import { Product, Category, Confederation, Translation, TeamData, Brand, ProductInventory } from './types';

export const GROUPS_LIST = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

// Groups based on specific user request
export const TEAMS_DB: TeamData[] = [
  // GROUP A
  { name: 'Mexico', confederation: Confederation.CONCACAF, status: 'Host', group: 'A', flagUrl: 'https://flagcdn.com/w320/mx.png' },
  { name: 'South Africa', confederation: Confederation.CAF, status: 'Qualified', group: 'A', flagUrl: 'https://flagcdn.com/w320/za.png' },
  { name: 'South Korea', confederation: Confederation.AFC, status: 'Qualified', group: 'A', flagUrl: 'https://flagcdn.com/w320/kr.png' },
  { name: 'UEFA Path D Winner', confederation: Confederation.UEFA, status: 'Playoff', group: 'A', flagUrl: 'https://flagcdn.com/w320/eu.png' },

  // GROUP B
  { name: 'Canada', confederation: Confederation.CONCACAF, status: 'Host', group: 'B', flagUrl: 'https://flagcdn.com/w320/ca.png' },
  { name: 'UEFA Path A Winner', confederation: Confederation.UEFA, status: 'Playoff', group: 'B', flagUrl: 'https://flagcdn.com/w320/eu.png' },
  { name: 'Qatar', confederation: Confederation.AFC, status: 'Qualified', group: 'B', flagUrl: 'https://flagcdn.com/w320/qa.png' },
  { name: 'Switzerland', confederation: Confederation.UEFA, status: 'Qualified', group: 'B', flagUrl: 'https://flagcdn.com/w320/ch.png' },

  // GROUP C
  { name: 'Brazil', confederation: Confederation.CONMEBOL, status: 'Qualified', group: 'C', flagUrl: 'https://flagcdn.com/w320/br.png' },
  { name: 'Morocco', confederation: Confederation.CAF, status: 'Qualified', group: 'C', flagUrl: 'https://flagcdn.com/w320/ma.png' },
  { name: 'Haiti', confederation: Confederation.CONCACAF, status: 'Qualified', group: 'C', flagUrl: 'https://flagcdn.com/w320/ht.png' },
  { name: 'Scotland', confederation: Confederation.UEFA, status: 'Qualified', group: 'C', flagUrl: 'https://flagcdn.com/w320/gb-sct.png' },

  // GROUP D
  { name: 'United States', confederation: Confederation.CONCACAF, status: 'Host', group: 'D', flagUrl: 'https://flagcdn.com/w320/us.png' },
  { name: 'Paraguay', confederation: Confederation.CONMEBOL, status: 'Qualified', group: 'D', flagUrl: 'https://flagcdn.com/w320/py.png' },
  { name: 'Australia', confederation: Confederation.AFC, status: 'Qualified', group: 'D', flagUrl: 'https://flagcdn.com/w320/au.png' },
  { name: 'UEFA Path C Winner', confederation: Confederation.UEFA, status: 'Playoff', group: 'D', flagUrl: 'https://flagcdn.com/w320/eu.png' },

  // GROUP E
  { name: 'Germany', confederation: Confederation.UEFA, status: 'Qualified', group: 'E', flagUrl: 'https://flagcdn.com/w320/de.png' },
  { name: 'Curaçao', confederation: Confederation.CONCACAF, status: 'Qualified', group: 'E', flagUrl: 'https://flagcdn.com/w320/cw.png' },
  { name: 'Ivory Coast', confederation: Confederation.CAF, status: 'Qualified', group: 'E', flagUrl: 'https://flagcdn.com/w320/ci.png' },
  { name: 'Ecuador', confederation: Confederation.CONMEBOL, status: 'Qualified', group: 'E', flagUrl: 'https://flagcdn.com/w320/ec.png' },

  // GROUP F
  { name: 'Netherlands', confederation: Confederation.UEFA, status: 'Qualified', group: 'F', flagUrl: 'https://flagcdn.com/w320/nl.png' },
  { name: 'Japan', confederation: Confederation.AFC, status: 'Qualified', group: 'F', flagUrl: 'https://flagcdn.com/w320/jp.png' },
  { name: 'UEFA Path B Winner', confederation: Confederation.UEFA, status: 'Playoff', group: 'F', flagUrl: 'https://flagcdn.com/w320/eu.png' },
  { name: 'Tunisia', confederation: Confederation.CAF, status: 'Qualified', group: 'F', flagUrl: 'https://flagcdn.com/w320/tn.png' },

  // GROUP G
  { name: 'Belgium', confederation: Confederation.UEFA, status: 'Qualified', group: 'G', flagUrl: 'https://flagcdn.com/w320/be.png' },
  { name: 'Egypt', confederation: Confederation.CAF, status: 'Qualified', group: 'G', flagUrl: 'https://flagcdn.com/w320/eg.png' },
  { name: 'Iran', confederation: Confederation.AFC, status: 'Qualified', group: 'G', flagUrl: 'https://flagcdn.com/w320/ir.png' },
  { name: 'New Zealand', confederation: Confederation.OFC, status: 'Qualified', group: 'G', flagUrl: 'https://flagcdn.com/w320/nz.png' },

  // GROUP H
  { name: 'Spain', confederation: Confederation.UEFA, status: 'Qualified', group: 'H', flagUrl: 'https://flagcdn.com/w320/es.png' },
  { name: 'Cape Verde', confederation: Confederation.CAF, status: 'Qualified', group: 'H', flagUrl: 'https://flagcdn.com/w320/cv.png' },
  { name: 'Saudi Arabia', confederation: Confederation.AFC, status: 'Qualified', group: 'H', flagUrl: 'https://flagcdn.com/w320/sa.png' },
  { name: 'Uruguay', confederation: Confederation.CONMEBOL, status: 'Qualified', group: 'H', flagUrl: 'https://flagcdn.com/w320/uy.png' },

  // GROUP I
  { name: 'France', confederation: Confederation.UEFA, status: 'Qualified', group: 'I', flagUrl: 'https://flagcdn.com/w320/fr.png' },
  { name: 'Senegal', confederation: Confederation.CAF, status: 'Qualified', group: 'I', flagUrl: 'https://flagcdn.com/w320/sn.png' },
  { name: 'IC Path 2 Winner', confederation: Confederation.TBD, status: 'Playoff', group: 'I', flagUrl: 'https://flagcdn.com/w320/un.png' },
  { name: 'Norway', confederation: Confederation.UEFA, status: 'Qualified', group: 'I', flagUrl: 'https://flagcdn.com/w320/no.png' },

  // GROUP J
  { name: 'Argentina', confederation: Confederation.CONMEBOL, status: 'Qualified', group: 'J', flagUrl: 'https://flagcdn.com/w320/ar.png' },
  { name: 'Algeria', confederation: Confederation.CAF, status: 'Qualified', group: 'J', flagUrl: 'https://flagcdn.com/w320/dz.png' },
  { name: 'Austria', confederation: Confederation.UEFA, status: 'Qualified', group: 'J', flagUrl: 'https://flagcdn.com/w320/at.png' },
  { name: 'Jordan', confederation: Confederation.AFC, status: 'Qualified', group: 'J', flagUrl: 'https://flagcdn.com/w320/jo.png' },

  // GROUP K
  { name: 'Portugal', confederation: Confederation.UEFA, status: 'Qualified', group: 'K', flagUrl: 'https://flagcdn.com/w320/pt.png' },
  { name: 'IC Path 1 Winner', confederation: Confederation.TBD, status: 'Playoff', group: 'K', flagUrl: 'https://flagcdn.com/w320/un.png' },
  { name: 'Uzbekistan', confederation: Confederation.AFC, status: 'Qualified', group: 'K', flagUrl: 'https://flagcdn.com/w320/uz.png' },
  { name: 'Colombia', confederation: Confederation.CONMEBOL, status: 'Qualified', group: 'K', flagUrl: 'https://flagcdn.com/w320/co.png' },

  // GROUP L
  { name: 'England', confederation: Confederation.UEFA, status: 'Qualified', group: 'L', flagUrl: 'https://flagcdn.com/w320/gb-eng.png' },
  { name: 'Croatia', confederation: Confederation.UEFA, status: 'Qualified', group: 'L', flagUrl: 'https://flagcdn.com/w320/hr.png' },
  { name: 'Ghana', confederation: Confederation.CAF, status: 'Qualified', group: 'L', flagUrl: 'https://flagcdn.com/w320/gh.png' },
  { name: 'Panama', confederation: Confederation.CONCACAF, status: 'Qualified', group: 'L', flagUrl: 'https://flagcdn.com/w320/pa.png' },
];

const defaultInventory: ProductInventory = {
  home: { 'XS': 5, 'S': 15, 'M': 25, 'L': 25, 'XL': 15, 'XXL': 5 },
  away: { 'XS': 3, 'S': 10, 'M': 15, 'L': 15, 'XL': 10, 'XXL': 3 }
};

const accessoriesInventory: ProductInventory = {
  home: { 'ONESIZE': 100 },
  away: { 'ONESIZE': 50 }
};

// --- Color Map for Dynamic Jersey Generation ---
const TEAM_COLORS: Record<string, { primary: string, text: string }> = {
  'Mexico': { primary: '006847', text: 'white' }, // Green
  'United States': { primary: '002868', text: 'white' }, // Navy
  'Canada': { primary: 'C5281C', text: 'white' }, // Red
  'Brazil': { primary: 'FFDC02', text: 'black' }, // Yellow
  'Argentina': { primary: '75AADB', text: 'white' }, // Sky Blue
  'France': { primary: '002395', text: 'white' }, // Blue
  'Germany': { primary: 'FFFFFF', text: 'black' }, // White
  'Spain': { primary: 'AA151B', text: 'white' }, // Red
  'England': { primary: 'FFFFFF', text: '000040' }, // White
  'Portugal': { primary: 'E42518', text: 'white' }, // Red
  'Netherlands': { primary: 'F36C21', text: 'white' }, // Orange
  'Japan': { primary: '000555', text: 'white' }, // Blue
  'South Korea': { primary: 'EC0F47', text: 'white' }, // Red
  'Uruguay': { primary: '5BA4D4', text: 'white' }, // Light Blue
  'Croatia': { primary: 'FF0000', text: 'white' }, // Red/White Checker (simulated red)
  'Belgium': { primary: 'E30613', text: 'white' }, // Red
  'Saudi Arabia': { primary: '006C35', text: 'white' }, // Green
  'Switzerland': { primary: 'FF0000', text: 'white' }, // Red
  'Morocco': { primary: 'C1272D', text: 'white' }, // Red
  'Senegal': { primary: 'FFFFFF', text: '00853F' }, // White
  'Ecuador': { primary: 'FFCE00', text: 'blue' }, // Yellow
  'Qatar': { primary: '8A1538', text: 'white' }, // Maroon
  'Australia': { primary: 'FFCD00', text: '006629' }, // Gold
  'Iran': { primary: 'FFFFFF', text: 'DA0000' }, // White
  'South Africa': { primary: 'FFB81C', text: '007749' }, // Yellow
  'Colombia': { primary: 'FCD116', text: '003893' }, // Yellow
};

// Helper to generate IDs and Images
const getTeamId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '-');

// Function to get distinct jersey images using placeholders based on team colors
const getJerseyImg = (teamName: string, type: 'Home' | 'Away') => {
  const colors = TEAM_COLORS[teamName] || { primary: '333333', text: 'ffffff' };
  
  // Home Kit: Primary Color background
  if (type === 'Home') {
    // If Primary is White (like Germany/England), handle contrast
    const bg = colors.primary;
    const txt = bg.toLowerCase() === 'ffffff' ? '333333' : 'ffffff';
    // Use placehold.co which allows text and colors
    // Format: https://placehold.co/{width}x{height}/{background}/{text_color}?text={text}
    return `https://placehold.co/600x600/${bg}/${txt}?text=${encodeURIComponent(teamName + '\n2026 Home')}`;
  } 
  
  // Away Kit: Usually White or Secondary (We'll default to a Dark Blue or White contrast)
  else {
    const bg = 'f0f0f0';
    const txt = '333333';
    return `https://placehold.co/600x600/${bg}/${txt}?text=${encodeURIComponent(teamName + '\n2026 Away')}`;
  }
};

const getBallImg = () => `https://placehold.co/600x600/ffffff/000000?text=Azteca+2026+Official+Ball`;

// Manual override for key featured teams to ensure they have specific "flavors"
const FEATURED_TEAMS = ['Mexico', 'Argentina', 'United States', 'Brazil', 'France', 'Spain', 'Germany', 'England'];

export const PRODUCTS: Product[] = [
  // 1. The Official Match Ball
  {
    id: 'azteca-ball',
    name: 'Azteca 2026 Official Ball',
    price: 3500,
    category: Category.ACCESSORIES,
    image: getBallImg(),
    variants: { home: getBallImg(), away: '' },
    inventory: { ...accessoriesInventory },
    team: 'Equipment',
    description: 'The premium match ball of the finals. High precision flight technology.',
    featured: true,
    brand: Brand.ADIDAS
  },

  // 2. Generate Products for ALL Teams in DB
  ...TEAMS_DB.map(t => {
    const isPlaceholder = t.name.includes('Winner') || t.name.includes('Path');
    const id = getTeamId(t.name);
    
    // Determine Brand based on confederation or random for variety
    let brand = Brand.ADIDAS;
    if (['United States', 'Brazil', 'France', 'England', 'Canada', 'Netherlands', 'Portugal'].includes(t.name)) brand = Brand.NIKE;
    else if (['Mexico', 'Argentina', 'Spain', 'Germany', 'Colombia', 'Japan'].includes(t.name)) brand = Brand.ADIDAS;
    else if (['Uruguay', 'Switzerland', 'Morocco', 'Ghana'].includes(t.name)) brand = Brand.PUMA;
    else if (isPlaceholder) brand = Brand.GENERIC;

    // Custom descriptions for big teams
    let desc = `Official 2026 Jersey for ${t.name}. Engineered for performance on the world stage.`;
    if (t.name === 'Mexico') desc = 'El Tricolor returns home. Iconic green design with Aztec patterns.';
    if (t.name === 'Argentina') desc = 'Defending the crown. Three stars in gold celebrating the World Champions.';
    if (t.name === 'United States') desc = 'The Stars and Stripes. Modern Patriot edition for the host nation.';
    if (t.name === 'Brazil') desc = 'The Samba Kings. Vibrant yellow with dynamic green accents.';
    if (isPlaceholder) desc = 'Placeholder jersey for the eventual qualified nation from this path.';

    return {
      id: id,
      name: `${t.name} 2026 Jersey`,
      price: isPlaceholder ? 1499 : 1799,
      category: Category.MEN,
      image: getJerseyImg(t.name, 'Home'),
      variants: { 
        home: getJerseyImg(t.name, 'Home'), 
        away: getJerseyImg(t.name, 'Away') 
      },
      inventory: { ...defaultInventory },
      confederation: t.confederation,
      team: t.name,
      description: desc,
      brand: brand,
      featured: FEATURED_TEAMS.includes(t.name),
      bestSeller: ['Mexico', 'Argentina', 'United States', 'Brazil'].includes(t.name)
    };
  })
];

export const CAROUSEL_IMAGES = [
  {
    id: 'slide-0',
    url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1920&auto=format&fit=crop', // Grand Stadium (Azteca vibe)
    title: { en: 'The World Is Coming', es: 'El Mundo Viene' },
    subtitle: { en: 'The Passion Returns Home', es: 'La Pasión Regresa a Casa' }
  },
  {
    id: 'slide-1',
    url: 'https://images.unsplash.com/photo-1516733968668-dbdce39c4651?q=80&w=1920&auto=format&fit=crop', // Lifestyle/Premium Jersey Vibe
    title: { en: 'Premium Collection', es: 'Colección Premium' },
    subtitle: { en: 'Support your nation in style', es: 'Apoya a tu nación con estilo' }
  },
  {
    id: 'slide-2',
    url: 'https://images.unsplash.com/photo-1552318965-56d8e4c14ca7?q=80&w=1920&auto=format&fit=crop', // Clear Ball on Pitch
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
