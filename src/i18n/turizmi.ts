/**
 * Copy for the dental tourism page (src/components/pages/TurizmiPage.astro), in all three languages.
 * The Albanian text is the supplied design, word for word. English and German follow it closely.
 * Treatment links are added by the page: `slug` is the Albanian slug, looked up per language.
 */
import type { Lang } from './index';

export interface TurizmiCopy {
  hero: { label: string; title: [string, string]; intro: string; plan: string; whatsapp: string; credit: string; creditPlace: string };
  plan: {
    label: string;
    title: [string, string];
    text: string;
    treatmentLabel: string;
    arrival: string;
    departure: string;
    clear: string;
    submit: string;
    fine: [string, string];
    viewTreatment: string;
    allTreatments: string;
    estimateNote: string;
  };
  /** [sq slug, name, time estimate, note, "not sure yet" choice] */
  treatments: { slug: string; name: string; time: string; note: string; generic?: boolean }[];
  dates: { past: string; returnBefore: string; stayOne: string; stayMany: string; both: string; months: string[]; format: string };
  draft: { general: string; base: string; whenRange: string; whenSame: string; service: string; during: string };
  steps: { label: string; title: [string, string]; items: { title: string; text: string }[]; mapLabel: string; caption: string; cities: [string, string, string, string, string]; target: string };
  doctors: { label: string; title: [string, string]; text: string; gallery: string; profile: string; people: [string, string]; roles: [string, string] | null };
  faq: { label: string; title: [string, string]; topics: [string, string, string]; topicLabel: string; ask: string; askDrafts: [string, string, string]; groups: [string, string][][] };
  contact: { label: string; title: [string, string]; address: string; street: [string, string]; directions: string; hours: string; days: [string, string, string] };
  dialog: { title: string; label: string; fine: string; send: string; close: string };
}

