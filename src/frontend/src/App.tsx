import {
  ChevronDown,
  Clock,
  Flame,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const menuItems = [
  {
    name: "Veg Momos",
    description:
      "Freshly steamed veggie dumplings with aromatic herbs & spices",
    price: "₹60",
    image: "/assets/generated/menu-veg-momos.dim_400x300.jpg",
    tag: "Bestseller",
  },
  {
    name: "Paneer Momos",
    description: "Creamy paneer stuffed momos with rich flavour",
    price: "₹80",
    image: "/assets/generated/menu-paneer-momos.dim_400x300.jpg",
    tag: "Veg",
  },
  {
    name: "Chicken Momos",
    description: "Juicy chicken filled momos, soft and flavourful",
    price: "₹100",
    image: "/assets/generated/menu-chicken-momos.dim_400x300.jpg",
    tag: "Hot Pick",
  },
  {
    name: "Fried Momos",
    description: "Crispy golden fried momos with a satisfying crunch",
    price: "₹90",
    image: "/assets/generated/menu-fried-momos.dim_400x300.jpg",
    tag: "Crispy",
  },
  {
    name: "Tandoori Momos",
    description: "Smoky tandoori spiced momos straight from the clay oven",
    price: "₹110",
    image: "/assets/generated/menu-tandoori-momos.dim_400x300.jpg",
    tag: "Spicy 🔥",
  },
];

const galleryImages = [
  { src: "/assets/generated/gallery-1.dim_500x500.jpg", alt: "Steaming momos" },
  {
    src: "/assets/generated/gallery-2.dim_500x500.jpg",
    alt: "Chef folding momos",
  },
  {
    src: "/assets/generated/gallery-3.dim_500x500.jpg",
    alt: "Momos platter with chutneys",
  },
  {
    src: "/assets/generated/gallery-4.dim_500x500.jpg",
    alt: "Tandoori momos on skewers",
  },
  {
    src: "/assets/generated/gallery-5.dim_500x500.jpg",
    alt: "Customers enjoying momos",
  },
  { src: "/assets/generated/gallery-6.dim_500x500.jpg", alt: "Dipping sauces" },
];

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <div
      className="min-h-screen font-montserrat"
      style={{ backgroundColor: "#0B0B0D", color: "#F2F2F2" }}
    >
      {/* STICKY HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2 shadow-lg" : "py-4"
        }`}
        style={{
          backgroundColor: scrolled
            ? "rgba(11,11,13,0.97)"
            : "rgba(11,11,13,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled
            ? "1px solid rgba(255,196,0,0.2)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="text-2xl">🥟</span>
            <span
              className="text-xl font-black tracking-widest"
              style={{
                color: "#FFC400",
                textShadow: "0 0 10px #FFC400, 0 0 20px #FF7A18",
              }}
            >
              YS MOMOS BAR
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="text-sm font-semibold tracking-wider uppercase transition-all duration-200 hover:text-yellow-400"
                style={{ color: "#9AA0A6" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="header.order_now.button"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-black tracking-wider uppercase neon-btn-amber"
            >
              <SiWhatsapp size={14} />
              Order Now
            </a>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{ color: "#FFC400" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="header.mobile_menu.toggle"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t"
              style={{
                backgroundColor: "#0B0B0D",
                borderColor: "rgba(255,196,0,0.2)",
              }}
            >
              <nav className="flex flex-col px-4 py-4 gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                    className="py-3 px-2 text-sm font-semibold tracking-wider uppercase border-b transition-colors hover:text-yellow-400"
                    style={{
                      color: "#9AA0A6",
                      borderColor: "rgba(255,255,255,0.05)",
                    }}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  data-ocid="header.mobile.order_now.button"
                  className="mt-3 flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-black tracking-wider uppercase neon-btn-amber"
                >
                  <SiWhatsapp size={16} /> Order Now
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative flex items-center justify-center min-h-screen overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-bg.dim_1400x800.jpg"
            alt="YS Momos Bar night stall"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,11,13,0.7) 0%, rgba(11,11,13,0.5) 40%, rgba(11,11,13,0.85) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p
              className="text-sm font-bold tracking-[0.4em] uppercase mb-4"
              style={{ color: "#FF7A18" }}
            >
              ✦ Street Food Experience ✦
            </p>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-wider uppercase mb-6 leading-none neon-amber-gradient">
              YS MOMOS BAR
            </h1>
            <p
              className="text-lg sm:text-2xl font-semibold mb-10 tracking-wide"
              style={{
                color: "#F2F2F2",
                textShadow: "0 2px 8px rgba(0,0,0,0.8)",
              }}
            >
              Fresh &amp; Hot Momos in Your City
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.order_now.button"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-black tracking-wider uppercase neon-btn-amber"
              >
                <SiWhatsapp size={20} />
                Order Now
              </a>
              <a
                href="#menu"
                data-ocid="hero.view_menu.button"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-black tracking-wider uppercase border-2 transition-all duration-300 hover:bg-white/10"
                style={{
                  borderColor: "rgba(255,255,255,0.4)",
                  color: "#F2F2F2",
                }}
              >
                View Menu <ChevronDown size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
        >
          <ChevronDown size={28} style={{ color: "rgba(255,196,0,0.6)" }} />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-24 px-4"
        style={{ backgroundColor: "#121316" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: "#FF7A18" }}
            >
              WHO WE ARE
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-wider section-heading mb-8">
              About Us
            </h2>
            <p
              className="text-lg leading-relaxed max-w-2xl mx-auto"
              style={{ color: "#9AA0A6" }}
            >
              YS Momos Bar serves freshly made steamed and fried momos with
              delicious chutneys. Our goal is to provide tasty street food with
              great quality and hygiene.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: <Flame size={32} style={{ color: "#FFC400" }} />,
                title: "Fresh Daily",
                desc: "Made to order, every single time",
              },
              {
                icon: <ShieldCheck size={32} style={{ color: "#FFC400" }} />,
                title: "100% Hygienic",
                desc: "Prepared with care and cleanliness",
              },
              {
                icon: <Star size={32} style={{ color: "#FFC400" }} />,
                title: "Best in Town",
                desc: "Loved by thousands of food lovers",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="neon-card rounded-2xl p-8 text-center"
              >
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <h3
                  className="text-xl font-black uppercase tracking-wider mb-2"
                  style={{ color: "#FFC400" }}
                >
                  {stat.title}
                </h3>
                <p className="text-sm" style={{ color: "#9AA0A6" }}>
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section
        id="menu"
        className="py-24 px-4"
        style={{ backgroundColor: "#0B0B0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: "#FF7A18" }}
            >
              MENU
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-wider section-heading">
              Night Cravings
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {menuItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="neon-card rounded-2xl overflow-hidden flex flex-col"
                data-ocid={`menu.item.${i + 1}`}
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden"
                  style={{ height: "180px" }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {/* Price badge */}
                  <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-black"
                    style={{
                      background: "linear-gradient(135deg, #FFC400, #FF7A18)",
                      color: "#0B0B0D",
                      boxShadow: "0 0 10px rgba(255,196,0,0.6)",
                    }}
                  >
                    {item.price}
                  </div>
                  {/* Tag */}
                  <div
                    className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: "rgba(255,45,45,0.85)",
                      color: "#fff",
                    }}
                  >
                    {item.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-4 gap-3">
                  <h3
                    className="text-base font-black tracking-wide"
                    style={{ color: "#F2F2F2" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-xs flex-1 leading-relaxed"
                    style={{ color: "#9AA0A6" }}
                  >
                    {item.description}
                  </p>
                  <a
                    href="https://wa.me/919999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`menu.order.button.${i + 1}`}
                    className="w-full py-2 rounded-lg text-xs font-black uppercase tracking-wider text-center neon-btn-red"
                  >
                    Order Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section
        id="gallery"
        className="py-24 px-4"
        style={{ backgroundColor: "#121316" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: "#FF7A18" }}
            >
              GALLERY
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-wider section-heading">
              Vibes &amp; Views
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="gallery-img relative overflow-hidden rounded-2xl cursor-pointer group"
                style={{
                  aspectRatio: "1",
                  border: "1px solid rgba(255,196,0,0.15)",
                }}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(11,11,13,0.8) 0%, transparent 60%)",
                  }}
                >
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#FFC400" }}
                  >
                    {img.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section
        id="location"
        className="py-24 px-4"
        style={{ backgroundColor: "#0B0B0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: "#FF7A18" }}
            >
              FIND US
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-wider section-heading">
              Find Us Tonight
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <p
                className="text-lg leading-relaxed"
                style={{ color: "#9AA0A6" }}
              >
                Visit our stall and enjoy hot momos every evening. We bring you
                the authentic street food experience with love and freshness.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div
                    className="mt-1 p-2 rounded-lg flex-shrink-0"
                    style={{
                      backgroundColor: "rgba(255,196,0,0.1)",
                      border: "1px solid rgba(255,196,0,0.3)",
                    }}
                  >
                    <MapPin size={20} style={{ color: "#FFC400" }} />
                  </div>
                  <div>
                    <p
                      className="font-bold text-sm uppercase tracking-wider mb-1"
                      style={{ color: "#FFC400" }}
                    >
                      Address
                    </p>
                    <p style={{ color: "#9AA0A6" }}>
                      Main Street, Food Bazaar, Your City
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="mt-1 p-2 rounded-lg flex-shrink-0"
                    style={{
                      backgroundColor: "rgba(255,196,0,0.1)",
                      border: "1px solid rgba(255,196,0,0.3)",
                    }}
                  >
                    <Clock size={20} style={{ color: "#FFC400" }} />
                  </div>
                  <div>
                    <p
                      className="font-bold text-sm uppercase tracking-wider mb-1"
                      style={{ color: "#FFC400" }}
                    >
                      Opening Hours
                    </p>
                    <p style={{ color: "#9AA0A6" }}>Open Daily: 5 PM – 11 PM</p>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="location.get_directions.button"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-black uppercase tracking-wider neon-btn-amber"
              >
                <MapPin size={16} /> Get Directions
              </a>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(255,196,0,0.3)",
                boxShadow: "0 0 24px rgba(255,196,0,0.1)",
                height: "400px",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509374!2d144.9537353153169!3d-37.816279079751554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sau!4v1565336433814!5m2!1sen!2sau"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="YS Momos Bar Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-24 px-4"
        style={{ backgroundColor: "#121316" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold tracking-[0.4em] uppercase mb-3"
              style={{ color: "#FF7A18" }}
            >
              CONTACT
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-wider section-heading">
              Get In Touch
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              className="neon-card rounded-2xl p-8 text-center flex flex-col items-center gap-4"
              data-ocid="contact.phone.card"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                style={{
                  backgroundColor: "rgba(255,196,0,0.1)",
                  border: "1px solid rgba(255,196,0,0.3)",
                }}
              >
                📞
              </div>
              <div>
                <p
                  className="font-bold uppercase tracking-wider text-sm mb-1"
                  style={{ color: "#FFC400" }}
                >
                  Phone
                </p>
                <p className="font-semibold" style={{ color: "#F2F2F2" }}>
                  +91 99999 99999
                </p>
              </div>
              <a
                href="tel:+919999999999"
                data-ocid="contact.call_now.button"
                className="w-full py-2.5 rounded-xl text-sm font-black uppercase tracking-wider text-center neon-btn-amber"
              >
                Call Now
              </a>
            </motion.div>

            {/* WhatsApp */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="neon-card rounded-2xl p-8 text-center flex flex-col items-center gap-4"
              data-ocid="contact.whatsapp.card"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                style={{
                  backgroundColor: "rgba(37,211,102,0.1)",
                  border: "1px solid rgba(37,211,102,0.3)",
                }}
              >
                💬
              </div>
              <div>
                <p
                  className="font-bold uppercase tracking-wider text-sm mb-1"
                  style={{ color: "#25D366" }}
                >
                  WhatsApp
                </p>
                <p className="font-semibold" style={{ color: "#F2F2F2" }}>
                  Order on WhatsApp
                </p>
              </div>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp.button"
                className="w-full py-2.5 rounded-xl text-sm font-black uppercase tracking-wider text-center whatsapp-btn"
              >
                Chat Now
              </a>
            </motion.div>

            {/* Instagram */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="neon-card rounded-2xl p-8 text-center flex flex-col items-center gap-4"
              data-ocid="contact.instagram.card"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                style={{
                  backgroundColor: "rgba(225,48,108,0.1)",
                  border: "1px solid rgba(225,48,108,0.3)",
                }}
              >
                📸
              </div>
              <div>
                <p
                  className="font-bold uppercase tracking-wider text-sm mb-1"
                  style={{ color: "#E1306C" }}
                >
                  Instagram
                </p>
                <p className="font-semibold" style={{ color: "#F2F2F2" }}>
                  @ysmomos_bar
                </p>
              </div>
              <a
                href="https://instagram.com/ysmomos_bar"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.instagram.button"
                className="w-full py-2.5 rounded-xl text-sm font-black uppercase tracking-wider text-center transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #E1306C, #833AB4)",
                  color: "#fff",
                  boxShadow: "0 0 12px rgba(225,48,108,0.4)",
                }}
              >
                Follow Us
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-12 px-4"
        style={{
          background: "linear-gradient(180deg, #0B0B0D 0%, #000 100%)",
          borderTop: "1px solid rgba(255,196,0,0.15)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🥟</span>
                <span
                  className="text-xl font-black tracking-widest uppercase"
                  style={{ color: "#FFC400", textShadow: "0 0 10px #FFC400" }}
                >
                  YS MOMOS BAR
                </span>
              </div>
              <p className="text-sm" style={{ color: "#9AA0A6" }}>
                Street Food • Fresh Taste • Fast Service
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <p
                className="text-sm font-bold uppercase tracking-widest mb-4"
                style={{ color: "#FFC400" }}
              >
                Quick Links
              </p>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm transition-colors hover:text-yellow-400"
                    style={{ color: "#9AA0A6" }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div>
              <p
                className="text-sm font-bold uppercase tracking-widest mb-4"
                style={{ color: "#FFC400" }}
              >
                Contact
              </p>
              <div
                className="flex flex-col gap-2 text-sm"
                style={{ color: "#9AA0A6" }}
              >
                <span>📞 +91 99999 99999</span>
                <a
                  href="https://wa.me/919999999999"
                  className="flex items-center gap-2 hover:text-green-400 transition-colors"
                >
                  <SiWhatsapp size={14} /> WhatsApp Us
                </a>
                <a
                  href="https://instagram.com/ysmomos_bar"
                  className="flex items-center gap-2 hover:text-pink-400 transition-colors"
                >
                  <SiInstagram size={14} /> @ysmomos_bar
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              color: "#9AA0A6",
            }}
          >
            <span>
              © {new Date().getFullYear()} YS Momos Bar. All rights reserved.
            </span>
            <span>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 transition-colors"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
