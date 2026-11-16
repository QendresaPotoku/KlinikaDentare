import type { ImageMetadata } from 'astro';

import roomLight from '../assets/photos/room-light.jpg';
import roomWide from '../assets/photos/room-wide.jpg';
import roomOrange from '../assets/photos/room-orange.jpg';
import roomArt from '../assets/photos/room-art.jpg';
import chairWindow from '../assets/photos/chair-window.jpg';
import instrumentsStill from '../assets/photos/instruments-still.jpg';
import mirrorBlur from '../assets/photos/mirror-blur.jpg';
import treatmentCamera from '../assets/photos/treatment-camera.jpg';
import patientMirror from '../assets/photos/patient-mirror.jpg';
import surgeryClinic from '../assets/photos/surgery-clinic.webp';
import alignerHand from '../assets/photos/aligner-hand.jpg';
import implantModel from '../assets/photos/implant-model.jpg';
import heroInstruments from '../assets/photos/hero-instruments.jpg';

export type GalleryCategory = 'interior' | 'team' | 'treatment' | 'cases';

export interface GalleryItem {
  image: ImageMetadata;
  category: GalleryCategory;
  alt: string;
  /** Shape in the editorial grid. */
  shape: 'tall' | 'wide' | 'square' | 'large';
  /** Which part of the photo stays in view when the square tile crops it (CSS object-position). Defaults to centre. */
  focus?: string;
}

/**
 * The clinic's own photos, plus stock photos that show no people.
 * Do not add stock photos with people in them.
 * Patient cases: add only with written patient consent.
 */
export const gallery: GalleryItem[] = [
  { image: treatmentCamera, category: 'team', alt: 'Dentist examining a patient with the intraoral camera on screen', shape: 'large', focus: '20% 50%' },
  { image: surgeryClinic, category: 'team', alt: 'Two dentists performing oral surgery', shape: 'tall', focus: '50% 40%' },
  { image: patientMirror, category: 'treatment', alt: 'Patient smiling at her new teeth in a hand mirror', shape: 'wide', focus: '60% 50%' },
  { image: alignerHand, category: 'treatment', alt: 'Clear aligner held up to the camera', shape: 'tall', focus: '50% 60%' },
  { image: roomLight, category: 'interior', alt: 'Dental treatment room with natural light', shape: 'large' },
  { image: chairWindow, category: 'interior', alt: 'Dental chair beside a window', shape: 'tall' },
  { image: instrumentsStill, category: 'treatment', alt: 'Dental instruments on a white surface', shape: 'tall' },
  { image: roomWide, category: 'interior', alt: 'Bright dental treatment room', shape: 'wide' },
  { image: mirrorBlur, category: 'treatment', alt: 'Dental mirror in front of a treatment chair', shape: 'tall' },
  { image: roomOrange, category: 'interior', alt: 'Treatment room with dental chair', shape: 'square' },
  { image: roomArt, category: 'interior', alt: 'Dental chair in a room with artwork', shape: 'wide' },
  { image: implantModel, category: 'treatment', alt: 'Model of a dental implant beside natural teeth', shape: 'wide' },
  { image: heroInstruments, category: 'treatment', alt: 'Dental handpieces on the treatment unit', shape: 'wide' },
];