const sq: TurizmiCopy = {
  hero: {
    label: 'Turizmi dentar · Prishtinë',
    title: ['Kujdes dentar gjatë', 'qëndrimit në Kosovë.'],
    intro: 'Edhe nëse vini vetëm për pak ditë, mund të flasim paraprakisht për trajtimin dhe sa vizita mund t’ju duhen.',
    plan: 'Planifiko vizitën',
    whatsapp: 'WhatsApp',
    creditPlace: 'Prishtinë',
    credit: 'Foto nga {name}',
  },
  plan: {
    label: 'Planifikimi i vizitës',
    title: ['Sa kohë duhet', 'të qëndroj?'],
    text: 'Zgjidhni trajtimin për të parë sa kohë mund t’ju duhet. Datat mund t’i lini bosh nëse ende nuk i keni vendosur.',
    treatmentLabel: 'Trajtimi që ju intereson',
    arrival: 'Data e ardhjes',
    departure: 'Data e kthimit',
    clear: 'Fshi datat',
    submit: 'Përgatit mesazhin për WhatsApp',
    fine: ['Mund ta ndryshoni mesazhin para se ta dërgoni.', 'Terminin e konfirmon klinika.'],
    viewTreatment: 'Shiko trajtimin',
    allTreatments: 'Të gjitha trajtimet',
    estimateNote: 'Afatet janë orientuese. Plani përfundimtar përcaktohet pas kontrollit në klinikë.',
  },
  treatments: [
    { slug: 'implantet-dentare', name: 'Implantet dentare', time: 'Dy qëndrime', note: 'Rreth 7–10 ditë për ardhjen e parë dhe 1–2 javë për të dytën, zakonisht pas 3–6 muajsh.' },
    { slug: '', name: 'Kontroll i përgjithshëm', time: '1–2 ditë', note: 'Mund të filloni me një kontroll edhe nëse nuk e dini cili trajtim ju duhet.' },
    { slug: 'pastrimi-dhe-mishrat', name: 'Pastrimi profesional', time: '1–2 ditë', note: '' },
    { slug: 'mbushjet-dhe-kanalet', name: 'Mbushjet', time: '1–2 ditë', note: '' },
    { slug: 'nxjerrja-e-dhembeve-dhe-kirurgjia', name: 'Nxjerrje e thjeshtë', time: '1–2 ditë', note: '' },
    { slug: 'nxjerrja-e-dhembeve-dhe-kirurgjia', name: 'Nxjerrje kirurgjikale', time: '7–10 ditë', note: 'Përfshihet edhe kontrolli pas ndërhyrjes.' },
    { slug: 'mbushjet-dhe-kanalet', name: 'Trajtimi i kanaleve', time: '1–2 javë', note: 'Me kurorë, zakonisht 2–3 javë.' },
    { slug: 'kurorat-dhe-urat', name: 'Kurorat dhe urat', time: '1–3 javë', note: '' },
    { slug: 'estetika-dhe-zbardhimi', name: 'Fasetat dentare', time: '1–3 javë', note: '' },
    { slug: 'protezat', name: 'Protezat dentare', time: '3–6 javë', note: 'Planifikoni edhe disa ditë për rregullimet.' },
    { slug: 'ortodoncia', name: 'Ortodoncia', time: 'Kontrolle të rregullta', note: 'Diskutoni me mjekun sa shpesh duhet të ktheheni.' },
    { slug: '', name: 'Nuk e di ende', time: 'Filloni me një kontroll', note: 'Mjeku ju shpjegon çfarë mund të bëhet gjatë kësaj vizite.', generic: true },
  ],
  dates: {
    past: 'Zgjidhni data nga sot e tutje.',
    returnBefore: 'Data e kthimit duhet të jetë në ditën e ardhjes ose më vonë.',
    stayOne: 'Qëndrimi juaj · {n} ditë, përfshirë ardhjen dhe kthimin.',
    stayMany: 'Qëndrimi juaj · {n} ditë, përfshirë ardhjen dhe kthimin.',
    both: 'Plotësoni të dyja datat ose fshijini për të vazhduar.',
    months: 'janar shkurt mars prill maj qershor korrik gusht shtator tetor nëntor dhjetor'.split(' '),
    format: '{d} {m} {y}',
  },
  draft: {
    general: 'Përshëndetje! Kam një pyetje për një vizitë në klinikën tuaj.',
    base: 'Përshëndetje! {when}Dëshiroj të caktoj një konsultë.{service} A keni ndonjë termin të lirë{during}?',
    whenRange: 'Do të jem në Kosovë nga {a} deri më {b}. ',
    whenSame: 'Më {a} do të jem në Kosovë. ',
    service: ' Më intereson ky shërbim: {name}.',
    during: ' gjatë qëndrimit tim',
  },
  steps: {
    label: 'Hap pas hapi',
    title: ['Nga mesazhi i parë', 'deri te kontrolli.'],
    items: [
      { title: 'Para udhëtimit', text: 'Mjafton të na tregoni çfarë ju shqetëson ose cili trajtim ju intereson.' },
      { title: 'Caktimi i terminit', text: 'Shqyrtojmë oraret e lira dhe konfirmojmë së bashku vizitën e parë në Prishtinë.' },
      { title: 'Në klinikë', text: 'Pas kontrollit, mjeku ju shpjegon mundësitë dhe ju jep me shkrim planin dhe numrin e vizitave.' },
      { title: 'Pas kthimit në shtëpi', text: 'Merrni udhëzimet për kujdesin pas trajtimit dhe diskutoni me mjekun kur duhet të ktheheni për kontroll.' },
    ],
    mapLabel: 'Lidhje ilustruese nga Zvicra, Gjermania dhe Austria drejt Prishtinës',
    caption: 'Hartë ilustruese · Natural Earth',
    cities: ['Gjenevë', 'Zyrih', 'Shtutgart', 'Mynih', 'Vjenë'],
    target: 'Prishtinë',
  },
  doctors: {
    label: 'Mjekët tanë',
    title: ['Kush do t’ju', 'trajtojë?'],
    text: 'Të dy mjekët përfunduan specializimet në Zagreb në vitin 2015.',
    gallery: 'Shihni rastet para dhe pas',
    profile: 'Shiko profilin',
    people: ['Dr. Petrit Hoxha', 'Dr. Vlera Hoxha'],
    roles: ['Specialist i kirurgjisë orale', 'Magjistër dhe specialiste e protetikës stomatologjike'],
  },
  faq: {
    label: 'Vizita në klinikë',
    title: ['Pyetje të ', 'shpeshta'],
    topics: ['Terminet', 'Trajtimet', 'Pas kthimit'],
    topicLabel: 'Zgjidhni temën',
    ask: 'Keni pyetje të tjera? Na shkruani',
    askDrafts: [
      'Përshëndetje! Desha të pyes për një termin. ',
      'Përshëndetje! Desha të pyes për një trajtim. ',
      'Përshëndetje! Kam një pyetje pas trajtimit që bëra te ju. ',
    ],
    groups: [
      [
        ['Vij në korrik. A mund ta caktoj terminin që tani?', 'Po. Për verën dhe festat e fundvitit, është mirë të flasim disa javë përpara. Mund ta caktojmë terminin me WhatsApp ose me telefon.'],
        ['A punoni edhe të shtunave?', 'Po, të shtunave nga ora 11:00 deri në 14:00. Për të shtunën ju sugjerojmë ta caktoni terminin paraprakisht.'],
        ['A mund të vijmë dy veta në të njëjtën ditë?', 'Mund të shohim a ka dy termine njëri pas tjetrit. Na tregoni çfarë i duhet secilit, që të llogarisim sa kohë duhet për të dy.'],
      ],
      [
        ['Kam vetëm një javë në Kosovë. A më del koha për kurora?', 'Për kurora zakonisht duhen 1–3 javë. Një javë mund të jetë e shkurtër, ndaj është mirë që kontrolli të bëhet në fillim të qëndrimit. Pas kontrollit e dimë nëse mund të përfundojnë para kthimit.'],
        ['Për implante, a duhet të vij dy herë?', 'Zakonisht po. Mes dy vizitave kalojnë 3–6 muaj. Pas kontrollit, mjeku ju tregon sa ditë duhet të qëndroni secilën herë.'],
        ['A mund të vij vetëm për kontroll e të vendos më vonë?', 'Po. Mund të bëni vetëm kontrollin, të njiheni me mundësitë e trajtimit dhe të vendosni kur ju përshtatet të filloni.'],
      ],
      [
        ['A duhet të kthehem në Prishtinë për çdo kontroll?', 'Varet nga trajtimi. Para se të largoheni, mjeku ju tregon cilat kontrolle mund t’i bëni aty ku jetoni dhe për cilat duhet të vini në klinikë.'],
        ['Po nëse kam një shqetësim pasi të kthehem?', 'Mund të na telefononi ose të na shkruani në WhatsApp. Nëse keni nevojë për ndihmë të menjëhershme, drejtojuni një dentisti aty ku jeni.'],
        ['Vij prapë për Vit të Ri. A mund ta vazhdoj atëherë trajtimin?', 'Kjo varet nga faza e trajtimit. Mjeku mund t’ju tregojë nëse vizita tjetër mund të presë deri në fund të vitit apo duhet bërë më herët.'],
      ],
    ],
  },
  contact: {
    label: 'Kontakti',
    title: ['Klinika jonë', 'në Prishtinë'],
    address: 'Adresa',
    street: ['Rruga Muharrem Fejza', 'Royal City, Lamela B, nr. 3'],
    directions: 'Merr udhëzimet',
    hours: 'Orari i punës',
    days: ['Hënë – Premte', 'E shtunë', 'E diel'],
  },
  dialog: {
    title: 'Mesazhi juaj',
    label: 'Kontrolloni mesazhin para se të vazhdoni',
    fine: 'Kur hapni WhatsApp, teksti i kalon aplikacionit. Dërgimin e bëni vetë atje.',
    send: 'Hap WhatsApp',
    close: 'Mbyll',
  },
};

