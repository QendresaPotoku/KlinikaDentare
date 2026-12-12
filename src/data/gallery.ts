import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

import surgery from '../assets/clinic/surgery.jpg';
import laserGlasses from '../assets/clinic/laser-glasses.jpg';
import doctorsTogether from '../assets/clinic/doctors-together.jpg';
import prostheticsModel from '../assets/clinic/prosthetics-model.jpg';
import alignerCase from '../assets/clinic/aligner-case.jpg';
// Patients who agreed to be photographed
import patientMirror from '../assets/clinic/patient-mirror.jpg';
import alignerHand from '../assets/clinic/aligner-hand.jpg';
import veneerKit from '../assets/clinic/veneer-kit.jpg';
import narta from '../assets/clinic/narta.jpg';
import baFrontGap from '../assets/clinic/ba-front-gap.jpg';
// Before (top) and after (bottom), without the Albanian "para"/"pas" text of the original posts
import case1 from '../assets/ba/case-1.jpg';
import case2 from '../assets/ba/case-2.jpg';
import case3 from '../assets/ba/case-3.jpg';
import case4 from '../assets/ba/case-4.jpg';
import case5 from '../assets/ba/case-5.jpg';
import case6 from '../assets/ba/case-6.jpg';
import case7 from '../assets/ba/case-7.jpg';
import baAligners from '../assets/ba/aligners.jpg';
import baLowerArch from '../assets/ba/lower-arch.jpg';
import petrit from '../assets/team/petrit.jpg';
import vlera from '../assets/team/vlera.jpg';

/** 'interior' has no filter button while the clinic has no photos of its empty rooms. */
export type GalleryCategory = 'interior' | 'team' | 'treatment' | 'cases';

export interface GalleryItem {
  image: ImageMetadata;
  category: GalleryCategory;
  /** Description in each language (screen readers, and the label of the full-size view). */
  alt: Record<Lang, string>;
  /** Shape in the editorial grid. */
  shape: 'tall' | 'wide' | 'square' | 'large';
  /** Which part of the photo stays in view when the square tile crops it (CSS object-position). Defaults to centre. */
  focus?: string;
}

/**
 * The clinic's own photos, as published on its Google Maps, Facebook and Instagram pages
 * (originals and sources: clinic-photos-originals/SOURCES.md, next to the project).
 * Patient faces only with their permission (the two patient photos below); otherwise the doctors,
 * their daughter Narta, and close-ups of teeth.
 */
