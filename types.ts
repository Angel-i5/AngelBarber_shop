export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  image: string;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  image: string;
  rating: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  barberId: string;
  barberName: string;
  date: Date;
  time: string;
  customerName: string;
  customerPhone: string;
  status: 'confirmed' | 'pending' | 'completed';
}

export interface BookingState {
  step: number;
  service: Service | null;
  barber: Barber | null;
  date: Date | null;
  time: string | null;
  customerName: string;
  customerPhone: string;
}