import { Service, Barber, Review } from './types';

export const REVIEWS = [
  { name: "Carlos R.", comment: "El mejor degradado de Espino." },
  { name: "Luis M.", comment: "Excelente atención y muy puntual." },
  { name: "Andrés P.", comment: "Ambiente muy agradable y buena música." }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Corte Clásico',
    description: 'Corte de cabello tradicional con tijera y máquina, acabado con navaja.',
    price: 4,
    durationMinutes: 30,
    image: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: 's2',
    name: 'Fade & Estilo',
    description: 'Degradado moderno (Low, Mid, High) con peinado y productos.',
    price: 4,
    durationMinutes: 45,
    image: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: 's3',
    name: 'Afeitado de Barba',
    description: 'Afeitado o perfilado de barba.',
    price: 3,
    durationMinutes: 30,
    image: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: 's4',
    name: 'Combo Completo',
    description: 'Corte de cabello + Barba + Areglo de Cejas.',
    price: 7,
    durationMinutes: 75,
    image: 'https://picsum.photos/400/300?random=4'
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Angel',
    specialty: 'Master Barber',
    image: 'https://picsum.photos/200/200?random=10',
    rating: 5.0
  }
];



export const TIME_SLOTS = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', 
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
];