const en: TurizmiCopy = {
  hero: {
    label: 'Dental tourism · Prishtina',
    title: ['Dental care during', 'your stay in Kosovo.'],
    intro: 'Even if you are only here for a few days, we can talk about the treatment beforehand and how many visits you may need.',
    plan: 'Plan your visit',
    whatsapp: 'WhatsApp',
    creditPlace: 'Prishtina',
    credit: 'Photo by {name}',
  },
  plan: {
    label: 'Planning your visit',
    title: ['How long do I', 'need to stay?'],
    text: 'Choose a treatment to see how much time you may need. You can leave the dates empty if you have not decided yet.',
    treatmentLabel: 'Treatment you are interested in',
    arrival: 'Arrival date',
    departure: 'Return date',
    clear: 'Clear dates',
    submit: 'Prepare the WhatsApp message',
    fine: ['You can edit the message before you send it.', 'The clinic confirms the appointment.'],
    viewTreatment: 'View treatment',
    allTreatments: 'All treatments',
    estimateNote: 'Timings are estimates. The final plan is set after the examination at the clinic.',
  },
  treatments: [
    { slug: 'implantet-dentare', name: 'Dental implants', time: 'Two stays', note: 'About 7–10 days for the first visit and 1–2 weeks for the second, usually after 3–6 months.' },
    { slug: '', name: 'General check-up', time: '1–2 days', note: 'You can start with a check-up even if you do not know which treatment you need.' },
    { slug: 'pastrimi-dhe-mishrat', name: 'Professional cleaning', time: '1–2 days', note: '' },
    { slug: 'mbushjet-dhe-kanalet', name: 'Fillings', time: '1–2 days', note: '' },
    { slug: 'nxjerrja-e-dhembeve-dhe-kirurgjia', name: 'Simple extraction', time: '1–2 days', note: '' },
    { slug: 'nxjerrja-e-dhembeve-dhe-kirurgjia', name: 'Surgical extraction', time: '7–10 days', note: 'The follow-up check is included.' },
    { slug: 'mbushjet-dhe-kanalet', name: 'Root canal treatment', time: '1–2 weeks', note: 'With a crown, usually 2–3 weeks.' },
    { slug: 'kurorat-dhe-urat', name: 'Crowns and bridges', time: '1–3 weeks', note: '' },
    { slug: 'estetika-dhe-zbardhimi', name: 'Dental veneers', time: '1–3 weeks', note: '' },
    { slug: 'protezat', name: 'Dentures', time: '3–6 weeks', note: 'Allow a few more days for adjustments.' },
    { slug: 'ortodoncia', name: 'Orthodontics', time: 'Regular check-ups', note: 'Ask the dentist how often you will need to come back.' },
    { slug: '', name: 'Not sure yet', time: 'Start with a check-up', note: 'The dentist explains what can be done during this visit.', generic: true },
  ],
  dates: {
    past: 'Choose dates from today onwards.',
    returnBefore: 'The return date must be on or after the arrival date.',
    stayOne: 'Your stay · {n} day, including arrival and return.',
    stayMany: 'Your stay · {n} days, including arrival and return.',
    both: 'Fill in both dates or clear them to continue.',
    months: 'January February March April May June July August September October November December'.split(' '),
    format: '{d} {m} {y}',
  },
  draft: {
    general: 'Hello! I have a question about a visit to your clinic.',
    base: 'Hello! {when}I would like to arrange a consultation.{service} Do you have any free appointments{during}?',
    whenRange: 'I will be in Kosovo from {a} to {b}. ',
    whenSame: 'I will be in Kosovo on {a}. ',
    service: ' I am interested in this service: {name}.',
    during: ' during my stay',
  },
  steps: {
    label: 'Step by step',
    title: ['From the first message', 'to the check-up.'],
    items: [
      { title: 'Before you travel', text: 'Just tell us what is bothering you or which treatment interests you.' },
      { title: 'Booking the appointment', text: 'We look at the free slots and confirm your first visit in Prishtina together.' },
      { title: 'At the clinic', text: 'After the examination, the dentist explains your options and gives you the plan and the number of visits in writing.' },
      { title: 'After you get home', text: 'You receive instructions for aftercare and discuss with the dentist when to come back for a check-up.' },
    ],
    mapLabel: 'Illustrative connections from Switzerland, Germany and Austria to Prishtina',
    caption: 'Illustrative map · Natural Earth',
    cities: ['Geneva', 'Zurich', 'Stuttgart', 'Munich', 'Vienna'],
    target: 'Prishtina',
  },
  doctors: {
    label: 'Our doctors',
    title: ['Who will', 'treat you?'],
    text: 'Both doctors completed their specialist training in Zagreb in 2015.',
    gallery: 'See before and after cases',
    profile: 'View profile',
    people: ['Dr. Petrit Hoxha', 'Dr. Vlera Hoxha'],
    roles: null, // taken from the shared doctor profiles
  },
  faq: {
    label: 'Visiting the clinic',
    title: ['Frequently asked ', 'questions'],
    topics: ['Appointments', 'Treatments', 'After you return'],
    topicLabel: 'Choose a topic',
    ask: 'Have other questions? Write to us',
    askDrafts: [
      'Hello! I would like to ask about an appointment. ',
      'Hello! I would like to ask about a treatment. ',
      'Hello! I have a question about the treatment I had with you. ',
    ],
    groups: [
      [
        ['I am coming in July. Can I book my appointment now?', 'Yes. For the summer and the year-end holidays, it is best to talk a few weeks ahead. We can arrange the appointment by WhatsApp or by phone.'],
        ['Do you also work on Saturdays?', 'Yes, on Saturdays from 11:00 to 14:00. For Saturdays we suggest booking the appointment in advance.'],
        ['Can two of us come on the same day?', 'We can check whether two appointments back to back are possible. Tell us what each of you needs, so we can work out how much time both will take.'],
      ],
      [
        ['I only have one week in Kosovo. Is that enough for crowns?', 'Crowns usually take 1–3 weeks. One week may be short, so it is best to have the examination at the start of your stay. After the examination we know whether they can be finished before you leave.'],
        ['For implants, do I have to come twice?', 'Usually yes. Between the two visits, 3–6 months pass. After the examination, the dentist tells you how many days you need to stay each time.'],
        ['Can I come just for a check-up and decide later?', 'Yes. You can have only the examination, learn about the treatment options and decide when it suits you to start.'],
      ],
      [
        ['Do I have to come back to Prishtina for every check-up?', 'It depends on the treatment. Before you leave, the dentist tells you which check-ups you can have where you live and which ones need to be done at the clinic.'],
        ['What if I have a problem after I get home?', 'You can call us or write to us on WhatsApp. If you need immediate help, see a dentist where you are.'],
        ['I am coming back for New Year. Can I continue the treatment then?', 'That depends on the stage of the treatment. The dentist can tell you whether the next visit can wait until the end of the year or should be done sooner.'],
      ],
    ],
  },
  contact: {
    label: 'Contact',
    title: ['Our clinic', 'in Prishtina'],
    address: 'Address',
    street: ['Rruga Muharrem Fejza', 'Royal City, Lamela B, nr. 3'],
    directions: 'Get directions',
    hours: 'Opening hours',
    days: ['Monday – Friday', 'Saturday', 'Sunday'],
  },
  dialog: {
    title: 'Your message',
    label: 'Check the message before you continue',
    fine: 'When you open WhatsApp, the text is passed to the app. You send it yourself there.',
    send: 'Open WhatsApp',
    close: 'Close',
  },
};

