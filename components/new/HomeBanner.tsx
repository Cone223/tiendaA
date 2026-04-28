import React from "react";
import Title from "../Title";
import { getBanner } from "@/sanity/queries";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import Container from "../Container";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ChevronRightIcon, Instagram, ShoppingBag } from "lucide-react";
import Link from "next/link";

const HomeBanner = async () => {
  const data = await getBanner();

  // Si no hay banners en Sanity, mostrar banner estático de J&M
  if (!data || data.length === 0) {
    return <StaticBanner />;
  }

  return (
    <div className="w-full">
      {/* Announcement bar */}
      <AnnouncementBar />
      <Carousel className="w-full relative">
        <CarouselContent>
          {data.map((banner) => (
            <CarouselItem
              key={banner._id}
              className="relative w-full h-auto min-h-[480px] lg:min-h-[560px] max-h-[620px] px-0"
            >
              {banner?.image && (
                <Image
                  src={urlFor(banner?.image).url()}
                  alt="bannerImage"
                  width={2000}
                  height={1500}
                  className="w-full h-full object-cover opacity-90"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-darkColor/70 via-darkColor/30 to-transparent">
                <Container className="relative h-full">
                  <div className="relative h-full py-20 space-y-5 lg:space-y-8 px-4 flex flex-col justify-center">
                    <Badge className="py-1.5 px-3 text-white bg-darkRed uppercase text-xs font-bold w-fit badge-pulse">
                      {banner.title}
                    </Badge>
                    <div>
                      <Title className="max-w-xl font-black text-4xl lg:text-5xl text-white drop-shadow-lg">
                        {banner.description}
                      </Title>
                      <p className="mt-4 font-semibold text-lg text-white/90">
                        Descuentos de hasta{" "}
                        <span className="font-black text-yellow-300 text-2xl">
                          {banner.discountAmount}%
                        </span>{" "}
                        off
                      </p>
                    </div>
                    <div className="flex gap-3 flex-wrap">
                      <Link href="/shop">
                        <Button className="bg-darkRed text-white font-bold hover:bg-white hover:text-darkRed py-6 px-8 hoverEffect shadow-lg">
                          <ShoppingBag className="mr-2 h-4 w-4" /> Ver Catálogo
                        </Button>
                      </Link>
                      <a
                        href="https://www.instagram.com/jym.importados.bazar"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button className="bg-white/10 backdrop-blur border border-white/30 text-white font-bold hover:bg-white hover:text-darkColor py-6 px-6 hoverEffect">
                          <Instagram className="mr-2 h-4 w-4" /> Instagram
                        </Button>
                      </a>
                    </div>
                    <div className="absolute bottom-10 left-4 flex gap-2 z-10">
                      <CarouselPrevious className="relative left-0 right-0 translate-x-0 translate-y-0 h-10 w-10 bg-white/20 border-white/30 text-white hover:bg-white hover:text-darkColor" />
                      <CarouselNext className="relative left-0 right-0 translate-x-0 translate-y-0 h-10 w-10 bg-white/20 border-white/30 text-white hover:bg-white hover:text-darkColor" />
                    </div>
                  </div>
                </Container>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

// ─── Banner estático para cuando no hay Sanity configurado ───────────────────
const StaticBanner = () => {
  const slides = [
    {
      bg: "from-rose-900 via-red-800 to-rose-900",
      badge: "🌟 Nuevos Ingresos",
      title: "Artículos Importados para Tu Hogar",
      sub: "Decoración, cocina, textiles y más — seleccionados con amor",
      cta: "Ver Catálogo",
      accent: "text-yellow-300",
    },
    {
      bg: "from-slate-800 via-gray-900 to-slate-800",
      badge: "🔥 Ofertas de la Semana",
      title: "Las Mejores Ofertas en Importados",
      sub: "Descuentos exclusivos, stock limitado — ¡no te lo pierdas!",
      cta: "Ver Ofertas",
      accent: "text-orange-300",
    },
    {
      bg: "from-fuchsia-900 via-purple-900 to-fuchsia-900",
      badge: "📦 Envíos a Todo el País",
      title: "Comprá desde Cualquier Lugar de Argentina",
      sub: "Envíos por correo y transporte — rápidos y seguros",
      cta: "Comprar Ahora",
      accent: "text-pink-300",
    },
  ];

  return (
    <div className="w-full">
      <AnnouncementBar />
      <Carousel className="w-full relative">
        <CarouselContent>
          {slides.map((slide, i) => (
            <CarouselItem
              key={i}
              className={`relative w-full min-h-[500px] lg:min-h-[560px] px-0 bg-gradient-to-br ${slide.bg} flex items-center`}
            >
              {/* Decorative circles */}
              <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/5 float-anim" />
              <div className="absolute bottom-10 right-32 w-32 h-32 rounded-full bg-white/5" style={{ animationDelay: "1s" }} />
              <div className="absolute top-1/2 right-20 w-20 h-20 rounded-full bg-white/10 float-anim" />

              <Container className="relative w-full py-20 px-4">
                <div className="max-w-2xl space-y-6 fade-in-up">
                  <span className={`inline-block bg-white/15 backdrop-blur text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/20 badge-pulse`}>
                    {slide.badge}
                  </span>
                  <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight drop-shadow-xl">
                    {slide.title}
                  </h1>
                  <p className={`text-lg font-medium ${slide.accent}`}>
                    {slide.sub}
                  </p>
                  <div className="flex gap-3 flex-wrap pt-2">
                    <Link href="/shop">
                      <Button className="bg-darkRed text-white font-bold hover:bg-white hover:text-darkRed py-6 px-8 hoverEffect shadow-xl text-base">
                        <ShoppingBag className="mr-2 h-5 w-5" /> {slide.cta}
                      </Button>
                    </Link>
                    <a
                      href="https://www.instagram.com/jym.importados.bazar"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="bg-white/10 backdrop-blur border border-white/30 text-white font-bold hover:bg-white hover:text-darkColor py-6 px-6 hoverEffect text-base">
                        <Instagram className="mr-2 h-5 w-5" /> @jym.importados.bazar
                      </Button>
                    </a>
                  </div>
                </div>
              </Container>

              <div className="absolute bottom-8 left-4 flex gap-2 z-10">
                <CarouselPrevious className="relative left-0 right-0 translate-x-0 translate-y-0 h-10 w-10 bg-white/20 border-white/30 text-white hover:bg-white hover:text-darkColor" />
                <CarouselNext className="relative left-0 right-0 translate-x-0 translate-y-0 h-10 w-10 bg-white/20 border-white/30 text-white hover:bg-white hover:text-darkColor" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

// ─── Barra de anuncio con marquee ───────────────────────────────────────────
const AnnouncementBar = () => {
  const items = [
    "🛍️ Nuevos artículos importados cada semana",
    "🚚 Envíos a todo Argentina",
    "💳 Aceptamos MercadoPago y transferencia",
    "⭐ Seguinos en Instagram @jym.importados.bazar",
    "🎁 Regalos únicos e importados",
    "📦 Stock limitado — ¡aprovechá antes de que se agote!",
  ];
  const repeated = [...items, ...items];

  return (
    <div className="bg-darkRed text-white text-xs font-semibold py-2 overflow-hidden">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="whitespace-nowrap px-8">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default HomeBanner;
