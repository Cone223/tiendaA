import Container from "@/components/Container";
import { Instagram, MapPin, Phone, Package, Star, Heart } from "lucide-react";
import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-900 via-red-800 to-rose-900 text-white py-20">
        <Container>
          <div className="text-center space-y-4 fade-in-up">
            <span className="inline-block bg-white/15 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/20">
              Sobre Nosotros
            </span>
            <h1 className="text-4xl lg:text-6xl font-black">
              J<span className="text-yellow-300">&</span>M Importados Bazar
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Tu bazar de confianza con artículos importados únicos para el hogar y la vida cotidiana.
            </p>
          </div>
        </Container>
      </div>

      {/* Nuestra historia */}
      <Container className="py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 fade-in-up fade-in-up-1">
            <h2 className="text-3xl font-black text-darkColor red-underline inline-block pb-3">
              Nuestra Historia
            </h2>
            <p className="text-gray-600 leading-relaxed">
              J&M Importados Bazar nació con una misión simple: acercar productos importados de calidad a precios accesibles a cada hogar argentino. Somos apasionados por encontrar esos artículos únicos que no encontrás en cualquier lugar.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Desde decoración del hogar hasta utensilios de cocina, textiles, juguetes y accesorios — cubrimos todo lo que necesitás para hacer tu casa más linda y práctica.
            </p>
            <a
              href="https://www.instagram.com/jym.importados.bazar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Instagram className="w-5 h-5" />
              Seguinos en Instagram
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 fade-in-up fade-in-up-2">
            {[
              { icon: Package, label: "Productos Importados", value: "500+" },
              { icon: Star, label: "Clientes Satisfechos", value: "1000+" },
              { icon: Heart, label: "Artículos Únicos", value: "Siempre" },
              { icon: MapPin, label: "Envíos a todo", value: "Argentina" },
            ].map((stat) => (
              <div key={stat.label} className="bg-gray-50 rounded-2xl p-6 text-center card-lift border border-gray-100">
                <stat.icon className="w-8 h-8 text-darkRed mx-auto mb-3" />
                <p className="text-2xl font-black text-darkColor">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Categorías */}
      <div className="jym-gradient py-16">
        <Container>
          <h2 className="text-3xl font-black text-darkColor text-center mb-10">
            Lo que encontrás en J<span className="text-darkRed">&</span>M
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: "🏠", label: "Decoración del Hogar" },
              { emoji: "🍳", label: "Artículos de Cocina" },
              { emoji: "🛏️", label: "Textiles y Ropa de Cama" },
              { emoji: "🧸", label: "Juguetes y Didácticos" },
              { emoji: "🎁", label: "Regalos y Accesorios" },
              { emoji: "🌍", label: "Importados Exclusivos" },
              { emoji: "✨", label: "Novedades Semanales" },
              { emoji: "💰", label: "Precios Accesibles" },
            ].map((cat) => (
              <div key={cat.label} className="bg-white rounded-2xl p-5 text-center card-lift border border-gray-100 shadow-sm">
                <span className="text-3xl">{cat.emoji}</span>
                <p className="text-sm font-semibold text-darkColor mt-2">{cat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* CTA */}
      <div className="bg-darkColor text-white py-16">
        <Container className="text-center space-y-6">
          <h2 className="text-3xl font-black">¿Querés ver nuestros productos?</h2>
          <p className="text-gray-300">Visitá nuestra tienda online o seguinos en Instagram para ver las últimas novedades.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/shop" className="bg-darkRed text-white font-bold px-8 py-3 rounded-xl hover:bg-red-700 transition-colors">
              Ver Tienda
            </Link>
            <a
              href="https://www.instagram.com/jym.importados.bazar"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 border border-white/20 text-white font-bold px-8 py-3 rounded-xl hover:bg-white/20 transition-colors"
            >
              Instagram
            </a>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default AboutPage;
