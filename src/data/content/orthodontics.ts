import type { TreatmentContent } from './types';

const content: Record<string, TreatmentContent> = {
  orthodontics: {
    sq: {
      intro:
        'Ortodoncia korrigjon dhëmbët e shtrembër, hapësirat, mbipopullimin dhe problemet e kafshimit, me aparate të lëvizshme, aparate fikse ose maskerina transparente, sipas moshës dhe rastit tuaj.',
      body: [
        'Dhëmbët e shtrembër, hapësirat mes dhëmbëve ose një kafshim i parregullt nuk janë vetëm çështje estetike. Ato mund ta vështirësojnë pastrimin, të shkaktojnë konsumim të pabarabartë dhe ndonjëherë tension në nofull. Trajtimi ortodontik u përshtatet fëmijëve, adoleshentëve dhe të rriturve, sepse dhëmbët mund të lëvizin në çdo moshë kur mishrat dhe kocka janë të shëndetshme. Te fëmijët shpesh përdoret një aparat i lëvizshëm, i cili mund të udhëheqë rritjen e nofullave dhe daljen e dhëmbëve në fazat e hershme.',
        'Për korrigjime më të plota përdoren aparatet fikse me braketa, metalike ose qeramike me ngjyrën e dhëmbit, ose maskerinat transparente, që hiqen gjatë ngrënies dhe pastrimit. Gjatë trajtimit me aparat fiks mund të nevojiten edhe vizita kontrolli e rregullimi, si dhe vendosja e një brakete ose unaze (bandë) të vetme kur kërkohet. Ofrojmë gjithashtu shinë nate për ata që i shtrëngojnë ose i kërcëllijnë dhëmbët (bruksizëm), e cila i mbron dhëmbët nga konsumimi.',
        'Kohëzgjatja varet nga kompleksiteti i rastit dhe zakonisht shkon nga disa muaj deri në rreth dy vjet. Në ditët e para pas fillimit ose pas një rregullimi mund të ndjeni presion të lehtë, i cili zakonisht kalon shpejt. Gjatë trajtimit higjiena e kujdesshme dhe kontrollet e rregullta janë të rëndësishme. Pas përfundimit, mbajtëset e retencionit ndihmojnë që dhëmbët të mos kthehen në pozicionin e vjetër, prandaj rezultati varet shumë edhe nga përdorimi i tyre.',
      ],
      steps: [
        { title: 'Konsultë dhe ekzaminim', text: 'Kontrollojmë dhëmbët, kafshimin dhe mishrat dhe dëgjojmë çfarë dëshironi të ndryshoni.' },
        { title: 'Masa dhe radiografi', text: 'Me masa ose skanim të dhëmbëve dhe me radiografi marrim një pamje të plotë të dhëmbëve dhe nofullave.' },
        { title: 'Plani i trajtimit', text: 'Shpjegojmë opsionet dhe kohëzgjatjen e pritshme dhe ju ndihmojmë të zgjidhni aparatin që i përshtatet rastit tuaj.' },
        { title: 'Fillimi i trajtimit', text: 'Vendoset aparati ose merrni maskerinat e para, së bashku me udhëzime për kujdesin e përditshëm.' },
        { title: 'Kontrolle të rregullta', text: 'Në vizita periodike ndjekim lëvizjen e dhëmbëve dhe bëjmë rregullimet e nevojshme.' },
        { title: 'Retencioni', text: 'Pas përfundimit merrni mbajtëse retencioni që e ruajnë pozicionin e ri të dhëmbëve.' },
      ],
      faq: [
        { q: 'A jam shumë i vjetër për ortodonci?', a: 'Zakonisht jo. Dhëmbët mund të lëvizin edhe tek të rriturit, për sa kohë që mishrat dhe kocka mbështetëse janë të shëndetshme.' },
        { q: 'Kur duhet të bëjë fëmija kontrollin e parë ortodontik?', a: 'Shpesh rekomandohet një kontroll rreth moshës 7 vjeç, kur disa probleme të kafshimit mund të vërehen herët. Nëse nevojitet, te fëmijët trajtimi shpesh fillon me një aparat të lëvizshëm.' },
        { q: 'Si të zgjedh mes maskerinave transparente dhe aparatit fiks?', a: 'Maskerinat janë më diskrete dhe hiqen për të ngrënë, por kërkojnë disiplinë. Aparatet fikse punojnë vazhdimisht dhe shpesh u përshtaten më mirë rasteve më komplekse; dentisti do t’ju këshillojë sipas rastit tuaj.' },
        { q: 'Çfarë është shina e natës për kërcëllimin e dhëmbëve?', a: 'Është një shinë e hollë, e punuar sipas dhëmbëve tuaj, që mbahet gjatë natës. Ajo nuk i lëviz dhëmbët, por i mbron nga konsumimi dhe mund ta lehtësojë tensionin në nofull.' },
        { q: 'A dhemb trajtimi ortodontik?', a: 'Zakonisht ndihet presion ose ndjeshmëri e lehtë për disa ditë pas fillimit ose pas rregullimeve. Kjo zakonisht qetësohet vetë ose me një qetësues të zakonshëm.' },
      ],
      facts: {
        visits: 'Kontrolle çdo 4–8 javë, për shumë muaj',
        anaesthesia: 'Zakonisht nuk nevojitet',
        recovery: 'Presion i lehtë për disa ditë',
        lasts: 'Afatgjatë, me mbajtëse retencioni sipas këshillës',
      },
      suitable: [
        'Dhëmbë të shtrembër, të rrotulluar ose të mbipopulluar',
        'Hapësira mes dhëmbëve',
        'Probleme kafshimi, si kafshimi i thellë, i kryqëzuar ose i hapur',
        'Fëmijë me nofulla ende në rritje, si dhe të rritur',
        'Dhëmbë që janë zhvendosur pas një trajtimi të mëparshëm',
      ],
      alternatives: [
        { name: 'Fasetat kompozite', text: 'Për hapësira të vogla ose dhëmbë të përparmë paksa të parregullt mund ta ndryshojnë pamjen, zakonisht brenda një ose dy vizitave, por nuk i lëvizin dhëmbët dhe nuk e korrigjojnë kafshimin.' },
        { name: 'Fasetat qeramike', text: 'Mund të jenë zgjidhje kur dhëmbët kanë nevojë edhe për ndryshim forme ose ngjyre, megjithëse zakonisht hiqet pak smalt dhe kafshimi mbetet i njëjtë.' },
        { name: 'Vetëm ndjekje në kontrolle', text: 'Nëse parregullsia është e lehtë dhe nuk e vështirëson pastrimin apo kafshimin, mund të zgjidhni ta lini ashtu dhe ta ndiqni në kontrollet e rregullta.' },
      ],
      aftercare: [
        'Mbani mbajtëset e retencionit siç ju këshillon dentisti; shumë njerëz vazhdojnë t’i mbajnë natën për vite me radhë.',
        'Pastroni me kujdes çdo ditë rreth aparatit ose maskerinave dhe mos i lini pas dore kontrollet e rregullta te dentisti.',
        'Në ditët e para pas fillimit ose pas një rregullimi, ushqimi i butë e lehtëson presionin.',
        'Nëse jetoni jashtë vendit, planifikoni me ne para fillimit si do të vini në kontrollet e rregullta, sepse ato nevojiten gjatë gjithë trajtimit dhe pauzat e gjata mund ta ngadalësojnë përparimin.',
        'Nëse diçka thyhet, lirohet ose ju pengon, na kontaktoni pa pritur kontrollin e radhës.',
      ],
      seoDescription:
        'Ortodonci në Prishtinë: aparate të lëvizshme për fëmijë, aparate fikse metalike ose qeramike, maskerina transparente dhe shina nate për bruksizëm.',
    },
    en: {
      intro:
        'Orthodontics corrects crooked teeth, gaps, crowding and bite problems, using removable appliances, fixed braces or clear aligners depending on your age and your case.',
      body: [
        'Crooked or crowded teeth, gaps and an uneven bite are not only a cosmetic concern. They can make cleaning harder, cause uneven wear and sometimes put strain on the jaw. Orthodontic treatment suits children, teenagers and adults alike, because teeth can move at any age as long as the gums and bone are healthy. For children a removable appliance is often used, as it can help guide jaw growth and the way teeth come through in the early stages.',
        'For more complete corrections there are fixed braces with metal or tooth-coloured ceramic brackets, and clear aligners, which come out for eating and cleaning. Fixed braces involve regular check-up and adjustment visits, and occasionally a single bracket or band needs to be placed or replaced. We also make night guards (splints) for people who clench or grind their teeth (bruxism), to protect the teeth from wear.',
        'Treatment time depends on how complex the case is and usually ranges from several months to around two years. You may feel mild pressure in the first days and after adjustments, which normally settles quickly. Careful oral hygiene and regular check-ups matter throughout. Once treatment ends, retainers keep your teeth from drifting back, so the long-term result depends a great deal on wearing them as advised.',
      ],
      steps: [
        { title: 'Consultation and examination', text: 'We check your teeth, bite and gums and listen to what you would like to change.' },
        { title: 'Impressions and X-rays', text: 'Impressions or a scan of your teeth, together with X-rays, give us a complete picture of your teeth and jaws.' },
        { title: 'Treatment plan', text: 'We explain your options and the expected timeline, and help you choose the appliance that suits your case.' },
        { title: 'Starting treatment', text: 'Your appliance is fitted or you receive your first aligners, along with clear instructions for daily care.' },
        { title: 'Regular check-ups', text: 'At periodic visits we follow how your teeth are moving and make any adjustments needed.' },
        { title: 'Retention', text: 'When treatment is complete, you receive retainers that hold your teeth in their new position.' },
      ],
      faq: [
        { q: 'Am I too old for orthodontic treatment?', a: 'Usually not. Teeth can be moved in adults too, provided the gums and supporting bone are healthy.' },
        { q: 'When should my child have a first orthodontic check?', a: 'A check at around age 7 is often recommended, as some bite problems can be spotted early. If treatment is needed, children often start with a removable appliance.' },
        { q: 'How do I choose between clear aligners and braces?', a: 'Aligners are more discreet and come out for eating, but they need discipline. Fixed braces work all the time and are often better suited to more complex cases; your dentist will advise you on what fits your situation.' },
        { q: 'What is a night guard for teeth grinding?', a: 'It is a thin splint made to fit your teeth and worn at night. It does not move the teeth, but it protects them from wear and may ease strain on the jaw.' },
        { q: 'Does orthodontic treatment hurt?', a: 'Most people feel pressure or mild tenderness for a few days after starting and after adjustments. This usually eases on its own or with a standard over-the-counter painkiller.' },
      ],
      facts: {
        visits: 'Check-ups every 4–8 weeks over many months',
        anaesthesia: 'Usually not needed',
        recovery: 'Mild pressure for a few days',
        lasts: 'Long-term, with retainers worn as advised',
      },
      suitable: [
        'Crooked, rotated or crowded teeth',
        'Gaps between teeth',
        'Bite problems such as a deep bite, crossbite or open bite',
        'Children whose jaws are still growing, and adults',
        'Teeth that have shifted after earlier treatment',
      ],
      alternatives: [
        { name: 'Composite veneers', text: 'For small gaps or slightly uneven front teeth they can change the look, usually within one or two visits, but they do not move the teeth or correct the bite.' },
        { name: 'Ceramic veneers', text: 'Can be an option when the teeth also need a change of shape or colour, although some enamel is usually removed and the bite stays as it is.' },
        { name: 'Monitoring only', text: 'If the misalignment is mild and does not make cleaning or biting harder, you may choose to leave it and keep it under review at regular check-ups.' },
      ],
      aftercare: [
        'Wear your retainers as your dentist advises; many people keep wearing them at night for years.',
        'Clean carefully around your braces or aligners every day and keep up your regular dental check-ups.',
        'In the first days after starting or after an adjustment, soft food can ease the pressure.',
        'If you live abroad, plan with us before you start how you will attend regular check-ups, as they are needed throughout treatment and long gaps can slow progress.',
        'If something breaks, comes loose or bothers you, contact us rather than waiting for your next check-up.',
      ],
      seoDescription:
        'Orthodontics in Prishtina: removable appliances for children, metal or ceramic fixed braces, clear aligners and night guards for teeth grinding.',
    },
    de: {
      intro:
        'Die Kieferorthopädie korrigiert schiefe Zähne, Lücken, Engstände und Bissfehler – mit herausnehmbaren Spangen, festen Zahnspangen oder transparenten Alignern, je nach Alter und Befund.',
      body: [
        'Schiefe oder eng stehende Zähne, Lücken und ein unregelmäßiger Biss sind nicht nur eine Frage der Ästhetik. Sie können die Reinigung erschweren, zu ungleichmäßiger Abnutzung führen und mitunter den Kiefer belasten. Eine kieferorthopädische Behandlung eignet sich für Kinder, Jugendliche und Erwachsene, denn Zähne lassen sich in jedem Alter bewegen, sofern Zahnfleisch und Knochen gesund sind. Bei Kindern kommt häufig eine herausnehmbare Zahnspange zum Einsatz, die in frühen Phasen das Kieferwachstum und den Durchbruch der Zähne lenken kann.',
        'Für umfassendere Korrekturen gibt es feste Zahnspangen mit Brackets aus Metall oder zahnfarbener Keramik sowie transparente Aligner, die zum Essen und Putzen herausgenommen werden. Zu einer festen Spange gehören regelmäßige Kontroll- und Anpassungstermine, und gelegentlich muss ein einzelnes Bracket oder Band gesetzt oder ersetzt werden. Außerdem fertigen wir Aufbissschienen für die Nacht an, wenn Sie mit den Zähnen pressen oder knirschen (Bruxismus), um die Zähne vor Abnutzung zu schützen.',
        'Die Behandlungsdauer hängt vom Schweregrad ab und liegt in der Regel zwischen einigen Monaten und etwa zwei Jahren. In den ersten Tagen und nach Anpassungen spüren Sie möglicherweise einen leichten Druck, der meist rasch nachlässt. Während der gesamten Behandlung sind eine sorgfältige Mundhygiene und regelmäßige Kontrollen wichtig. Nach Abschluss verhindern Retainer, dass die Zähne in ihre alte Stellung zurückwandern – das langfristige Ergebnis hängt daher stark davon ab, dass Sie diese wie empfohlen tragen.',
      ],
      steps: [
        { title: 'Beratung und Untersuchung', text: 'Wir untersuchen Zähne, Biss und Zahnfleisch und besprechen, was Sie verändern möchten.' },
        { title: 'Abdruck und Röntgen', text: 'Abdrücke oder ein Scan der Zähne sowie Röntgenaufnahmen geben uns ein vollständiges Bild von Zähnen und Kiefer.' },
        { title: 'Behandlungsplan', text: 'Wir erläutern Ihre Möglichkeiten und die voraussichtliche Dauer und helfen Ihnen, die für Ihren Fall passende Spange zu wählen.' },
        { title: 'Behandlungsbeginn', text: 'Die Spange wird eingesetzt oder Sie erhalten Ihre ersten Aligner, zusammen mit Hinweisen zur täglichen Pflege.' },
        { title: 'Regelmäßige Kontrollen', text: 'Bei regelmäßigen Terminen verfolgen wir die Zahnbewegung und nehmen nötige Anpassungen vor.' },
        { title: 'Retention', text: 'Nach Abschluss erhalten Sie Retainer, die die Zähne in ihrer neuen Position halten.' },
      ],
      faq: [
        { q: 'Bin ich für eine Zahnspange zu alt?', a: 'In der Regel nicht. Auch bei Erwachsenen lassen sich Zähne bewegen, sofern Zahnfleisch und Kieferknochen gesund sind.' },
        { q: 'Wann sollte mein Kind zum ersten Mal kieferorthopädisch untersucht werden?', a: 'Häufig wird eine Untersuchung im Alter von etwa 7 Jahren empfohlen, da manche Bissprobleme früh erkennbar sind. Ist eine Behandlung nötig, beginnt sie bei Kindern oft mit einer herausnehmbaren Spange.' },
        { q: 'Wie entscheide ich mich zwischen Alignern und fester Zahnspange?', a: 'Aligner sind unauffälliger und werden zum Essen herausgenommen, erfordern aber Disziplin. Feste Zahnspangen wirken rund um die Uhr und eignen sich oft besser für komplexere Fälle; Ihr Zahnarzt berät Sie, was zu Ihrer Situation passt.' },
        { q: 'Was ist eine Aufbissschiene gegen Zähneknirschen?', a: 'Eine dünne, individuell angepasste Schiene, die nachts getragen wird. Sie bewegt die Zähne nicht, schützt sie aber vor Abnutzung und kann die Kiefermuskulatur entlasten.' },
        { q: 'Ist die Behandlung schmerzhaft?', a: 'Die meisten Patienten spüren nach dem Einsetzen und nach Anpassungen einige Tage lang Druck oder eine leichte Empfindlichkeit. Das lässt meist von selbst oder mit einem gängigen Schmerzmittel nach.' },
      ],
      facts: {
        visits: 'Kontrollen alle 4–8 Wochen, über viele Monate',
        anaesthesia: 'Meist nicht nötig',
        recovery: 'Leichter Druck für einige Tage',
        lasts: 'Langfristig, mit Retainern wie empfohlen',
      },
      suitable: [
        'Schiefe, gedrehte oder eng stehende Zähne',
        'Lücken zwischen den Zähnen',
        'Bissfehler wie Tiefbiss, Kreuzbiss oder offener Biss',
        'Kinder im Wachstum ebenso wie Erwachsene',
        'Zähne, die sich nach einer früheren Behandlung verschoben haben',
      ],
      alternatives: [
        { name: 'Komposit-Veneers', text: 'Bei kleinen Lücken oder leicht unregelmäßigen Frontzähnen können sie das Aussehen meist in ein bis zwei Terminen verändern, bewegen die Zähne aber nicht und korrigieren den Biss nicht.' },
        { name: 'Keramikveneers', text: 'Kommen infrage, wenn die Zähne auch in Form oder Farbe verändert werden sollen; meist wird dafür etwas Zahnschmelz abgetragen, und der Biss bleibt unverändert.' },
        { name: 'Nur beobachten', text: 'Ist die Fehlstellung gering und erschwert weder Reinigung noch Kauen, kann es sinnvoll sein, sie zu belassen und bei regelmäßigen Kontrollen im Blick zu behalten.' },
      ],
      aftercare: [
        'Tragen Sie Ihre Retainer wie von Ihrem Zahnarzt empfohlen; viele Patienten tragen sie noch über Jahre nachts.',
        'Reinigen Sie täglich sorgfältig rund um die Spange oder die Aligner und nehmen Sie Ihre regelmäßigen zahnärztlichen Kontrollen wahr.',
        'In den ersten Tagen nach Behandlungsbeginn oder nach einer Anpassung hilft weiche Kost gegen das Druckgefühl.',
        'Wenn Sie im Ausland leben, planen Sie vor Behandlungsbeginn mit uns, wie Sie die regelmäßigen Kontrolltermine wahrnehmen, denn diese sind während der gesamten Behandlung nötig und lange Pausen können den Fortschritt verlangsamen.',
        'Wenn etwas bricht, sich löst oder stört, melden Sie sich bei uns, statt bis zum nächsten Termin zu warten.',
      ],
      seoDescription:
        'Kieferorthopädie in Prishtina: herausnehmbare Spangen für Kinder, feste Spangen mit Metall- oder Keramikbrackets, Aligner und Knirscherschienen.',
    },
  },

  invisalign: {
    sq: {
      intro:
        'Maskerinat transparente i drejtojnë dhëmbët gradualisht me një seri maskerinash të holla, të punuara për ju, që mezi duken dhe hiqen kur hani ose lani dhëmbët.',
      body: [
        'Maskerinat transparente janë shina të holla plastike, të bëra sipas masave ose skanimit të dhëmbëve tuaj. Secila maskerinë i lëviz dhëmbët pak nga pak drejt pozicionit të planifikuar, dhe ato përgatiten copë për copë sipas planit të trajtimit. Kjo metodë u përshtatet shumë të rriturve dhe adoleshentëve me dhëmbë të shtrembër, hapësira, mbipopullim të lehtë deri mesatar dhe disa probleme kafshimi, si dhe me dhëmbë që janë zhvendosur sërish pas një aparati të mëparshëm. Mishrat dhe kocka duhet të jenë të shëndetshme. Rastet më komplekse mund të trajtohen më mirë me aparat fiks; dentisti do të vlerësojë çfarë ju përshtatet.',
        'Maskerinat duhet të mbahen rreth 20–22 orë në ditë dhe zakonisht ndërrohen me të radhës çdo një deri në dy javë, sipas udhëzimit të dentistit. Hiqen vetëm për të ngrënë, për të pirë diçka tjetër përveç ujit dhe për të larë dhëmbët. Me një maskerinë të re mund të ndjeni presion të lehtë për një ose dy ditë. Kohëzgjatja varet nga rasti: korrigjimet e vogla mund të kërkojnë vetëm pak maskerina, ndërsa të tjerat zgjasin më shumë muaj. Në fund, mbajtëset e retencionit e ruajnë rezultatin.',
        'Shumë pacientë e vlerësojnë që maskerinat janë të lëmuara, pa braketa apo tela që gërvishtin faqet, dhe që ngrënia e pastrimi mbeten të thjeshta. Në disa raste ngjiten në dhëmbë atashmente të vogla me ngjyrën e dhëmbit, që i ndihmojnë maskerinat të kapin dhëmbët dhe t’i lëvizin më saktë. Nga ana tjetër, kjo kërkon përgjegjësi: maskerinat funksionojnë vetëm kur janë në gojë. Kur i hiqni, mbajini gjithmonë në kutinë e tyre, sepse humbja ose dëmtimi i tyre mund ta vonojë trajtimin.',
      ],
      steps: [
        { title: 'Konsultë', text: 'Ekzaminojmë dhëmbët dhe kafshimin dhe vlerësojmë nëse maskerinat transparente janë të përshtatshme për ju.' },
        { title: 'Masa ose skanim', text: 'Marrim masa ose skanim të dhëmbëve, mbi bazën e të cilave punohen maskerinat.' },
        { title: 'Plani i trajtimit', text: 'Planifikojmë lëvizjet e dhëmbëve hap pas hapi dhe ju shpjegojmë rezultatin e pritshëm dhe kohëzgjatjen.' },
        { title: 'Maskerinat e para', text: 'Merrni maskerinat e para dhe udhëzime për vendosjen, heqjen dhe pastrimin e tyre.' },
        { title: 'Ndërrimi dhe kontrollet', text: 'Kaloni te maskerina e radhës sipas udhëzimit, ndërsa në kontrolle ndjekim përparimin.' },
        { title: 'Retencioni', text: 'Pas maskerinës së fundit merrni mbajtëse retencioni për ta ruajtur pozicionin e ri.' },
      ],
      faq: [
        { q: 'A duken maskerinat kur flas ose buzëqesh?', a: 'Ato janë transparente dhe në shumicën e rasteve vështirë se vërehen nga të tjerët. Atashmentet, kur përdoren, kanë ngjyrën e dhëmbit.' },
        { q: 'Çfarë ndodh nëse nuk i mbaj mjaftueshëm?', a: 'Dhëmbët lëvizin më ngadalë se sa është planifikuar dhe maskerinat e ardhshme mund të mos përshtaten mirë. Kjo mund ta zgjasë trajtimin, prandaj rekomandohen rreth 20–22 orë në ditë.' },
        { q: 'A mund të ha dhe pi normalisht?', a: 'Po, sepse maskerinat i hiqni gjatë ngrënies. Para se t’i vendosni përsëri, lani dhëmbët, dhe me maskerinat në gojë pini vetëm ujë.' },
        { q: 'Si i pastroj maskerinat?', a: 'Shpëlajini me ujë të vakët dhe pastrojini butësisht me furçë të butë. Shmangni ujin e nxehtë, sepse mund t’i deformojë.' },
        { q: 'A dhembin maskerinat?', a: 'Shumica e njerëzve ndiejnë presion ose shtrëngim për një ose dy ditë kur kalojnë te një maskerinë e re, që tregon se dhëmbët po lëvizin. Zakonisht kalon shpejt dhe rrallë nevojitet më shumë se një qetësues i zakonshëm.' },
        { q: 'Dhëmbët m’u zhvendosën pas aparatit të mëparshëm. A mund të ndihmojnë maskerinat?', a: 'Shpesh po, nëse zhvendosja është e lehtë deri mesatare dhe mishrat janë të shëndetshëm. Dentisti do të vlerësojë nëse mjaftojnë vetëm maskerinat, ndërsa pas trajtimit mbajtësja e retencionit ndihmon që kjo të mos përsëritet.' },
      ],
      facts: {
        visits: 'Kontrolle rreth çdo 6–8 javë, për muaj',
        anaesthesia: 'Zakonisht nuk nevojitet',
        recovery: 'Shtrëngim 1–2 ditë me çdo maskerinë të re',
        lasts: 'Afatgjatë, me mbajtëse retencioni sipas këshillës',
      },
      suitable: [
        'Mbipopullim ose hapësira të lehta deri mesatare',
        'Dhëmbë të zhvendosur pas një aparati të mëparshëm',
        'Të rritur dhe adoleshentë që duan një zgjidhje diskrete',
        'Ata që mund t’i mbajnë maskerinat 20–22 orë në ditë',
        'Mishra dhe kockë mbështetëse të shëndetshme',
      ],
      alternatives: [
        { name: 'Aparatet fikse', text: 'Shpesh zgjidhja më e mirë për probleme më komplekse kafshimi ose mbipopullimi, ose nëse preferoni që trajtimi të mos varet nga mbajtja e rregullt e aparatit.' },
        { name: 'Fasetat kompozite', text: 'Për parregullsi të vogla estetike të dhëmbëve të përparmë e ndryshojnë pamjen pa i lëvizur dhëmbët, por nuk e korrigjojnë kafshimin.' },
      ],
      aftercare: [
        'Mbajini maskerinat rreth 20–22 orë në ditë dhe kaloni te maskerina e radhës vetëm sipas udhëzimit.',
        'Lani dhëmbët para se t’i vendosni përsëri maskerinat dhe, kur i keni në gojë, pini vetëm ujë.',
        'Pastrojini maskerinat me ujë të vakët dhe furçë të butë, kurrë me ujë të nxehtë.',
        'Kur i hiqni, mbajini në kutinë e tyre dhe na kontaktoni menjëherë nëse njëra humbet ose plasaritet.',
        'Pas trajtimit, mbani mbajtëset e retencionit sipas këshillës, që dhëmbët të mos kthehen pas.',
      ],
      seoDescription:
        'Maskerina transparente në Prishtinë: shina të holla, pothuajse të padukshme, të punuara sipas dhëmbëve tuaj për dhëmbë më të drejtë.',
    },
    en: {
      intro:
        'Clear aligners straighten teeth gradually with a series of thin, custom-made trays that are barely noticeable and come out when you eat or brush.',
      body: [
        'Clear aligners are thin plastic trays made from impressions or a scan of your teeth. Each aligner moves your teeth a small step towards the planned position, and they are made one by one according to your treatment plan. They suit many adults and teenagers with crooked teeth, gaps, mild to moderate crowding and certain bite problems, as well as teeth that have shifted again after earlier braces. Your gums and supporting bone need to be healthy first. More complex cases may be better treated with fixed braces, and your dentist will assess what fits you.',
        'Aligners need to be worn for around 20–22 hours a day and are usually changed for the next one every one to two weeks, as your dentist advises. You take them out only to eat, to drink anything other than water and to clean your teeth. A new aligner may feel tight for a day or two. How long treatment takes depends on your case: small corrections may need only a few aligners, while others take several months or more. At the end, retainers help to keep the result.',
        'Many patients appreciate that aligners are smooth, with no brackets or wires to rub the cheeks, and that eating and cleaning stay simple. In some cases small tooth-coloured attachments are bonded to certain teeth to help the aligners grip and move them more precisely. The other side is responsibility: aligners only work while they are in your mouth. Keep them in their case whenever they are out, as lost or damaged aligners can delay treatment.',
      ],
      steps: [
        { title: 'Consultation', text: 'We examine your teeth and bite and assess whether clear aligners are a good fit for you.' },
        { title: 'Impressions or scan', text: 'We take impressions or a scan of your teeth, from which your aligners are made.' },
        { title: 'Treatment plan', text: 'We plan the tooth movements step by step and explain the expected result and timeline.' },
        { title: 'First aligners', text: 'You receive your first aligners with instructions on putting them in, taking them out and keeping them clean.' },
        { title: 'Changes and check-ups', text: 'You move on to the next aligner as instructed, and we review your progress at check-ups.' },
        { title: 'Retention', text: 'After your final aligner, you receive retainers to hold your teeth in their new position.' },
      ],
      faq: [
        { q: 'Will people notice the aligners?', a: 'They are clear and in most cases hard for others to spot. Attachments, when used, are tooth-coloured.' },
        { q: 'What if I do not wear them enough?', a: 'Your teeth will move more slowly than planned and later aligners may not fit properly, which can lengthen treatment. That is why around 20–22 hours a day is recommended.' },
        { q: 'Can I eat and drink normally?', a: 'Yes, because you take the aligners out to eat. Brush your teeth before putting them back in, and drink only water while wearing them.' },
        { q: 'How do I clean my aligners?', a: 'Rinse them in lukewarm water and brush them gently with a soft toothbrush. Avoid hot water, as it can warp the plastic.' },
        { q: 'Do aligners hurt?', a: 'Most people feel pressure or tightness for a day or two when they switch to a new aligner, which shows the teeth are moving. It usually fades quickly and rarely needs more than an ordinary painkiller.' },
        { q: 'My teeth moved after earlier braces. Can aligners help?', a: 'Often yes, if the shift is mild to moderate and your gums are healthy. Your dentist will check whether aligners alone are enough, and afterwards a retainer helps stop it happening again.' },
      ],
      facts: {
        visits: 'Check-ups about every 6–8 weeks, over months',
        anaesthesia: 'Usually not needed',
        recovery: 'Tightness for 1–2 days per new aligner',
        lasts: 'Long-term, with retainers worn as advised',
      },
      suitable: [
        'Mild to moderate crowding or gaps',
        'Teeth that have shifted after earlier braces',
        'Adults and teenagers who want a discreet option',
        'People able to wear aligners 20–22 hours a day',
        'Healthy gums and supporting bone',
      ],
      alternatives: [
        { name: 'Braces', text: 'Often the better choice for more complex bite or crowding problems, or if you would rather treatment did not depend on remembering to wear an appliance.' },
        { name: 'Composite veneers', text: 'For small cosmetic unevenness of the front teeth they change the look without moving the teeth, but they do not correct the bite.' },
      ],
      aftercare: [
        'Wear your aligners about 20–22 hours a day and move to the next one only as instructed.',
        'Brush your teeth before putting the aligners back in, and drink only water while wearing them.',
        'Clean the aligners with lukewarm water and a soft brush, never with hot water.',
        'Keep them in their case whenever they are out, and contact us promptly if one is lost or cracked.',
        'After treatment, wear your retainers as advised so your teeth do not drift back.',
      ],
      seoDescription:
        'Clear aligners in Prishtina: thin, almost invisible trays made to fit your teeth, with a personalised treatment plan for straighter teeth.',
    },
    de: {
      intro:
        'Transparente Aligner begradigen die Zähne schrittweise mit einer Reihe dünner, individuell angefertigter Schienen, die kaum auffallen und zum Essen und Zähneputzen herausgenommen werden.',
      body: [
        'Transparente Aligner sind dünne Kunststoffschienen, die auf Grundlage von Abdrücken oder eines Scans Ihrer Zähne gefertigt werden. Jede Schiene bewegt die Zähne ein kleines Stück in Richtung der geplanten Position; die Schienen werden einzeln nach Ihrem Behandlungsplan angefertigt. Die Methode eignet sich für viele Erwachsene und Jugendliche mit schiefen Zähnen, Lücken, leichten bis mittleren Engständen und bestimmten Bissfehlern sowie bei Zähnen, die sich nach einer früheren Zahnspange wieder verschoben haben. Voraussetzung sind gesundes Zahnfleisch und ein stabiler Kieferknochen. Komplexere Fälle lassen sich oft besser mit einer festen Zahnspange behandeln; Ihr Zahnarzt prüft, was für Sie passt.',
        'Die Aligner sollten etwa 20–22 Stunden täglich getragen werden und werden in der Regel alle ein bis zwei Wochen gegen die nächste Schiene getauscht, wie Ihr Zahnarzt es empfiehlt. Sie nehmen sie nur zum Essen, zum Trinken von anderen Getränken als Wasser und zur Zahnpflege heraus. Eine neue Schiene kann sich ein bis zwei Tage straff anfühlen. Die Dauer hängt vom Befund ab: Kleine Korrekturen benötigen mitunter nur wenige Schienen, andere Behandlungen dauern mehrere Monate oder länger. Zum Abschluss helfen Retainer, das Ergebnis zu erhalten.',
        'Viele Patienten schätzen, dass die Aligner glatt sind, ohne Brackets oder Drähte, die an der Wange reiben, und dass Essen und Zahnpflege unkompliziert bleiben. In manchen Fällen werden kleine zahnfarbene Attachments auf einzelne Zähne geklebt, damit die Schienen besser greifen und die Zähne gezielter bewegen. Die Kehrseite ist die Eigenverantwortung: Die Aligner wirken nur, solange sie im Mund sind. Bewahren Sie sie immer in ihrer Box auf, wenn Sie sie herausnehmen, denn verlorene oder beschädigte Aligner können die Behandlung verzögern.',
      ],
      steps: [
        { title: 'Beratung', text: 'Wir untersuchen Zähne und Biss und prüfen, ob transparente Aligner für Sie infrage kommen.' },
        { title: 'Abdruck oder Scan', text: 'Wir nehmen Abdrücke oder einen Scan Ihrer Zähne, nach denen die Aligner gefertigt werden.' },
        { title: 'Behandlungsplan', text: 'Wir planen die Zahnbewegungen Schritt für Schritt und erläutern das voraussichtliche Ergebnis und die Dauer.' },
        { title: 'Erste Aligner', text: 'Sie erhalten Ihre ersten Aligner mit Hinweisen zum Einsetzen, Herausnehmen und Reinigen.' },
        { title: 'Wechsel und Kontrollen', text: 'Sie wechseln wie besprochen zur nächsten Schiene, bei Kontrollterminen verfolgen wir den Fortschritt.' },
        { title: 'Retention', text: 'Nach der letzten Schiene erhalten Sie Retainer, die die neue Zahnstellung sichern.' },
      ],
      faq: [
        { q: 'Sieht man die Aligner?', a: 'Sie sind transparent und für andere in den meisten Fällen kaum zu erkennen. Attachments sind, falls nötig, zahnfarben.' },
        { q: 'Was passiert, wenn ich sie nicht lange genug trage?', a: 'Die Zähne bewegen sich langsamer als geplant und die folgenden Schienen passen womöglich nicht richtig, was die Behandlung verlängern kann. Deshalb werden etwa 20–22 Stunden täglich empfohlen.' },
        { q: 'Kann ich normal essen und trinken?', a: 'Ja, denn die Aligner werden zum Essen herausgenommen. Putzen Sie vor dem Wiedereinsetzen die Zähne und trinken Sie mit Alignern nur Wasser.' },
        { q: 'Wie reinige ich die Aligner?', a: 'Spülen Sie sie mit lauwarmem Wasser ab und reinigen Sie sie vorsichtig mit einer weichen Zahnbürste. Vermeiden Sie heißes Wasser, da es den Kunststoff verformen kann.' },
        { q: 'Tun Aligner weh?', a: 'Die meisten Patienten spüren beim Wechsel auf eine neue Schiene ein bis zwei Tage Druck oder ein Spannungsgefühl – ein Zeichen, dass sich die Zähne bewegen. Das lässt meist rasch nach und erfordert selten mehr als ein gängiges Schmerzmittel.' },
        { q: 'Meine Zähne haben sich nach einer früheren Zahnspange wieder verschoben. Können Aligner helfen?', a: 'Oft ja, wenn die Verschiebung leicht bis mittelgradig und das Zahnfleisch gesund ist. Ihr Zahnarzt prüft, ob Aligner allein ausreichen; danach hilft ein Retainer, einen erneuten Rückfall zu vermeiden.' },
      ],
      facts: {
        visits: 'Kontrollen etwa alle 6–8 Wochen, über Monate',
        anaesthesia: 'Meist nicht nötig',
        recovery: 'Spannungsgefühl 1–2 Tage pro neuer Schiene',
        lasts: 'Langfristig, mit Retainern wie empfohlen',
      },
      suitable: [
        'Leichte bis mittlere Engstände oder Lücken',
        'Zähne, die sich nach einer früheren Spange verschoben haben',
        'Erwachsene und Jugendliche, die eine unauffällige Lösung möchten',
        'Wer die Aligner 20–22 Stunden täglich tragen kann',
        'Gesundes Zahnfleisch und stabiler Kieferknochen',
      ],
      alternatives: [
        { name: 'Feste Zahnspangen', text: 'Oft die bessere Wahl bei komplexeren Biss- oder Engstandsproblemen oder wenn der Erfolg nicht davon abhängen soll, dass Sie an das Tragen denken.' },
        { name: 'Komposit-Veneers', text: 'Bei kleinen ästhetischen Unregelmäßigkeiten der Frontzähne verändern sie das Aussehen, ohne die Zähne zu bewegen, korrigieren aber den Biss nicht.' },
      ],
      aftercare: [
        'Tragen Sie die Aligner etwa 20–22 Stunden täglich und wechseln Sie nur wie besprochen zur nächsten Schiene.',
        'Putzen Sie die Zähne, bevor Sie die Aligner wieder einsetzen, und trinken Sie mit Alignern nur Wasser.',
        'Reinigen Sie die Aligner mit lauwarmem Wasser und einer weichen Bürste, niemals mit heißem Wasser.',
        'Bewahren Sie sie außerhalb des Mundes immer in ihrer Box auf und melden Sie sich umgehend, wenn eine Schiene verloren geht oder einen Riss hat.',
        'Tragen Sie nach der Behandlung Ihre Retainer wie empfohlen, damit die Zähne nicht zurückwandern.',
      ],
      seoDescription:
        'Transparente Aligner in Prishtina: dünne, nahezu unsichtbare Schienen, individuell gefertigt, mit persönlichem Behandlungsplan für gerade Zähne.',
    },
  },

  braces: {
    sq: {
      intro:
        'Aparatet fikse përdorin braketa të ngjitura në dhëmbë dhe një tel që rregullohet gradualisht, një metodë e provuar edhe për rastet më komplekse.',
      body: [
        'Tek aparati fiks, braketa të vogla ngjiten në sipërfaqen e dhëmbëve dhe lidhen me një tel ortodontik. Duke e rregulluar telin në vizita të rregullta, dhëmbët lëvizin ngadalë në pozicionin e duhur. Braketat mund të jenë metalike ose qeramike me ngjyrën e dhëmbit, që duken më pak. Meqë aparati punon gjatë gjithë kohës dhe nuk varet nga mbajtja e tij, shpesh u përshtatet mirë rasteve më komplekse të kafshimit dhe mbipopullimit, si dhe fëmijëve, adoleshentëve dhe të rriturve.',
        'Trajtimi zakonisht zgjat nga një deri në dy vjet, varësisht nga rasti. Pas vendosjes dhe pas çdo rregullimi mund të ndjeni ndjeshmëri për disa ditë, ndërsa buzët dhe faqet mësohen shpejt me braketat. Pastrimi rreth braketave kërkon më shumë kujdes, me furça ndërdhëmbore dhe fill dentar. Ushqimet shumë të forta ose ngjitëse duhen shmangur, sepse mund t’i shkëputin braketat. Pas heqjes, mbajtëset e retencionit e ruajnë rezultatin.',
        'Aparati fiks punon me presion të butë e të vazhdueshëm. Teli mbahet në secilën braketë me një lidhëse të vogël elastike ose metalike, dhe ndërsa shtyn dhëmbët, kocka përreth riformohet ngadalë, duke i lejuar dhëmbët të lëvizin. Kur nevojitet, përdoren edhe ndihmesa si llastiqe mes dhëmbëve të sipërm e të poshtëm ose susta të vogla për lëvizje të caktuara. Braketat qeramike duken pak, por janë më të brishta se ato metalike, mund të krijojnë pak më shumë fërkim dhe lidhëset e tyre mund të njollosen nga kafeja, çaji ose duhani, prandaj kërkojnë më shumë kujdes.',
      ],
      steps: [
        { title: 'Konsultë dhe diagnozë', text: 'Me ekzaminim, radiografi dhe masa ose skanim vlerësojmë dhëmbët, kafshimin dhe nofullat.' },
        { title: 'Plani dhe zgjedhja', text: 'Shpjegojmë planin e trajtimit dhe bashkë zgjedhim mes braketave metalike dhe atyre qeramike.' },
        { title: 'Vendosja e aparatit', text: 'Braketat ngjiten në dhëmbë dhe lidhen me telin, një procedurë që nuk kërkon anestezi.' },
        { title: 'Rregullimet periodike', text: 'Zakonisht çdo 4–8 javë kontrollojmë përparimin dhe rregullojmë ose ndërrojmë telin.' },
        { title: 'Heqja e aparatit', text: 'Kur dhëmbët arrijnë pozicionin e planifikuar, braketat hiqen dhe dhëmbët pastrohen e lëmohen.' },
        { title: 'Retencioni', text: 'Merrni mbajtëse retencioni, fikse ose të lëvizshme, për ta ruajtur rezultatin.' },
      ],
      faq: [
        { q: 'A dhemb vendosja e aparatit?', a: 'Vendosja e braketave zakonisht nuk dhemb. Në ditët e para mund të ndjeni presion dhe ndjeshmëri, që zakonisht kalojnë vetë.' },
        { q: 'Cilat ushqime duhet t’i shmang?', a: 'Shmangni ushqimet shumë të forta, si arrat e plota ose akulli, dhe ato ngjitëse, si karamelet dhe çamçakëzi. Frutat e forta si molla është mirë t’i prisni në copa të vogla.' },
        { q: 'Metalike apo qeramike?', a: 'Braketat metalike janë shumë të qëndrueshme dhe praktike, ndërsa ato qeramike kanë ngjyrën e dhëmbit dhe duken më pak. Dentisti do t’ju këshillojë se cila përshtatet më mirë me rastin tuaj.' },
        { q: 'Si i pastroj dhëmbët me aparat?', a: 'Lani dhëmbët me kujdes pas çdo vakti, duke pastruar rreth secilës braketë; një furçë ortodontike ose elektrike e lehtëson këtë. Filli dentar me futës të veçantë ose pastruesi me ujë, si dhe furçat ndërdhëmbore, ndihmojnë të hiqen mbetjet nën tel, ndërsa dentisti mund t’ju rekomandojë edhe një shpëlarës goje me fluor.' },
        { q: 'Çfarë bëj nëse një braketë ose teli më gërvisht gojën?', a: 'Vendosni pak dyll ortodontik mbi vendin që të mbrohet faqja ose buza derisa të qetësohet; acarimi zakonisht kalon në javët e para. Nëse teli del jashtë ose një braketë shkëputet, kontaktoni klinikën që ta rregullojmë.' },
        { q: 'A mund të merrem me sport me aparat?', a: 'Po. Për sportet me kontakt ose aktivitetet ku goja mund të goditet, mbani një mbrojtëse goje të përshtatshme për aparatin fiks.' },
      ],
      facts: {
        visits: 'Rregullime çdo 4–8 javë, shpesh 1–2 vjet',
        anaesthesia: 'Zakonisht nuk nevojitet',
        recovery: 'Ndjeshmëri disa ditë pas rregullimeve',
        lasts: 'Afatgjatë, me mbajtëse retencioni sipas këshillës',
      },
      suitable: [
        'Mbipopullim mesatar deri i rëndë ose dhëmbë të rrotulluar',
        'Probleme kafshimi, si kafshimi i thellë ose i kryqëzuar',
        'Fëmijë, adoleshentë dhe të rritur',
        'Raste që kërkojnë kontroll të saktë të lëvizjes së dhëmbëve',
        'Ata që preferojnë një aparat që nuk hiqet',
      ],
      alternatives: [
        { name: 'Maskerinat transparente', text: 'Shpesh zgjidhje e mirë për raste të lehta deri mesatare, nëse doni diçka diskrete që hiqet dhe mund t’i mbani rreth 20–22 orë në ditë.' },
        { name: 'Aparat ortodontik i lëvizshëm', text: 'Kryesisht për fëmijët me nofulla ende në rritje, për të udhëhequr rritjen ose për probleme më të thjeshta.' },
      ],
      aftercare: [
        'Lani dhëmbët pas çdo vakti rreth secilës braketë dhe përdorni çdo ditë furça ndërdhëmbore ose fill dentar me futës.',
        'Shmangni ushqimet shumë të forta ose ngjitëse dhe pritini frutat e forta, si mollën, në copa të vogla.',
        'Vendosni dyll ortodontik mbi braketën ose telin që ju gërvisht faqen ose buzën.',
        'Nëse një braketë shkëputet ose teli del jashtë, na kontaktoni pa pritur vizitën e radhës.',
        'Pas heqjes së aparatit, mbani mbajtësen e retencionit sipas këshillës për ta ruajtur rezultatin.',
      ],
      seoDescription:
        'Aparate fikse në Prishtinë me braketa metalike ose qeramike, për drejtimin e dhëmbëve dhe korrigjimin e kafshimit edhe në rastet komplekse.',
    },
    en: {
      intro:
        'Fixed braces use brackets bonded to your teeth and a wire that is adjusted step by step, a well-proven method that also handles more complex cases.',
      body: [
        'With fixed braces, small brackets are bonded to the surface of your teeth and connected by an orthodontic wire. As the wire is adjusted at regular visits, your teeth move gradually into the right position. Brackets can be metal or tooth-coloured ceramic, which is less noticeable. Because braces work around the clock and do not depend on you remembering to wear them, they often suit more complex bite and crowding problems, as well as children, teenagers and adults.',
        'Treatment usually lasts from one to two years, depending on your case. After fitting and after each adjustment you may feel some tenderness for a few days, and your lips and cheeks soon get used to the brackets. Cleaning around the brackets takes extra care, with interdental brushes and floss. Very hard or sticky foods are best avoided, as they can loosen brackets. After removal, retainers help to keep the result.',
        'Braces work through gentle, steady pressure. The wire is held in each bracket by a small elastic or metal tie, and as it presses on the teeth the surrounding bone slowly remodels, allowing each tooth to move. Where needed, extras such as elastics between the upper and lower teeth or small springs guide particular movements. Ceramic brackets are discreet but more brittle than metal, can add a little friction, and their elastic ties may pick up stains from coffee, tea or smoking, so they call for careful habits.',
      ],
      steps: [
        { title: 'Consultation and diagnosis', text: 'An examination, X-rays and impressions or a scan let us assess your teeth, bite and jaws.' },
        { title: 'Plan and choice', text: 'We explain the treatment plan and choose together between metal and ceramic brackets.' },
        { title: 'Fitting the braces', text: 'The brackets are bonded to your teeth and linked with the wire, a procedure that does not need an injection.' },
        { title: 'Regular adjustments', text: 'Usually every 4–8 weeks we check progress and adjust or change the wire.' },
        { title: 'Removing the braces', text: 'Once your teeth reach the planned position, the brackets are removed and your teeth are cleaned and polished.' },
        { title: 'Retention', text: 'You receive a fixed or removable retainer to hold the result in place.' },
      ],
      faq: [
        { q: 'Does having braces fitted hurt?', a: 'Bonding the brackets is usually not painful. You may feel pressure and tenderness for the first few days, which generally settles on its own.' },
        { q: 'Which foods should I avoid?', a: 'Avoid very hard foods such as whole nuts or ice, and sticky ones such as toffee and chewing gum. Hard fruit like apples is best cut into small pieces.' },
        { q: 'Metal or ceramic brackets?', a: 'Metal brackets are very durable and practical, while ceramic brackets are tooth-coloured and less visible. Your dentist will advise which suits your case best.' },
        { q: 'How do I clean my teeth with braces?', a: 'Brush carefully after every meal, working around each bracket; an orthodontic or electric toothbrush makes this easier. A floss threader or water flosser and interdental brushes help clear food from under the wire, and your dentist may also suggest a fluoride mouthwash.' },
        { q: 'What if a bracket or wire rubs my mouth?', a: 'Press a little orthodontic wax over the spot to protect your cheek or lip while it settles; irritation usually eases within the first few weeks. If a wire pokes out or a bracket comes loose, contact the clinic so it can be put right.' },
        { q: 'Can I play sports with braces?', a: 'Yes. For contact sports or any activity where a blow to the mouth is possible, wear a mouthguard suitable for use with braces.' },
      ],
      facts: {
        visits: 'Adjustments every 4–8 weeks, often 1–2 years',
        anaesthesia: 'Usually not needed',
        recovery: 'Tenderness for a few days after adjustments',
        lasts: 'Long-term, with retainers worn as advised',
      },
      suitable: [
        'Moderate to severe crowding or rotated teeth',
        'Bite problems such as a deep bite or crossbite',
        'Children, teenagers and adults',
        'Cases that need precise control of tooth movement',
        'People who prefer an appliance that stays in place',
      ],
      alternatives: [
        { name: 'Clear aligners', text: 'Often a good choice for mild to moderate cases if you want a discreet, removable option and can wear them about 20–22 hours a day.' },
        { name: 'Removable orthodontic appliance', text: 'Mainly for children whose jaws are still growing, to guide growth or correct simpler problems.' },
      ],
      aftercare: [
        'Brush after every meal around each bracket, and use interdental brushes or a floss threader every day.',
        'Avoid very hard or sticky foods, and cut hard fruit such as apples into small pieces.',
        'Press orthodontic wax over any bracket or wire that rubs your cheek or lip.',
        'Contact us if a bracket comes loose or a wire pokes out, rather than waiting for your next visit.',
        'After the braces come off, wear your retainer as advised to keep the result.',
      ],
      seoDescription:
        'Fixed braces in Prishtina with metal or ceramic brackets, to straighten teeth and correct the bite, including more complex cases.',
    },
    de: {
      intro:
        'Feste Zahnspangen arbeiten mit Brackets, die auf die Zähne geklebt werden, und einem Draht, der schrittweise angepasst wird – eine bewährte Methode auch für komplexere Fälle.',
      body: [
        'Bei einer festen Zahnspange werden kleine Brackets auf die Zahnoberfläche geklebt und mit einem kieferorthopädischen Draht verbunden. Durch Anpassungen des Drahtes bei regelmäßigen Terminen bewegen sich die Zähne allmählich in die richtige Position. Die Brackets können aus Metall oder aus zahnfarbener Keramik sein, die weniger auffällt. Da die Spange rund um die Uhr wirkt und nicht vom Tragen abhängt, eignet sie sich oft gut für komplexere Biss- und Engstandsprobleme sowie für Kinder, Jugendliche und Erwachsene.',
        'Die Behandlung dauert je nach Fall meist ein bis zwei Jahre. Nach dem Einsetzen und nach jeder Anpassung können die Zähne einige Tage empfindlich sein; Lippen und Wangen gewöhnen sich rasch an die Brackets. Die Reinigung rund um die Brackets erfordert besondere Sorgfalt, mit Interdentalbürsten und Zahnseide. Sehr harte oder klebrige Speisen sollten Sie meiden, da sich Brackets lösen können. Nach dem Entfernen helfen Retainer, das Ergebnis zu erhalten.',
        'Eine feste Zahnspange wirkt durch sanften, gleichmäßigen Druck. Der Draht wird in jedem Bracket mit einer kleinen Gummi- oder Drahtligatur gehalten; während er auf die Zähne drückt, baut sich der umgebende Knochen langsam um, sodass sich jeder Zahn bewegen kann. Bei Bedarf unterstützen Hilfsmittel wie Gummizüge zwischen Ober- und Unterkiefer oder kleine Federn bestimmte Bewegungen. Keramikbrackets sind unauffällig, aber spröder als Metall, können etwas mehr Reibung verursachen, und ihre Gummiligaturen können sich durch Kaffee, Tee oder Rauchen verfärben – sie erfordern daher mehr Sorgfalt.',
      ],
      steps: [
        { title: 'Beratung und Diagnose', text: 'Mit Untersuchung, Röntgenaufnahmen und Abdrücken oder Scan beurteilen wir Zähne, Biss und Kiefer.' },
        { title: 'Plan und Auswahl', text: 'Wir erläutern den Behandlungsplan und wählen gemeinsam zwischen Metall- und Keramikbrackets.' },
        { title: 'Einsetzen der Spange', text: 'Die Brackets werden auf die Zähne geklebt und mit dem Draht verbunden – eine Betäubung ist dafür nicht nötig.' },
        { title: 'Regelmäßige Anpassungen', text: 'Meist alle 4–8 Wochen kontrollieren wir den Fortschritt und passen den Draht an oder wechseln ihn.' },
        { title: 'Entfernen der Spange', text: 'Haben die Zähne die geplante Position erreicht, werden die Brackets entfernt und die Zähne gereinigt und poliert.' },
        { title: 'Retention', text: 'Sie erhalten einen festen oder herausnehmbaren Retainer, der das Ergebnis sichert.' },
      ],
      faq: [
        { q: 'Tut das Einsetzen der Zahnspange weh?', a: 'Das Aufkleben der Brackets ist in der Regel nicht schmerzhaft. In den ersten Tagen können Druck und Empfindlichkeit auftreten, die meist von selbst abklingen.' },
        { q: 'Welche Lebensmittel sollte ich meiden?', a: 'Meiden Sie sehr harte Speisen wie ganze Nüsse oder Eiswürfel sowie klebrige wie Karamell und Kaugummi. Hartes Obst wie Äpfel schneiden Sie am besten in kleine Stücke.' },
        { q: 'Metall oder Keramik?', a: 'Metallbrackets sind sehr robust und praktisch, Keramikbrackets sind zahnfarben und weniger sichtbar. Ihr Zahnarzt berät Sie, was für Ihren Fall am besten geeignet ist.' },
        { q: 'Wie putze ich meine Zähne mit Zahnspange?', a: 'Putzen Sie nach jeder Mahlzeit sorgfältig rund um jedes Bracket; eine kieferorthopädische oder elektrische Zahnbürste erleichtert das. Zahnseide mit Einfädelhilfe oder eine Munddusche sowie Interdentalbürsten entfernen Speisereste unter dem Draht, und Ihr Zahnarzt empfiehlt eventuell zusätzlich eine Fluorid-Mundspülung.' },
        { q: 'Was tun, wenn ein Bracket oder Draht scheuert?', a: 'Drücken Sie etwas kieferorthopädisches Wachs auf die Stelle, damit Wange oder Lippe zur Ruhe kommen; die Reizung lässt meist in den ersten Wochen nach. Steht ein Draht ab oder löst sich ein Bracket, melden Sie sich bitte in der Praxis, damit es behoben werden kann.' },
        { q: 'Kann ich mit Zahnspange Sport treiben?', a: 'Ja. Bei Kontaktsportarten oder wenn ein Schlag auf den Mund möglich ist, sollten Sie einen für Zahnspangen geeigneten Mundschutz tragen.' },
      ],
      facts: {
        visits: 'Anpassungen alle 4–8 Wochen, oft 1–2 Jahre',
        anaesthesia: 'Meist nicht nötig',
        recovery: 'Einige Tage empfindlich nach Anpassungen',
        lasts: 'Langfristig, mit Retainern wie empfohlen',
      },
      suitable: [
        'Mittlere bis starke Engstände oder gedrehte Zähne',
        'Bissfehler wie Tiefbiss oder Kreuzbiss',
        'Kinder, Jugendliche und Erwachsene',
        'Fälle, die eine genaue Steuerung der Zahnbewegung erfordern',
        'Wer eine Spange bevorzugt, die nicht herausgenommen wird',
      ],
      alternatives: [
        { name: 'Transparente Aligner', text: 'Oft eine gute Wahl bei leichten bis mittleren Fällen, wenn Sie eine unauffällige, herausnehmbare Lösung möchten und die Schienen etwa 20–22 Stunden täglich tragen können.' },
        { name: 'Herausnehmbare Zahnspange', text: 'Vor allem für Kinder im Wachstum, um das Kieferwachstum zu lenken oder einfachere Fehlstellungen zu korrigieren.' },
      ],
      aftercare: [
        'Putzen Sie nach jeder Mahlzeit rund um jedes Bracket und verwenden Sie täglich Interdentalbürsten oder Zahnseide mit Einfädelhilfe.',
        'Meiden Sie sehr harte oder klebrige Speisen und schneiden Sie hartes Obst wie Äpfel in kleine Stücke.',
        'Drücken Sie kieferorthopädisches Wachs auf Brackets oder Drähte, die an Wange oder Lippe scheuern.',
        'Löst sich ein Bracket oder steht ein Draht ab, melden Sie sich bei uns, statt bis zum nächsten Termin zu warten.',
        'Tragen Sie nach dem Entfernen der Spange Ihren Retainer wie empfohlen, um das Ergebnis zu erhalten.',
      ],
      seoDescription:
        'Feste Zahnspangen in Prishtina mit Metall- oder Keramikbrackets – zum Begradigen der Zähne und Korrigieren des Bisses, auch bei komplexen Fällen.',
    },
  },
};

export default content;
