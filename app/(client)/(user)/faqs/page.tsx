"use client";
import Container from "@/components/Container";
import { faqsData } from "@/constants";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const FaqsPage = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-900 via-red-800 to-rose-900 text-white py-16">
        <Container className="text-center space-y-3">
          <h1 className="text-4xl lg:text-5xl font-black">Preguntas Frecuentes</h1>
          <p className="text-white/80">Todo lo que necesitás saber sobre J&M Importados Bazar</p>
        </Container>
      </div>

      <Container className="py-16 max-w-3xl mx-auto">
        <div className="space-y-3">
          {faqsData.map((faq, i) => (
            <div
              key={i}
              className="border-2 border-gray-100 rounded-2xl overflow-hidden card-lift"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-darkColor pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-darkRed flex-shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 fade-in-up">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gray-50 rounded-2xl p-8 text-center space-y-4">
          <p className="text-lg font-bold text-darkColor">¿Tenés otra pregunta?</p>
          <p className="text-gray-500 text-sm">Escribinos por Instagram o WhatsApp y te respondemos enseguida.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a
              href="https://www.instagram.com/jym.importados.bazar"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/5492210000000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-green-600 transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FaqsPage;
