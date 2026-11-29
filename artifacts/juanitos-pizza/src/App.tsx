import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, MapPin, Menu as MenuIcon, Phone, X } from 'lucide-react';
import { business, whatsappOrderLink } from './business';
import { OrderForm } from "@/components/OrderForm";

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nuestro menú', href: '#menu' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Horarios', href: '#horarios' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
];

function getLocalClock() {
  const date = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: business.timezone,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  return {
    day: parts.find((part) => part.type === 'weekday')?.value ?? '',
    minuteOfDay: Number(parts.find((part) => part.type === 'hour')?.value ?? 0) * 60 +
      Number(parts.find((part) => part.type === 'minute')?.value ?? 0),
  };
}

const weekdayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const mapsQuery = `${business.coordinates.latitude},${business.coordinates.longitude}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.address)}&destination_place_id=&travelmode=driving`;
const mapUrl = `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [clock, setClock] = useState(getLocalClock);
  const visibleMenuItems = business.menuCategories.flatMap((category) =>
    category.id === selectedCategory || selectedCategory === 'all'
      ? category.products.map((product) => ({ ...product, categoryName: category.name }))
      : [],
  );
  const dayIndex = weekdayOrder.indexOf(clock.day);
  const todayHours = business.hours[dayIndex];
  const nowIsOpen = Boolean(todayHours?.open && todayHours.close &&
    clock.minuteOfDay >= Number(todayHours.open.slice(0, 2)) * 60 + Number(todayHours.open.slice(3)) &&
    clock.minuteOfDay < Number(todayHours.close.slice(0, 2)) * 60 + Number(todayHours.close.slice(3)));

  useEffect(() => {
    const interval = window.setInterval(() => setClock(getLocalClock()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="grain min-h-screen overflow-hidden bg-background text-foreground">
      <header className="site-header" data-testid="header-main">
        <a href="#inicio" className="brand" aria-label="Juanito's Pizza, inicio" data-testid="link-brand">
          <span className="brand-mark">J<span>.</span></span>
          <span className="brand-name">Juanito's <b>Pizza</b></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navItems.map((item) => <a key={item.href} href={item.href} data-testid={`link-nav-${item.href.slice(1)}`}>{item.label}</a>)}
        </nav>
        <a className="header-order" href={whatsappOrderLink()} target="_blank" rel="noreferrer" data-testid="link-header-order">
          Pedir por WhatsApp <ArrowUpRight size={16} />
        </a>
        <button className="mobile-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen((value) => !value)} data-testid="button-mobile-menu">
          {menuOpen ? <X /> : <MenuIcon />}
        </button>
      </header>

      {menuOpen && <div className="mobile-menu-backdrop" onClick={closeMenu} />}
      <nav className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} id="mobile-nav" aria-label="Navegación móvil" aria-hidden={!menuOpen}>
        <div className="mobile-nav-top"><span>Explora</span><button aria-label="Cerrar menú" onClick={closeMenu} data-testid="button-mobile-close"><X size={20} /></button></div>
        {navItems.map((item, index) => <a key={item.href} href={item.href} onClick={closeMenu} data-testid={`link-mobile-${item.href.slice(1)}`}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={16} /></a>)}
        <a className="mobile-order" href={whatsappOrderLink()} target="_blank" rel="noreferrer" onClick={closeMenu}>Haz tu pedido <ArrowRight size={17} /></a>
      </nav>

      <main>
        <section className="hero" id="inicio" data-testid="section-inicio">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="eyebrow-dot" /> UNA BUENA PIZZA, CERCA DE TI</p>
            <h1 className="font-display">El sabor que<br />siempre <em>se antoja</em></h1>
            <p className="hero-description">Disfruta deliciosas pizzas y comparte momentos inolvidables con Juanito's Pizza</p>
            <div className="hero-actions">
              <a className="button-primary" href={whatsappOrderLink()} target="_blank" rel="noreferrer" data-testid="link-hero-whatsapp">Pide por WhatsApp <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#ubicacion" data-testid="link-hero-location">Ver ubicación <ArrowDown size={16} /></a>
            </div>
            <div className="hero-location"><MapPin size={15} /><span>Lomas del Sur, Jalisco</span><span className="location-rule" /></div>
          </div>
          <div className="hero-art">
            <div className="hero-image-wrap"><img src="/images/pizza-hero.jpg" alt="Pizza recién horneada con queso, tomate y albahaca en Juanito's Pizza" width="1024" height="1024" fetchPriority="high" data-testid="img-hero-pizza" /></div>
            <div className="hero-stamp" aria-hidden="true"><span>HECHA PARA</span><b>COMPARTIR</b><i>DESDE LOMAS DEL SUR</i></div>
            <div className="hero-caption"><span>Una mesa, una pizza, buenos momentos.</span><span>01 — 04</span></div>
          </div>
          <a href="#menu" className="hero-scroll" aria-label="Desplazarse al menú"><span>BAJA Y DESCUBRE</span><ArrowDown size={14} /></a>
        </section>

        <section className="menu-section section-pad" id="menu" data-testid="section-menu">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="eyebrow-dot" /> ALGO RICO TE ESPERA</p><h2 className="font-display">Nuestro <em>menú</em></h2></div>
            <p className="section-intro">Elige tu próxima favorita.<br />Escríbenos y te compartimos el menú.</p>
          </div>
          <div className="menu-filters" role="group" aria-label="Filtrar menú por categoría" data-testid="menu-category-filters">
            <button type="button" className={selectedCategory === 'all' ? 'is-selected' : ''} aria-pressed={selectedCategory === 'all'} onClick={() => setSelectedCategory('all')} data-testid="button-category-all">Todas</button>
            {business.menuCategories.map((category) => <button type="button" key={category.id} className={selectedCategory === category.id ? 'is-selected' : ''} aria-pressed={selectedCategory === category.id} onClick={() => setSelectedCategory(category.id)} data-testid={`button-${category.id}`}>{category.name}</button>)}
          </div>
          <div className="menu-grid">
            {visibleMenuItems.map((item, index) => <article className={`menu-card menu-card-${index + 1}`} key={item.id} data-testid={`card-menu-${item.id}`}>
              <div className="menu-photo">
                <img
                  src={item.image || "/images/pizza-menu.jpg"}
                  alt={`${item.name} - ${item.description}`}
                  width="1024"
                  height="1024"
                  loading="lazy"
                  data-testid={`img-menu-${item.id}`}
                />
                <span className="menu-number">0{index + 1}</span>
              </div>
              <div className="menu-card-info">
                <div><span className="menu-category-label">{item.categoryName}</span><h3 data-testid={`text-menu-name-${item.id}`}>{item.name}</h3><p data-testid={`text-menu-description-${item.id}`}>{item.description}</p></div>
                <span className="price-placeholder" data-testid={`text-menu-price-${item.id}`}>{item.price}</span>
              </div>
              <a href={whatsappOrderLink(`¡Hola! Quiero conocer el menú de Juanito's Pizza.`)} target="_blank" rel="noreferrer" className="menu-order" data-testid={`link-order-${item.id}`}>Consultar por WhatsApp <ArrowUpRight size={15} /></a>
            </article>)}
          </div>
          <div className="menu-note"><span className="note-line" />Los nombres, descripciones y precios se actualizan con nuestro menú vigente.<a href={whatsappOrderLink()} target="_blank" rel="noreferrer" data-testid="link-menu-request">Pídenos el menú <ArrowRight size={15} /></a></div>
        </section>

        <section className="about-section" id="nosotros" data-testid="section-nosotros">
          <div className="about-photo"><img src="/images/pizza-dough.jpg" alt="Manos preparando masa fresca para pizza en la cocina" width="1024" height="1024" loading="lazy" data-testid="img-about-dough" /><span className="photo-label">HECHO CON CARIÑO, EN CASA</span></div>
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> UN SABOR QUE NOS REÚNE</p>
            <h2 className="font-display">Bienvenido a<br />Juanito's <em>Pizza</em></h2>
            <p>En Juanito's Pizza nos encanta compartir el sabor de una buena pizza. Somos el lugar ideal para disfrutar algo delicioso y compartir buenos momentos. ¡Te esperamos!</p>
            <a className="text-link" href="#ubicacion" data-testid="link-about-location">Ven a visitarnos <ArrowRight size={16} /></a>
            <div className="about-signature"><span>Con cariño,</span><b>Juanito's Pizza</b></div>
          </div>
          <div className="about-side-note">HECHO PARA COMPARTIR <span>—</span> LOMAS DEL SUR</div>
        </section>

        <section className="hours-section section-pad" id="horarios" data-testid="section-horarios">
          <div className="hours-heading"><p className="eyebrow"><span className="eyebrow-dot" /> PLANEA TU ANTOJO</p><h2 className="font-display">Aquí te <em>esperamos</em></h2><p>Consulta nuestros horarios de atención y pasa por algo rico.</p></div>
          <div className="hours-board">
            <div className={`open-status ${nowIsOpen ? 'is-open' : 'is-closed'}`} data-testid="status-open-now">
              <span className="status-light" /><strong>{nowIsOpen ? 'Abierto ahora' : 'Cerrado ahora'}</strong>
              <span className="status-today">{todayHours?.open ? `${todayHours.open} – ${todayHours.close}` : 'Hoy descansamos'}</span>
            </div>
            <div className="hours-list">{business.hours.map((hours, index) => <div className={`hours-row ${index === dayIndex ? 'is-today' : ''}`} key={hours.day} data-testid={`row-hours-${index + 1}`}>
              <span className="hours-day">{hours.day}{index === dayIndex && <i>HOY</i>}</span>
              <span className="hours-time">{hours.open ? `${hours.open} – ${hours.close}` : 'Cerrado'}</span>
            </div>)}</div>
            <div className="hours-footnote"><Clock3 size={15} /> Horario local · Lomas del Sur, Jalisco</div>
          </div>
        </section>

        <section className="location-section section-pad" id="ubicacion" data-testid="section-ubicacion">
          <div className="location-heading"><div><p className="eyebrow"><span className="eyebrow-dot" /> NOS VEMOS EN LOMAS</p><h2 className="font-display">Estamos <em>aquí</em></h2></div><a className="location-direction" href={directionsUrl} target="_blank" rel="noreferrer" data-testid="link-directions">Cómo llegar <ArrowUpRight size={17} /></a></div>
          <div className="location-layout">
            <div className="map-frame"><iframe title="Mapa de Juanito's Pizza en Lomas del Sur, Jalisco" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen data-testid="map-juanitos" /><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`} target="_blank" rel="noreferrer" className="map-open" data-testid="link-open-map">Abrir en Google Maps <ArrowUpRight size={14} /></a></div>
            <div className="address-card"><span className="address-index">01 / ENCUÉNTRANOS</span><MapPin className="address-pin" size={22} /><h3>Juanito's Pizza</h3><address data-testid="text-business-address">{business.address}</address><a href={directionsUrl} target="_blank" rel="noreferrer" className="address-link" data-testid="link-address-directions">Ver indicaciones <ArrowRight size={15} /></a><div className="address-coordinates">20°29'47.7"N&nbsp; 103°24'34.7"W</div></div>
          </div>
        </section>

        <section className="contact-section" id="contacto" data-testid="section-contacto">
          <div className="contact-topline"><span>UN MENSAJE Y LISTO</span><span>LOMAS DEL SUR, JALISCO</span></div>
          <h2 className="font-display">¿Ya se te <em>antojó?</em></h2>
          <p>Estamos a un mensaje de distancia. Aquí empieza tu próximo buen momento.</p>
          <div className="contact-actions">
            <a className="contact-whatsapp" href={whatsappOrderLink()} target="_blank" rel="noreferrer" data-testid="link-contact-whatsapp"><span>Escríbenos por WhatsApp</span><ArrowUpRight size={19} /></a>
            <a className="contact-phone" href={`tel:${business.phoneLink}`} data-testid="link-contact-phone"><Phone size={17} /><span>Llámanos</span><b>{business.phoneDisplay}</b></a>
          </div>
          <div className="contact-bottomline"><span>JUANITO'S PIZZA</span><span>BUENAS PIZZAS. BUENOS MOMENTOS.</span></div>
        </section>
      </main>
      
      <section id="pedir" className="py-16 px-4 bg-muted/40">
        <div className="container mx-auto">
          <OrderForm />
        </div>
      </section>
      
      <footer className="site-footer">
        <a href="#inicio" className="brand footer-brand" data-testid="link-footer-brand"><span className="brand-mark">J<span>.</span></span><span className="brand-name">Juanito's <b>Pizza</b></span></a>
        <p>Un buen momento siempre cabe alrededor de una pizza.</p>
        <div className="footer-details">
          <div className="footer-contact">
            <a href={`tel:${business.phoneLink}`} data-testid="link-footer-phone">{business.phoneDisplay}</a>
            <a href={directionsUrl} target="_blank" rel="noreferrer" data-testid="link-footer-address">{business.address}<ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-hours" aria-label="Horario semanal">
            {business.hours.map((hours, index) => <div key={hours.day} data-testid={`footer-hours-${index + 1}`}><span>{hours.day}</span><span>{hours.open ? `${hours.open} – ${hours.close}` : 'Cerrado'}</span></div>)}
          </div>
        </div>
        <div className="footer-social"><a href={business.social.facebook} target="_blank" rel="noreferrer" data-testid="link-facebook">Facebook <ArrowUpRight size={13} /></a><a href={business.social.instagram} target="_blank" rel="noreferrer" data-testid="link-instagram">Instagram <ArrowUpRight size={13} /></a></div>
        <span className="footer-copy">© {new Date().getFullYear()} Juanito's Pizza · Lomas del Sur, Jalisco</span>
      </footer>

      <a className="floating-whatsapp" href={whatsappOrderLink()} target="_blank" rel="noreferrer" aria-label="Pedir por WhatsApp" data-testid="link-floating-whatsapp">
        <span className="wa-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16.02 3.2A12.72 12.72 0 0 0 5.1 22.44L3.4 28.7l6.42-1.68A12.73 12.73 0 1 0 16.02 3.2Zm0 23.17a10.4 10.4 0 0 1-5.3-1.45l-.38-.23-3.81 1 .99-3.72-.25-.39a10.43 10.43 0 1 1 8.75 4.79Zm5.73-7.81c-.31-.16-1.84-.91-2.13-1.02-.29-.1-.5-.15-.71.16-.21.31-.81 1.02-.99 1.23-.18.21-.36.23-.67.08-.31-.16-1.32-.49-2.52-1.56-.93-.83-1.56-1.85-1.74-2.16-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.54.08-.83.39-.28.31-1.08 1.05-1.08 2.57s1.1 2.98 1.26 3.19c.15.21 2.16 3.3 5.23 4.63.73.31 1.3.5 1.75.64.74.24 1.41.2 1.94.12.59-.09 1.84-.75 2.1-1.48.26-.73.26-1.36.18-1.49-.08-.13-.28-.2-.59-.36Z" /></svg></span><span className="floating-label">Pide aquí</span>
      </a>
      {/* Créditos académicos - Práctica */}
      <div className="mt-10 pt-8 border-t border-current/15 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">
        <div className="flex items-center gap-4">
          <div className="bg-white/95 p-2 rounded-lg shadow-sm shrink-0">
            <img
              src="/images/logo_cucei.png"
              alt="Logo CUCEI - Universidad de Guadalajara"
              className="h-14 w-auto object-contain"
              loading="lazy"
            />
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-semibold">
              Alumno: <span className="font-normal">Diego Maximiliano Llamas Guerrero</span>
            </p>
            <p className="font-semibold">
              Materia: <span className="font-normal">Desarrollo de aplicaciones web en la nube y móviles</span>
            </p>
            <p className="font-semibold">
              Profesor: <span className="font-normal">Zeus Emanuel Gutierrez Cobian</span>
            </p>
            <p className="font-semibold">
              Calendario: <span className="font-normal">2026B</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
