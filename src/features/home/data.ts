import { Brush, Droplets, HeartHandshake, MessageCircleHeart, ScanSearch, Scissors, Sparkles } from 'lucide-react'

// Textos de ejemplo: edítalos con los servicios reales del salón.
export const services = [
  {
    id: 'alaciados',
    image: '/assets/gallery/g1.webp',
    number: '01',
    title: 'Alaciados',
    text: 'Cabello liso, brillante y manejable, con un resultado que se siente como seda.',
    points: ['Diagnóstico de tu tipo de cabello', 'Técnica a tu medida', 'Cuidado para conservarlo'],
    icon: Sparkles,
    tone: 'bg-plum text-white',
    accent: 'text-primary',
  },
  {
    id: 'tratamientos',
    image: '/assets/gallery/g2.webp',
    number: '02',
    title: 'Tratamientos',
    text: 'Hidratación y nutrición profunda para devolverle vida, fuerza y brillo a tu cabello.',
    points: ['Hidratación profunda', 'Reparación de puntas', 'Brillo y suavidad'],
    icon: Droplets,
    tone: 'bg-secondary text-white',
    accent: 'text-white',
  },
  {
    id: 'maquillaje',
    image: '/assets/gallery/g3.webp',
    number: '03',
    title: 'Maquillaje',
    text: 'Un look pensado para ti, para cada evento y cada momento en que quieras lucir increíble.',
    points: ['Social y de evento', 'Piel luminosa', 'Duración todo el día'],
    icon: Brush,
    tone: 'bg-primary text-plum',
    accent: 'text-secondary',
  },
  {
    id: 'peinados',
    image: '/assets/gallery/g4.webp',
    number: '04',
    title: 'Peinados',
    text: 'Ondas, recogidos y acabados elegantes que resaltan tu estilo natural.',
    points: ['Peinados de evento', 'Ondas y brushing', 'Recogidos'],
    icon: Scissors,
    tone: 'bg-cream text-plum',
    accent: 'text-secondary',
  },
] as const

export const steps = [
  { number: '01', icon: MessageCircleHeart, title: 'Consulta', text: 'Platicamos de lo que buscas y revisamos tu cabello.' },
  { number: '02', icon: ScanSearch, title: 'Diagnóstico', text: 'Elegimos la técnica y los productos ideales para ti.' },
  { number: '03', icon: Sparkles, title: 'Tu servicio', text: 'Te consentimos mientras trabajamos en tu transformación.' },
  { number: '04', icon: HeartHandshake, title: 'Cuidado en casa', text: 'Te damos recomendaciones para conservar el resultado.' },
]

export const gallery = [
  { src: '/assets/gallery/g1.webp', label: 'Alaciados' },
  { src: '/assets/gallery/g2.webp', label: 'Tratamientos' },
  { src: '/assets/gallery/g3.webp', label: 'Maquillaje' },
  { src: '/assets/gallery/g4.webp', label: 'Peinados' },
  { src: '/assets/gallery/g5.webp', label: 'Alaciados' },
  { src: '/assets/gallery/g6.webp', label: 'Tratamientos' },
]

// Del lema del logo
export const values = [
  { word: 'Cuídate', text: 'Tu cabello y tu piel merecen atención y productos de calidad.' },
  { word: 'Resalta', text: 'Potenciamos lo que ya te hace única, sin perder tu esencia.' },
  { word: 'Brilla', text: 'Sal con la confianza de verte y sentirte increíble.' },
]