export const gallery: GalleryItem[] = [
  {
    image: patientMirror, category: 'treatment', shape: 'large', focus: '45% 50%',
    alt: { sq: 'Dr. Vlera i tregon një pacienteje buzëqeshjen e re në pasqyrë', en: 'Dr. Vlera shows a patient her new smile in a hand mirror', de: 'Dr. Vlera zeigt einer Patientin ihr neues Lächeln im Handspiegel' },
  },
  {
    image: alignerHand, category: 'treatment', shape: 'tall', focus: '50% 50%',
    alt: { sq: 'Një pacientje mban maskerinën e saj transparente', en: 'A patient holding her clear aligner', de: 'Eine Patientin hält ihren transparenten Aligner' },
  },
  {
    image: surgery, category: 'treatment', shape: 'tall', focus: '50% 35%',
    alt: { sq: 'Dr. Petrit dhe Dr. Vlera gjatë një ndërhyrjeje kirurgjikale', en: 'Dr. Petrit and Dr. Vlera performing oral surgery', de: 'Dr. Petrit und Dr. Vlera bei einem oralchirurgischen Eingriff' },
  },
  {
    image: prostheticsModel, category: 'treatment', shape: 'wide',
    alt: { sq: 'Model dentar me kartëvizitën e Dr. Vlerës', en: 'Dental model with Dr. Vlera’s card', de: 'Zahnmodell mit der Visitenkarte von Dr. Vlera' },
  },
  {
    image: laserGlasses, category: 'team', shape: 'tall', focus: '50% 30%',
    alt: { sq: 'Dr. Vlera me syze mbrojtëse', en: 'Dr. Vlera wearing protective glasses', de: 'Dr. Vlera mit Schutzbrille' },
  },
  {
    image: doctorsTogether, category: 'team', shape: 'square',
    alt: { sq: 'Dr. Vlera dhe Dr. Petrit në klinikë', en: 'Dr. Vlera and Dr. Petrit at the clinic', de: 'Dr. Vlera und Dr. Petrit in der Praxis' },
  },
  {
    image: alignerCase, category: 'treatment', shape: 'tall', focus: '50% 65%',
    alt: { sq: 'Maskerina transparente në kutinë e saj', en: 'Clear aligner in its case', de: 'Transparenter Aligner in seiner Box' },
  },
  {
    image: veneerKit, category: 'treatment', shape: 'wide',
    alt: { sq: 'Set për faseta kompozite', en: 'Composite veneer kit', de: 'Set für Komposit-Veneers' },
  },
  {
    image: petrit, category: 'team', shape: 'tall', focus: '50% 30%',
    alt: { sq: 'Dr. Petrit Hoxha', en: 'Dr. Petrit Hoxha', de: 'Dr. Petrit Hoxha' },
  },
  {
    image: vlera, category: 'team', shape: 'tall', focus: '50% 30%',
    alt: { sq: 'Dr. Vlera Hoxha', en: 'Dr. Vlera Hoxha', de: 'Dr. Vlera Hoxha' },
  },
  {
    image: narta, category: 'team', shape: 'tall', focus: '50% 40%',
    alt: { sq: 'Trajtimi i fëmijëve me kujdes', en: 'Gentle, careful treatment for children', de: 'Behutsame Behandlung für Kinder' },
  },
  { image: case1, category: 'cases', shape: 'square', alt: ba('mbyllja e hapësirës mes dhëmbëve të përparmë', 'closed front-tooth gap', 'Lücke zwischen den Frontzähnen geschlossen') },
  { image: case2, category: 'cases', shape: 'square', alt: ba('dhëmbët e përparmë të restauruar', 'front teeth restored', 'Frontzähne wiederhergestellt') },
  { image: case3, category: 'cases', shape: 'square', alt: ba('dhëmbët e përparmë të restauruar', 'front teeth restored', 'Frontzähne wiederhergestellt') },
  { image: case4, category: 'cases', shape: 'square', alt: ba('dhëmbët e poshtëm të pastruar dhe të restauruar', 'lower teeth cleaned and restored', 'untere Zähne gereinigt und wiederhergestellt') },
  { image: case5, category: 'cases', shape: 'square', alt: ba('dhëmbët e përparmë që mungonin, të zëvendësuar', 'missing front teeth replaced', 'fehlende Frontzähne ersetzt') },
  { image: case6, category: 'cases', shape: 'square', alt: ba('hapësirat të mbyllura, dhëmbët e sipërm të restauruar', 'gaps closed, upper teeth restored', 'Lücken geschlossen, obere Zähne wiederhergestellt') },
  { image: case7, category: 'cases', shape: 'square', alt: ba('kurora në dhëmbët e sipërm', 'upper teeth crowned', 'obere Zähne überkront') },
  { image: baAligners, category: 'cases', shape: 'square', alt: ba('hapësira mes dhëmbëve të përparmë e mbyllur me maskerina', 'front-tooth gap closed with clear aligners', 'Frontzahnlücke mit Alignern geschlossen') },
  { image: baLowerArch, category: 'cases', shape: 'square', alt: ba('dhëmbët e poshtëm që mungonin, të zëvendësuar me protezë parciale', 'missing lower teeth replaced with a partial denture', 'fehlende untere Zähne durch eine Teilprothese ersetzt') },
  { image: baFrontGap, category: 'cases', shape: 'square', focus: '50% 25%', alt: ba('dhëmbët e përparmë të restauruar', 'front teeth restored', 'Frontzähne wiederhergestellt') },
];

/** Alt text for a before/after pair, with the same lead-in in each language. */
function ba(sq: string, en: string, de: string): Record<Lang, string> {
  return { sq: `Para dhe pas: ${sq}`, en: `Before and after: ${en}`, de: `Vorher und nachher: ${de}` };
}
