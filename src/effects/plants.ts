import boardBackLongNight from '../assets/scenes/tablero-largo-noche-fondo.webp'
import boardBackLong from '../assets/scenes/tablero-largo-fondo.webp'
import boardBackTallNight from '../assets/scenes/tablero-vertical-noche-fondo.webp'
import boardBackTall from '../assets/scenes/tablero-vertical-fondo.webp'
import boardBackNight from '../assets/scenes/tablero-noche-fondo.webp'
import boardBack from '../assets/scenes/tablero-fondo.webp'
import studioBackTallNight from '../assets/scenes/estudio-vertical-noche-fondo.webp'
import studioBackTall from '../assets/scenes/estudio-vertical-fondo.webp'
import studioBackNight from '../assets/scenes/estudio-noche-fondo.webp'
import studioBack from '../assets/scenes/estudio-fondo.webp'
import wallBackTallNight from '../assets/scenes/galeria-vertical-noche-fondo.webp'
import wallBackTall from '../assets/scenes/galeria-vertical-fondo.webp'
import wallBackNight from '../assets/scenes/galeria-noche-fondo.webp'
import wallBack from '../assets/scenes/galeria-fondo.webp'
import cornerBackTallNight from '../assets/scenes/rincon-vertical-noche-fondo.webp'
import cornerBackTall from '../assets/scenes/rincon-vertical-fondo.webp'
import cornerBackNight from '../assets/scenes/rincon-noche-fondo.webp'
import cornerBack from '../assets/scenes/rincon-fondo.webp'

/**
 * Dónde hay plantas en cada pintura, para que el viento las mueva.
 * [x, y] es el punto fijo (la maceta), después medio ancho y alto, todo en % del dibujo.
 * Un alto negativo es una planta que cuelga.
 */
export type Plant = [x: number, y: number, halfWidth: number, height: number]
/** `back` trae dos imágenes apiladas: arriba lo que hay detrás de las plantas, abajo su silueta. */
type View = { back: string; nightBack: string; plants: Plant[] }
/** `long` es para una pintura vertical muy alargada, si la escena tiene una. */
export type Painting = { wide: View; tall: View; long?: View }

export const studioPlants: Painting = {
  wide: {
    back: studioBack,
    nightBack: studioBackNight,
    plants: [
      [4, 73, 11, 31],
      [95.5, 86, 9, 19],
      [79, 28, 4.5, 9],
      [78.3, 25, 3.5, -20],
      [94, 20, 6.5, 10],
      [91.3, 22, 2.8, -20],
    ],
  },
  tall: {
    back: studioBackTall,
    nightBack: studioBackTallNight,
    plants: [
      [6, 77, 16, 16],
      [92.5, 84.5, 11, 10.5],
      [67, 54.5, 6, 6],
      [65.5, 53, 5, -11],
      [90, 51, 9, 7],
      [86.5, 50, 3.6, -9],
    ],
  },
}
export const cornerPlants: Painting = {
  wide: {
    back: cornerBack,
    nightBack: cornerBackNight,
    plants: [
      [30, 23, 4.5, 7],
      [29.8, 23, 3, -13],
      [19.5, 35, 4.8, 7],
      [18.3, 35, 2.4, -14],
      [30.5, 47.5, 3.6, 6.5],
    ],
  },
  tall: {
    back: cornerBackTall,
    nightBack: cornerBackTallNight,
    plants: [
      [44, 50.5, 7, 5],
      [43.5, 50.5, 4.5, -8],
      [25, 57.5, 7, 5],
      [22.5, 57, 3, -8],
    ],
  },
}
export const boardPlants: Painting = {
  wide: {
    back: boardBack,
    nightBack: boardBackNight,
    plants: [
      [94.2, 74.5, 6, 19.5],
      [83.1, 54.6, 3, 6],
    ],
  },
  tall: { back: boardBackTall, nightBack: boardBackTallNight, plants: [[92, 72.4, 12, 14.5]] },
  long: { back: boardBackLong, nightBack: boardBackLongNight, plants: [[92, 81.5, 12, 9.8]] },
}
export const wallPlants: Painting = {
  wide: { back: wallBack, nightBack: wallBackNight, plants: [[6, 71, 13, 48]] },
  tall: { back: wallBackTall, nightBack: wallBackTallNight, plants: [[10.5, 70, 24, 29]] },
}
