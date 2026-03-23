import { Pencil, Utensils, TrendingUp, Check, X, Star, MessageSquare, FileText, Layout, HandCoins, Rocket, Info } from 'lucide-react';
import phoneImage from './public/phone.jpeg';
import burgerThumb from './public/mortys_burger.png';
import chickenThumb from './public/pollito_con_papas.png';
import chifaThumb from './public/chifa_sam_sem.png';

const BENEFITS = [
  { id: 1, icon: Pencil, title: 'EDICIÓN EN TIEMPO REAL', description: 'Cambia precios, platos o stock al instante desde cualquier dispositivo sin reimprimir nada.' },
  { id: 2, icon: Utensils, title: 'FOTOS FOTORREALISTAS', description: 'Presentaciones de alta calidad que despiertan el apetito y elevan la percepción de valor.' },
  { id: 3, icon: TrendingUp, title: 'MAYOR TICKET PROMEDIO', description: 'Sugerencias inteligentes y diseño editorial que impulsan ventas adicionales hasta en un 30%.' },
];

const SHOWCASE_ITEMS = [
  { id: 1, title: "Morty's Burger", plan: 'Plan Premium', demoUrl: 'https://mortys-burguer.pages.dev/', image: burgerThumb },
  { id: 2, title: 'Pollería "Pollito con Papas"', plan: 'Plan Estándar', demoUrl: 'https://pollito-con-papas.pages.dev/', image: chickenThumb },
  { id: 3, title: 'Chifa Sam Sem', plan: 'Plan Básico', demoUrl: 'https://samsem.pages.dev/', image: chifaThumb },
];

const PRICING_PLANS = [
  {
    id: 1,
    name: 'Básico',
    price: 'S/ 100',
    suffix: 'pago único',
    includes: [
      'Diseño básico según categoría del restaurante',
      'Imágenes profesionales por categoría',
      'Código QR',
    ],
    excludes: [
      'Edición de platos',
      'Fotos a cada plato',
      'Pedidos directos a WhatsApp',
      'Diseño profesional',
    ],
    isPopular: false,
    buttonText: 'ELEGIR PLAN',
  },
  {
    id: 2,
    name: 'Estándar',
    price: 'S/ 209',
    suffix: 'pago único',
    includes: [
      'Diseño básico según categoría del restaurante',
      'Imágenes profesionales por categoría',
      'Edición de platos',
      'Código QR',
      'Pedidos directos a WhatsApp',
      'Diseño digital en PDF A4 para impresión',
    ],
    excludes: [
      'Fotos a cada plato',
      'Diseño profesional personalizado',
    ],
    isPopular: true,
    buttonText: 'OBTENER AHORA',
  },
  {
    id: 3,
    name: 'Premium',
    price: 'S/ 300',
    suffix: 'pago único',
    includes: [
      'Diseño profesional personalizado',
      'Imágenes profesionales por plato',
      'Edición de platos',
      'Código QR',
      'Pedidos directos a WhatsApp',
      'Secciones custom',
      'Diseño digital en PDF A4 para impresión',
    ],
    excludes: [],
    isPopular: false,
    buttonText: 'ELEGIR PLAN',
  },
];

