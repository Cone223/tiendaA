"use client";
import Container from "@/components/Container";
import { Instagram, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useState } from "react";

const ContactPage = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulado — en producción enviar a backend real
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-900 via-red-800 to-rose-900 text-white py-16">
        <Container className="text-center space-y-3">
          <h1 className="text-4xl lg:text-5xl font-black">Contactanos</h1>
          <p className="text-white/80 text-lg">Estamos para ayudarte — escribinos cuando quieras</p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-8 fade-in-up">
            <div>
              <h2 className="text-2xl font-black text-darkColor mb-6 red-underline inline-block pb-3">
                Información de Contacto
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Instagram, label: "Instagram", value: "@jym.importados.bazar", href: "https://www.instagram.com/jym.importados.bazar", color: "text-pink-600" },
                  { icon: Phone, label: "WhatsApp", value: "+54 9 221 XXX-XXXX", href: "https://wa.me/5492210000000", color: "text-green-600" },
                  { icon: MapPin, label: "Ubicación", value: "La Plata, Buenos Aires, Argentina", href: null, color: "text-darkRed" },
                  { icon: Clock, label: "Horario", value: "Lun - Sáb: 10:00 a 19:00", href: null, color: "text-blue-600" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 card-lift">
                    <div className={`p-2 bg-white rounded-lg shadow-sm ${item.color}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className={`font-semibold ${item.color} hover:underline`}>
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-semibold text-darkColor">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5492210000000?text=Hola%20J%26M%20Importados%20Bazar!%20Quiero%20hacer%20una%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              className="wa-bounce flex items-center justify-center gap-3 bg-green-500 text-white font-bold py-4 px-6 rounded-xl hover:bg-green-600 transition-colors shadow-lg"
            >
              <MessageCircle className="w-6 h-6" />
              Escribinos por WhatsApp
            </a>

            {/* Instagram link */}
            <a
              href="https://www.instagram.com/jym.importados.bazar"
              target="_blank"
              rel="noopener noreferrer"
              className="ig-border flex items-center justify-center gap-3 text-pink-600 font-bold py-4 px-6 rounded-xl hover:bg-pink-50 transition-colors"
            >
              <Instagram className="w-6 h-6" />
              Seguinos y escribinos por DM
            </a>
          </div>

          {/* Form */}
          <div className="fade-in-up fade-in-up-2">
            <h2 className="text-2xl font-black text-darkColor mb-6 red-underline inline-block pb-3">
              Envianos un Mensaje
            </h2>
            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-3">
                <span className="text-5xl">✅</span>
                <h3 className="text-xl font-black text-green-700">¡Mensaje enviado!</h3>
                <p className="text-green-600">Te respondemos a la brevedad. También podés escribirnos por Instagram o WhatsApp.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Tu nombre</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Juan García"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Tu email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="juan@email.com"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Mensaje</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="¿En qué te podemos ayudar?"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-darkRed text-white font-bold py-4 rounded-xl hover:bg-darkColor transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-5 h-5" /> Enviar Mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactPage;