const de: TurizmiCopy = {
  hero: {
    label: 'Zahntourismus · Prishtina',
    title: ['Zahnärztliche Versorgung', 'während Ihres Kosovo-Aufenthalts.'],
    intro: 'Auch wenn Sie nur wenige Tage hier sind, können wir vorab über die Behandlung sprechen und darüber, wie viele Besuche Sie brauchen könnten.',
    plan: 'Besuch planen',
    whatsapp: 'WhatsApp',
    creditPlace: 'Prishtina',
    credit: 'Foto: {name}',
  },
  plan: {
    label: 'Ihren Besuch planen',
    title: ['Wie lange muss', 'ich bleiben?'],
    text: 'Wählen Sie eine Behandlung, um zu sehen, wie viel Zeit Sie einplanen sollten. Die Daten können Sie leer lassen, wenn Sie sie noch nicht festgelegt haben.',
    treatmentLabel: 'Behandlung, die Sie interessiert',
    arrival: 'Anreisedatum',
    departure: 'Abreisedatum',
    clear: 'Daten löschen',
    submit: 'WhatsApp-Nachricht vorbereiten',
    fine: ['Sie können die Nachricht ändern, bevor Sie sie senden.', 'Den Termin bestätigt die Klinik.'],
    viewTreatment: 'Behandlung ansehen',
    allTreatments: 'Alle Behandlungen',
    estimateNote: 'Die Zeitangaben sind Richtwerte. Der endgültige Plan wird nach der Untersuchung in der Klinik festgelegt.',
  },
  treatments: [
    { slug: 'implantet-dentare', name: 'Zahnimplantate', time: 'Zwei Aufenthalte', note: 'Etwa 7–10 Tage für den ersten Aufenthalt und 1–2 Wochen für den zweiten, in der Regel nach 3–6 Monaten.' },
    { slug: '', name: 'Allgemeine Untersuchung', time: '1–2 Tage', note: 'Sie können mit einer Untersuchung beginnen, auch wenn Sie noch nicht wissen, welche Behandlung Sie brauchen.' },
    { slug: 'pastrimi-dhe-mishrat', name: 'Professionelle Zahnreinigung', time: '1–2 Tage', note: '' },
    { slug: 'mbushjet-dhe-kanalet', name: 'Füllungen', time: '1–2 Tage', note: '' },
    { slug: 'nxjerrja-e-dhembeve-dhe-kirurgjia', name: 'Einfache Zahnentfernung', time: '1–2 Tage', note: '' },
    { slug: 'nxjerrja-e-dhembeve-dhe-kirurgjia', name: 'Chirurgische Zahnentfernung', time: '7–10 Tage', note: 'Die Kontrolle nach dem Eingriff ist eingeschlossen.' },
    { slug: 'mbushjet-dhe-kanalet', name: 'Wurzelkanalbehandlung', time: '1–2 Wochen', note: 'Mit Krone in der Regel 2–3 Wochen.' },
    { slug: 'kurorat-dhe-urat', name: 'Kronen und Brücken', time: '1–3 Wochen', note: '' },
    { slug: 'estetika-dhe-zbardhimi', name: 'Veneers', time: '1–3 Wochen', note: '' },
    { slug: 'protezat', name: 'Zahnprothesen', time: '3–6 Wochen', note: 'Planen Sie noch einige Tage für Anpassungen ein.' },
    { slug: 'ortodoncia', name: 'Kieferorthopädie', time: 'Regelmäßige Kontrollen', note: 'Besprechen Sie mit dem Arzt, wie oft Sie wiederkommen müssen.' },
    { slug: '', name: 'Noch unsicher', time: 'Beginnen Sie mit einer Untersuchung', note: 'Der Arzt erklärt Ihnen, was bei diesem Besuch möglich ist.', generic: true },
  ],
  dates: {
    past: 'Bitte wählen Sie Daten ab heute.',
    returnBefore: 'Das Abreisedatum muss am oder nach dem Anreisedatum liegen.',
    stayOne: 'Ihr Aufenthalt · {n} Tag, Anreise- und Abreisetag eingeschlossen.',
    stayMany: 'Ihr Aufenthalt · {n} Tage, Anreise- und Abreisetag eingeschlossen.',
    both: 'Füllen Sie beide Daten aus oder löschen Sie sie, um fortzufahren.',
    months: 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split(' '),
    format: '{d}. {m} {y}',
  },
  draft: {
    general: 'Guten Tag! Ich habe eine Frage zu einem Besuch in Ihrer Klinik.',
    base: 'Guten Tag! {when}Ich möchte gern einen Beratungstermin vereinbaren.{service} Haben Sie freie Termine{during}?',
    whenRange: 'Ich bin vom {a} bis {b} in Kosovo. ',
    whenSame: 'Am {a} bin ich in Kosovo. ',
    service: ' Ich interessiere mich für folgende Leistung: {name}.',
    during: ' während meines Aufenthalts',
  },
  steps: {
    label: 'Schritt für Schritt',
    title: ['Von der ersten Nachricht', 'bis zur Kontrolle.'],
    items: [
      { title: 'Vor der Reise', text: 'Es genügt, uns zu sagen, was Sie beschäftigt oder welche Behandlung Sie interessiert.' },
      { title: 'Terminvereinbarung', text: 'Wir schauen auf die freien Termine und bestätigen gemeinsam mit Ihnen den ersten Besuch in Prishtina.' },
      { title: 'In der Klinik', text: 'Nach der Untersuchung erklärt Ihnen der Arzt die Möglichkeiten und gibt Ihnen den Plan und die Anzahl der Besuche schriftlich.' },
      { title: 'Nach der Rückkehr nach Hause', text: 'Sie erhalten Hinweise zur Nachsorge und besprechen mit dem Arzt, wann Sie zur Kontrolle wiederkommen sollten.' },
    ],
    mapLabel: 'Illustrative Verbindungen aus der Schweiz, Deutschland und Österreich nach Prishtina',
    caption: 'Illustrative Karte · Natural Earth',
    cities: ['Genf', 'Zürich', 'Stuttgart', 'München', 'Wien'],
    target: 'Prishtina',
  },
  doctors: {
    label: 'Unsere Ärzte',
    title: ['Wer wird Sie', 'behandeln?'],
    text: 'Beide Ärzte haben ihre Facharztausbildung 2015 in Zagreb abgeschlossen.',
    gallery: 'Fälle vor und nach der Behandlung ansehen',
    profile: 'Profil ansehen',
    people: ['Dr. Petrit Hoxha', 'Dr. Vlera Hoxha'],
    roles: null,
  },
  faq: {
    label: 'Besuch in der Klinik',
    title: ['Häufige ', 'Fragen'],
    topics: ['Termine', 'Behandlungen', 'Nach der Rückkehr'],
    topicLabel: 'Thema wählen',
    ask: 'Weitere Fragen? Schreiben Sie uns',
    askDrafts: [
      'Guten Tag! Ich möchte zu einem Termin etwas fragen. ',
      'Guten Tag! Ich möchte zu einer Behandlung etwas fragen. ',
      'Guten Tag! Ich habe eine Frage zu der Behandlung, die ich bei Ihnen hatte. ',
    ],
    groups: [
      [
        ['Ich komme im Juli. Kann ich den Termin schon jetzt vereinbaren?', 'Ja. Für den Sommer und die Feiertage zum Jahresende ist es sinnvoll, einige Wochen vorher mit uns zu sprechen. Den Termin können wir per WhatsApp oder telefonisch vereinbaren.'],
        ['Arbeiten Sie auch samstags?', 'Ja, samstags von 11:00 bis 14:00 Uhr. Für einen Samstag empfehlen wir, den Termin vorher zu vereinbaren.'],
        ['Können wir zu zweit am selben Tag kommen?', 'Wir prüfen, ob zwei Termine hintereinander möglich sind. Sagen Sie uns, was jeder von Ihnen braucht, damit wir die benötigte Zeit für beide einschätzen können.'],
      ],
      [
        ['Ich habe nur eine Woche in Kosovo. Reicht die Zeit für Kronen?', 'Für Kronen braucht man in der Regel 1–3 Wochen. Eine Woche kann knapp sein, deshalb sollte die Untersuchung gleich zu Beginn des Aufenthalts stattfinden. Nach der Untersuchung wissen wir, ob die Kronen vor der Abreise fertig werden können.'],
        ['Muss ich für Implantate zweimal kommen?', 'In der Regel ja. Zwischen den beiden Besuchen liegen 3–6 Monate. Nach der Untersuchung sagt Ihnen der Arzt, wie viele Tage Sie jeweils bleiben sollten.'],
        ['Kann ich nur zur Untersuchung kommen und später entscheiden?', 'Ja. Sie können nur die Untersuchung machen lassen, die Behandlungsmöglichkeiten kennenlernen und entscheiden, wann es Ihnen passt, zu beginnen.'],
      ],
      [
        ['Muss ich für jede Kontrolle nach Prishtina zurückkommen?', 'Das hängt von der Behandlung ab. Bevor Sie abreisen, sagt Ihnen der Arzt, welche Kontrollen Sie an Ihrem Wohnort machen lassen können und für welche Sie in die Klinik kommen müssen.'],
        ['Was ist, wenn ich nach der Rückkehr Beschwerden habe?', 'Sie können uns anrufen oder per WhatsApp schreiben. Wenn Sie sofort Hilfe brauchen, wenden Sie sich an einen Zahnarzt an Ihrem Aufenthaltsort.'],
        ['Ich komme zum Jahreswechsel wieder. Kann ich die Behandlung dann fortsetzen?', 'Das hängt vom Stand der Behandlung ab. Der Arzt kann Ihnen sagen, ob der nächste Besuch bis zum Jahresende warten kann oder früher stattfinden sollte.'],
      ],
    ],
  },
  contact: {
    label: 'Kontakt',
    title: ['Unsere Klinik', 'in Prishtina'],
    address: 'Adresse',
    street: ['Rruga Muharrem Fejza', 'Royal City, Lamela B, nr. 3'],
    directions: 'Route anzeigen',
    hours: 'Öffnungszeiten',
    days: ['Montag – Freitag', 'Samstag', 'Sonntag'],
  },
  dialog: {
    title: 'Ihre Nachricht',
    label: 'Prüfen Sie die Nachricht, bevor Sie fortfahren',
    fine: 'Wenn Sie WhatsApp öffnen, wird der Text an die App übergeben. Das Senden erledigen Sie dort selbst.',
    send: 'WhatsApp öffnen',
    close: 'Schließen',
  },
};

export const turizmi: Record<Lang, TurizmiCopy> = { sq, en, de };