export default function App() {
  return (
    <div className="bg-background text-on-surface min-h-screen font-body">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md px-6 py-4 flex items-center justify-center">
        <span className="font-headline font-bold text-lg tracking-tight">Tyma Solutions</span>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-screen-xl mx-auto flex flex-col items-center text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Aumenta tus Ventas y <br className="hidden md:block" /> <span className="text-primary">Moderniza tu Carta Hoy.</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mb-10 leading-relaxed">
            Convierte tu menú físico en una experiencia digital irresistible para tus clientes.
          </p>
          <a href="https://mortys-burguer.pages.dev/" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-on-primary font-headline font-bold py-4 px-8 rounded-sm shadow-xl hover:bg-primary-container transition-colors tracking-wide mb-16 cursor-pointer">
            VER DEMO PREMIUM EN VIVO
          </a>

          {/* Smartphone Mockup */}
          <div className="relative w-full max-w-md mx-auto aspect-[9/16] bg-surface-container rounded-[2rem] p-3 shadow-2xl border-4 border-surface-container-highest">
            <div className="w-full h-full bg-surface-container-lowest rounded-[1.5rem] overflow-hidden relative">
              <img 
                alt="Phone Screenshot" 
                className="w-full h-full object-cover" 
                src={phoneImage}
              />
            </div>
          </div>
        </div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -z-10" />
      </header>

      {/* Beneficios Section */}
      <section className="py-24 px-6 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="font-headline text-3xl font-bold mb-16 text-center">Por qué elegir un Menú Digital Premium</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BENEFITS.map((benefit) => (
              <div key={benefit.id} className="bg-surface-container p-8 rounded-lg border-t-2 border-primary/20">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <benefit.icon className="text-primary w-6 h-6" />
                </div>
                <h3 className="font-headline text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vitrina Section */}
      <section className="py-24 px-6">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="font-headline text-3xl font-bold mb-16">Mira cómo podemos hacer lucir tu restaurante</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SHOWCASE_ITEMS.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-lg aspect-[4/5] shadow-xl">
                <img 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={item.image}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <span className="inline-block w-fit bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase mb-3 shadow-lg">
                    {item.plan}
                  </span>
                  <h4 className="font-headline text-2xl font-bold mb-3 text-white leading-tight">
                    {item.title}
                  </h4>
                  <a 
                    href={item.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full text-center border border-white/40 text-white px-6 py-3 rounded-sm font-headline font-bold text-xs tracking-widest hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-sm"
                  >
                    PROBAR DEMO
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="font-headline text-3xl font-bold mb-16 text-center">Comparativa de Planes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.id} className={`${plan.isPopular ? 'glass-card metallic-sheen p-10 border-2 border-primary relative transform md:scale-110 z-10' : 'bg-surface p-8 border border-outline-variant/10'} rounded-lg`}>
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase">MÁS PEDIDO</div>
                )}
                <h3 className={`font-headline ${plan.isPopular ? 'text-xl font-extrabold text-primary' : 'text-lg font-bold opacity-70'} mb-2`}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`${plan.isPopular ? 'text-4xl' : 'text-3xl'} font-headline font-extrabold`}>{plan.price}</span>
                  <span className="text-on-surface-variant text-sm">{plan.suffix}</span>
                </div>
                <ul className={`space-y-3 mb-4 text-sm ${plan.isPopular ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                  {plan.includes.map((feature, i) => (
                    <li key={`inc-${i}`} className="flex items-start gap-2">
                      {plan.isPopular ? <Star className="text-primary w-5 h-5 fill-current flex-shrink-0 mt-0.5" /> : <Check className="text-primary w-4 h-4 flex-shrink-0 mt-0.5" />}
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {plan.excludes.length > 0 && (
                  <ul className="space-y-3 mb-8 text-sm text-on-surface-variant/50">
                    {plan.excludes.map((feature, i) => (
                      <li key={`exc-${i}`} className="flex items-start gap-2">
                        <X className="text-red-400/70 w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span className="line-through">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {plan.excludes.length === 0 && <div className="mb-8" />}
                <a 
                  href={`https://wa.me/51948099076?text=${encodeURIComponent(`¡Hola! Quisiera más información sobre el ${plan.name} de S/ ${plan.price.split(' ')[1]}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full block text-center py-3 rounded-sm font-headline font-bold text-sm tracking-wider cursor-pointer transition-colors ${plan.isPopular ? 'bg-primary text-on-primary shadow-lg shadow-primary/20 hover:bg-primary-container' : 'border border-outline-variant text-on-surface hover:bg-surface-container'}`}
                >
                  {plan.buttonText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo Trabajamos Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="font-headline text-3xl font-bold mb-4 text-center">Cómo Trabajamos</h2>
          <p className="text-on-surface-variant text-center max-w-2xl mx-auto mb-16">
            Un proceso transparente y sin riesgos para digitalizar tu negocio.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Horizontal line for desktop steps */}
            <div className="hidden md:block absolute top-[2.5rem] left-[12%] w-[76%] h-0 border-t-2 border-dashed border-primary/30 z-0"></div>

            {[
              { id: 1, icon: FileText, title: '1. Tu Información', desc: 'Confirmas el plan y nos envías tu carta física o la lista de categorías y platos.' },
              { id: 2, icon: Layout, title: '2. Maqueta Inicial', desc: 'Elaboramos una maqueta preliminar de tu menú digital para que aprecies nuestro diseño sin compromiso.' },
              { id: 3, icon: HandCoins, title: '3. Inicio (30%)', desc: 'Si el diseño es de tu agrado, solicitamos un abono del 30% como adelanto para proceder con el desarrollo.' },
              { id: 4, icon: Rocket, title: '4. Entrega (70%)', desc: 'Al finalizar, te entregamos tu menú digital al 100% y nos realizas el abono del 70% restante.' }
            ].map((step) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-surface-container shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-outline-variant/10 flex items-center justify-center mb-6 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                  <step.icon className="w-8 h-8 text-primary relative z-10 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-headline text-lg font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed px-2">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Terms & Conditions */}
          <div className="mt-20 max-w-3xl mx-auto border border-outline-variant/30 bg-surface-container-lowest rounded-xl p-6 md:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-md transition-all hover:shadow-lg">
            <div className="bg-primary/10 p-4 rounded-full flex-shrink-0 mt-1">
              <Info className="w-6 h-6 text-primary" />
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-headline font-bold text-lg mb-2">Términos Adicionales para Redes Sociales</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Si no cuentas con perfiles oficiales en redes sociales para tu negocio, nosotros nos encargamos de crear y configurar todos tus accesos desde cero. Al finalizar, te entregamos el control total por un <strong className="text-primary font-bold bg-primary/10 px-1 py-0.5 rounded">costo adicional de S/ 20</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-5xl font-bold mb-10">¿Listo para llevar tu menú al siguiente nivel?</h2>
          <p className="text-on-surface-variant mb-12">Estamos aquí para ayudarte a transformar la experiencia de tus comensales y optimizar tu rentabilidad.</p>
          <a className="inline-flex items-center gap-4 bg-secondary-container text-secondary-fixed px-10 py-5 rounded-full font-headline font-extrabold text-lg shadow-2xl hover:brightness-110 transition-all cursor-pointer" href="https://wa.me/51948099076" target="_blank" rel="noopener noreferrer">
            <MessageSquare className="w-6 h-6 fill-current" />
            SOLICITAR MI MENÚ POR WHATSAPP
          </a>
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-gradient-to-t from-primary/5 to-transparent -z-10" />
      </section>



      {/* Footer */}
      <footer className="bg-surface-container-lowest py-16 px-6 border-t border-outline-variant/5">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <p className="font-headline font-bold text-xl mb-2 text-primary">Tyma Solutions</p>
            <p className="text-xs text-on-surface-variant">© 2024 Tyma Solutions. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="text-sm font-label text-on-surface-variant hover:text-primary transition-colors" href="#">Benefits</a>
            <a className="text-sm font-label text-on-surface-variant hover:text-primary transition-colors" href="#">Design</a>
            <a className="text-sm font-label text-on-surface-variant hover:text-primary transition-colors" href="#">Pricing</a>
            <a className="text-sm font-label text-on-surface-variant hover:text-primary transition-colors" href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
