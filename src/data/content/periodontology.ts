import type { TreatmentContent } from './types';

const content: Record<string, TreatmentContent> = {
  periodontology: {
    sq: {
      intro:
        'Mishrat e shëndetshëm janë themeli i buzëqeshjes dhe i çdo trajtimi tjetër dentar. Me pastrim profesional dhe trajtim të mishrave largojmë gurëzat, njollat dhe bakteret që shkaktojnë inflamacion.',
      body: [
        'Pllaka është një shtresë e butë bakteresh që krijohet çdo ditë mbi dhëmbë. Nëse nuk largohet, ajo forcohet në gurëza, të cilat nuk hiqen më me furçë. Bakteret irritojnë mishrat dhe shkaktojnë gingivit: mishra të skuqur, të fryrë ose që gjakosin gjatë larjes. Gingiviti zakonisht kthehet plotësisht me pastrim dhe higjienë të mirë. Nëse nuk trajtohet, mund të kalojë në parodontit, ku krijohen xhepa mes dhëmbit dhe mishit, dobësohet kocka mbajtëse dhe dhëmbët mund të lëvizin. Shenjat që duhen kontrolluar janë gjakosja, ënjtja, era e keqe e gojës, tërheqja e mishrave dhe dhëmbët që lëvizin.',
        'Pastrimi profesional largon gurëzat mbi dhe pak nën vijën e mishrave, dhe për shumicën e njerëzve këshillohet zakonisht çdo gjashtë muaj. Pastrimi me pluhur polirues (air-polishing) bëhet me ajër, ujë dhe pluhur të imët, që heq njollat nga kafeja, çaji ose duhani dhe pllakën e butë, edhe në zonat ku furça arrin vështirë. Kur xhepat janë më të thellë, nevojitet kyretazhi i xhepave parodontalë: pastrim i thellë i sipërfaqes së rrënjës nën mishra. Nëse pas këtij trajtimi mbeten xhepa të thellë, mjeku mund të rekomandojë kyretazh kirurgjikal, ku mishi hapet pak që rrënja të pastrohet nën kontroll të drejtpërdrejtë, dhe më pas qepet.',
        'Pastrimi i zakonshëm zakonisht shkakton vetëm pak ndjeshmëri, ndërsa për kyretazhin dhe ndërhyrjen kirurgjikale përdorim anestezi lokale. Pas trajtimit dhëmbët mund të jenë të ndjeshëm ndaj të ftohtit dhe mishrat pak të lënduar për disa ditë; kjo zakonisht qetësohet vetvetiu. Rezultati varet shumë nga kujdesi në shtëpi: larja dy herë në ditë, pastrimi i hapësirave mes dhëmbëve dhe kontrollet e rregullta. Pacientët me parodontit zakonisht kanë nevojë për vizita mirëmbajtjeje më të shpeshta, sipas këshillës së mjekut.',
      ],
      steps: [
        { title: 'Kontrolli i mishrave', text: 'Ekzaminojmë mishrat, masim xhepat rreth dhëmbëve dhe bëjmë radiografi kur nevojitet.' },
        { title: 'Diagnoza dhe plani', text: 'Ju shpjegojmë gjendjen e mishrave dhe çfarë lloj pastrimi ose trajtimi nevojitet.' },
        { title: 'Pastrimi profesional', text: 'Largojmë gurëzat dhe, sipas nevojës, njollat dhe pllakën e butë me pluhur polirues (air-polishing).' },
        { title: 'Pastrimi i thellë', text: 'Kur ka xhepa parodontalë, pastrojmë rrënjët nën mishra me anestezi lokale; në raste më të avancuara, me ndërhyrje kirurgjikale.' },
        { title: 'Kujdesi në shtëpi', text: 'Ju tregojmë si të pastroni dhëmbët dhe hapësirat mes tyre në mënyrë efektive.' },
        { title: 'Kontrollet e rregullta', text: 'Vizitat e mirëmbajtjes ndihmojnë që mishrat të mbeten të shëndetshëm me kalimin e kohës.' },
      ],
      faq: [
        {
          q: 'Pse më gjakosin mishrat kur laj dhëmbët?',
          a: 'Gjakosja është shpesh shenja e parë e gingivitit, e shkaktuar nga pllaka përgjatë vijës së mishrave. Nuk duhet injoruar; një kontroll dhe një pastrim profesional zakonisht e përmirësojnë gjendjen shpejt.',
        },
        {
          q: 'Sa shpesh duhet të bëj pastrim profesional?',
          a: 'Për shumicën e njerëzve zakonisht çdo gjashtë muaj. Nëse krijoni shpejt gurëza ose keni pasur parodontit, mjeku mund t’ju këshillojë vizita më të shpeshta.',
        },
        {
          q: 'A dhemb pastrimi ose trajtimi i mishrave?',
          a: 'Pastrimi i zakonshëm zakonisht shkakton vetëm pak ndjeshmëri. Për kyretazhin dhe ndërhyrjen kirurgjikale përdorim anestezi lokale, kështu që gjatë trajtimit ndjeni kryesisht presion.',
        },
        {
          q: 'A e dëmton pastrimi smaltin?',
          a: 'Jo, kur bëhet si duhet, pastrimi heq gurëzat dhe njollat pa e dëmtuar smaltin. Ndjeshmëria që ndonjëherë ndihet pas tij zakonisht kalon brenda disa ditësh.',
        },
        {
          q: 'Kur nevojitet kyretazhi kirurgjikal?',
          a: 'Kur xhepat janë aq të thellë sa rrënja nuk mund të pastrohet mirë pa e hapur pak mishin, ose kur pas pastrimit të thellë mbeten xhepa aktivë. Mjeku vendos pas matjes së xhepave dhe radiografive.',
        },
        {
          q: 'A mund të shërohet parodontiti?',
          a: 'Kocka e humbur zakonisht nuk rikthehet plotësisht, por sëmundja mund të ndalet dhe të mbahet nën kontroll me trajtim dhe kujdes të rregullt.',
        },
      ],
      facts: {
        visits: 'Pastrimi 1 vizitë; trajtimi i mishrave zakonisht 2–4 vizita',
        anaesthesia: 'Për pastrim zakonisht jo; lokale për kyretazh',
        recovery: 'Po atë ditë; ndonjëherë ndjeshmëri e lehtë disa ditë',
        lasts: 'E vazhdueshme: pastrim çdo 3–6 muaj, sipas këshillës',
      },
      suitable: [
        'Mishra që gjakosin, janë të skuqur ose të fryrë',
        'Gurëza ose njolla nga kafeja, çaji ose duhani',
        'Erë e keqe e gojës që nuk largohet',
        'Mishra që tërhiqen ose dhëmbë që lëvizin',
        'Para implanteve, kurorave, aparateve ose zbardhimit',
      ],
      alternatives: [
        { name: 'Vetëm kujdesi më i mirë në shtëpi', text: 'Larja e kujdesshme dhe pastrimi i hapësirave mes dhëmbëve mund ta kthejnë gingivitin e hershëm, por nuk i heqin gurëzat pasi janë krijuar.' },
        { name: 'Zbardhimi i dhëmbëve', text: 'Nëse mishrat janë të shëndetshëm dhe dëshironi një ngjyrë më të çelët se ajo natyrale, e jo vetëm heqjen e njollave sipërfaqësore, zbardhimi është zgjidhja më e mirë, zakonisht pas një pastrimi.' },
        { name: 'Nxjerrja e dhëmbëve dhe kirurgjia', text: 'Kur një dhëmb ka humbur aq shumë kockë mbajtëse sa nuk mund të ruhet, nxjerrja dhe planifikimi i një zëvendësimi mund të jenë zgjidhja më e arsyeshme.' },
      ],
      aftercare: [
        'Nëse dhëmbët janë të ndjeshëm, shmangni ushqimet dhe pijet shumë të nxehta ose të ftohta për një ose dy ditë.',
        'Pas pastrimit me pluhur polirues, mundësisht shmangni kafenë, çajin, verën e kuqe dhe duhanin për disa orë.',
        'Vazhdoni t’i lani dhëmbët butë me furçë të butë, edhe nëse mishrat gjakosin pak në fillim.',
        'Pastroni çdo ditë hapësirat mes dhëmbëve me fill dentar ose me furça ndërdhëmbore.',
        'Pas kyretazhit kirurgjikal, ndiqni udhëzimet që merrni për shpëlarjen, ushqimin dhe qepjet.',
      ],
      seoDescription:
        'Pastrim profesional i dhëmbëve në Prishtinë: largimi i gurëzave, pastrimi me pluhur polirues (air-polishing) dhe trajtimi i gingivitit dhe parodontitit për mishra të shëndetshëm.',
    },
    en: {
      intro:
        'Healthy gums are the foundation of your smile and of every other dental treatment. With professional cleaning and gum treatment we remove the tartar, stains and bacteria that cause inflammation.',
      body: [
        'Plaque is a soft film of bacteria that forms on the teeth every day. If it is not removed, it hardens into tartar, which a toothbrush can no longer shift. The bacteria irritate the gums and cause gingivitis: red, swollen gums that bleed when you brush. Gingivitis is usually fully reversible with cleaning and good home care. Left untreated, it can progress to periodontitis, where pockets form between tooth and gum, the supporting bone is lost and teeth may loosen. Signs worth having checked are bleeding, swelling, bad breath, receding gums and teeth that feel loose.',
        'A professional clean removes tartar above and just below the gum line, and for most people is usually recommended every six months. Air-polishing is a cleaning method using air, water and a fine powder to lift stains from coffee, tea or smoking and soft plaque, including in areas a brush struggles to reach. When pockets are deeper, curettage of the periodontal pockets is needed: a deep clean of the root surfaces below the gum. If deep pockets remain after this, your dentist may recommend surgical curettage, where the gum is gently opened so the root can be cleaned under direct view, then stitched back in place.',
        'A routine clean usually causes only mild sensitivity, and for curettage and surgical treatment we use local anaesthetic. Afterwards your teeth may be sensitive to cold and your gums a little tender for a few days; this usually settles on its own. The result depends greatly on home care: brushing twice a day, cleaning between the teeth and attending regular check-ups. Patients who have had periodontitis usually need more frequent maintenance visits, as your dentist will advise.',
      ],
      steps: [
        { title: 'Gum check', text: 'We examine your gums, measure the pockets around your teeth and take X-rays where needed.' },
        { title: 'Diagnosis and plan', text: 'We explain the state of your gums and what kind of cleaning or treatment you need.' },
        { title: 'Professional clean', text: 'We remove tartar and, where needed, stains and soft plaque with air-polishing.' },
        { title: 'Deep cleaning', text: 'Where there are periodontal pockets, we clean the roots below the gum under local anaesthetic, and in more advanced cases surgically.' },
        { title: 'Home care', text: 'We show you how to clean your teeth and the spaces between them effectively.' },
        { title: 'Regular reviews', text: 'Maintenance visits help keep your gums healthy over the long term.' },
      ],
      faq: [
        {
          q: 'Why do my gums bleed when I brush?',
          a: 'Bleeding is often the first sign of gingivitis, caused by plaque along the gum line. It should not be ignored; a check-up and professional clean usually improve things quickly.',
        },
        {
          q: 'How often should I have a professional clean?',
          a: 'For most people, usually every six months. If you build up tartar quickly or have had periodontitis, your dentist may advise more frequent visits.',
        },
        {
          q: 'Is cleaning or gum treatment painful?',
          a: 'A routine clean usually causes only mild sensitivity. For curettage and surgical treatment we use local anaesthetic, so during treatment you mainly feel pressure.',
        },
        {
          q: 'Does cleaning damage the enamel?',
          a: 'No, when done properly, cleaning removes tartar and stains without harming the enamel. Any sensitivity you notice afterwards usually fades within a few days.',
        },
        {
          q: 'When is surgical curettage needed?',
          a: 'When pockets are so deep that the root cannot be cleaned well without gently opening the gum, or when active pockets remain after deep cleaning. Your dentist decides after measuring the pockets and reviewing X-rays.',
        },
        {
          q: 'Can periodontitis be cured?',
          a: 'Lost bone usually does not grow back fully, but the disease can be stopped and kept under control with treatment and regular care.',
        },
      ],
      facts: {
        visits: 'Cleaning 1 visit; gum treatment usually 2–4 visits',
        anaesthesia: 'Usually none for cleaning; local for curettage',
        recovery: 'Same day; sometimes mild sensitivity for a few days',
        lasts: 'Ongoing: cleaning every 3–6 months, as advised',
      },
      suitable: [
        'Gums that bleed, look red or feel swollen',
        'Tartar or stains from coffee, tea or smoking',
        'Bad breath that does not go away',
        'Receding gums or teeth that feel loose',
        'Before implants, crowns, braces or whitening',
      ],
      alternatives: [
        { name: 'Better home care alone', text: 'Careful brushing and cleaning between the teeth can reverse early gingivitis, but cannot remove tartar once it has formed.' },
        { name: 'Teeth whitening', text: 'If your gums are healthy and you want a lighter shade than your natural colour, rather than just removing surface stains, whitening is the better choice, usually after a clean.' },
        { name: 'Extractions & oral surgery', text: 'When a tooth has lost too much supporting bone to be kept, removing it and planning a replacement may be the more sensible choice.' },
      ],
      aftercare: [
        'If your teeth feel sensitive, avoid very hot or cold food and drinks for a day or two.',
        'After air-polishing, ideally avoid coffee, tea, red wine and smoking for a few hours.',
        'Keep brushing gently with a soft brush, even if your gums bleed a little at first.',
        'Clean between your teeth every day with floss or interdental brushes.',
        'After surgical curettage, follow the instructions you receive on rinsing, eating and stitches.',
      ],
      seoDescription:
        'Professional teeth cleaning in Prishtina: tartar removal, air-polishing and treatment of gingivitis and periodontitis for healthy gums.',
    },
    de: {
      intro:
        'Gesundes Zahnfleisch ist die Grundlage Ihres Lächelns und jeder weiteren Zahnbehandlung. Mit professioneller Reinigung und Zahnfleischbehandlung entfernen wir Zahnstein, Verfärbungen und die Bakterien, die Entzündungen verursachen.',
      body: [
        'Plaque ist ein weicher Bakterienbelag, der sich täglich auf den Zähnen bildet. Wird er nicht entfernt, verhärtet er zu Zahnstein, den die Zahnbürste nicht mehr lösen kann. Die Bakterien reizen das Zahnfleisch und verursachen eine Gingivitis: gerötetes, geschwollenes Zahnfleisch, das beim Putzen blutet. Eine Gingivitis heilt mit Reinigung und guter Pflege meist vollständig ab. Unbehandelt kann daraus eine Parodontitis werden, bei der sich Taschen zwischen Zahn und Zahnfleisch bilden, der Kieferknochen abgebaut wird und Zähne locker werden können. Anzeichen, die Sie abklären lassen sollten, sind Zahnfleischbluten, Schwellungen, Mundgeruch, zurückgehendes Zahnfleisch und lockere Zähne.',
        'Eine professionelle Reinigung entfernt Zahnstein oberhalb und knapp unterhalb des Zahnfleischrands und wird für die meisten Menschen in der Regel alle sechs Monate empfohlen. Die Pulverstrahlreinigung (Air-Polishing) ist eine Reinigung mit Luft, Wasser und feinem Pulver, die Verfärbungen durch Kaffee, Tee oder Rauchen sowie weiche Beläge entfernt, auch an Stellen, die die Bürste schlecht erreicht. Bei tieferen Taschen ist eine Kürettage der Zahnfleischtaschen nötig: eine Tiefenreinigung der Wurzeloberflächen unterhalb des Zahnfleischs. Bleiben danach tiefe Taschen bestehen, kann Ihr Zahnarzt eine chirurgische Kürettage empfehlen, bei der das Zahnfleisch behutsam geöffnet, die Wurzel unter direkter Sicht gereinigt und der Bereich anschließend vernäht wird.',
        'Eine normale Reinigung verursacht meist nur eine leichte Empfindlichkeit; für Kürettage und chirurgische Behandlung verwenden wir eine örtliche Betäubung. Danach können die Zähne einige Tage kälteempfindlich und das Zahnfleisch etwas gereizt sein; das klingt meist von selbst ab. Das Ergebnis hängt stark von der Pflege zu Hause ab: zweimal täglich putzen, die Zahnzwischenräume reinigen und regelmäßig zur Kontrolle kommen. Patienten mit Parodontitis brauchen in der Regel häufigere Nachsorgetermine, die Ihr Zahnarzt mit Ihnen festlegt.',
      ],
      steps: [
        { title: 'Zahnfleischbefund', text: 'Wir untersuchen Ihr Zahnfleisch, messen die Zahnfleischtaschen und röntgen bei Bedarf.' },
        { title: 'Diagnose und Plan', text: 'Wir erklären Ihnen den Zustand Ihres Zahnfleischs und welche Reinigung oder Behandlung Sie benötigen.' },
        { title: 'Professionelle Reinigung', text: 'Wir entfernen Zahnstein und bei Bedarf Verfärbungen und weiche Beläge mit einer Pulverstrahlreinigung (Air-Polishing).' },
        { title: 'Tiefenreinigung', text: 'Bei Zahnfleischtaschen reinigen wir die Wurzeln unterhalb des Zahnfleischs unter örtlicher Betäubung, in fortgeschrittenen Fällen chirurgisch.' },
        { title: 'Pflege zu Hause', text: 'Wir zeigen Ihnen, wie Sie Zähne und Zahnzwischenräume wirksam reinigen.' },
        { title: 'Regelmäßige Kontrollen', text: 'Nachsorgetermine helfen, Ihr Zahnfleisch langfristig gesund zu halten.' },
      ],
      faq: [
        {
          q: 'Warum blutet mein Zahnfleisch beim Zähneputzen?',
          a: 'Zahnfleischbluten ist oft das erste Anzeichen einer Gingivitis, verursacht durch Beläge am Zahnfleischrand. Sie sollten es nicht ignorieren; eine Kontrolle und professionelle Reinigung bessern den Zustand meist rasch.',
        },
        {
          q: 'Wie oft sollte ich eine professionelle Reinigung machen lassen?',
          a: 'Für die meisten Menschen in der Regel alle sechs Monate. Wenn sich bei Ihnen schnell Zahnstein bildet oder Sie eine Parodontitis hatten, empfiehlt Ihr Zahnarzt möglicherweise kürzere Abstände.',
        },
        {
          q: 'Ist die Reinigung oder Zahnfleischbehandlung schmerzhaft?',
          a: 'Eine normale Reinigung verursacht meist nur eine leichte Empfindlichkeit. Für Kürettage und chirurgische Behandlung verwenden wir eine örtliche Betäubung, sodass Sie während der Behandlung vor allem Druck spüren.',
        },
        {
          q: 'Schadet die Reinigung dem Zahnschmelz?',
          a: 'Nein, fachgerecht durchgeführt entfernt die Reinigung Zahnstein und Verfärbungen, ohne den Zahnschmelz zu schädigen. Eine eventuelle Empfindlichkeit danach klingt meist innerhalb weniger Tage ab.',
        },
        {
          q: 'Wann ist eine chirurgische Kürettage nötig?',
          a: 'Wenn die Taschen so tief sind, dass sich die Wurzel ohne behutsames Öffnen des Zahnfleischs nicht gründlich reinigen lässt, oder wenn nach der Tiefenreinigung aktive Taschen bestehen bleiben. Ihr Zahnarzt entscheidet nach der Taschenmessung und den Röntgenbildern.',
        },
        {
          q: 'Ist Parodontitis heilbar?',
          a: 'Verlorener Knochen wächst in der Regel nicht vollständig nach, doch die Erkrankung lässt sich mit Behandlung und regelmäßiger Nachsorge stoppen und unter Kontrolle halten.',
        },
      ],
      facts: {
        visits: 'Reinigung 1 Termin; Parodontalbehandlung meist 2–4 Termine',
        anaesthesia: 'Für Reinigung meist keine; örtlich bei Kürettage',
        recovery: 'Am selben Tag; manchmal einige Tage leicht empfindlich',
        lasts: 'Fortlaufend: Reinigung alle 3–6 Monate nach Empfehlung',
      },
      suitable: [
        'Zahnfleisch, das blutet, gerötet oder geschwollen ist',
        'Zahnstein oder Verfärbungen durch Kaffee, Tee oder Rauchen',
        'Mundgeruch, der nicht verschwindet',
        'Zurückgehendes Zahnfleisch oder lockere Zähne',
        'Vor Implantaten, Kronen, Zahnspangen oder Bleaching',
      ],
      alternatives: [
        { name: 'Nur bessere Pflege zu Hause', text: 'Gründliches Putzen und Reinigen der Zahnzwischenräume kann eine beginnende Gingivitis zurückbilden, entfernt aber keinen bereits gebildeten Zahnstein.' },
        { name: 'Zahnaufhellung', text: 'Ist Ihr Zahnfleisch gesund und wünschen Sie eine hellere Zahnfarbe als Ihre natürliche, statt nur Oberflächenverfärbungen zu entfernen, ist eine Aufhellung die bessere Wahl, meist nach einer Reinigung.' },
        { name: 'Zahnentfernung & Oralchirurgie', text: 'Hat ein Zahn zu viel stützenden Knochen verloren, um ihn zu erhalten, kann die Entfernung mit einem geplanten Ersatz die sinnvollere Wahl sein.' },
      ],
      aftercare: [
        'Sind Ihre Zähne empfindlich, meiden Sie ein bis zwei Tage sehr heiße oder kalte Speisen und Getränke.',
        'Verzichten Sie nach einer Pulverstrahlreinigung möglichst einige Stunden auf Kaffee, Tee, Rotwein und Rauchen.',
        'Putzen Sie weiter sanft mit einer weichen Bürste, auch wenn das Zahnfleisch anfangs etwas blutet.',
        'Reinigen Sie täglich die Zahnzwischenräume mit Zahnseide oder Interdentalbürsten.',
        'Befolgen Sie nach einer chirurgischen Kürettage die Hinweise zu Spülen, Essen und Nähten, die Sie erhalten.',
      ],
      seoDescription:
        'Professionelle Zahnreinigung in Prishtina: Zahnsteinentfernung, Pulverstrahlreinigung (Air-Polishing) und Behandlung von Gingivitis und Parodontitis für gesundes Zahnfleisch.',
    },
  },
};

export default content;
