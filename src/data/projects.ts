import ecommerceJap from '../assets/projects/ecommerce-jap.webp'
import fingRide from '../assets/projects/fing-ride.webp'
import guessNumber from '../assets/projects/guess-number.webp'
import magnolias from '../assets/projects/magnolias.webp'
import portfolio from '../assets/projects/portfolio.webp'
import spendly from '../assets/projects/spendly.webp'
import weatherApp from '../assets/projects/weather-app.webp'
import ximedev from '../assets/projects/ximedev.webp'
import type { Text } from './lang'

export type ProjectKind = 'client' | 'brand' | 'personal' | 'academic'

export interface Project {
  slug: string
  title: string
  kind: ProjectKind
  description: Text
  technologies: string[]
  image?: string
  /** La imagen es un logo: se muestra entera, sin recortar. */
  logo?: boolean
  repository?: string
  demo?: string
  team?: boolean
}

export const projects: Project[] = [
  {
    slug: 'magnolias',
    title: 'Magnolias Cotillón',
    kind: 'client',
    description: [
      'Tienda online para un cliente real: diseño y desarrollo, gestión de productos y variantes, carrito de compras e integración con Supabase.',
      'Online store for a real client: design and development, product and variant management, shopping cart and Supabase integration.',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Supabase'],
    image: magnolias,
    demo: 'https://magnoliascotillon.com',
  },
  {
    slug: 'ximedev',
    title: 'XIME.DEV',
    kind: 'brand',
    description: [
      'El sitio de mi marca, donde ofrezco desarrollo web a pequeños negocios.',
      'The website of my own brand, where I offer web development to small businesses.',
    ],
    technologies: ['React', 'TypeScript', 'HTML', 'CSS', 'Vite'],
    image: ximedev,
    demo: 'https://ximedev.app',
  },
  {
    slug: 'weather-app',
    title: 'Weather App',
    kind: 'personal',
    description: [
      'Condiciones actuales y pronóstico del clima de distintas ciudades, con datos de Open-Meteo.',
      'Current conditions and weather forecast for different cities, with data from Open-Meteo.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Leaflet',
      'Node.js',
      'Vite',
      'Open-Meteo API',
      'OpenWeather API',
    ],
    image: weatherApp,
    repository: 'https://github.com/ximehe/bo-clima',
    demo: 'https://bo-clima.vercel.app/',
  },
  {
    slug: 'spendly',
    title: 'Spendly',
    kind: 'personal',
    description: [
      'Aplicación web para registrar y visualizar gastos de forma simple.',
      'Web app to record and visualize expenses in a simple way.',
    ],
    technologies: ['TypeScript', 'HTML', 'CSS', 'Vite'],
    image: spendly,
    repository: 'https://github.com/ximehe/spendly',
    demo: 'https://spendly-xime.vercel.app',
  },
  {
    slug: 'guess-the-number',
    title: 'Guess the Number',
    kind: 'personal',
    description: [
      'Juego web para adivinar un número secreto con pistas que indican qué tan cerca estás.',
      'Web game where you guess a secret number with clues that tell you how close you are.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS'],
    image: guessNumber,
    repository: 'https://github.com/ximehe/numFounder',
  },
  {
    slug: 'portfolio-anterior',
    title: 'Portfolio anterior',
    kind: 'personal',
    description: [
      'La primera versión de mi portfolio.',
      'The first version of my portfolio.',
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Vite'],
    image: portfolio,
    repository: 'https://github.com/ximehe/portfolio',
    demo: 'https://ximena-hernandez-portfolio.vercel.app/',
  },
  {
    slug: 'ecommerce-jap',
    title: 'E-commerce, Jóvenes a Programar',
    kind: 'academic',
    team: true,
    description: [
      'Tienda online desarrollada en equipo durante Jóvenes a Programar.',
      'Online store built as a team during Jóvenes a Programar.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'API de e-Mercado'],
    image: ecommerceJap,
    repository: 'https://github.com/ximehe/Proyecto-e-commerce-JAP',
    demo: 'https://proyecto-e-commerce-jap.vercel.app/login.html',
  },
  {
    slug: 'fing-ride-sharing',
    title: 'Fing Ride Sharing',
    kind: 'academic',
    team: true,
    description: [
      'Gestión de usuarios y viajes, desarrollada en equipo con programación orientada a objetos, estructuras de datos y patrones de diseño.',
      'User and trip management, built as a team with object-oriented programming, data structures and design patterns.',
    ],
    technologies: ['C++', 'POO', 'Git', 'GitLab'],
    image: fingRide,
    logo: true,
    repository: 'https://gitlab.fing.edu.uy/santiago.montero/aplicacion-de-gestion-de-viajes-c',
  },
]
