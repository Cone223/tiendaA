"use client";
import { MessageCircle, X, Instagram, Send } from "lucide-react";
import { useState } from "react";

const ChatIcon = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Popup */}
      {open && (
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-72 overflow-hidden fade-in-up">
          <div className="bg-darkRed px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white font-black text-sm">J&M</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm">J&M Importados</p>
                <p className="text-white/70 text-xs">Generalmente responde rápido</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 bg-gray-50">
            <div className="bg-white rounded-xl px-3 py-2 shadow-sm text-sm text-gray-700 mb-2">
              👋 ¡Hola! ¿En qué te podemos ayudar?
            </div>
            <div className="bg-white rounded-xl px-3 py-2 shadow-sm text-sm text-gray-700">
              Escribinos por WhatsApp o Instagram y te respondemos enseguida.
            </div>
          </div>
          <div className="p-4 space-y-2">
            <a
              href="https://wa.me/5492210000000?text=Hola%20J%26M%20Importados!%20Quiero%20consultar%20sobre%20un%20producto."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-500 text-white font-bold px-4 py-3 rounded-xl hover:bg-green-600 transition-colors w-full justify-center"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp
            </a>
            <a
              href="https://www.instagram.com/jym.importados.bazar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-bold px-4 py-3 rounded-xl hover:opacity-90 transition-opacity w-full justify-center"
            >
              <Instagram className="w-5 h-5" /> Instagram
            </a>
          </div>
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen(!open)}
        className="wa-bounce w-14 h-14 bg-green-500 rounded-full shadow-xl flex items-center justify-center hover:bg-green-600 transition-colors relative"
      >
        {open ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white fill-white" />
        )}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-darkRed rounded-full border-2 border-white badge-pulse" />
        )}
      </button>
    </div>
  );
};

export default ChatIcon;
