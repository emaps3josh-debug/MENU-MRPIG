import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, Plus, Minus, X, Info, Clock, MapPin, ChevronRight, Utensils, CheckCircle2, ChevronLeft, Sparkles, Beer, Package, TicketPercent, Instagram, Facebook, MessageCircle, Pencil, Calendar, Trophy, Flame } from 'lucide-react';

// --- CONSTANTES Y DATOS ---
const BRAND_COLORS = {
  primary: '#ec4899',
  secondary: '#be185d',
  dark: '#111827',
  neon: 'rgba(236, 72, 153, 0.6)'
};

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/mrpig.cochinita',
  facebook: 'https://www.facebook.com/share/18zXizQGdz/',
  whatsapp: 'https://wa.me/527773248638'
};

const IMAGES = {
  logo: '/assets/logo.webp',
  tacos: '/assets/tacos.webp',
  tacosGratinados: '/assets/tacos-gratinados.webp',
  panuchos: '/assets/panuchos.webp',
  torta: '/assets/torta.webp',
  tortaEspecial: '/assets/torta-especial.webp',
  costra: '/assets/costra.webp',
  chilaquiles: '/assets/chilaquiles.webp',
  nachos: '/assets/nachos.webp',
  promoCervezas: '/assets/promo-cervezas.webp',
  promoCocteles: '/assets/promo-cocteles.webp',
  promoMundialista300: '/assets/promo-mundialista-300.webp',
  promoMundialista350: '/assets/promo-mundialista-350.webp',
};

