import React, { useState, useMemo } from 'react';
import { Booking } from '../types';
import { TIME_SLOTS } from '../constants';
import { Calendar, X, Trash2, ChevronLeft, ChevronRight, User, MessageCircle } from 'lucide-react';


interface AdminPanelProps {
  bookings: any[];
  sendReminder: (booking: any) => void;
  isTomorrow: (date: string) => boolean;
  onUpdateBooking: (id: string, newTime: string) => void;
  onDeleteBooking: (id: string) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({
  bookings,
  sendReminder,
  isTomorrow,
  onDeleteBooking,
  onClose
  }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  // Normaliza cualquier fecha a string YYYY-MM-DD para comparar sin errores de zona horaria
  const toISODate = (dateInput: any) => {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return "";
    return d.toISOString().split('T')[0];
  };

  const viewDateStr = toISODate(selectedDate);

  const agenda = useMemo(() => {
    const dayBookings = bookings.filter(b => toISODate(b.date) === viewDateStr);
    return TIME_SLOTS.map(slot => ({
      time: slot,
      booking: dayBookings.find(b => b.time === slot)
    }));
  }, [bookings, viewDateStr]);

// Función para manejar el clic en "Confirmar" y abrir WhatsApp con el mensaje predefinido
  const handleWhatsAppClick = (booking: any) => {
  let phone = String(booking.customerPhone || "").replace(/\D/g, "");

  if (phone.startsWith("0")) {
    phone = phone.substring(1);
  }

  if (!phone.startsWith("58")) {
    phone = "58" + phone;
  }

  const message = `Hola ${booking.customerName}
Tu cita está confirmada para el ${booking.date} a las ${booking.time} 💈`;

  const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;

  window.location.href = url;
};
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <div className="bg-dark-900 border border-slate-800 w-full max-w-5xl rounded-3xl shadow-2xl flex flex-col h-[92vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-dark-950 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 bg-dark-900 p-2 rounded-xl border border-slate-700">
            <button onClick={() => changeDate(-1)} className="p-2 hover:bg-gold-500/10 rounded-lg text-gold-500 transition"><ChevronLeft /></button>
            <span className="font-mono font-bold text-white min-w-[120px] text-center">{viewDateStr}</span>
            <button onClick={() => changeDate(1)} className="p-2 hover:bg-gold-500/10 rounded-lg text-gold-500 transition"><ChevronRight /></button>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition"><X className="w-8 h-8" /></button>
        </div>

        {/* Agenda */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-dark-950/20">
          {agenda.map(({ time, booking }) => (
            <div key={time} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${booking ? 'bg-dark-800 border-gold-500/40 shadow-lg opacity-100' : 'bg-dark-900/40 border-slate-800/50 opacity-40'}`}>
              <div className="w-16 text-center border-r border-slate-800 pr-4">
                <span className="text-gold-500 font-mono font-bold">{time}</span>
              </div>
              <div className="flex-1">
                {booking ? (
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="text-white font-bold text-lg">{booking.customerName}</p>
                      <p className="text-slate-400 text-sm flex items-center gap-2">
                        <User className="w-3 h-3"/> {booking.barberName} | {booking.serviceName}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleWhatsAppClick(booking)} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition">
                        <MessageCircle className="w-4 h-4"/> Confirmar
                      </button>
                          {isTomorrow(booking.date) && (
                            <button
                              onClick={() => sendReminder(booking)}
                              className="bg-yellow-500 text-white px-3 py-1 rounded"
                            >
                              Recordatorio⏰
                            </button>
                          )}



                      <button onClick={() => onDeleteBooking(booking.id)} className="p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition">
                        <Trash2 className="w-5 h-5" />
                      </button>
                      
                    </div>
                  </div>
                ) : (
                  <span className="text-slate-700 text-sm italic tracking-widest">DISPONIBLE</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;