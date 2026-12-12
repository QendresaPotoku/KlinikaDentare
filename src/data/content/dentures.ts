import type { TreatmentContent } from './types';

const content: Record<string, TreatmentContent> = {
  dentures: {
    sq: {
      intro: 'Protezat janë dhëmbë të lëvizshëm që zëvendësojnë disa ose të gjithë dhëmbët që mungojnë. Ato ndihmojnë të përtypni e të flisni më lehtë dhe i japin fytyrës sërish mbështetje dhe pamje natyrale.',
      body: [
        'Proteza totale zëvendëson të gjithë dhëmbët e një nofulle dhe qëndron mbi mishin e dhëmbëve, ndërsa proteza parciale plotëson boshllëqet kur ende keni dhëmbë të shëndetshëm dhe mbahet pas tyre me kapëse. Protezat i përshtaten veçanërisht njerëzve që kanë humbur shumë dhëmbë, që nuk janë kandidatë për implante ose ura, ose që kërkojnë një zgjidhje më të thjeshtë dhe të riparueshme. Dhëmbët mund të jenë prej akrili, që është më i lehtë dhe i riparueshëm, ose prej porcelani, që zakonisht i reziston më mirë konsumimit, por është më i rëndë dhe mund të thyhet nëse bie.',
        'Për protezat parciale ka disa mundësi. Proteza skeletike ka një skelet të hollë metalik të derdhur, që e bën të qëndrueshme dhe më pak të madhe në gojë. Protezat fleksibile pa metal janë prej një materiali najloni, të lehta dhe me kapëse në ngjyrën e mishit, por zakonisht më pak të përshtatshme për t’u zgjeruar ose rregulluar më vonë. Mjeku ju shpjegon përparësitë dhe kufizimet e secilës sipas dhëmbëve që keni, kockës dhe pritshmërive tuaja. Kur ka kockë të mjaftueshme, implantet mund të ndihmojnë që proteza të qëndrojë më e fiksuar, ose ta zëvendësojnë atë, por kjo vlerësohet rast pas rasti.',
        'Mësimi me protezën kërkon pak kohë. Në javët e para mund të ndjeni se goja është plot, të prodhoni më shumë pështymë, ta keni pak më të vështirë të shqiptoni disa fjalë dhe të keni pika të ndjeshme ku proteza shtyp mishin; këto zakonisht rregullohen me korrigjime të vogla në klinikë. Pastrojeni protezën çdo ditë me furçë të butë dhe sapun ose pastrues të posaçëm, hiqeni natën sipas këshillës së mjekut dhe mbajeni në ujë ose në tretësirë pastruese. Me kalimin e viteve mishi dhe kocka ndryshojnë, prandaj proteza mund të ketë nevojë për ribazim (reline), riparim ose, më vonë, zëvendësim.',
      ],
      steps: [
        { title: 'Konsultimi', text: 'Ekzaminojmë gojën, dhëmbët e mbetur dhe mishin, dhe flasim për llojin e protezës që ju përshtatet më mirë.' },
        { title: 'Masat', text: 'Merren masa të sakta të nofullave, që laboratori të punojë një protezë sipas formës së gojës suaj.' },
        { title: 'Regjistrimi i kafshimit', text: 'Përcaktohet si mbyllen nofullat, lartësia e kafshimit dhe zgjidhen forma dhe ngjyra e dhëmbëve.' },
        { title: 'Prova', text: 'Provoni protezën në dyllë, që të kontrollohen pamja, kafshimi dhe e folura para se të përfundohet.' },
        { title: 'Vendosja', text: 'Proteza e përfunduar përshtatet në gojë dhe merrni udhëzime për vendosjen, heqjen dhe pastrimin e saj.' },
        { title: 'Korrigjimet', text: 'Në vizitat pasuese rregullohen pikat që shtypin, derisa proteza të jetë e rehatshme.' },
      ],
      faq: [
        { q: 'Sa kohë duhet për t’u mësuar me protezën?', a: 'Shumica e njerëzve mësohen brenda disa javësh, megjithëse kjo ndryshon nga personi në person. Fillimisht hani ushqime të buta, prerë në copa të vogla, dhe përtypni në të dyja anët njëkohësisht.' },
        { q: 'A do të flas ndryshe me protezë?', a: 'Në ditët e para disa tinguj mund të duken të vështirë. Leximi me zë dhe të folurit e shpeshtë ndihmojnë që gjuha dhe buzët të mësohen shpejt me protezën.' },
        { q: 'Çfarë të bëj nëse proteza më vret?', a: 'Pikat e ndjeshme janë të zakonshme në fillim. Mos e rregulloni vetë protezën; na kontaktoni dhe mjeku e korrigjon atë në klinikë.' },
        { q: 'Si ta pastroj protezën?', a: 'Pastrojeni çdo ditë me furçë të butë dhe sapun ose pastrues për proteza, jo me pastë dhëmbësh të ashpër, dhe shpëlajeni pas ngrënies. Pastroni gjithashtu mishin e dhëmbëve, gjuhën dhe dhëmbët e mbetur.' },
        { q: 'A mund të riparohet një protezë e thyer?', a: 'Në shumë raste po, sidomos protezat prej akrili. Ruani të gjitha copat dhe mos përdorni ngjitës shtëpiak; mjeku vlerëson nëse proteza mund të riparohet apo duhet ribazuar ose zëvendësuar.' },
        { q: 'A ka alternativë ndaj protezës së lëvizshme?', a: 'Varësisht nga kocka dhe shëndeti juaj, implantet mund ta stabilizojnë protezën ose të mbajnë dhëmbë fiks, kurse ura mund të zëvendësojë disa dhëmbë. Mjeku ju këshillon pas ekzaminimit.' },
      ],
      facts: {
        visits: 'Zakonisht 4–6 vizita brenda 3–6 javësh',
        anaesthesia: 'Zakonisht nuk nevojitet',
        recovery: 'Disa javë për t’u mësuar',
        lasts: 'Shpesh 5–10 vjet, me ribazime',
      },
      suitable: [
        'Mungojnë disa ose të gjithë dhëmbët e një nofulle',
        'Implantet ose ura nuk janë zgjidhje e mundshme',
        'Preferoni zgjidhje të lëvizshme që mund të riparohet',
        'Dhëmbë të përkohshëm gjatë shërimit të implanteve',
      ],
      alternatives: [
        { name: 'Implantet dentare', text: 'Kur kocka dhe shëndeti e lejojnë, implantet mund të mbajnë dhëmbë fiks ose t’i japin protezës më shumë qëndrueshmëri.' },
        { name: 'Kurorat dhe urat', text: 'Më të përshtatshme kur mungojnë vetëm një ose pak dhëmbë dhe dhëmbët pranë hapësirës janë mjaft të fortë për të mbajtur një urë.' },
      ],
      aftercare: [
        'Pas ngrënies, hiqeni protezën dhe shpëlajeni.',
        'Pastrojeni çdo ditë me furçë të butë dhe sapun të butë ose pastrues për proteza, jo me pastë dhëmbësh.',
        'Kur nuk e keni në gojë, mbajeni në ujë ose në tretësirë pastruese, që të mos thahet dhe të mos ndryshojë formë.',
        'Filloni me ushqime të buta, të prera në copa të vogla, dhe përtypni njëkohësisht në të dyja anët.',
        'Nëse diçka ju vret, ejani për korrigjim dhe mos e rregulloni protezën vetë.',
      ],
      compare: {
        columns: ['Lloji i protezës', 'Proteza totale', 'Proteza parciale', 'Proteza mbi implante'],
        rows: [
          { label: 'Zëvendëson', values: ['Të gjithë dhëmbët e nofullës', 'Disa dhëmbë që mungojnë', 'Të gjithë dhëmbët e nofullës'] },
          { label: 'Mbahet nga', values: ['Ngjitja mbi mishrat', 'Kapëset te dhëmbët tuaj', 'Implantet në kockë'] },
          { label: 'Gjatë përtypjes', values: ['Mund të lëvizë pak', 'Mjaft e qëndrueshme', 'E qëndrueshme, lëviz pak'] },
          { label: 'Ndërhyrje kirurgjikale', values: ['Jo', 'Jo', 'Po, për implantet'] },
          { label: 'Kohëzgjatja e trajtimit', values: ['Disa javë', 'Disa javë', 'Disa muaj'] },
          { label: 'Pastrimi i përditshëm', values: ['Hiqet dhe pastrohet', 'Hiqet, pastrohen edhe dhëmbët', 'Pastrohen proteza dhe implantet'] },
        ],
      },
      seoDescription: 'Proteza totale dhe parciale në Prishtinë: akrilike, me dhëmbë porcelani, skeletike dhe fleksibile, me prova, korrigjime dhe riparim të protezave.',
    },
    en: {
      intro: 'Dentures are removable replacement teeth for some or all of the teeth you have lost. They make chewing and speaking easier and give your face back its support and natural shape.',
      body: [
        'A full (complete) denture replaces all the teeth in one jaw and rests on the gums, while a partial denture fills the gaps when you still have healthy teeth and is held in place by clasps around them. Dentures suit people who have lost many teeth, who are not candidates for implants or bridges, or who prefer a simpler option that can be repaired. The teeth can be acrylic, which is lighter and easy to repair, or porcelain, which usually resists wear better but is heavier and can chip or break if dropped.',
        'For partial dentures there are several options. A skeletal (cast metal) denture has a thin metal framework that makes it strong and less bulky in the mouth. Flexible metal-free dentures are made of a nylon-based material, light and with gum-coloured clasps, but are usually harder to add to or adjust later. Your dentist will explain the pros and cons of each depending on your remaining teeth, your bone and what you expect. Where there is enough bone, implants can help hold a denture more firmly or replace it altogether, but this is assessed case by case.',
        'Getting used to a denture takes some time. In the first weeks your mouth may feel full, you may produce more saliva, a few words may be harder to say and you may get sore spots where the denture presses; these are usually solved with small adjustments at the clinic. Clean the denture every day with a soft brush and mild soap or a denture cleaner, take it out at night if your dentist advises, and keep it in water or a soaking solution. Over the years your gums and bone change, so a denture may need a reline, a repair or eventually a replacement.',
      ],
      steps: [
        { title: 'Consultation', text: 'We examine your mouth, remaining teeth and gums, and talk through which type of denture suits you best.' },
        { title: 'Impressions', text: 'Accurate impressions of your jaws are taken so the laboratory can make a denture shaped to your mouth.' },
        { title: 'Bite registration', text: 'We record how your jaws meet and the height of your bite, and choose the shape and shade of the teeth.' },
        { title: 'Try-in', text: 'You try the denture in wax so the look, bite and speech can be checked before it is finished.' },
        { title: 'Fitting', text: 'The finished denture is fitted and you are shown how to put it in, take it out and clean it.' },
        { title: 'Adjustments', text: 'At follow-up visits any pressure points are eased until the denture feels comfortable.' },
      ],
      faq: [
        { q: 'How long does it take to get used to a denture?', a: 'Most people adapt within a few weeks, although this varies from person to person. At first, eat soft food cut into small pieces and chew on both sides at the same time.' },
        { q: 'Will my speech change?', a: 'Some sounds may feel awkward in the first days. Reading aloud and talking often help your tongue and lips get used to the denture quickly.' },
        { q: 'What should I do if the denture rubs?', a: 'Sore spots are common at the start. Do not try to adjust the denture yourself; contact us and your dentist will ease it at the clinic.' },
        { q: 'How do I clean my denture?', a: 'Brush it daily with a soft brush and mild soap or a denture cleaner rather than abrasive toothpaste, and rinse it after meals. Also clean your gums, tongue and any remaining teeth.' },
        { q: 'Can a broken denture be repaired?', a: 'In many cases yes, especially acrylic dentures. Keep all the pieces and do not use household glue; your dentist will assess whether it can be repaired or needs a reline or replacement.' },
        { q: 'Is there an alternative to a removable denture?', a: 'Depending on your bone and general health, implants can stabilise a denture or support fixed teeth, and a bridge can replace a few teeth. Your dentist will advise after an examination.' },
      ],
      facts: {
        visits: 'Usually 4–6 visits over 3–6 weeks',
        anaesthesia: 'Usually not needed',
        recovery: 'A few weeks to get used to it',
        lasts: 'Often 5–10 years, with relines',
      },
      suitable: [
        'Several or all teeth missing in one jaw',
        'Implants or a bridge are not an option',
        'You prefer a removable option that can be repaired',
        'Temporary teeth while implants heal',
      ],
      alternatives: [
        { name: 'Dental implants', text: 'Where bone and general health allow, implants can hold fixed teeth or keep a denture more firmly in place.' },
        { name: 'Crowns & bridges', text: 'Better when only one or a few teeth are missing and the teeth next to the gap are strong enough to carry a bridge.' },
      ],
      aftercare: [
        'Take the denture out and rinse it after meals.',
        'Brush it every day with a soft brush and mild soap or a denture cleaner, not toothpaste.',
        'When it is out of your mouth, keep it in water or a soaking solution so it does not dry out and change shape.',
        'Start with soft food cut into small pieces and chew on both sides at the same time.',
        'If anything rubs, come back for an adjustment rather than adjusting the denture yourself.',
      ],
      compare: {
        columns: ['Denture type', 'Full denture', 'Partial denture', 'Implant-supported denture'],
        rows: [
          { label: 'Replaces', values: ['All teeth in a jaw', 'Some missing teeth', 'All teeth in a jaw'] },
          { label: 'Held in place by', values: ['Suction on the gums', 'Clasps on your own teeth', 'Implants in the jaw'] },
          { label: 'When chewing', values: ['Can move slightly', 'Fairly stable', 'Firm, moves little'] },
          { label: 'Surgery needed', values: ['No', 'No', 'Yes, to place implants'] },
          { label: 'Treatment time', values: ['A few weeks', 'A few weeks', 'Several months'] },
          { label: 'Daily cleaning', values: ['Remove and brush', 'Remove, brush, clean own teeth', 'Clean denture and implants'] },
        ],
      },
      seoDescription: 'Full and partial dentures in Prishtina: acrylic, porcelain-tooth, skeletal and flexible dentures, with try-ins, adjustments and denture repairs.',
    },
    de: {
      intro: 'Zahnprothesen sind herausnehmbarer Zahnersatz für einige oder alle fehlenden Zähne. Sie erleichtern das Kauen und Sprechen und geben dem Gesicht wieder Halt und ein natürliches Aussehen.',
      body: [
        'Eine Vollprothese ersetzt alle Zähne eines Kiefers und liegt auf dem Zahnfleisch auf, während eine Teilprothese Lücken schließt, wenn noch gesunde Zähne vorhanden sind, und mit Klammern an diesen befestigt wird. Prothesen eignen sich besonders für Menschen, die viele Zähne verloren haben, für die Implantate oder Brücken nicht infrage kommen oder die eine einfachere, reparierbare Lösung bevorzugen. Die Zähne können aus Kunststoff (Acryl) bestehen, der leichter und gut reparierbar ist, oder aus Porzellan, das meist verschleißfester, aber schwerer ist und beim Herunterfallen abplatzen oder brechen kann.',
        'Für Teilprothesen gibt es mehrere Möglichkeiten. Eine Modellgussprothese hat ein dünnes gegossenes Metallgerüst, das sie stabil und im Mund weniger voluminös macht. Flexible metallfreie Prothesen bestehen aus einem Material auf Nylonbasis, sind leicht und haben zahnfleischfarbene Klammern, lassen sich aber später meist schwerer erweitern oder anpassen. Ihr Zahnarzt erklärt Ihnen die Vor- und Nachteile je nach Restzähnen, Knochen und Ihren Erwartungen. Ist genügend Knochen vorhanden, können Implantate einer Prothese mehr Halt geben oder sie ganz ersetzen; das wird im Einzelfall geprüft.',
        'Die Eingewöhnung braucht etwas Zeit. In den ersten Wochen kann sich der Mund voll anfühlen, Sie haben eventuell mehr Speichel, manche Wörter fallen schwerer und es können Druckstellen entstehen; diese lassen sich meist mit kleinen Korrekturen in der Praxis beheben. Reinigen Sie die Prothese täglich mit einer weichen Bürste und milder Seife oder einem Prothesenreiniger, nehmen Sie sie nachts heraus, wenn Ihr Zahnarzt es empfiehlt, und bewahren Sie sie in Wasser oder einer Reinigungslösung auf. Da sich Zahnfleisch und Knochen über die Jahre verändern, kann eine Unterfütterung, Reparatur oder später eine neue Prothese nötig werden.',
      ],
      steps: [
        { title: 'Beratung', text: 'Wir untersuchen Ihren Mund, die Restzähne und das Zahnfleisch und besprechen, welche Prothese am besten zu Ihnen passt.' },
        { title: 'Abdrücke', text: 'Es werden genaue Abdrücke der Kiefer genommen, damit das Labor eine passgenaue Prothese anfertigen kann.' },
        { title: 'Bissregistrierung', text: 'Wir bestimmen, wie die Kiefer zusammentreffen und wie hoch der Biss ist, und wählen Form und Farbe der Zähne.' },
        { title: 'Einprobe', text: 'Sie probieren die Prothese in Wachs, damit Aussehen, Biss und Aussprache vor der Fertigstellung geprüft werden können.' },
        { title: 'Eingliederung', text: 'Die fertige Prothese wird eingesetzt, und Sie erfahren, wie Sie sie einsetzen, herausnehmen und reinigen.' },
        { title: 'Nachkontrollen', text: 'Bei den Folgeterminen werden Druckstellen beseitigt, bis die Prothese angenehm sitzt.' },
      ],
      faq: [
        { q: 'Wie lange dauert die Eingewöhnung?', a: 'Die meisten Menschen gewöhnen sich innerhalb weniger Wochen daran, wobei das individuell verschieden ist. Essen Sie anfangs weiche, klein geschnittene Speisen und kauen Sie gleichzeitig auf beiden Seiten.' },
        { q: 'Verändert sich meine Aussprache?', a: 'Manche Laute können sich in den ersten Tagen ungewohnt anfühlen. Lautes Lesen und häufiges Sprechen helfen Zunge und Lippen, sich schnell an die Prothese zu gewöhnen.' },
        { q: 'Was tun, wenn die Prothese drückt?', a: 'Druckstellen sind am Anfang häufig. Bearbeiten Sie die Prothese nicht selbst; melden Sie sich bei uns, und Ihr Zahnarzt korrigiert sie in der Praxis.' },
        { q: 'Wie reinige ich meine Prothese?', a: 'Putzen Sie sie täglich mit einer weichen Bürste und milder Seife oder einem Prothesenreiniger statt mit scheuernder Zahnpasta und spülen Sie sie nach dem Essen ab. Reinigen Sie auch Zahnfleisch, Zunge und die verbliebenen Zähne.' },
        { q: 'Kann eine gebrochene Prothese repariert werden?', a: 'In vielen Fällen ja, besonders bei Kunststoffprothesen. Bewahren Sie alle Teile auf und verwenden Sie keinen Haushaltskleber; Ihr Zahnarzt prüft, ob eine Reparatur, eine Unterfütterung oder eine neue Prothese sinnvoll ist.' },
        { q: 'Gibt es eine Alternative zur herausnehmbaren Prothese?', a: 'Je nach Knochen und allgemeiner Gesundheit können Implantate eine Prothese stabilisieren oder festsitzende Zähne tragen, und eine Brücke kann einzelne Zähne ersetzen. Ihr Zahnarzt berät Sie nach der Untersuchung.' },
      ],
      facts: {
        visits: 'Meist 4–6 Termine über 3–6 Wochen',
        anaesthesia: 'Meist nicht nötig',
        recovery: 'Einige Wochen Eingewöhnung',
        lasts: 'Oft 5–10 Jahre, mit Unterfütterungen',
      },
      suitable: [
        'Mehrere oder alle Zähne eines Kiefers fehlen',
        'Implantate oder eine Brücke kommen nicht infrage',
        'Wunsch nach einer herausnehmbaren, reparierbaren Lösung',
        'Übergangsversorgung, während Implantate einheilen',
      ],
      alternatives: [
        { name: 'Zahnimplantate', text: 'Wenn Knochen und Allgemeingesundheit es erlauben, können Implantate festsitzende Zähne tragen oder einer Prothese mehr Halt geben.' },
        { name: 'Kronen & Brücken', text: 'Besser, wenn nur ein oder wenige Zähne fehlen und die Nachbarzähne stabil genug für eine Brücke sind.' },
      ],
      aftercare: [
        'Nehmen Sie die Prothese nach dem Essen heraus und spülen Sie sie ab.',
        'Reinigen Sie sie täglich mit einer weichen Bürste und milder Seife oder einem Prothesenreiniger, nicht mit Zahnpasta.',
        'Bewahren Sie sie außerhalb des Mundes in Wasser oder einer Reinigungslösung auf, damit sie nicht austrocknet und sich verformt.',
        'Beginnen Sie mit weichen, klein geschnittenen Speisen und kauen Sie gleichzeitig auf beiden Seiten.',
        'Wenn etwas drückt, kommen Sie zur Korrektur, statt die Prothese selbst zu bearbeiten.',
      ],
      compare: {
        columns: ['Prothesenart', 'Vollprothese', 'Teilprothese', 'Implantatgetragene Prothese'],
        rows: [
          { label: 'Ersetzt', values: ['Alle Zähne eines Kiefers', 'Einzelne fehlende Zähne', 'Alle Zähne eines Kiefers'] },
          { label: 'Halt durch', values: ['Saugwirkung am Zahnfleisch', 'Klammern an eigenen Zähnen', 'Implantate im Kiefer'] },
          { label: 'Beim Kauen', values: ['Kann sich leicht bewegen', 'Recht stabil', 'Fest, bewegt sich kaum'] },
          { label: 'Operation nötig', values: ['Nein', 'Nein', 'Ja, für die Implantate'] },
          { label: 'Behandlungsdauer', values: ['Einige Wochen', 'Einige Wochen', 'Mehrere Monate'] },
          { label: 'Tägliche Reinigung', values: ['Herausnehmen und putzen', 'Herausnehmen, eigene Zähne putzen', 'Prothese und Implantate reinigen'] },
        ],
      },
      seoDescription: 'Voll- und Teilprothesen in Prishtina: Kunststoff-, Porzellanzahn-, Modellguss- und flexible Prothesen, mit Einprobe, Nachkontrollen und Reparaturen.',
    },
  },
};

export default content;