const MENU_DATA = [
  {
    id: 'promociones', 
    title: 'Promociones', 
    icon: <TicketPercent size={28}/>,
    color: 'bg-purple-100 text-purple-600',
    isPromoSection: true,
    subcategories: [
      {
        name: '⚽ Promociones Mundialistas',
        subtitle: 'Disponibles únicamente durante el mes de junio.',
        isTemporal: true,
        items: [
          { 
            id: 'wm1', 
            name: 'Lleva el sabor a la cancha de tu casa', 
            cartName: 'Promoción Mundialista 1 Kilo de Cochinita para Llevar',
            price: 300, 
            img: IMAGES.promoMundialista300,
            desc: 'Incluye 1 Kilo de Cochinita para llevar, salsas y cebolla. Ideal para ver partidos en casa, reuniones familiares o con amigos. \n\n📅 Vigencia: Del 1 al 30 de junio.', 
            isNeon: true,
            isWorldCup: true
          },
          { 
            id: 'wm2', 
            name: 'Cochinita para cada antojo', 
            cartName: 'Promoción Mundialista 1 Kilo de Cochinita en Sucursal',
            price: 350, 
            img: IMAGES.promoMundialista350,
            desc: 'Incluye 1 Kilo de Cochinita, medio kilo de tortillas, salsas y cebolla encurtida. Para consumir en sucursal. \n\n📅 Vigencia: Del 1 al 30 de junio.', 
            isNeon: true,
            isWorldCup: true
          }
        ]
      },
      {
        name: '¡Aprovecha nuestras promos!',
        items: [
          { id: 'pr1', name: 'Promo Cervecera (Nacionales)', price: 75, img: IMAGES.promoCervezas, desc: '2 Cervezas Nacionales a elegir. (Indica cuáles en observaciones)', isNeon: true },
          { id: 'pr2', name: 'Promo Cervecera (Importadas)', price: 85, img: IMAGES.promoCervezas, desc: '2 Cervezas Importadas a elegir. (Indica cuáles en observaciones)', isNeon: true },
          { id: 'pr3', name: 'Promo Coctelera (1 Litro)', price: 290, img: IMAGES.promoCocteles, desc: '2 Cocteles de 1 litro a elegir. (Indica cuáles en observaciones)', isNeon: true }
        ]
      }
    ]
  },
  {
    id: 'comida', 
    title: 'Comida', 
    icon: <Utensils size={28}/>,
    color: 'bg-orange-100 text-orange-600',
    subcategories: [
      {
        name: 'Tacos',
        items: [
          { id: 't1', name: 'Taco de Cochinita', price: 25, img: IMAGES.tacos, desc: 'Tradicional taco de cochinita.' },
          { id: 't2', name: 'Orden de 4 Tacos', price: 90, img: IMAGES.tacos, desc: 'Ideal para el antojo.' },
          { id: 't3', name: '4 Tacos Gratinados', price: 125, img: IMAGES.tacosGratinados, desc: 'Con delicioso queso mozzarella fundido.' }
        ]
      },
      {
        name: 'Panuchos',
        items: [
          { id: 'p1', name: 'Panucho', price: 30, img: IMAGES.panuchos, desc: 'Clásico panucho yucateco.' },
          { id: 'p2', name: 'Orden de 4 Panuchos', price: 110, img: IMAGES.panuchos, desc: 'Cuatro crujientes panuchos.' }
        ]
      },
      {
        name: 'Tortas',
        items: [
          { id: 'to1', name: 'Torta', price: 80, img: IMAGES.torta, desc: 'Torta bien servida de nuestra cochinita.' },
          { id: 'to2', name: 'Torta Especial', price: 110, img: IMAGES.tortaEspecial, desc: 'Con deliciosa costra de queso mozzarella.' }
        ]
      },
      {
        name: 'Especiales',
        items: [
          { id: 'e1', name: 'Costra', price: 130, img: IMAGES.costra, desc: '2 tortillas de harina, cochinita y costra de queso mozzarella.' },
          { id: 'e2', name: 'Chilaquiles', price: 120, img: IMAGES.chilaquiles, desc: 'Chilaquiles verdes tradicionales con cochinita.' }
        ]
      },
      {
        name: 'Nachos (Consumo en sucursal)',
        items: [
          { id: 'n1', name: 'Nachos', price: 350, img: IMAGES.nachos, desc: 'Totopos, frijoles, crema, cochinita y queso mozzarella gratinado. (Solo sucursal)' }
        ]
      }
    ]
  },
  {
    id: 'bebidas', 
    title: 'Bebidas', 
    icon: <Beer size={28}/>,
    color: 'bg-blue-100 text-blue-600',
    subcategories: [
      {
        name: 'Cervezas Nacionales',
        items: [
          { id: 'b1', name: 'XX Lager', price: 45 }, { id: 'b2', name: 'XX Ámbar', price: 45 },
          { id: 'b3', name: 'Tecate Light', price: 45 }, { id: 'b4', name: 'Indio', price: 45 }
        ]
      },
      {
        name: 'Cervezas Importadas',
        items: [
          { id: 'b5', name: 'Bohemia', price: 50 }, { id: 'b6', name: 'Miller High Life', price: 50 },
          { id: 'b7', name: 'Michelob Ultra', price: 50 }
        ]
      },
      {
        name: 'Coctelería 1 Litro',
        items: [
          { id: 'co1', name: 'Mojito', price: 170 }, { id: 'co2', name: 'Mojito Frutos Rojos', price: 170 },
          { id: 'co3', name: 'Mojito Maracuyá', price: 170 }, { id: 'co4', name: 'Cantarito', price: 170 },
          { id: 'co5', name: 'Paloma', price: 170 }, { id: 'co6', name: 'Mezcalita Guayaba Rosa', price: 170 },
          { id: 'co7', name: 'Mezcalita Mango', price: 170 }, { id: 'co8', name: 'Cuba Libre', price: 170 },
          { id: 'co9', name: 'Whisky Soda', price: 170 }
        ]
      },
      {
        name: 'Sin Alcohol',
        items: [
          { id: 'sa1', name: 'Refresco 600 ml', price: 40 }, { id: 'sa2', name: 'Boing', price: 35 },
          { id: 'sa3', name: 'Limonada', price: 40 }, { id: 'sa4', name: 'Naranjada', price: 40 },
          { id: 'sa5', name: 'Clamato Preparado', price: 50 }, { id: 'sa6', name: 'Rusa', price: 40 },
          { id: 'sa7', name: 'Café Americano', price: 40 }, { id: 'sa8', name: 'Cappuccino', price: 45 }
        ]
      }
    ]
  },
  {
    id: 'llevar', 
    title: 'Para Llevar', 
    icon: <Package size={28}/>,
    color: 'bg-green-100 text-green-600',
    subcategories: [
      {
        name: 'Cochinita',
        items: [
          { id: 'c1', name: 'Cochinita para compartir', price: 0, hasSize: true, options: [{ name: 'Medio kilo', price: 250 }, { name: 'Kilo', price: 450 }], desc: 'Incluye tortilla, cebolla morada con habanero y salsas.' }
        ]
      },
      {
        name: 'Nachos para llevar',
        items: [
          { id: 'n2', name: 'Nachos para Llevar', price: 0, img: IMAGES.nachos, hasSize: true, options: [{ name: 'Medio kilo', price: 200 }, { name: 'Kilo', price: 400 }], desc: 'Incluye cebolla morada con habanero y dos salsas.' }
        ]
      },
      {
        name: 'Charolas Familiares',
        items: [
          { id: 'ch1', name: 'Charola de 10 Tacos', price: 230, img: IMAGES.tacos, hasCheeseOption: true, cheesePrice: 50, desc: 'Perfecta para compartir.' },
          { id: 'ch2', name: 'Charola de 20 Tacos', price: 460, img: IMAGES.tacos, hasCheeseOption: true, cheesePrice: 100, desc: 'Para el hambre grande.' },
          { id: 'ch3', name: 'Charola de 10 Panuchos', price: 280, img: IMAGES.panuchos, desc: 'Crujientes y deliciosos.' },
          { id: 'ch4', name: 'Charola de 15 Panuchos', price: 420, img: IMAGES.panuchos, desc: 'Ideal para reuniones.' }
        ]
      }
    ]
  }
];

