import React, { useState, useEffect, useCallback } from 'react';
import { Menu, Star, MapPin, Scissors, X } from 'lucide-react';
import BookingForm from './components/BookingForm';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { SERVICES, REVIEWS, BARBERS, TIME_SLOTS } from './constants'; 
import { Booking } from './types';

const GALLERY_IMAGES = [
  { id: 1, url: "/img/servicio1.jpg", alt: "Cortes Degradado" },
  { id: 2, url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=500", alt: "Barba Profesional" },
  { id: 3, url: "/img/servicio2.jpg", alt: "Barbas" },
  { id: 4, url: "/img/servicio5.jpg", alt: "cejas" },
];

const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

const App: React.FC = () => {
  // --- ESTADOS ---

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [adminPassword, setAdminPassword] = useState(""); 

  // --- 1. CARGA DE CITAS ---
   const fetchExistingBookings = useCallback(async (pass?: string) => {
  if (!SCRIPT_URL) return false;

  try {
    const url = pass 
      ? `${SCRIPT_URL}?action=get_bookings&pass=${encodeURIComponent(pass)}`
      : `${SCRIPT_URL}?action=get_bookings`;
        
    const response = await fetch(url);
    const data = await response.json();

    //Si el script devuelve un error (como contraseña incorrecta), asumimos que no es válido
    if (data.status === "error") {
      return false; // 🔥 IMPORTANTE
    }

    // ✅ Si devuelve array → contraseña correcta
    if (Array.isArray(data)) {
      const formatted = data.map((b: any) => ({
        id: String(b.id || b.ID || ''),
        customerName: b.Cliente || b.customerName || '', 
        customerPhone: b.Teléfono || b.customerPhone || '',
        serviceName: b.Servicio || b.serviceName || '',
        barberName: b.Barbero || b.barberName || '',
        date: (b.Fecha || b.date || '').toString(),
        time: b.Hora || b.time || '',
        status: b.Estatus || b.status || 'pending'
      }));

      setBookings(formatted);
      return true; //contraseña válida
    }

    return false; 

  } catch (error) {
    console.error("Error al sincronizar:", error);
    return false;
  }
}, []);

  // --- 2. MANEJO DE SCROLL ---
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  // función para enviar recordatorio por WhatsApp
    const sendReminder = (booking: any) => {
      let phone = String(booking.customerPhone || "").replace(/\D/g, "");


  if (phone.startsWith("0")) {
    phone = phone.substring(1);
  }

  // Ajusta el código país si es necesario
  if (!phone.startsWith("58")) {
    phone = "58" + phone; 
  }

      const message = `Hola ${booking.customerName}
    Te recordamos tu cita mañana (${booking.date}) a las ${booking.time}
    en Angel Barbershop 💈 ¡Te esperamos!`;

      const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;

      window.location.href = url;
    };

        // función para verificar si la cita es para mañana
  const isTomorrow = (date: string) => {
  const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const bookingDate = new Date(date);
            return (
              bookingDate.toDateString() === tomorrow.toDateString()
            );
          };

  // --- 3. FUNCIONES DE ACCIÓN ---
  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  const handleAddBooking = async (newBooking: Booking) => {
    setIsLoading(true);
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' }, 
        body: JSON.stringify({ action: 'create', booking: newBooking }),
      });
      setBookings(prev => [...prev, newBooking]);
      setIsLoading(false);
      closeBooking();
      alert("¡Cita agendada con éxito!");
    } catch (error) {
      console.error("Error al guardar:", error);
      setIsLoading(false);
      alert("Error al conectar. Intenta nuevamente.");
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!window.confirm("¿Eliminar esta cita de forma permanente?")) return;
    
    try {
      // UI: Borrado rápido
      setBookings(prev => prev.filter(b => b.id !== id));

      await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ action: 'delete', id: id }),
      });
    } catch (error) {
      console.error("Error al eliminar:", error);
      fetchExistingBookings(); // Sincronizar si falla
    }
  };

  const handleUpdateBookingTime = (id: string, newTime: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, time: newTime } : b));
  };

  // --- 4. ADMIN PANEL ---

  const handleOpenAdmin = async () => {
  const pass = prompt("Ingresa la contraseña de administrador:");
  if (!pass) return; // si cancela o deja vacío

  const isValid = await fetchExistingBookings(pass);

  if (!isValid) {
    alert("Contraseña incorrecta");
    return;
  }

  setAdminPassword(pass); // guardar contraseña en estado si quieres
  setIsAdminOpen(true);
};

  

  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 font-sans selection:bg-gold-500 selection:text-black">
      
      {/* Navbar */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-dark-950/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-dark-950">
               <Scissors className="w-6 h-6" />
            </div>
            <span className="text-2xl font-serif font-bold text-white tracking-tighter">ANGEL<span className="text-gold-500">BARBERSHOP</span></span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest text-slate-300">
            <a href="#inicio" className="hover:text-gold-500 transition">Inicio</a>
            <a href="#servicios" className="hover:text-gold-500 transition">Servicios</a>
            <a href="#galeria" className="hover:text-gold-500 transition">Galería</a>
            <a href="#testimonios" className="hover:text-gold-500 transition">Reseñas</a>
            <button onClick={openBooking} className="bg-gold-500 hover:bg-gold-600 text-dark-950 px-6 py-2 rounded-sm font-bold transition">Reservar Ahora</button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074" alt="Barbershop" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-dark-950/40"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="block text-gold-500 uppercase tracking-[0.3em] text-sm font-bold mb-4">Estilo & Actitud</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Tu Barbería en <br/> <span className="text-gold-500">Espino</span></h1>
          <button onClick={openBooking} className="bg-gold-500 text-dark-950 px-8 py-4 rounded-sm font-bold text-lg hover:bg-gold-600 transition">Reservar Cita</button>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-serif text-white">Servicios & Precios</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-dark-900 border border-slate-800 p-6 rounded-lg hover:border-gold-500/50 transition">
                <h4 className="text-xl font-serif text-white mb-2">{service.name}</h4>
                <p className="text-slate-400 text-sm mb-4">{service.description}</p>
                <div className="flex justify-between items-end border-t border-slate-800 pt-4">
                  <span className="text-2xl font-serif text-gold-500">${service.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY_IMAGES.map((img) => (
              <div key={img.id} className="aspect-square overflow-hidden rounded-lg group border border-slate-800">
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer onOpenAdmin={handleOpenAdmin} />
      <ChatWidget />
      
      {/* Modales */}
      {isBookingOpen && (
        <BookingForm 
          onClose={closeBooking} 
          onConfirm={handleAddBooking} 
          existingBookings={bookings}
          isLoading={isLoading}
        />
      )}

      {isAdminOpen && (
        <AdminPanel 
          bookings={bookings} 
          sendReminder={sendReminder}
          isTomorrow={isTomorrow}
          onUpdateBooking={handleUpdateBookingTime} 
          onDeleteBooking={handleDeleteBooking} 
          onClose={() => setIsAdminOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;