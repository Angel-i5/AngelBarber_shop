import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenAdmin: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="bg-dark-950 text-slate-400 py-12 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-serif text-white font-bold mb-4">Angel Barber</h2>
          <p className="mb-4 text-sm leading-relaxed">
            La mejor experiencia de barbería en Espino. 
            Estilo, precisión y buen ambiente garantizados.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gold-500 hover:text-gold-400 transition"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-gold-500 hover:text-gold-400 transition"><Youtube className="w-5 h-5" /></a>
          </div>  
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Ubicación</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold-600 shrink-0" />
              <span>Calle Tamanaco, Sector CANTV,<br/>Pueblo de Espino, Estado Guárico,<br/>Venezuela</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gold-600 shrink-0" />
              <span>+58 4168419727</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gold-600 shrink-0" />
              <span>AngelDavidflores269@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Horario</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span>Lunes - Sábado</span>
              <span className="text-white">8:00 AM - 6:00 PM</span>
            </li>
            <li className="flex justify-between pb-2">
              <span>Domingo</span>
              <span className="text-gold-500">Previa Cita</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-start items-center px-4 sm:px-8 text-xs gap-6 text-center md:text-left">
        <p>&copy; {new Date().getFullYear()} Angel Barber. Todos los derechos reservados.</p>
        <button 
          onClick={(e) => {
            e.preventDefault();
            onOpenAdmin();
          }}
          className="flex items-center gap-2 text-slate-600 hover:text-gold-500 transition px-2 py-1 rounded border border-transparent hover:border-slate-800 z-10"
        >
          <ShieldCheck className="w-4 h-4" /> Admin
        </button>
      </div>
    </footer>
  );
};

export default Footer;