// Extracción para "Lo más pedido"
const POPULAR_ITEMS = [
  MENU_DATA[1].subcategories[0].items.find(i => i.id === 't1'), // Taco
  MENU_DATA[1].subcategories[2].items.find(i => i.id === 'to2'), // Torta Esp
  MENU_DATA[1].subcategories[3].items.find(i => i.id === 'e2'), // Chilaquiles
  MENU_DATA[0].subcategories[1].items.find(i => i.id === 'pr1'), // Promo Cervecera
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [activeProduct, setActiveProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // --- LÓGICA DE CARRITO ---
  const addToCart = (item) => {
    setCart([...cart, { ...item, cartId: Date.now() }]);
    setActiveProduct(null);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.finalPrice, 0), [cart]);

  const scrollToCategory = (id) => {
    const element = document.getElementById(id);
    if(element) {
      const headerOffset = 100; // Header fijo ajustado
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // --- LÓGICA DE HORARIOS ---
  useEffect(() => {
    const checkStoreStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      const min = now.getMinutes();
      const time = hour + min / 60;

      let currentlyOpen = false;
      if (day >= 1 && day <= 3) currentlyOpen = time >= 12.5 && time < 19.5;
      else if (day >= 4 && day <= 6) currentlyOpen = time >= 12.5 && time < 23.0;
      else if (day === 0) currentlyOpen = time >= 9.0 && time < 16.0;

      setIsOpen(currentlyOpen);
    };

    checkStoreStatus();
    const interval = setInterval(checkStoreStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-36">
      
      {/* ESTILOS GLOBALES (Ocultar scrollbars y marquesina) */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 25s linear infinite;
        }
      `}} />

      {/* BARRA DE URGENCIA */}
      <div className="bg-yellow-400 text-yellow-900 text-[13px] sm:text-sm font-black py-2 overflow-hidden whitespace-nowrap sticky top-0 z-50 shadow-sm border-b border-yellow-500/30">
         <div className="animate-marquee">
            ⚽ PROMOCIONES MUNDIALISTAS DISPONIBLES HASTA EL 30 DE JUNIO ⚽ LLEVA EL SABOR A LA CANCHA DE TU CASA ⚽
         </div>
      </div>

      {/* HEADER FIJO */}
      <header className="sticky top-[36px] z-40 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="flex items-center justify-between px-4 py-2 max-w-4xl mx-auto relative h-16">
          
          {/* Redes Sociales a la izquierda */}
          <div className="flex items-center gap-3">
             <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-pink-600 transition p-1"><Instagram size={22}/></a>
             <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-blue-600 transition p-1"><Facebook size={22}/></a>
          </div>

          {/* Logo Centrado Transparente */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <img src={IMAGES.logo} alt="Mr. Pig Cochinita" className="w-16 h-16 object-contain bg-transparent drop-shadow-md cursor-pointer hover:scale-105 transition-transform" />
          </div>

          {/* User Placeholder Derecha (Para mantener balance) */}
          <div className="w-[60px]"></div>
        </div>
      </header>

      {/* HERO SECTION CON CARRUSEL */}
      <section className="bg-white pt-6 pb-2 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              La auténtica cochinita<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-pink-600">de Cuernavaca</span>
            </h2>
            <p className="text-gray-500 text-sm mt-2 font-medium">Pide fácil, rápido y sin complicaciones</p>
          </div>

          {/* CARRUSEL DE IMÁGENES */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-4 hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {[IMAGES.tacos, IMAGES.chilaquiles, IMAGES.costra, IMAGES.torta].map((img, idx) => (
              <div key={idx} className="w-64 h-40 sm:w-72 sm:h-48 rounded-2xl snap-center shrink-0 overflow-hidden shadow-md relative">
                <img src={img} alt="Platillo" className="w-full h-full object-cover" loading={idx === 0 ? 'eager' : 'lazy'} decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORÍAS TIPO APP (ICONOS GRANDES) */}
      <nav className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-4 gap-3 sm:gap-6">
          {MENU_DATA.map(cat => (
            <button 
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className="flex flex-col items-center gap-2 group"
            >
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-[1.2rem] flex items-center justify-center shadow-sm group-hover:scale-105 transition-all ${cat.color}`}>
                {cat.icon}
              </div>
              <span className="text-[11px] sm:text-sm font-bold text-gray-700 text-center uppercase tracking-wide">{cat.title}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* SECCIÓN DE HORARIOS (NEÓN) */}
      <section className="max-w-4xl mx-auto px-4 mb-8">
        <div className="bg-gray-900 rounded-3xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.15)] relative overflow-hidden">
           <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-500 rounded-full mix-blend-screen filter blur-[70px] opacity-20"></div>
           <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500 rounded-full mix-blend-screen filter blur-[70px] opacity-20"></div>
           
           <div className="flex flex-col items-center relative z-10 text-center mb-6">
             <div className={`mb-4 px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest flex items-center gap-2 border ${isOpen ? 'bg-green-500/10 text-green-400 border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]' : 'bg-red-500/10 text-red-400 border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]'}`}>
               <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></span>
               {isOpen ? 'Abierto ahora' : 'Cerrado actualmente'}
             </div>
             <h3 className="text-xl sm:text-2xl font-black text-white flex items-center justify-center gap-2">
               <Clock className="text-pink-500" size={24}/> Horarios de Atención
             </h3>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
             <div className="bg-white/5 backdrop-blur-sm border border-pink-500/30 rounded-xl p-4 text-center">
                <div className="text-white font-bold text-xs mb-1">Lun a Mié</div>
                <div className="text-pink-400 font-black text-sm">12:30 PM - 7:30 PM</div>
             </div>
             <div className="bg-white/5 backdrop-blur-sm border border-blue-400/30 rounded-xl p-4 text-center">
                <div className="text-white font-bold text-xs mb-1">Jue a Sáb</div>
                <div className="text-blue-400 font-black text-sm">12:30 PM - 11:00 PM</div>
             </div>
             <div className="bg-white/5 backdrop-blur-sm border border-yellow-400/30 rounded-xl p-4 text-center">
                <div className="text-white font-bold text-xs mb-1">Domingo</div>
                <div className="text-yellow-400 font-black text-sm">9:00 AM - 4:00 PM</div>
             </div>
           </div>
        </div>
      </section>

      {/* LO MÁS PEDIDO (NUEVA SECCIÓN) */}
      <section className="max-w-4xl mx-auto px-4 mb-10">
        <h3 className="text-2xl font-black text-gray-900 flex items-center gap-2 mb-4">
          <Flame className="text-orange-500" size={28}/> Lo más pedido
        </h3>
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
           {POPULAR_ITEMS.map((product, idx) => (
             <div key={idx} className="w-[280px] shrink-0 snap-center">
                <ProductCard product={product} onAdd={() => setActiveProduct(product)} isPromo={product.isNeon} compact={true} />
             </div>
           ))}
        </div>
      </section>

      {/* CONTENIDO DEL MENÚ */}
      <main className="max-w-4xl mx-auto px-4 py-4 space-y-12">
        {MENU_DATA.map(macroCategory => (
          <section key={macroCategory.id} id={macroCategory.id} className="scroll-mt-32">
            <div className="flex items-center gap-3 mb-6 pb-2 border-b-2 border-gray-100">
               <span className={`text-2xl p-2 rounded-xl ${macroCategory.color}`}>{macroCategory.icon}</span>
               <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
                 {macroCategory.title}
               </h3>
            </div>
            
            <div className="space-y-10">
              {macroCategory.subcategories.map((sub, idx) => {
                if (sub.isTemporal) {
                  const currentMonth = new Date().getMonth();
                  if (currentMonth !== 5) return null; // Solo junio
                }
                return (
                  <div key={idx}>
                    {sub.name && (
                      <div className="mb-4">
                        <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2 pl-1 border-l-4 border-pink-500 rounded-sm">
                          {sub.name}
                        </h4>
                        {sub.subtitle && (
                          <p className="text-sm text-gray-500 mt-1 pl-2">{sub.subtitle}</p>
                        )}
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {sub.items.map(product => (
                        <ProductCard key={product.id} product={product} onAdd={() => setActiveProduct(product)} isPromo={product.isNeon} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 mt-8">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <img src={IMAGES.logo} alt="Logo" className="w-24 h-24 opacity-80 mb-6 drop-shadow-lg filter grayscale" />
          
          <h5 className="text-white font-bold text-xl mb-4 tracking-widest">MR. PIG COCHINITA</h5>
          
          <p className="flex items-center gap-2 mb-2 justify-center text-sm"><MapPin size={16}/> Blvd. Gustavo Díaz Ordaz 107, Acapantzingo</p>
          <p className="flex items-center gap-2 mb-8 justify-center text-sm"><Info size={16}/> Cuernavaca, Morelos</p>
          
          <p className="text-xs font-medium">© {new Date().getFullYear()} Mr. Pig Cochinita.<br/>Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* BOTÓN WHATSAPP FLOTANTE DISCRETO (Oculto si el carrito o checkout están abiertos) */}
      {!isCartOpen && !isCheckoutOpen && (
        <a 
          href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent('Hola, me gustaría solicitar información sobre Mr. Pig Cochinita.')}`} 
          target="_blank" 
          rel="noreferrer"
          className={`fixed right-3 sm:right-6 z-30 bg-[#25D366] text-white p-3 rounded-full shadow-[0_4px_15px_rgba(37,211,102,0.4)] opacity-80 hover:opacity-100 hover:scale-110 transition-all flex items-center justify-center ${cart.length > 0 ? 'bottom-[100px] sm:bottom-[110px]' : 'bottom-6'}`}
        >
          <MessageCircle size={24} />
        </a>
      )}

      {/* CARRITO VISIBLE TIPO UBER EATS (Bottom Fijo) */}
      {cart.length > 0 && !isCartOpen && !isCheckoutOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 p-3 sm:p-4 pb-safe flex justify-center shadow-[0_-10px_20px_rgba(0,0,0,0.05)] animate-in slide-in-from-bottom">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full max-w-md bg-pink-500 text-white rounded-xl py-3.5 px-5 flex items-center justify-between font-bold shadow-lg shadow-pink-500/20 active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="bg-pink-700 text-white w-7 h-7 flex items-center justify-center rounded-full text-sm">
                {cart.length}
              </div>
              <span className="text-base font-bold">Ver pedido</span>
            </div>
            <span className="text-lg font-black">${cartTotal}</span>
          </button>
        </div>
      )}

      {/* MODALES */}
      {activeProduct && <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} onAdd={addToCart} />}
      {isCartOpen && <CartSidebar cart={cart} total={cartTotal} isOpen={isOpen} onClose={() => setIsCartOpen(false)} onRemove={removeFromCart} onProceed={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }} />}
      {isCheckoutOpen && <CheckoutModal cart={cart} total={cartTotal} isOpen={isOpen} onClose={() => setIsCheckoutOpen(false)} onBack={() => { setIsCheckoutOpen(false); setIsCartOpen(true); }} />}
    </div>
  );
}

// ==========================================
// COMPONENTES SECUNDARIOS
// ==========================================

function ProductCard({ product, onAdd, isPromo, compact }) {
  if (product.isWorldCup) {
    return (
      <div className={`bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl p-[2px] shadow-sm hover:shadow-md transition-all flex flex-col group ${compact ? 'h-full' : 'h-full'}`}>
        <div className="flex flex-col flex-grow relative z-10 bg-gray-900 rounded-[14px] h-full overflow-hidden">
          {product.img && (
            <div className={`${compact ? 'h-52' : 'h-72'} w-full bg-black`}>
              <img src={product.img} alt={product.name} className="w-full h-full object-contain" loading="lazy" decoding="async" />
            </div>
          )}
          <div className="p-4 flex flex-col flex-grow relative">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-30 transition-opacity">
            <Trophy size={48} className="text-yellow-500" />
          </div>
          <h4 className="font-bold text-lg text-white leading-tight flex items-start gap-1 mb-2">⚽ {product.name}</h4>
          <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-2 block">
            ${product.price}
          </span>
          <p className="text-gray-400 text-xs mb-4 flex-grow whitespace-pre-wrap leading-relaxed line-clamp-3">{product.desc}</p>
          <button onClick={onAdd} className="w-full bg-yellow-500 text-gray-900 font-black py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-400 transition text-sm">
            <Plus size={16} /> AGREGAR
          </button>
          </div>
        </div>
      </div>
    );
  }

  if (isPromo) {
    return (
      <div className={`bg-gray-900 rounded-2xl p-[2px] shadow-sm hover:shadow-md transition-all flex flex-col border border-pink-500/30 group ${compact ? 'h-full' : 'h-full'}`}>
        <div className="flex flex-col flex-grow relative z-10 bg-gray-900 rounded-[14px] h-full overflow-hidden">
          {product.img && (
            <div className={`${compact ? 'h-52' : 'h-72'} w-full bg-black`}>
              <img src={product.img} alt={product.name} className="w-full h-full object-contain" loading="lazy" decoding="async" />
            </div>
          )}
          <div className="p-4 flex flex-col flex-grow relative">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-30 transition-opacity">
            <Sparkles size={40} className="text-pink-500" />
          </div>
          <h4 className="font-bold text-lg text-white leading-tight mb-2 pr-6">{product.name}</h4>
          <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-600 mb-2 block">
            ${product.price}
          </span>
          <p className="text-gray-400 text-xs mb-4 flex-grow leading-relaxed line-clamp-3">{product.desc}</p>
          <button onClick={onAdd} className="w-full bg-pink-500 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-pink-400 transition text-sm">
            <Plus size={16} /> AGREGAR
          </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all flex flex-col h-full group">
      {product.img ? (
        <div className={`${compact ? 'h-32' : 'h-40'} w-full bg-gray-100 overflow-hidden relative`}>
          <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
        </div>
      ) : null}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-bold text-[16px] text-gray-900 leading-tight pr-2">{product.name}</h4>
          {product.price > 0 && <span className="font-black text-pink-600 whitespace-nowrap">${product.price}</span>}
        </div>
        {product.desc && <p className="text-gray-500 text-xs mb-4 line-clamp-2 leading-snug">{product.desc}</p>}
        <div className="mt-auto pt-2">
          <button onClick={onAdd} className="w-full bg-gray-50 text-pink-600 font-bold py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-pink-50 transition border border-pink-100 text-sm">
            AGREGAR
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState('');
  const [selectedSize, setSelectedSize] = useState(product.options ? product.options[0] : null);
  const [wantsCheese, setWantsCheese] = useState(false);

  const calculatePrice = () => {
    let base = product.price || 0;
    if (selectedSize) base = selectedSize.price;
    if (wantsCheese && product.cheesePrice) base += product.cheesePrice;
    return base * qty;
  };

  const finalPrice = calculatePrice();

  const handleAdd = () => {
    let itemName = product.cartName || product.name;
    let details = [];
    if (selectedSize) itemName += ` (${selectedSize.name})`;
    if (wantsCheese) details.push('Con queso gratinado');

    onAdd({
      productId: product.id,
      name: itemName,
      qty: qty,
      unitPrice: finalPrice / qty,
      finalPrice: finalPrice,
      notes: notes,
      details: details,
      isPromo: product.isNeon,
      isWorldCup: product.isWorldCup
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm sm:p-4 animate-in fade-in">
      <div className={`w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl max-h-[90vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom sm:zoom-in-95 overflow-hidden ${product.isWorldCup ? 'border-2 border-yellow-500' : product.isNeon ? 'border-2 border-pink-500' : ''}`}>
        <div className="relative bg-gray-50">
          {product.img ? (
            <img
              src={product.img}
              alt={product.name}
              className={`w-full ${product.isNeon ? 'h-80 object-contain bg-black' : 'h-48 object-cover'}`}
              loading="eager"
              decoding="async"
            />
          ) : (
            <div className={`w-full h-28 ${product.isWorldCup ? 'bg-gray-900' : product.isNeon ? 'bg-gray-900' : 'bg-gradient-to-r from-pink-400 to-pink-600'}`}>
               {product.isWorldCup && <div className="absolute inset-0 flex items-center justify-center opacity-20"><Trophy size={56} className="text-yellow-500"/></div>}
               {product.isNeon && !product.isWorldCup && <div className="absolute inset-0 flex items-center justify-center opacity-20"><Sparkles size={56} className="text-pink-500"/></div>}
            </div>
          )}
          <button onClick={onClose} className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-800 shadow-md hover:bg-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h2 className={`text-2xl font-black leading-tight pr-4 ${product.isWorldCup ? 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-600' : product.isNeon ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600' : 'text-gray-900'}`}>
              {product.isWorldCup && '⚽ '} {product.name}
            </h2>
            {product.price > 0 && !product.hasSize && <span className={`text-xl font-bold ${product.isWorldCup ? 'text-yellow-600' : 'text-pink-600'}`}>${product.price}</span>}
          </div>
          {product.desc && <p className="text-gray-600 mb-6 text-sm whitespace-pre-wrap">{product.desc}</p>}

          {product.hasSize && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-1"><ChevronRight size={16} className="text-pink-500"/> Selecciona el tamaño</h3>
              <div className="space-y-2">
                {product.options.map(opt => (
                  <label key={opt.name} className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition ${selectedSize?.name === opt.name ? 'border-pink-500 bg-pink-50 ring-1 ring-pink-500' : 'border-gray-200 hover:border-pink-300'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedSize?.name === opt.name ? 'border-pink-500' : 'border-gray-300'}`}>
                        {selectedSize?.name === opt.name && <div className="w-2 h-2 bg-pink-500 rounded-full"></div>}
                      </div>
                      <span className="font-bold text-gray-800">{opt.name}</span>
                    </div>
                    <span className="font-bold text-gray-500">+${opt.price}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {product.hasCheeseOption && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-1"><ChevronRight size={16} className="text-pink-500"/> Extras</h3>
              <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition ${wantsCheese ? 'border-pink-500 bg-pink-50 ring-1 ring-pink-500' : 'border-gray-200 hover:border-pink-300'}`}>
                <div className="flex items-center gap-3">
                   <div className={`w-5 h-5 rounded border flex items-center justify-center ${wantsCheese ? 'border-pink-500 bg-pink-500' : 'border-gray-300'}`}>
                      {wantsCheese && <CheckCircle2 size={16} className="text-white" />}
                   </div>
                  <span className="font-bold text-gray-800">Agregar queso gratinado</span>
                </div>
                <span className="font-bold text-gray-500">+${product.cheesePrice}</span>
              </label>
            </div>
          )}

          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-1">
              <ChevronRight size={16} className={product.isWorldCup ? 'text-yellow-500' : 'text-pink-500'}/> {product.isNeon ? 'Especifica tus bebidas' : 'Observaciones'}
            </h3>
            <textarea 
              placeholder={product.isNeon ? "Ej. 1 XX Lager y 1 Indio..." : "Ej. Sin cebolla, más salsa..."}
              value={notes} onChange={(e) => setNotes(e.target.value)}
              className={`w-full border border-gray-300 rounded-xl p-3 text-gray-800 focus:outline-none focus:ring-1 resize-none h-20 bg-gray-50 text-sm ${product.isWorldCup ? 'focus:border-yellow-500 focus:ring-yellow-500' : 'focus:border-pink-500 focus:ring-pink-500'}`}
            />
          </div>

          <div className="flex items-center justify-center gap-5 py-2">
            <button onClick={() => qty > 1 && setQty(qty - 1)} disabled={qty <= 1} className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition text-gray-700 disabled:opacity-30"><Minus size={20} /></button>
            <span className="text-3xl font-black w-10 text-center text-gray-900">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition text-gray-700"><Plus size={20} /></button>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-white">
          <button onClick={handleAdd} className={`w-full text-white rounded-xl py-4 font-black text-lg flex items-center justify-between px-6 transition shadow-lg ${product.isWorldCup ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 shadow-yellow-500/40 text-gray-900 hover:from-yellow-400 hover:to-yellow-500' : product.isNeon ? 'bg-gradient-to-r from-pink-600 to-purple-600 shadow-pink-500/40' : 'bg-pink-500 hover:bg-pink-600 shadow-pink-500/30'}`}>
            <span className={product.isWorldCup ? 'text-gray-900' : ''}>Agregar {qty}</span>
            <span className={product.isWorldCup ? 'text-gray-900' : ''}>${finalPrice}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function CartSidebar({ cart, total, isOpen, onClose, onRemove, onProceed }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-gray-50 w-full sm:w-[420px] h-full flex flex-col shadow-2xl animate-in slide-in-from-right">
        <div className="flex items-center justify-between p-5 border-b border-gray-200 bg-white">
          <h2 className="text-xl font-black text-gray-900 flex items-center gap-2"><ShoppingCart size={22} className="text-pink-500" /> Tu Pedido</h2>
          <button onClick={onClose} className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"><X size={20} /></button>
        </div>

        {!isOpen && (
          <div className="mx-4 mt-4 bg-orange-100 border border-orange-200 text-orange-800 p-3 rounded-xl text-xs font-bold flex items-start gap-2 shadow-sm">
            <Info className="shrink-0 mt-0.5 text-orange-600" size={16}/>
            <p>El negocio está cerrado actualmente. Tu pedido será atendido durante nuestro siguiente horario de servicio.</p>
          </div>
        )}

        <div className="flex-grow overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <Package size={64} className="opacity-20" />
              <p className="text-lg font-medium">Tu carrito está vacío</p>
              <button onClick={onClose} className="text-pink-500 font-bold px-6 py-2 rounded-full border border-pink-200 bg-pink-50">Explorar Menú</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.cartId} className={`bg-white p-4 rounded-2xl shadow-sm border relative ${item.isWorldCup ? 'border-yellow-400 bg-yellow-50/30' : item.isPromo ? 'border-pink-300' : 'border-gray-100'}`}>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-gray-900 pr-8 text-[15px]">
                    <span className={`font-black mr-1 ${item.isWorldCup ? 'text-yellow-600' : 'text-pink-500'}`}>{item.qty}x</span>
                    {item.name}
                  </h4>
                  <span className="font-black text-gray-800">${item.finalPrice}</span>
                </div>
                {item.details && item.details.length > 0 && (
                  <ul className="text-xs text-gray-500 mt-1 space-y-0.5 font-medium">{item.details.map((d, i) => <li key={i}>• {d}</li>)}</ul>
                )}
                {item.notes && (
                  <p className="text-[11px] text-gray-600 bg-gray-50 border border-gray-100 p-2 rounded-lg mt-2 italic flex gap-1">
                    <span className={`font-bold ${item.isWorldCup ? 'text-yellow-600' : 'text-pink-500'}`}>Nota:</span> {item.notes}
                  </p>
                )}
                <button onClick={() => onRemove(item.cartId)} className="absolute top-4 right-3 text-gray-300 hover:text-red-500 transition bg-transparent"><X size={18} /></button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-200 pb-safe shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-end mb-4 px-1">
              <span className="text-gray-500 font-bold text-sm">Total a pagar</span>
              <span className="text-3xl font-black text-gray-900 leading-none">${total}</span>
            </div>
            <button onClick={onProceed} className="w-full bg-pink-500 text-white font-black py-3.5 rounded-xl hover:bg-pink-600 transition shadow-lg shadow-pink-500/30 flex justify-center items-center gap-2">
              Continuar con el pago <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CheckoutModal({ cart, total, isOpen, onClose, onBack }) {
  const [step, setStep] = useState(1);
  const [messagePreview, setMessagePreview] = useState('');
  const [isEditingMessage, setIsEditingMessage] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    serviceType: 'Recoger en sucursal',
    time: '',
    generalNotes: ''
  });

  const WHATSAPP_NUMBER = "527773248638";

  const buildInitialMessage = () => {
    let msg = `Hola, quiero realizar el siguiente pedido:\n━━━━━━━━━━━━━━\n`;
    msg += `Nombre: ${formData.name}\n`;
    msg += `Tipo de servicio: ${formData.serviceType}\n`;
    if (formData.time) msg += `Hora aprox: ${formData.time}\n`;
    
    msg += `\nPedido:\n`;
    const itemsText = cart.map(item => {
      let text = `• ${item.qty} ${item.name}`;
      if (item.details && item.details.length > 0) text += ` (${item.details.join(', ')})`;
      return text;
    }).join(' ');
    msg += `${itemsText}\n`;

    let allNotes = [];
    if (formData.generalNotes) allNotes.push(formData.generalNotes);
    cart.forEach(item => {
      if (item.notes) allNotes.push(item.notes);
    });

    if (allNotes.length > 0) {
      msg += `\nObservaciones: ${allNotes.join(' • ')}\n`;
    }

    msg += `\nTotal: $${total}\n`;
    msg += `━━━━━━━━━━━━━━\nGracias.`;
    return msg;
  };

  const handleProceedToPreview = () => {
    if (!formData.name.trim()) {
      alert("Por favor, ingresa tu nombre para continuar.");
      return;
    }
    setMessagePreview(buildInitialMessage());
    setIsEditingMessage(false);
    setStep(2);
  };

  const handleSendOrder = () => {
    const encodedMessage = encodeURIComponent(messagePreview);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm sm:p-4 animate-in fade-in">
      <div className="bg-white w-full sm:max-w-md h-[90vh] sm:h-auto sm:max-h-[90vh] sm:rounded-3xl flex flex-col shadow-2xl animate-in slide-in-from-bottom">
        
        <div className="p-4 border-b border-gray-100 flex items-center gap-3 bg-white sm:rounded-t-3xl">
          <button 
            onClick={() => step === 1 ? onBack() : setStep(1)} 
            className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 text-gray-700"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-black flex-grow text-center pr-10 text-gray-900">
            {step === 1 ? 'Datos del Pedido' : 'Confirmar Mensaje'}
          </h2>
        </div>

        {!isOpen && step === 1 && (
          <div className="mx-6 mt-4 bg-orange-100 border border-orange-200 text-orange-800 p-3 rounded-xl text-xs font-bold flex items-start gap-2 shadow-sm">
            <Info className="shrink-0 mt-0.5 text-orange-600" size={16}/>
            <p>Aún estamos cerrados. Puedes enviar tu pedido y lo prepararemos en nuestro siguiente horario de apertura.</p>
          </div>
        )}

        {step === 1 && (
          <>
            <div className="p-6 overflow-y-auto flex-grow bg-gray-50 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">¿A nombre de quién hacemos el pedido? <span className="text-pink-500">*</span></label>
                <input 
                  type="text" 
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border-2 border-gray-200 rounded-xl p-3.5 text-gray-800 focus:outline-none focus:border-pink-500 bg-white font-medium"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">¿Cómo prefieres tu pedido?</label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setFormData({...formData, serviceType: 'Recoger en sucursal'})}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition ${formData.serviceType === 'Recoger en sucursal' ? 'border-pink-500 bg-pink-50 text-pink-600' : 'border-gray-200 bg-white text-gray-500'}`}
                  >
                    <Package size={24} />
                    <span className="font-bold text-sm">Para Llevar</span>
                  </button>
                  <button 
                    onClick={() => setFormData({...formData, serviceType: 'Consumir en sucursal'})}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition ${formData.serviceType === 'Consumir en sucursal' ? 'border-pink-500 bg-pink-50 text-pink-600' : 'border-gray-200 bg-white text-gray-500'}`}
                  >
                    <Utensils size={24} />
                    <span className="font-bold text-sm">Comer Aquí</span>
                  </button>
                </div>
              </div>

              <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-1">
                    <Clock size={16} className="text-pink-500"/> Hora aproximada <span className="text-gray-400 font-normal">(Opcional)</span>
                 </label>
                 <input 
                    type="time" 
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full border-2 border-gray-200 rounded-xl p-3.5 text-gray-800 focus:outline-none focus:border-pink-500 bg-white"
                 />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Comentarios extra</label>
                <textarea 
                  placeholder="Ej. Llevo billete de $500..."
                  value={formData.generalNotes}
                  onChange={(e) => setFormData({...formData, generalNotes: e.target.value})}
                  className="w-full border-2 border-gray-200 rounded-xl p-3.5 text-gray-800 focus:outline-none focus:border-pink-500 bg-white resize-none h-20 text-sm"
                />
              </div>
            </div>

            <div className="p-4 bg-white border-t border-gray-100 pb-safe sm:rounded-b-3xl">
               <button 
                onClick={handleProceedToPreview}
                className="w-full bg-pink-500 text-white rounded-xl py-4 font-black text-lg flex items-center justify-center gap-2 hover:bg-pink-600 transition shadow-lg shadow-pink-500/30"
              >
                FINALIZAR PEDIDO <ChevronRight size={20} />
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="p-6 overflow-y-auto flex-grow bg-gray-50 space-y-4">
              <div className="flex justify-between items-center bg-pink-50 p-3 rounded-lg border border-pink-100">
                 <p className="text-sm text-pink-700 font-medium">Revisa tu pedido antes de enviarlo.</p>
                 <button 
                   onClick={() => setIsEditingMessage(!isEditingMessage)} 
                   className="text-pink-600 font-bold text-sm flex items-center gap-1 bg-white px-3 py-1.5 rounded-md shadow-sm border border-pink-200 hover:bg-pink-50"
                 >
                   <Pencil size={14}/> {isEditingMessage ? 'Guardar' : 'Editar mensaje'}
                 </button>
              </div>

              {isEditingMessage ? (
                <textarea 
                  value={messagePreview}
                  onChange={(e) => setMessagePreview(e.target.value)}
                  className="w-full h-72 border-2 border-pink-400 rounded-xl p-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500 bg-white font-mono text-sm resize-none"
                />
              ) : (
                <div className="w-full border border-gray-200 rounded-xl p-4 bg-white text-gray-700 font-mono text-sm whitespace-pre-wrap leading-relaxed shadow-sm">
                  {messagePreview}
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t border-gray-100 pb-safe sm:rounded-b-3xl flex flex-col gap-3">
              <button 
                onClick={handleSendOrder}
                className="w-full bg-[#25D366] text-white rounded-xl py-4 font-black text-lg flex items-center justify-center gap-3 hover:bg-[#20bd5a] transition shadow-lg shadow-green-500/30"
              >
                <MessageCircle size={24}/> Enviar por WhatsApp
              </button>
              <button 
                onClick={() => setStep(1)}
                className="w-full text-gray-500 font-bold py-2 hover:text-gray-700 transition flex justify-center items-center gap-1 text-sm"
              >
                ← Regresar al pedido
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
