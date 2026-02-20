import React, { useState } from 'react';
import { Service, BookingState, Booking, Barber } from '../types';
import { SERVICES, BARBERS, TIME_SLOTS } from '../constants';
import { Clock, Check, ChevronLeft, Scissors, X, Calendar as CalendarIcon } from 'lucide-react';

interface BookingFormProps {
  onClose: () => void;
  onConfirm: (booking: Booking) => void;
  existingBookings: Booking[]; // Prop crucial para bloquear horarios
  isLoading?: boolean;
}

const BookingForm: React.FC<BookingFormProps> = ({ onClose, onConfirm, existingBookings, isLoading}) => {
  const today = new Date().toISOString().split('T')[0];

  const [state, setState] = useState<BookingState & { selectedDateString: string }>({
    step: 1,
    service: null,
    barber: BARBERS[0],
    date: null,
    time: null,
    customerName: '',
    customerPhone: '',
    selectedDateString: today 
  });

  const nextStep = () => setState(prev => ({ ...prev, step: prev.step + 1 }));
  const prevStep = () => setState(prev => ({ ...prev, step: prev.step - 1 }));

  const handleServiceSelect = (service: Service) => {
    setState(prev => ({ ...prev, service }));
    nextStep();
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setState(prev => ({ ...prev, selectedDateString: e.target.value, time: null }));
  };

  const handleTimeSelect = (time: string) => {
    const [year, month, day] = state.selectedDateString.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    setState(prev => ({ ...prev, time, date: dateObj }));
    nextStep();
  };

  const getAvailableSlots = () => {
    // Filtramos las citas que coinciden con la fecha seleccionada
    const occupiedTimes = existingBookings
      .filter(b => {
        const bDate = new Date(b.date).toISOString().split('T')[0];
        return bDate === state.selectedDateString;
      })
      .map(b => b.time);

    return TIME_SLOTS.map(time => ({
      time,
      isOccupied: occupiedTimes.includes(time)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state.service && state.barber && state.time && state.date) {
      const newBooking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        serviceId: state.service.id,
        serviceName: state.service.name,
        barberId: state.barber.id,
        barberName: state.barber.name,
        date: state.date,
        time: state.time,
        customerName: state.customerName,
        customerPhone: state.customerPhone,
        status: 'pending'
      };
      onConfirm(newBooking);
    }
  };

  // --- RENDERS DE PASOS ---
  const renderStep1_Services = () => (
    <div className="space-y-4 animate-in fade-in duration-300">
      <h3 className="text-xl font-serif text-white mb-4">Selecciona un Servicio</h3>
      <div className="grid grid-cols-1 gap-3">
        {SERVICES.map(service => (
          <button
            key={service.id}
            onClick={() => handleServiceSelect(service)}
            className="flex items-center justify-between p-4 rounded-xl border border-slate-700 bg-dark-900 hover:border-gold-500 hover:bg-dark-800 transition group"
          >
            <div className="text-left">
              <span className="block font-bold text-white group-hover:text-gold-400">{service.name}</span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {service.durationMinutes} min
              </span>
            </div>
            <span className="text-gold-500 font-bold text-lg">${service.price}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2_DateTime = () => {
    const slots = getAvailableSlots();
    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <div>
          <label className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-3 block">1. Elige el Día</label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="date" 
              min={today}
              value={state.selectedDateString}
              onChange={handleDateChange}
              className="w-full bg-dark-800 border border-slate-700 rounded-lg py-3 pl-12 pr-4 text-white focus:border-gold-500 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-3 block">2. Elige la Hora</label>
          <div className="grid grid-cols-3 gap-2">
            {slots.map(({ time, isOccupied }) => (
              <button
                key={time}
                disabled={isOccupied}
                onClick={() => handleTimeSelect(time)}
                className={`py-3 rounded-lg border text-sm font-bold transition
                  ${isOccupied 
                    ? 'bg-dark-950 border-slate-800 text-slate-600 cursor-not-allowed line-through' 
                    : 'bg-dark-900 border-slate-700 text-slate-200 hover:border-gold-500 hover:text-gold-400'
                  }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderStep3_Details = () => (
    <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-300">
      <div className="bg-gold-500/10 border border-gold-500/20 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-gold-500 uppercase mb-2">Resumen de Cita</h4>
        <p className="text-white text-sm">
          {state.service?.name} con <span className="text-gold-400">{state.barber?.name}</span>
        </p>
        <p className="text-white text-sm font-bold">
          {state.selectedDateString} a las {state.time}
        </p>
      </div>
      <div className="space-y-4">
        <input
          required
          type="text"
          placeholder="Tu nombre"
          value={state.customerName}
          onChange={e => setState(prev => ({ ...prev, customerName: e.target.value }))}
          className="w-full bg-dark-800 border border-slate-700 rounded-lg p-3 text-white focus:border-gold-500 outline-none"
        />
        <input
          required
          type="tel"
          pattern="[0-9]{10,15}"
          placeholder="WhatsApp (Ej: 58412...)"
          value={state.customerPhone}
          onChange={e => setState(prev => ({ ...prev, customerPhone: e.target.value }))}
          className="w-full bg-dark-800 border border-slate-700 rounded-lg p-3 text-white focus:border-gold-500 outline-none"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gold-500 hover:bg-gold-600 disabled:bg-slate-700 text-dark-950 font-bold py-4 rounded-xl transition shadow-lg shadow-gold-500/20"
      >
        {isLoading ? "Procesando..." : "Confirmar Mi Espacio"}
      </button>

    </form>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-dark-950 border border-slate-800 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
        <div className="p-5 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Scissors className="w-5 h-5 text-gold-500" />
            <span className="font-bold text-white text-sm uppercase tracking-tighter">Paso {state.step} de 3</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white"><X /></button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {state.step === 1 && renderStep1_Services()}
          {state.step === 2 && renderStep2_DateTime()}
          {state.step === 3 && renderStep3_Details()}
        </div>

        {state.step > 1 && (
          <div className="p-4 bg-dark-900 flex">
            <button onClick={prevStep} className="flex items-center gap-2 text-slate-400 text-sm font-bold">
              <ChevronLeft className="w-4 h-4" /> Volver
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingForm;