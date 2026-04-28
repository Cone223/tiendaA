import FeaturedCategory from "@/components/FeaturedCategory";
import HomeBanner from "@/components/new/HomeBanner";
import ProductGrid from "@/components/ProductGrid";
import Container from "@/components/Container";
import { Instagram, ArrowRight, ShoppingBag, Truck, RefreshCw, Shield } from "lucide-react";
import Link from "next/link";

// ─── Sección Instagram CTA ───────────────────────────────────────────────────
const InstagramSection = () => (
  <div className="py-16 bg-gradient-to-br from-pink-50 via-white to-orange-50">
    <Container>
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-4 fade-in-up">
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
            <Instagram className="w-4 h-4" /> @jym.importados.bazar
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-darkColor leading-tight">
            Las últimas novedades<br />
            <span className="text-darkRed">primero en Instagram</span>
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Seguinos para ver los nuevos ingresos antes que nadie, participar de sorteos exclusivos y enterarte de las mejores ofertas del bazar.
          </p>
          <a
            href="https://www.instagram.com/jym.importados.bazar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-bold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg text-base"
          >
            <Instagram className="w-5 h-5" />
            Seguir en Instagram
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="flex-1 grid grid-cols-3 gap-3 fade-in-up fade-in-up-2">
          {/* Instagram placeholder cards */}
          {Array.from({ length: 6 }).map((_, i) => (
            <a
              key={i}
              href="https://www.instagram.com/jym.importados.bazar"
              target="_blank"
              rel="noopener noreferrer"
              className={`aspect-square rounded-2xl overflow-hidden card-lift ig-border relative group ${
                ["bg-rose-100","bg-orange-100","bg-pink-100","bg-red-100","bg-yellow-100","bg-fuchsia-100"][i]
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-gray-300 group-hover:text-pink-500 transition-colors" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 via-red-500/0 to-yellow-400/0 group-hover:from-pink-500/20 group-hover:via-red-500/20 group-hover:to-yellow-400/20 transition-all" />
            </a>
          ))}
        </div>
      </div>
    </Container>
  </div>
);

// ─── Sección de beneficios ──────────────────────────────────────────────────
const BenefitsBar = () => (
  <div className="bg-darkColor text-white py-8">
    <Container>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Truck, title: "Envíos a todo el país", sub: "Por correo o transporte" },
          { icon: ShoppingBag, title: "Nuevos ingresos", sub: "Cada semana productos nuevos" },
          { icon: Shield, title: "Compra segura", sub: "MercadoPago y transferencia" },
          { icon: RefreshCw, title: "Atención rápida", sub: "Respondemos por Instagram y WhatsApp" },
        ].map((item) => (
          <div key={item.title} className="flex items-center gap-3 group">
            <div className="p-2.5 bg-white/10 rounded-xl group-hover:bg-darkRed transition-colors">
              <item.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">{item.title}</p>
              <p className="text-gray-400 text-xs">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  </div>
);

// ─── Categorías destacadas ─────────────────────────────────────────────────
const CategoryHighlights = () => (
  <div className="py-12 jym-gradient">
    <Container>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-darkColor">
          Explorá por Categoría
        </h2>
        <p className="text-gray-500 text-sm mt-1">Artículos importados para cada necesidad</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { emoji: "🏠", label: "Decoración", href: "/category/decoracion" },
          { emoji: "🍳", label: "Cocina", href: "/category/cocina" },
          { emoji: "🛏️", label: "Textiles", href: "/category/textiles" },
          { emoji: "🧸", label: "Juguetes", href: "/category/juguetes" },
        ].map((cat) => (
          <Link
            key={cat.label}
            href={cat.href}
            className="bg-white rounded-2xl p-6 text-center card-lift border border-gray-100 shadow-sm group"
          >
            <span className="text-4xl">{cat.emoji}</span>
            <p className="text-sm font-bold text-darkColor mt-3 group-hover:text-darkRed transition-colors">{cat.label}</p>
          </Link>
        ))}
      </div>
    </Container>
  </div>
);

export default function Home() {
  return (
    <div>
      {/* Hero banner */}
      <HomeBanner />

      {/* Beneficios */}
      <BenefitsBar />

      {/* Categorías destacadas del Sanity */}
      <FeaturedCategory />

      {/* Productos */}
      <div className="bg-productBg py-10">
        <ProductGrid />
      </div>

      {/* Categorías rápidas */}
      <CategoryHighlights />

      {/* Instagram CTA */}
      <InstagramSection />
    </div>
  );
}
