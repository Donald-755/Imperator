/* Imperator – Die römischen Kaiser · Daten
   Umfang: Augustus (27 v. Chr.) bis zum Ende Westroms 476; ab 395 West- und Ostkaiser.
   Nummeriert sind alle allgemein anerkannten Augusti (auch Mitkaiser und Tetrarchen),
   Reihenfolge nach Epochen/Dynastien wie in gängigen Standardlisten (z. B. Wikipedia
   „List of Roman emperors“). Usurpatoren und Gegenkaiser stehen nur im Steckbrief.
   Daten: 'J-MM-TT', negative Jahre = v. Chr. Unsichere Tage sind auf die Monatsmitte gesetzt;
   angezeigt werden nur die Jahre. Regierungszeit = selbstständige Herrschaft;
   eine frühere Erhebung zum Mitkaiser steht unter „Mitkaiser“. */

const EPOCHS = [
  { id: 'jc',  name: 'Julisch-claudische Dynastie',   short: 'Julier-Claudier', years: '27 v. Chr. – 68' },
  { id: 'v69', name: 'Vierkaiserjahr',                 short: 'Vierkaiserjahr',  years: '68–69' },
  { id: 'fl',  name: 'Flavier',                        short: 'Flavier',         years: '69–96' },
  { id: 'ad',  name: 'Adoptivkaiser & Antonine',       short: 'Adoptivkaiser',   years: '96–192' },
  { id: 'se',  name: 'Severer (mit dem Jahr 193)',     short: 'Severer',         years: '193–235' },
  { id: 'so',  name: 'Soldatenkaiser',                 short: 'Soldatenkaiser',  years: '235–285' },
  { id: 'te',  name: 'Tetrarchie',                     short: 'Tetrarchie',      years: '284–324' },
  { id: 'ko',  name: 'Konstantinische Dynastie',       short: 'Konstantiner',    years: '306–364' },
  { id: 'vt',  name: 'Valentinianer & Theodosianer',   short: 'Valent./Theod.',  years: '364–457' },
  { id: 'ew',  name: 'Letzte Westkaiser & Ostrom',     short: 'Ende Westroms',   years: '455–476' }
];

/* Dynastien – Farbe für Zeitstrahl und Diagramme (flach, kein Verlauf) */
const DYN = {
  jc:   { name: 'Julisch-claudisch',            color: '#4A1650', ink: '#fff' },
  fl:   { name: 'Flavier',                      color: '#2F5D8A', ink: '#fff' },
  na:   { name: 'Adoptivkaiser/Antonine',       color: '#C8792F', ink: '#111' },
  se:   { name: 'Severer',                      color: '#A8322D', ink: '#fff' },
  go:   { name: 'Gordiane',                     color: '#6E8B3D', ink: '#fff' },
  va:   { name: 'Valerianische Dynastie',       color: '#8C6A3F', ink: '#fff' },
  ca:   { name: 'Carus-Dynastie',               color: '#5E7F7A', ink: '#fff' },
  te:   { name: 'Tetrarchen',                   color: '#1F1A17', ink: '#fff' },
  ko:   { name: 'Konstantinische Dynastie',     color: '#E9B730', ink: '#111' },
  vl:   { name: 'Valentinianische Dynastie',    color: '#3E7C4F', ink: '#fff' },
  th:   { name: 'Theodosianische Dynastie',     color: '#7A3E8E', ink: '#fff' },
  le:   { name: 'Leonidische Dynastie',         color: '#B85C7A', ink: '#fff' },
  none: { name: 'keine Dynastie',               color: '#B7AE9C', ink: '#111' }
};

/* Todesarten */
const DEATHS = {
  nat:      { name: 'Natürlicher Tod',              short: 'natürlich' },
  mord:     { name: 'Ermordet',                     short: 'ermordet' },
  kampf:    { name: 'Im Kampf gefallen',            short: 'gefallen' },
  suizid:   { name: 'Selbstmord',                   short: 'Selbstmord' },
  hinr:     { name: 'Hingerichtet',                 short: 'hingerichtet' },
  gefangen: { name: 'In Gefangenschaft gestorben',  short: 'Gefangenschaft' },
  unfall:   { name: 'Unfall',                       short: 'Unfall' },
  unklar:   { name: 'Ungeklärt / unbekannt',        short: 'ungeklärt' }
};

/* Felder: n, id, name, full, r (Regierung[en]), ep (Epoche), dyn, death, dt (Todestext),
   pre (Vorgänger für die Nachfolger-Frage), co (Mitkaiser), riv (Gegenkaiser/Usurpatoren),
   born (Geburtsort), prov (Herkunftsregion), alias, facts */
const EMPERORS = [
/* ── Julisch-claudische Dynastie ── */
{ n: 1, id: 'augustus', name: 'Augustus', full: 'Gaius Iulius Caesar Augustus (geb. Gaius Octavius, „Octavian“)',
  r: [['-27-01-16', '14-08-19']], ep: 'jc', dyn: 'jc', death: 'nat', dt: 'Starb 14 n. Chr. in Nola, wohl eines natürlichen Todes; es gab Gerüchte über Gift durch seine Frau Livia.',
  born: 'Rom', prov: 'Italien', alias: ['Octavian', 'Oktavian', 'Octavianus', 'Oktavianus'],
  facts: [
    'Großneffe und Adoptivsohn Caesars; besiegte 31 v. Chr. Antonius und Kleopatra bei Actium.',
    'Erhielt 27 v. Chr. vom Senat den Ehrennamen „Augustus“ und begründete den Prinzipat.',
    'Die Varusschlacht 9 n. Chr. beendete die Pläne für eine Provinz Germanien bis zur Elbe.',
    'Der Monat August ist nach ihm benannt; er soll gesagt haben, er habe Rom aus Ziegeln vorgefunden und aus Marmor hinterlassen.'
  ] },
{ n: 2, id: 'tiberius', name: 'Tiberius', full: 'Tiberius Iulius Caesar Augustus (geb. Tiberius Claudius Nero)',
  r: [['14-09-17', '37-03-16']], ep: 'jc', dyn: 'jc', death: 'nat', dt: 'Starb 37 in Misenum, wahrscheinlich eines natürlichen Todes; antike Autoren berichten, Caligula oder der Präfekt Macro hätten nachgeholfen.',
  pre: 'augustus', born: 'Rom', prov: 'Italien', alias: [],
  facts: [
    'Stiefsohn des Augustus, von ihm erst 4 n. Chr. adoptiert.',
    'Zog sich 26/27 n. Chr. auf die Insel Capri zurück und regierte von dort aus.',
    'Sein mächtiger Prätorianerpräfekt Seian wurde 31 n. Chr. gestürzt und hingerichtet.',
    'In seine Regierungszeit fällt die Kreuzigung Jesu unter dem Statthalter Pontius Pilatus.'
  ] },
{ n: 3, id: 'caligula', name: 'Caligula', full: 'Gaius Caesar Augustus Germanicus',
  r: [['37-03-18', '41-01-24']], ep: 'jc', dyn: 'jc', death: 'mord', dt: 'Wurde 41 von Prätorianern um Cassius Chaerea im Palast ermordet.',
  pre: 'tiberius', born: 'Antium', prov: 'Italien', alias: ['Gaius Caesar'],
  facts: [
    'Sein Spitzname bedeutet „Stiefelchen“ – nach den Soldatenstiefeln, die er als Kind im Lager seines Vaters Germanicus trug.',
    'Soll geplant haben, sein Pferd Incitatus zum Konsul zu machen.',
    'Ließ sich schon zu Lebzeiten als Gott verehren.',
    'Regierte knapp vier Jahre und wurde als erster Kaiser ermordet.'
  ] },
{ n: 4, id: 'claudius', name: 'Claudius', full: 'Tiberius Claudius Caesar Augustus Germanicus',
  r: [['41-01-24', '54-10-13']], ep: 'jc', dyn: 'jc', death: 'mord', dt: 'Starb 54, vermutlich durch ein vergiftetes Pilzgericht seiner Frau Agrippina.',
  pre: 'caligula', born: 'Lugdunum (Lyon)', prov: 'Gallien', alias: ['Claudius I'],
  facts: [
    'Wurde nach Caligulas Ermordung von Prätorianern hinter einem Vorhang entdeckt und zum Kaiser ausgerufen.',
    'Begann 43 die Eroberung Britanniens.',
    'Galt wegen Hinkens und Stotterns lange als untauglich und schrieb Geschichtswerke über Etrusker und Karthager.',
    'Heiratete seine Nichte Agrippina und adoptierte deren Sohn Nero.'
  ] },
{ n: 5, id: 'nero', name: 'Nero', full: 'Nero Claudius Caesar Augustus Germanicus (geb. Lucius Domitius Ahenobarbus)',
  r: [['54-10-13', '68-06-09']], ep: 'jc', dyn: 'jc', death: 'suizid', dt: 'Nahm sich 68 auf der Flucht das Leben, nachdem der Senat ihn zum Staatsfeind erklärt hatte.',
  pre: 'claudius', born: 'Antium', prov: 'Italien', alias: [],
  facts: [
    'Ließ 59 seine Mutter Agrippina ermorden.',
    'Beim Großen Brand Roms 64 wurde er verdächtigt – und beschuldigte die Christen.',
    'Baute danach die riesige Domus Aurea, das „Goldene Haus“.',
    'Trat als Sänger und Wagenlenker auf; letzte Worte angeblich: „Welch ein Künstler stirbt mit mir!“'
  ] },
/* ── Vierkaiserjahr ── */
{ n: 6, id: 'galba', name: 'Galba', full: 'Servius Sulpicius Galba',
  r: [['68-06-08', '69-01-15']], ep: 'v69', dyn: 'none', death: 'mord', dt: 'Wurde im Januar 69 auf dem Forum Romanum von Prätorianern erschlagen, die zu Otho übergelaufen waren.',
  pre: 'nero', born: 'Tarracina', prov: 'Italien', alias: [],
  facts: [
    'Erhob sich 68 als Statthalter der Provinz Hispania Tarraconensis gegen Nero.',
    'War bei Regierungsantritt schon über 70 Jahre alt.',
    'Verärgerte die Prätorianer, weil er ihnen das versprochene Geldgeschenk verweigerte.',
    'Adoptierte den jungen Senator Piso als Nachfolger und überging dabei Otho.'
  ] },
{ n: 7, id: 'otho', name: 'Otho', full: 'Marcus Salvius Otho',
  r: [['69-01-15', '69-04-16']], ep: 'v69', dyn: 'none', death: 'suizid', dt: 'Nahm sich im April 69 nach der Niederlage seiner Truppen bei Bedriacum das Leben.',
  pre: 'galba', born: 'Ferentium', prov: 'Italien', alias: ['Otto'],
  facts: [
    'Früher ein Freund Neros und Ehemann der Poppaea Sabina, die Nero ihm ausspannte.',
    'Ließ seinen Vorgänger durch die Prätorianer ermorden.',
    'Regierte nur rund drei Monate.',
    'Seine Truppen unterlagen bei Bedriacum den Rheinlegionen des Vitellius.'
  ] },
{ n: 8, id: 'vitellius', name: 'Vitellius', full: 'Aulus Vitellius Germanicus',
  r: [['69-04-19', '69-12-20']], ep: 'v69', dyn: 'none', death: 'mord', dt: 'Wurde im Dezember 69 von flavischen Soldaten durch Rom geschleift und getötet.',
  pre: 'otho', born: 'Rom (oder Luceria)', prov: 'Italien', alias: [],
  facts: [
    'Wurde Anfang 69 von den Rheinlegionen in Germanien zum Kaiser ausgerufen.',
    'Gilt in der antiken Überlieferung als maßloser Schlemmer.',
    'Während der Kämpfe um Rom brannte der Jupitertempel auf dem Kapitol nieder.',
    'Regierte gut acht Monate, bis die Truppen Vespasians Rom einnahmen.'
  ] },
/* ── Flavier ── */
{ n: 9, id: 'vespasian', name: 'Vespasian', full: 'Titus Flavius Vespasianus',
  r: [['69-07-01', '79-06-23']], ep: 'fl', dyn: 'fl', death: 'nat', dt: 'Starb 79 an einer Darmerkrankung; angebliche letzte Worte: „Weh mir, ich glaube, ich werde ein Gott.“',
  pre: 'vitellius', born: 'Falacrinae (Sabinerland)', prov: 'Italien', alias: ['Vespasianus'],
  facts: [
    'Führte den Krieg gegen den jüdischen Aufstand und wurde 69 in Alexandria zum Kaiser ausgerufen.',
    'Ließ den Bau des Kolosseums (Amphitheatrum Flavium) beginnen.',
    'Besteuerte öffentliche Latrinen – daher der Spruch „Pecunia non olet“ (Geld stinkt nicht).',
    'Vierter Kaiser des Vierkaiserjahres und Begründer der flavischen Dynastie.'
  ] },
{ n: 10, id: 'titus', name: 'Titus', full: 'Titus Flavius Vespasianus',
  r: [['79-06-24', '81-09-13']], ep: 'fl', dyn: 'fl', death: 'nat', dt: 'Starb 81 nach nur zwei Jahren Regierung an einem Fieber.',
  pre: 'vespasian', born: 'Rom', prov: 'Italien', alias: [],
  facts: [
    'Eroberte 70 als Feldherr Jerusalem und zerstörte den Tempel; daran erinnert der Titusbogen in Rom.',
    'Kurz nach seinem Regierungsantritt verschüttete 79 der Vesuv Pompeji und Herculaneum.',
    'Weihte 80 das Kolosseum mit 100 Tage dauernden Spielen ein.',
    'Soll nach einem Tag ohne gute Tat gesagt haben: „Freunde, ich habe einen Tag verloren.“'
  ] },
{ n: 11, id: 'domitian', name: 'Domitian', full: 'Titus Flavius Domitianus',
  r: [['81-09-14', '96-09-18']], ep: 'fl', dyn: 'fl', death: 'mord', dt: 'Wurde 96 bei einer Palastverschwörung erstochen, an der auch seine Frau beteiligt gewesen sein soll.',
  pre: 'titus', born: 'Rom', prov: 'Italien', alias: ['Domitianus'],
  facts: [
    'Jüngerer Bruder seines Vorgängers und letzter Flavier.',
    'Führte Krieg gegen Chatten und Daker und ließ den Limes in Germanien ausbauen.',
    'Ließ sich „dominus et deus“ (Herr und Gott) nennen.',
    'Der Senat verhängte nach seinem Tod die damnatio memoriae (Tilgung des Andenkens).'
  ] },
/* ── Adoptivkaiser & Antonine ── */
{ n: 12, id: 'nerva', name: 'Nerva', full: 'Marcus Cocceius Nerva',
  r: [['96-09-18', '98-01-27']], ep: 'ad', dyn: 'na', death: 'nat', dt: 'Starb Anfang 98 nach einem Fieber eines natürlichen Todes.',
  pre: 'domitian', born: 'Narnia', prov: 'Italien', alias: [],
  facts: [
    'Älterer Senator, der nach Domitians Ermordung zum Kaiser bestimmt wurde.',
    'Musste 97 nach einer Meuterei der Prätorianer die Bestrafung der Domitian-Mörder zulassen.',
    'Adoptierte daraufhin den Feldherrn Trajan – Beginn des Adoptivkaisertums.',
    'Regierte nur gut 16 Monate.'
  ] },
{ n: 13, id: 'trajan', name: 'Trajan', full: 'Marcus Ulpius Traianus',
  r: [['98-01-28', '117-08-09']], ep: 'ad', dyn: 'na', death: 'nat', dt: 'Starb 117 auf der Rückreise aus dem Osten in Selinus (Kilikien) nach einem Schlaganfall.',
  pre: 'nerva', born: 'Italica (bei Sevilla)', prov: 'Hispanien', alias: ['Traian', 'Traianus', 'Trajanus'],
  facts: [
    'Erster Kaiser, der aus einer Provinz stammte.',
    'Eroberte in zwei Kriegen (101–106) Dakien; die Trajanssäule in Rom zeigt die Feldzüge.',
    'Unter ihm erreichte das Reich 117 seine größte Ausdehnung – bis nach Mesopotamien.',
    'Der Senat ehrte ihn mit dem Titel „Optimus Princeps“ (bester Herrscher).'
  ] },
{ n: 14, id: 'hadrian', name: 'Hadrian', full: 'Publius Aelius Hadrianus',
  r: [['117-08-11', '138-07-10']], ep: 'ad', dyn: 'na', death: 'nat', dt: 'Starb 138 nach langer Krankheit in Baiae am Golf von Neapel.',
  pre: 'trajan', born: 'Italica oder Rom (umstritten)', prov: 'Hispanien', alias: ['Hadrianus'],
  facts: [
    'Ließ in Britannien den Hadrianswall bauen.',
    'Bereiste fast alle Provinzen und gab die Eroberungen in Mesopotamien wieder auf.',
    'Baute das Pantheon neu und ließ sein Mausoleum errichten, die heutige Engelsburg.',
    'Ließ den jüdischen Bar-Kochba-Aufstand (132–135) niederschlagen.'
  ] },
{ n: 15, id: 'antoninus', name: 'Antoninus Pius', full: 'Titus Aelius Hadrianus Antoninus Pius',
  r: [['138-07-10', '161-03-07']], ep: 'ad', dyn: 'na', death: 'nat', dt: 'Starb 161 mit 74 Jahren auf seinem Landgut eines natürlichen Todes.',
  pre: 'hadrian', born: 'Lanuvium', prov: 'Italien', alias: ['Antoninus', 'Antonin', 'Pius'],
  facts: [
    'Seine 23-jährige Regierung gilt als besonders friedlich.',
    'Ließ in Britannien weiter nördlich den Antoninuswall bauen.',
    'Verließ Italien als Kaiser nie.',
    'Erhielt den Beinamen Pius („der Pflichtbewusste“), unter anderem weil er die Vergöttlichung seines Adoptivvaters durchsetzte.'
  ] },
{ n: 16, id: 'marcus', name: 'Mark Aurel', full: 'Marcus Aurelius Antoninus',
  r: [['161-03-07', '180-03-17']], ep: 'ad', dyn: 'na', death: 'nat', dt: 'Starb 180 im Feldlager an der Donau (Vindobona oder Sirmium), wohl an einer Seuche.',
  pre: 'antoninus', co: 'Lucius Verus (161–169), sein Sohn Commodus (177–180)', born: 'Rom', prov: 'Italien',
  alias: ['Marcus Aurelius', 'Marc Aurel', 'Marcus Aurel', 'Mark Aurelius'],
  facts: [
    '„Philosophenkaiser“: schrieb auf Griechisch die „Selbstbetrachtungen“ im Geist der Stoa.',
    'Teilte die Herrschaft von Beginn an mit einem gleichberechtigten zweiten Augustus.',
    'Führte jahrelang Krieg gegen Markomannen und Quaden an der Donau.',
    'In seiner Regierungszeit wütete die Antoninische Pest.'
  ] },
{ n: 17, id: 'verus', name: 'Lucius Verus', full: 'Lucius Aurelius Verus',
  r: [['161-03-07', '169-01-15']], ep: 'ad', dyn: 'na', death: 'nat', dt: 'Starb Anfang 169 auf der Reise bei Altinum, wohl an einem Schlaganfall.',
  co: 'Mark Aurel', born: 'Rom', prov: 'Italien', alias: ['Verus'],
  facts: [
    'Auf Wunsch Hadrians von Antoninus Pius adoptiert.',
    'Erster gleichberechtigter Mitkaiser: Er regierte gemeinsam mit seinem Adoptivbruder Mark Aurel.',
    'Leitete 162–166 den Partherkrieg; heimkehrende Truppen brachten wohl die Pest mit.',
    'Heiratete Lucilla, die Tochter seines Mitkaisers.'
  ] },
{ n: 18, id: 'commodus', name: 'Commodus', full: 'Lucius Aurelius Commodus (als Kaiser Marcus Aurelius Commodus Antoninus)',
  r: [['180-03-17', '192-12-31']], ep: 'ad', dyn: 'na', death: 'mord', dt: 'Wurde am Silvestertag 192 von dem Ringer Narcissus im Bad erdrosselt.',
  pre: 'marcus', co: 'Mitkaiser seines Vaters seit 177', born: 'Lanuvium', prov: 'Italien', alias: [],
  facts: [
    'Beendete die Markomannenkriege seines Vaters rasch durch einen Friedensschluss.',
    'Trat als Gladiator in der Arena auf und sah sich als neuer Hercules.',
    'Benannte Rom in „Colonia Commodiana“ um.',
    'Mit ihm endete die Zeit der Adoptivkaiser – er war der leibliche Sohn seines Vorgängers.'
  ] },
/* ── Severer (mit dem Fünfkaiserjahr 193) ── */
{ n: 19, id: 'pertinax', name: 'Pertinax', full: 'Publius Helvius Pertinax',
  r: [['193-01-01', '193-03-28']], ep: 'se', dyn: 'none', death: 'mord', dt: 'Wurde im März 193 von meuternden Prätorianern im Palast ermordet.',
  pre: 'commodus', born: 'Alba Pompeia', prov: 'Italien', alias: [],
  facts: [
    'Sohn eines Freigelassenen, der bis zum Stadtpräfekten Roms aufstieg.',
    'Wollte sparen und die Disziplin der Prätorianer wiederherstellen.',
    'Regierte nur 87 Tage.',
    'Erster Kaiser des Fünfkaiserjahres 193.'
  ] },
{ n: 20, id: 'didius', name: 'Didius Julianus', full: 'Marcus Didius Severus Iulianus',
  r: [['193-03-28', '193-06-01']], ep: 'se', dyn: 'none', death: 'hinr', dt: 'Wurde im Juni 193 auf Beschluss des Senats im Palast getötet, als Septimius Severus heranrückte.',
  pre: 'pertinax', born: 'Mediolanum (Mailand)', prov: 'Italien', alias: ['Didius', 'Didius Iulianus'],
  facts: [
    'Kaufte den Thron: Die Prätorianer versteigerten das Kaisertum an den Meistbietenden.',
    'Bot jedem Prätorianer 25.000 Sesterzen.',
    'War beim Volk verhasst und regierte nur gut zwei Monate.',
    'Gegen ihn erhoben sich gleich drei Statthalter: Septimius Severus, Pescennius Niger und Clodius Albinus.'
  ] },
{ n: 21, id: 'severus', name: 'Septimius Severus', full: 'Lucius Septimius Severus',
  r: [['193-04-09', '211-02-04']], ep: 'se', dyn: 'se', death: 'nat', dt: 'Starb 211 auf einem Feldzug in Britannien in Eboracum (York) an einer Krankheit.',
  pre: 'didius', riv: 'Gegenkaiser Pescennius Niger (193–194) und Clodius Albinus (195–197)', born: 'Leptis Magna', prov: 'Afrika',
  alias: ['Septimius', 'Severus I', 'Severus'],
  facts: [
    'Erster Kaiser aus Afrika, geboren in Leptis Magna im heutigen Libyen.',
    'Setzte sich bis 197 gegen die Rivalen Pescennius Niger und Clodius Albinus durch.',
    'Löste die alte Prätorianergarde auf und besetzte sie neu mit Legionären.',
    'Sein Rat an die Söhne: „Seid einig, bereichert die Soldaten, verachtet alle anderen.“'
  ] },
{ n: 22, id: 'caracalla', name: 'Caracalla', full: 'Marcus Aurelius Severus Antoninus (geb. Lucius Septimius Bassianus)',
  r: [['211-02-04', '217-04-08']], ep: 'se', dyn: 'se', death: 'mord', dt: 'Wurde 217 bei Carrhae von einem Soldaten erstochen – angestiftet von seinem Prätorianerpräfekten Macrinus.',
  pre: 'severus', co: 'Mitkaiser seines Vaters seit 198; 211 gemeinsam mit seinem Bruder Geta', born: 'Lugdunum (Lyon)', prov: 'Gallien',
  alias: ['Antoninus Caracalla'],
  facts: [
    'Sein Spitzname stammt von einem gallischen Kapuzenmantel, den er trug.',
    'Ließ 211 seinen Bruder und Mitkaiser ermorden.',
    'Gab 212 mit der Constitutio Antoniniana fast allen freien Reichsbewohnern das römische Bürgerrecht.',
    'Ließ in Rom gewaltige Thermen bauen, deren Ruinen heute noch stehen.'
  ] },
{ n: 23, id: 'geta', name: 'Geta', full: 'Publius Septimius Geta',
  r: [['211-02-04', '211-12-26']], ep: 'se', dyn: 'se', death: 'mord', dt: 'Wurde im Dezember 211 auf Befehl seines Bruders in den Armen der Mutter Julia Domna getötet.',
  co: 'Mitkaiser seines Vaters seit 209; danach gemeinsam mit seinem Bruder Caracalla', born: 'Rom', prov: 'Italien', alias: [],
  facts: [
    'Jüngerer Sohn des Septimius Severus, seit 209 Augustus.',
    'Regierte nach dem Tod des Vaters zusammen mit seinem verfeindeten Bruder.',
    'Sein Bild wurde danach aus Gemälden, Münzen und Inschriften getilgt.',
    'Wurde nur 22 Jahre alt.'
  ] },
{ n: 24, id: 'macrinus', name: 'Macrinus', full: 'Marcus Opellius Macrinus',
  r: [['217-04-11', '218-06-08']], ep: 'se', dyn: 'none', death: 'hinr', dt: 'Wurde 218 nach der Niederlage bei Antiochia auf der Flucht gefasst und hingerichtet.',
  pre: 'caracalla', co: 'sein Sohn Diadumenian (218)', born: 'Caesarea (Mauretanien)', prov: 'Afrika', alias: [],
  facts: [
    'Erster Kaiser, der nicht dem Senatorenstand, sondern dem Ritterstand angehörte.',
    'Als Prätorianerpräfekt steckte er wohl hinter der Ermordung seines Vorgängers.',
    'Schloss mit den Parthern einen teuren Frieden.',
    'Kam als Kaiser nie nach Rom.'
  ] },
{ n: 25, id: 'diadumenian', name: 'Diadumenian', full: 'Marcus Opellius Antoninus Diadumenianus',
  r: [['218-05-20', '218-06-15']], ep: 'se', dyn: 'none', death: 'hinr', dt: 'Wurde 218 auf der Flucht zu den Parthern gefasst und getötet.',
  co: 'sein Vater Macrinus', born: 'unbekannt', prov: 'unbekannt', alias: ['Diadumenianus'],
  facts: [
    'Sohn des Macrinus, im Mai 218 als Kind zum Augustus erhoben.',
    'Floh nach der Niederlage seines Vaters in Richtung Partherreich.',
    'Wurde nur etwa neun Jahre alt.'
  ] },
{ n: 26, id: 'elagabal', name: 'Elagabal', full: 'Marcus Aurelius Antoninus (geb. Varius Avitus Bassianus)',
  r: [['218-05-16', '222-03-13']], ep: 'se', dyn: 'se', death: 'mord', dt: 'Wurde 222 von Prätorianern ermordet; seine Leiche warf man in den Tiber.',
  pre: 'macrinus', born: 'Emesa (Syrien)', prov: 'Syrien & Arabien', alias: ['Elagabalus', 'Heliogabal', 'Heliogabalus'],
  facts: [
    'Seine Großmutter Julia Maesa ließ ihn als angeblichen Sohn Caracallas ausrufen.',
    'Priester des syrischen Sonnengottes Elagabal, dessen Kult er in Rom über Jupiter stellte.',
    'Wurde mit 14 Jahren Kaiser.',
    'Sorgte mit Skandalen und mehreren Ehen – eine davon mit einer Vestalin – für Empörung.'
  ] },
{ n: 27, id: 'alexander', name: 'Severus Alexander', full: 'Marcus Aurelius Severus Alexander',
  r: [['222-03-14', '235-03-15']], ep: 'se', dyn: 'se', death: 'mord', dt: 'Wurde 235 bei Mogontiacum (Mainz) zusammen mit seiner Mutter von meuternden Soldaten getötet.',
  pre: 'elagabal', born: 'Arca Caesarea (Phönizien)', prov: 'Syrien & Arabien', alias: ['Alexander Severus', 'Alexander', 'Severus'],
  facts: [
    'Cousin und Adoptivsohn seines Vorgängers, bei Regierungsantritt 13 Jahre alt.',
    'Stand stark unter dem Einfluss seiner Mutter Julia Mamaea.',
    'Kämpfte gegen das neue Perserreich der Sassaniden.',
    'Sein Tod gilt als Beginn der Reichskrise des 3. Jahrhunderts.'
  ] },
/* ── Soldatenkaiser ── */
{ n: 28, id: 'maximinus', name: 'Maximinus Thrax', full: 'Gaius Iulius Verus Maximinus',
  r: [['235-03-15', '238-06-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 238 bei der Belagerung von Aquileia von seinen eigenen Soldaten getötet.',
  pre: 'alexander', born: 'Thrakien', prov: 'Balkan', alias: ['Maximinus I', 'Thrax', 'Maximinus der Thraker', 'Maximinus'],
  facts: [
    'Erster Soldatenkaiser: ein Hirte aus Thrakien, der sich in der Armee hochdiente.',
    'Soll riesig und ungewöhnlich stark gewesen sein.',
    'Kam als Kaiser nie nach Rom.',
    'Sein Germanienfeldzug wird mit dem Schlachtfeld am Harzhorn in Niedersachsen verbunden.'
  ] },
{ n: 29, id: 'gordian1', name: 'Gordian I.', full: 'Marcus Antonius Gordianus Sempronianus Romanus',
  r: [['238-04-01', '238-04-22']], ep: 'so', dyn: 'go', death: 'suizid', dt: 'Erhängte sich 238 in Karthago, als er vom Tod seines Sohnes erfuhr.',
  co: 'sein Sohn Gordian II.', riv: 'gegen Maximinus Thrax ausgerufen', born: 'unbekannt', prov: 'unbekannt', alias: ['Gordianus I'],
  facts: [
    'Wurde mit rund 80 Jahren als Statthalter der Provinz Africa gegen Maximinus Thrax zum Kaiser ausgerufen.',
    'Regierte gemeinsam mit seinem Sohn nur etwa drei Wochen.',
    'Der Senat erkannte ihn sofort an und erklärte Maximinus Thrax zum Staatsfeind.'
  ] },
{ n: 30, id: 'gordian2', name: 'Gordian II.', full: 'Marcus Antonius Gordianus Sempronianus Romanus',
  r: [['238-04-01', '238-04-22']], ep: 'so', dyn: 'go', death: 'kampf', dt: 'Fiel 238 vor Karthago im Kampf gegen Capelianus, den Statthalter Numidiens.',
  co: 'sein Vater Gordian I.', born: 'unbekannt', prov: 'unbekannt', alias: ['Gordianus II'],
  facts: [
    'Sohn Gordians I., mit ihm gemeinsam in Africa zum Augustus erhoben.',
    'Verlor gegen die Truppen des Maximinus-treuen Statthalters von Numidien.',
    'Gehört zu den Kaisern mit der kürzesten Regierungszeit: rund drei Wochen.'
  ] },
{ n: 31, id: 'pupienus', name: 'Pupienus', full: 'Marcus Clodius Pupienus Maximus',
  r: [['238-05-01', '238-08-01']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 238 zusammen mit Balbinus von Prätorianern gefoltert und ermordet.',
  co: 'Balbinus', born: 'unbekannt', prov: 'unbekannt', alias: ['Pupienus Maximus'],
  facts: [
    'Vom Senat gemeinsam mit Balbinus gewählt – zwei gleichberechtigte „Senatskaiser“.',
    'Führte das Heer gegen Maximinus Thrax, der vor Aquileia scheiterte.',
    'Das Volk erzwang, dass der junge Gordian III. zum Caesar ernannt wurde.',
    'Regierte nur rund drei Monate.'
  ] },
{ n: 32, id: 'balbinus', name: 'Balbinus', full: 'Decimus Caelius Calvinus Balbinus',
  r: [['238-05-01', '238-08-01']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 238 zusammen mit Pupienus von Prätorianern gefoltert und ermordet.',
  co: 'Pupienus', born: 'unbekannt', prov: 'unbekannt', alias: [],
  facts: [
    'Angesehener Senator aus altem Adel, mit Pupienus vom Senat zum Kaiser gewählt.',
    'Blieb während des Feldzugs gegen Maximinus Thrax in Rom.',
    'Der Streit zwischen den beiden Senatskaisern erleichterte den Prätorianern den Mord.'
  ] },
{ n: 33, id: 'gordian3', name: 'Gordian III.', full: 'Marcus Antonius Gordianus',
  r: [['238-08-01', '244-02-15']], ep: 'so', dyn: 'go', death: 'unklar', dt: 'Starb 244 auf dem Perserfeldzug in Mesopotamien – persische Quellen sprechen von einer Schlacht, römische von einem Mordkomplott seines Nachfolgers.',
  pre: ['pupienus', 'balbinus'], born: 'Rom', prov: 'Italien', alias: ['Gordianus III'],
  facts: [
    'Enkel Gordians I., mit 13 Jahren Kaiser.',
    'Die Politik lenkte zunächst sein Schwiegervater, der Prätorianerpräfekt Timesitheus.',
    'Zog gegen den Perserkönig Schapur I. in den Krieg.',
    'Regierte knapp sechs Jahre – lange für die Zeit der Soldatenkaiser.'
  ] },
{ n: 34, id: 'philippus', name: 'Philippus Arabs', full: 'Marcus Iulius Philippus',
  r: [['244-02-15', '249-09-15']], ep: 'so', dyn: 'none', death: 'kampf', dt: 'Fiel 249 bei Verona im Kampf gegen Decius.',
  pre: 'gordian3', co: 'sein Sohn Philippus II. (247–249)', born: 'Shahba (Arabia)', prov: 'Syrien & Arabien',
  alias: ['Philippus I', 'Philipp I', 'Philipp Arabs', 'Philippus', 'Philipp', 'Arabs'],
  facts: [
    'Stammte aus der Provinz Arabia (heute Südsyrien) – daher sein Beiname.',
    'Schloss mit den Persern einen teuer erkauften Frieden.',
    'Feierte 248 das 1000-jährige Jubiläum der Stadt Rom mit großen Spielen.',
    'Spätere christliche Autoren hielten ihn – wohl zu Unrecht – für den ersten christlichen Kaiser.'
  ] },
{ n: 35, id: 'philippus2', name: 'Philippus II.', full: 'Marcus Iulius Severus Philippus',
  r: [['247-07-15', '249-09-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 249 nach dem Tod seines Vaters von den Prätorianern in Rom ermordet.',
  co: 'sein Vater Philippus Arabs', born: 'unbekannt', prov: 'unbekannt', alias: ['Philipp II', 'Philippus', 'Philipp'],
  facts: [
    'Sohn des Philippus Arabs, als Kind Caesar und 247 Augustus.',
    'War bei der 1000-Jahr-Feier Roms 248 Mitkaiser seines Vaters.',
    'Wurde nur etwa elf Jahre alt.'
  ] },
{ n: 36, id: 'decius', name: 'Decius', full: 'Gaius Messius Quintus Traianus Decius',
  r: [['249-09-15', '251-06-15']], ep: 'so', dyn: 'none', death: 'kampf', dt: 'Fiel 251 bei Abritus (heute Bulgarien) im Kampf gegen die Goten.',
  pre: 'philippus', co: 'sein Sohn Herennius Etruscus (251)', born: 'Budalia bei Sirmium', prov: 'Balkan', alias: ['Traianus Decius', 'Trajan Decius'],
  facts: [
    'Stammte aus Budalia bei Sirmium in Pannonien.',
    'Befahl 250 allen Reichsbewohnern ein Opfer für die Götter – die erste reichsweite Christenverfolgung.',
    'Gilt als erster Kaiser, der im Kampf gegen einen äußeren Feind fiel.',
    'Nahm als Kaiser den Beinamen Traianus an.'
  ] },
{ n: 37, id: 'herennius', name: 'Herennius Etruscus', full: 'Quintus Herennius Etruscus Messius Decius',
  r: [['251-05-15', '251-06-15']], ep: 'so', dyn: 'none', death: 'kampf', dt: 'Fiel 251 in der Schlacht bei Abritus gegen die Goten, kurz vor seinem Vater.',
  co: 'sein Vater Decius', born: 'unbekannt', prov: 'unbekannt', alias: ['Herennius', 'Etruscus'],
  facts: [
    'Älterer Sohn des Decius, 251 zum Augustus erhoben.',
    'Starb im selben Krieg wie sein Vater.',
    'War nur wenige Wochen Augustus.'
  ] },
{ n: 38, id: 'gallus', name: 'Trebonianus Gallus', full: 'Gaius Vibius Trebonianus Gallus',
  r: [['251-06-15', '253-08-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 253 bei Interamna von seinen eigenen Soldaten getötet, als Aemilianus heranrückte.',
  pre: 'decius', co: 'Hostilian (251), sein Sohn Volusianus (251–253)', born: 'Perusia (Perugia)', prov: 'Italien', alias: ['Gallus', 'Trebonianus'],
  facts: [
    'Wurde nach dem Tod des Decius vom Heer an der Donau zum Kaiser ausgerufen.',
    'Schloss mit den Goten Frieden und zahlte ihnen jährliche Tribute.',
    'In seiner Regierungszeit wütete die Cyprianische Pest.',
    'Adoptierte Hostilian, den überlebenden Sohn seines Vorgängers.'
  ] },
{ n: 39, id: 'hostilian', name: 'Hostilian', full: 'Gaius Valens Hostilianus Messius Quintus',
  r: [['251-06-15', '251-07-15']], ep: 'so', dyn: 'none', death: 'nat', dt: 'Starb 251 nach wenigen Wochen, wohl an der Pest (ein antiker Autor spricht von Mord).',
  co: 'Trebonianus Gallus', born: 'unbekannt', prov: 'unbekannt', alias: ['Hostilianus'],
  facts: [
    'Jüngerer Sohn des Decius, nach dessen Tod von Trebonianus Gallus zum Augustus erhoben.',
    'War als Kind Augustus und regierte nur wenige Wochen.'
  ] },
{ n: 40, id: 'volusianus', name: 'Volusianus', full: 'Gaius Vibius Volusianus',
  r: [['251-08-15', '253-08-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 253 zusammen mit seinem Vater von den eigenen Soldaten getötet.',
  co: 'sein Vater Trebonianus Gallus', born: 'unbekannt', prov: 'unbekannt', alias: ['Volusian'],
  facts: [
    'Sohn des Trebonianus Gallus, nach dem Tod Hostilians zum Augustus erhoben.',
    'War zwei Jahre lang Mitkaiser seines Vaters.'
  ] },
{ n: 41, id: 'aemilianus', name: 'Aemilianus', full: 'Marcus Aemilius Aemilianus',
  r: [['253-07-15', '253-09-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 253 bei Spoletium von seinen eigenen Soldaten getötet, als Valerian heranrückte.',
  pre: 'gallus', born: 'Nordafrika (Girba?)', prov: 'Afrika', alias: ['Aemilian', 'Emilian', 'Emilianus'],
  facts: [
    'Statthalter in Moesien, nach einem Sieg über die Goten von seinen Truppen zum Kaiser ausgerufen.',
    'Regierte nur etwa drei Monate.',
    'Stammte wohl aus Nordafrika.'
  ] },
{ n: 42, id: 'valerian', name: 'Valerian', full: 'Publius Licinius Valerianus',
  r: [['253-09-15', '260-06-15']], ep: 'so', dyn: 'va', death: 'gefangen', dt: 'Geriet 260 bei Edessa in persische Gefangenschaft und starb dort.',
  pre: 'aemilianus', co: 'sein Sohn Gallienus (253–260), dessen Sohn Saloninus (260)', born: 'unbekannt (wohl Italien)', prov: 'Italien', alias: ['Valerianus'],
  facts: [
    'Teilte die Herrschaft mit seinem Sohn und übernahm selbst den Osten.',
    'Ließ 257/258 die Christen verfolgen; Opfer waren u. a. Bischof Cyprian von Karthago und Papst Sixtus II.',
    'Einziger römischer Kaiser, der in die Gefangenschaft eines äußeren Feindes geriet – beim Perserkönig Schapur I.',
    'Ein Felsrelief in Naqsch-e Rostam (Iran) zeigt seine Unterwerfung.'
  ] },
{ n: 43, id: 'gallienus', name: 'Gallienus', full: 'Publius Licinius Egnatius Gallienus',
  r: [['253-09-15', '268-09-15']], ep: 'so', dyn: 'va', death: 'mord', dt: 'Wurde 268 bei der Belagerung von Mediolanum (Mailand) durch eine Verschwörung seiner Offiziere getötet.',
  co: 'sein Vater Valerian (253–260), sein Sohn Saloninus (260)', riv: 'Postumus (Gallisches Sonderreich, 260–269) und zahlreiche weitere Usurpatoren', born: 'unbekannt', prov: 'unbekannt',
  alias: ['Gallien'],
  facts: [
    'Mitkaiser seines Vaters, nach dessen Gefangennahme 260 Alleinherrscher.',
    'In seiner Zeit spalteten sich das Gallische Sonderreich und faktisch Palmyra im Osten ab.',
    'Schloss Senatoren von hohen Militärkommandos aus und baute eine bewegliche Reiterarmee auf.',
    'Beendete 260 die Christenverfolgung seines Vaters.'
  ] },
{ n: 44, id: 'saloninus', name: 'Saloninus', full: 'Publius Licinius Cornelius Saloninus Valerianus',
  r: [['260-09-15', '260-11-15']], ep: 'so', dyn: 'va', death: 'mord', dt: 'Wurde 260 nach der Einnahme Kölns von den Soldaten des Postumus getötet.',
  co: 'sein Vater Gallienus', born: 'unbekannt', prov: 'unbekannt', alias: [],
  facts: [
    'Sohn des Gallienus, residierte als Caesar in Köln.',
    'Wurde 260 von seinen Truppen zum Augustus ausgerufen, als der Usurpator Postumus ihn belagerte.',
    'Wurde nur etwa 18 Jahre alt.'
  ] },
{ n: 45, id: 'claudius2', name: 'Claudius Gothicus', full: 'Marcus Aurelius Claudius',
  r: [['268-09-15', '270-08-15']], ep: 'so', dyn: 'none', death: 'nat', dt: 'Starb 270 in Sirmium an der Pest.',
  pre: 'gallienus', born: 'Illyricum (Balkan)', prov: 'Balkan', alias: ['Claudius II', 'Gothicus'],
  facts: [
    'Erster der „illyrischen“ Soldatenkaiser vom Balkan.',
    'Besiegte 268 die Alamannen am Gardasee und danach die Goten bei Naissus – daher „Gothicus“.',
    'Konstantin der Große gab ihn später als seinen Vorfahren aus.',
    'Regierte knapp zwei Jahre.'
  ] },
{ n: 46, id: 'quintillus', name: 'Quintillus', full: 'Marcus Aurelius Claudius Quintillus',
  r: [['270-08-15', '270-09-15']], ep: 'so', dyn: 'none', death: 'unklar', dt: 'Starb 270 in Aquileia – durch Selbstmord oder von Soldaten getötet.',
  pre: 'claudius2', born: 'Illyricum (Balkan)', prov: 'Balkan', alias: [],
  facts: [
    'Bruder des Claudius Gothicus, nach dessen Tod zum Kaiser ausgerufen.',
    'Regierte nur wenige Wochen, bis die Donauarmee Aurelian erhob.'
  ] },
{ n: 47, id: 'aurelian', name: 'Aurelian', full: 'Lucius Domitius Aurelianus',
  r: [['270-08-15', '275-10-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 275 in Thrakien von Offizieren ermordet, die sein Sekretär mit einer gefälschten Todesliste aufgehetzt hatte.',
  pre: 'quintillus', riv: 'Tetricus (Gallisches Sonderreich) und Zenobia von Palmyra', born: 'Sirmium oder Moesien', prov: 'Balkan', alias: ['Aurelianus'],
  facts: [
    'Eroberte 272 Palmyra und nahm Königin Zenobia gefangen.',
    'Beendete 274 das Gallische Sonderreich – Ehrentitel „Restitutor orbis“ (Wiederhersteller der Welt).',
    'Ließ Rom mit der Aurelianischen Mauer befestigen.',
    'Gab die Provinz Dakien auf und förderte den Kult des Sonnengottes Sol Invictus.'
  ] },
{ n: 48, id: 'tacitus', name: 'Tacitus', full: 'Marcus Claudius Tacitus',
  r: [['275-12-15', '276-06-15']], ep: 'so', dyn: 'none', death: 'unklar', dt: 'Starb 276 in Tyana (Kappadokien) – an einer Krankheit oder ermordet.',
  pre: 'aurelian', born: 'unbekannt', prov: 'unbekannt', alias: [],
  facts: [
    'War bei seiner Erhebung schon älter – angeblich 75 Jahre.',
    'Kämpfte in Kleinasien gegen eingefallene Goten.',
    'Wollte angeblich vom Geschichtsschreiber Tacitus abstammen – das berichtet aber nur die unzuverlässige Historia Augusta.',
    'Regierte etwa sechs Monate.'
  ] },
{ n: 49, id: 'florianus', name: 'Florianus', full: 'Marcus Annius Florianus',
  r: [['276-06-15', '276-09-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 276 bei Tarsus von seinen eigenen Soldaten getötet.',
  pre: 'tacitus', born: 'unbekannt', prov: 'unbekannt', alias: ['Florian'],
  facts: [
    'Wohl Halbbruder seines Vorgängers, dem er ohne Wahl nachfolgte.',
    'Musste sich gegen Probus behaupten, den die Ostarmee zum Kaiser ausrief.',
    'Regierte knapp drei Monate.'
  ] },
{ n: 50, id: 'probus', name: 'Probus', full: 'Marcus Aurelius Probus',
  r: [['276-06-15', '282-09-15']], ep: 'so', dyn: 'none', death: 'mord', dt: 'Wurde 282 bei Sirmium von seinen eigenen Soldaten erschlagen.',
  pre: 'florianus', born: 'Sirmium', prov: 'Balkan', alias: [],
  facts: [
    'Stammte wie mehrere Soldatenkaiser aus Sirmium in Pannonien.',
    'Vertrieb Franken und Alamannen aus Gallien.',
    'Erlaubte den Weinbau in den Provinzen – an Mosel und Rhein gilt er als Förderer des Weins.',
    'Ließ Soldaten Weinberge anlegen und Sümpfe trockenlegen, was ihn bei der Truppe unbeliebt machte.'
  ] },
{ n: 51, id: 'carus', name: 'Carus', full: 'Marcus Aurelius Carus',
  r: [['282-09-15', '283-07-15']], ep: 'so', dyn: 'ca', death: 'unklar', dt: 'Starb 283 in Persien – der Überlieferung nach vom Blitz erschlagen, vielleicht an einer Krankheit oder ermordet.',
  pre: 'probus', co: 'seine Söhne Carinus und Numerian (283)', born: 'Narbo (Gallien)?', prov: 'Gallien', alias: [],
  facts: [
    'Prätorianerpräfekt, der nach dem Tod seines Vorgängers Kaiser wurde.',
    'Ernannte seine beiden Söhne zu Mitkaisern, ohne den Senat zu fragen.',
    'Eroberte 283 die persische Hauptstadt Ktesiphon.',
    'Regierte weniger als ein Jahr.'
  ] },
{ n: 52, id: 'carinus', name: 'Carinus', full: 'Marcus Aurelius Carinus',
  r: [['283-04-15', '285-08-15']], ep: 'so', dyn: 'ca', death: 'mord', dt: 'Wurde 285 in der Schlacht am Margus gegen Diokletian von eigenen Offizieren getötet.',
  co: 'sein Vater Carus, sein Bruder Numerian', born: 'unbekannt', prov: 'unbekannt', alias: [],
  facts: [
    'Älterer Sohn des Carus, regierte den Westen des Reiches.',
    'Gewann 285 wohl die Schlacht am Margus gegen Diokletian, wurde aber dabei von eigenen Leuten getötet.',
    'Wird in der antiken Überlieferung als ausschweifend dargestellt.'
  ] },
{ n: 53, id: 'numerian', name: 'Numerian', full: 'Marcus Aurelius Numerius Numerianus',
  r: [['283-07-15', '284-11-15']], ep: 'so', dyn: 'ca', death: 'unklar', dt: 'Wurde 284 tot in seiner Sänfte gefunden – vielleicht krank, vielleicht ermordet.',
  co: 'sein Vater Carus, sein Bruder Carinus', born: 'unbekannt', prov: 'unbekannt', alias: ['Numerianus'],
  facts: [
    'Jüngerer Sohn des Carus; führte das Heer aus Persien zurück.',
    'Galt als gebildet und dichtete.',
    'Diokletian beschuldigte den Prätorianerpräfekten Aper und tötete ihn eigenhändig.'
  ] },
/* ── Tetrarchie ── */
{ n: 54, id: 'diocletian', name: 'Diokletian', full: 'Gaius Aurelius Valerius Diocletianus (geb. Diocles)',
  r: [['284-11-20', '305-05-01']], ep: 'te', dyn: 'te', death: 'unklar', dt: 'Starb um 312 in seinem Palast bei Spalatum (Split); die Umstände sind ungeklärt.',
  pre: 'numerian', co: 'Maximian (286–305); dazu die Caesares Constantius und Galerius', born: 'Salona (Dalmatien)', prov: 'Balkan',
  alias: ['Diocletian', 'Diocletianus', 'Diocles'],
  facts: [
    'Schuf die Tetrarchie: zwei Augusti und zwei Caesares teilten sich die Herrschaft.',
    'Reformierte Verwaltung, Heer und Steuern; erließ 301 das Höchstpreisedikt.',
    'Begann 303 die letzte und größte Christenverfolgung.',
    'Dankte 305 freiwillig ab und baute in seinem Palast bei Split lieber Kohl an.'
  ] },
{ n: 55, id: 'maximian', name: 'Maximian', full: 'Marcus Aurelius Valerius Maximianus (Herculius)',
  r: [['286-04-01', '305-05-01'], ['306-11-15', '308-11-11']], ep: 'te', dyn: 'te', death: 'suizid', dt: 'Wurde 310 nach einem gescheiterten Aufstand gegen Konstantin in Massilia (Marseille) zum Selbstmord gezwungen.',
  co: 'Diokletian; 306–308 sein Sohn Maxentius', riv: 'Carausius und Allectus in Britannien', born: 'bei Sirmium', prov: 'Balkan',
  alias: ['Maximianus', 'Maximian Herculius', 'Herculius'],
  facts: [
    'Mitkaiser Diokletians für den Westen, mit dem Beinamen Herculius.',
    'Musste 305 gemeinsam mit Diokletian abdanken.',
    'Kehrte 306 an der Seite seines Sohnes Maxentius auf den Thron zurück.',
    'Seine Tochter Fausta heiratete Konstantin.'
  ] },
{ n: 56, id: 'constantius1', name: 'Constantius I.', full: 'Flavius Valerius Constantius („Chlorus“, der Blasse)',
  r: [['305-05-01', '306-07-25']], ep: 'te', dyn: 'ko', death: 'nat', dt: 'Starb 306 in Eboracum (York) eines natürlichen Todes.',
  co: 'Galerius', born: 'Dardanien (Balkan)', prov: 'Balkan', alias: ['Constantius Chlorus', 'Chlorus', 'Konstantius I'],
  facts: [
    'Seit 293 Caesar im Westen, 305 Augustus.',
    'Gewann 296 Britannien vom Usurpator Allectus zurück.',
    'Trennte sich von Helena, der Mutter seines Sohnes, um die Stieftochter Maximians zu heiraten.',
    'Vater Konstantins des Großen und Begründer der konstantinischen Dynastie.'
  ] },
{ n: 57, id: 'galerius', name: 'Galerius', full: 'Gaius Galerius Valerius Maximianus',
  r: [['305-05-01', '311-05-15']], ep: 'te', dyn: 'te', death: 'nat', dt: 'Starb 311 nach schwerer Krankheit.',
  pre: 'diocletian', co: 'Constantius I., Severus II., Licinius', born: 'Dacia Ripensis (Balkan)', prov: 'Balkan', alias: [],
  facts: [
    'Caesar und Schwiegersohn Diokletians, ab 305 Augustus im Osten.',
    'Besiegte 298 die Perser; daran erinnert der Galeriusbogen in Thessaloniki.',
    'Treibende Kraft der Christenverfolgung – erließ aber kurz vor seinem Tod 311 ein Toleranzedikt.',
    'Berief 308 die Kaiserkonferenz von Carnuntum ein.'
  ] },
{ n: 58, id: 'severus2', name: 'Severus II.', full: 'Flavius Valerius Severus',
  r: [['306-08-15', '307-04-01']], ep: 'te', dyn: 'te', death: 'hinr', dt: 'Ergab sich 307 in Ravenna und wurde getötet oder zum Selbstmord gezwungen.',
  co: 'Galerius', born: 'Illyricum (Balkan)', prov: 'Balkan', alias: ['Flavius Severus'],
  facts: [
    'Ab 305 Caesar im Westen, nach dem Tod des Constantius 306 Augustus.',
    'Zog gegen Maxentius nach Rom – doch seine Truppen liefen zu Maximian über.',
    'Regierte weniger als ein Jahr als Augustus.'
  ] },
{ n: 59, id: 'maxentius', name: 'Maxentius', full: 'Marcus Aurelius Valerius Maxentius',
  r: [['306-10-28', '312-10-28']], ep: 'te', dyn: 'none', death: 'kampf', dt: 'Fiel 312 in der Schlacht an der Milvischen Brücke und ertrank im Tiber.',
  co: 'sein Vater Maximian (306–308)', born: 'unbekannt', prov: 'unbekannt', alias: [],
  facts: [
    'Sohn Maximians, ließ sich 306 in Rom zum Kaiser ausrufen – von den Tetrarchen nie anerkannt.',
    'Herrschte über Italien und Afrika und ließ in Rom die Maxentiusbasilika bauen.',
    'Unterlag 312 Konstantin vor den Toren Roms.',
    'Gilt in manchen Listen als Usurpator – hier mitgezählt, weil er sechs Jahre lang Italien regierte.'
  ] },
{ n: 60, id: 'licinius', name: 'Licinius', full: 'Valerius Licinianus Licinius',
  r: [['308-11-11', '324-09-19']], ep: 'te', dyn: 'te', death: 'hinr', dt: 'Wurde 325 in Thessaloniki auf Befehl Konstantins hingerichtet.',
  co: 'Galerius, Maximinus Daia, Konstantin', riv: 'seine kurzlebigen Mitkaiser Valerius Valens (316–317) und Martinian (324)', born: 'Moesien (Balkan)', prov: 'Balkan',
  alias: [],
  facts: [
    'Auf der Kaiserkonferenz von Carnuntum 308 zum Augustus ernannt.',
    'Vereinbarte 313 mit Konstantin in Mailand Religionsfreiheit für die Christen.',
    'Heiratete Konstantins Halbschwester Constantia.',
    'Unterlag 324 Konstantin bei Adrianopel und Chrysopolis.'
  ] },
{ n: 61, id: 'daia', name: 'Maximinus Daia', full: 'Galerius Valerius Maximinus (Daia)',
  r: [['310-05-01', '313-07-15']], ep: 'te', dyn: 'te', death: 'unklar', dt: 'Starb 313 in Tarsus kurz nach seiner Niederlage – an Gift (angeblich Selbstmord) oder an einer Krankheit.',
  co: 'Galerius, Licinius', born: 'Dakien (Balkan)', prov: 'Balkan', alias: ['Maximinus Daza', 'Maximinus II', 'Daia', 'Daza', 'Maximinus'],
  facts: [
    'Neffe des Galerius, seit 305 Caesar, ab 310 Augustus im Osten.',
    'Setzte die Christenverfolgung im Osten am längsten fort.',
    'Unterlag 313 Licinius in der Schlacht bei Adrianopel (Tzirallum).'
  ] },
/* ── Konstantinische Dynastie ── */
{ n: 62, id: 'konstantin1', name: 'Konstantin I.', full: 'Flavius Valerius Constantinus („der Große“)',
  r: [['306-07-25', '337-05-22']], ep: 'ko', dyn: 'ko', death: 'nat', dt: 'Starb 337 bei Nikomedia, nachdem er sich auf dem Sterbebett hatte taufen lassen.',
  pre: 'constantius1', co: 'Galerius, Severus II., Licinius, Maximinus Daia (als Tetrarchen)', born: 'Naissus (Niš)', prov: 'Balkan',
  alias: ['Konstantin der Große', 'Konstantin der Grosse', 'Constantinus I', 'Constantin I', 'Constantinus Magnus', 'Konstantin', 'Constantinus', 'Constantin'],
  facts: [
    'Siegte 312 an der Milvischen Brücke – angeblich nach einer Vision mit dem Christuszeichen.',
    'Förderte das Christentum und berief 325 das Konzil von Nicäa ein.',
    'Weihte 330 die nach ihm benannte neue Hauptstadt am Bosporus ein.',
    'Ab 324 Alleinherrscher über das gesamte Reich.'
  ] },
{ n: 63, id: 'konstantin2', name: 'Konstantin II.', full: 'Flavius Claudius Constantinus',
  r: [['337-09-09', '340-04-15']], ep: 'ko', dyn: 'ko', death: 'kampf', dt: 'Fiel 340 bei Aquileia in einen Hinterhalt der Truppen seines Bruders Constans.',
  co: 'seine Brüder Constans und Constantius II.', born: 'Arelate (Arles)', prov: 'Gallien',
  alias: ['Constantinus II', 'Constantin II', 'Konstantin', 'Constantinus', 'Constantin'],
  facts: [
    'Ältester Sohn Konstantins des Großen; erhielt Gallien, Britannien und Hispanien.',
    'Stritt mit seinem jüngsten Bruder um die Vorherrschaft über Italien.',
    'Regierte nur knapp drei Jahre.'
  ] },
{ n: 64, id: 'constans', name: 'Constans', full: 'Flavius Iulius Constans',
  r: [['337-09-09', '350-01-18']], ep: 'ko', dyn: 'ko', death: 'mord', dt: 'Wurde 350 vom Usurpator Magnentius gestürzt und auf der Flucht in den Pyrenäen getötet.',
  co: 'seine Brüder Konstantin II. und Constantius II.', riv: 'Magnentius (350–353)', born: 'unbekannt', prov: 'unbekannt', alias: ['Constans I', 'Konstans'],
  facts: [
    'Jüngster Sohn Konstantins des Großen, nach 340 Herrscher über den ganzen Westen.',
    'Überquerte 343 im Winter den Ärmelkanal nach Britannien.',
    'Galt als tüchtiger Feldherr, aber beim Heer zunehmend unbeliebt.'
  ] },
{ n: 65, id: 'constantius2', name: 'Constantius II.', full: 'Flavius Iulius Constantius',
  r: [['337-09-09', '361-11-03']], ep: 'ko', dyn: 'ko', death: 'nat', dt: 'Starb 361 in Kilikien an einem Fieber, auf dem Weg zum Kampf gegen Julian.',
  co: 'seine Brüder Konstantin II. und Constans', riv: 'Magnentius (350–353); Vetranio (350), den er kurz anerkannte und zur Abdankung bewegte', born: 'Sirmium', prov: 'Balkan',
  alias: ['Konstantius II'],
  facts: [
    'Mittlerer Sohn Konstantins des Großen; regierte zunächst den Osten.',
    'Bei seinem Regierungsantritt 337 wurden viele männliche Verwandte ermordet – nur seine Vettern Gallus und Julian überlebten.',
    'Besiegte 351 bei Mursa den Usurpator Magnentius und war ab 353 Alleinherrscher.',
    'Förderte die arianische Richtung des Christentums.'
  ] },
{ n: 66, id: 'julian', name: 'Julian', full: 'Flavius Claudius Iulianus („Apostata“)',
  r: [['361-11-03', '363-06-26']], ep: 'ko', dyn: 'ko', death: 'kampf', dt: 'Wurde 363 auf dem Perserfeldzug von einem Speer tödlich verwundet.',
  pre: 'constantius2', born: 'Konstantinopel', prov: 'Konstantinopel', alias: ['Julian Apostata', 'Iulianus', 'Julianus', 'Apostata'],
  facts: [
    'Besiegte 357 als Caesar die Alamannen bei Straßburg (Argentoratum).',
    'Wandte sich vom Christentum ab und wollte die alten Kulte erneuern – daher „Apostata“ (der Abtrünnige).',
    'Letzter heidnischer Kaiser.',
    'Schrieb philosophische Werke und Satiren.'
  ] },
{ n: 67, id: 'jovian', name: 'Jovian', full: 'Flavius Iovianus',
  r: [['363-06-27', '364-02-17']], ep: 'ko', dyn: 'none', death: 'unfall', dt: 'Wurde 364 tot in seinem Quartier gefunden – wohl durch Kohlendunst eines Kohlebeckens oder verdorbenes Essen.',
  pre: 'julian', born: 'Singidunum (Belgrad)', prov: 'Balkan', alias: ['Iovianus', 'Jovianus'],
  facts: [
    'Offizier der Leibwache, nach dem Tod seines Vorgängers vom Heer in Persien gewählt.',
    'Schloss einen ungünstigen Frieden und trat die Festung Nisibis an die Perser ab.',
    'Stellte das Christentum wieder als bevorzugte Religion her.',
    'Regierte nur acht Monate.'
  ] },
/* ── Valentinianer & Theodosianer ── */
{ n: 68, id: 'valentinian1', name: 'Valentinian I.', full: 'Flavius Valentinianus',
  r: [['364-02-26', '375-11-17']], ep: 'vt', dyn: 'vl', death: 'nat', dt: 'Starb 375 in Brigetio an einem Schlaganfall, während er Gesandte der Quaden anschrie.',
  pre: 'jovian', co: 'sein Bruder Valens (Osten), sein Sohn Gratian (ab 367)', riv: 'Procopius (365–366) gegen Valens', born: 'Cibalae (Pannonien)', prov: 'Balkan',
  alias: ['Valentinianus I', 'Valentinian', 'Valentinianus'],
  facts: [
    'Nach Jovians Tod vom Heer gewählt; machte seinen Bruder zum Kaiser des Ostens.',
    'Sicherte die Grenzen an Rhein und Donau mit zahlreichen Festungen.',
    'Residierte vor allem in Trier.',
    'Galt als jähzornig.'
  ] },
{ n: 69, id: 'valens', name: 'Valens', full: 'Flavius Valens',
  r: [['364-03-28', '378-08-09']], ep: 'vt', dyn: 'vl', death: 'kampf', dt: 'Fiel 378 in der Schlacht bei Adrianopel gegen die Goten.',
  co: 'sein Bruder Valentinian I., seine Neffen Gratian und Valentinian II.', born: 'Cibalae (Pannonien)', prov: 'Balkan', alias: [],
  facts: [
    'Bruder Valentinians I., regierte den Osten.',
    'Erlaubte 376 den vor den Hunnen fliehenden Goten, die Donau zu überqueren.',
    'Erlitt bei Adrianopel eine der schwersten Niederlagen der römischen Geschichte.',
    'Ließ in Konstantinopel den nach ihm benannten Aquädukt vollenden.'
  ] },
{ n: 70, id: 'gratian', name: 'Gratian', full: 'Flavius Gratianus',
  r: [['375-11-17', '383-08-25']], ep: 'vt', dyn: 'vl', death: 'mord', dt: 'Wurde 383 in Lugdunum (Lyon) von einem Offizier des Usurpators Magnus Maximus getötet.',
  pre: 'valentinian1', co: 'Mitkaiser seines Vaters seit 367; Valens, Valentinian II., Theodosius I.', riv: 'Magnus Maximus (383–388)', born: 'Sirmium', prov: 'Balkan',
  alias: ['Gratianus'],
  facts: [
    'Sohn Valentinians I., schon 367 mit acht Jahren zum Augustus erhoben.',
    'Ernannte 379 Theodosius zum Kaiser des Ostens.',
    'Ließ 382 den Altar der Victoria aus dem Sitzungssaal des Senats entfernen.',
    'Wurde nur 24 Jahre alt.'
  ] },
{ n: 71, id: 'valentinian2', name: 'Valentinian II.', full: 'Flavius Valentinianus',
  r: [['375-11-22', '392-05-15']], ep: 'vt', dyn: 'vl', death: 'unklar', dt: 'Wurde 392 in Vienne erhängt aufgefunden – Selbstmord oder Mord im Auftrag Arbogasts.',
  co: 'Gratian, Valens, Theodosius I.', riv: 'Magnus Maximus (383–388), nach seinem Tod Eugenius (392–394)', born: 'Augusta Treverorum (Trier)', prov: 'Gallien',
  alias: ['Valentinianus II', 'Valentinian', 'Valentinianus'],
  facts: [
    'Wurde 375 mit vier Jahren von den Truppen zum Augustus ausgerufen.',
    'Musste 387 vor dem Usurpator Magnus Maximus zu Theodosius nach Thessaloniki fliehen.',
    'Stand zuletzt unter der Kontrolle des fränkischen Heermeisters Arbogast.'
  ] },
{ n: 72, id: 'theodosius1', name: 'Theodosius I.', full: 'Flavius Theodosius („der Große“)',
  r: [['379-01-19', '395-01-17']], ep: 'vt', dyn: 'th', death: 'nat', dt: 'Starb 395 in Mailand an Wassersucht.',
  pre: 'valens', co: 'Gratian, Valentinian II., seine Söhne Arcadius (ab 383) und Honorius (ab 393)', riv: 'Magnus Maximus (383–388) und Eugenius (392–394)', born: 'Cauca (Hispanien)', prov: 'Hispanien',
  alias: ['Theodosius der Große', 'Theodosius der Grosse', 'Theodosius'],
  facts: [
    'Von Gratian 379 zum Kaiser des Ostens ernannt.',
    'Machte 380 mit dem Edikt von Thessaloniki das nizänische Christentum zur Staatsreligion.',
    'Ließ 382 Goten als Verbündete (Föderaten) im Reich ansiedeln.',
    'Letzter Kaiser, der über das ganze Reich herrschte; nach seinem Tod wurde es unter seinen Söhnen geteilt.'
  ] },
{ n: 73, id: 'arcadius', name: 'Arcadius', full: 'Flavius Arcadius',
  r: [['395-01-17', '408-05-01']], ep: 'vt', dyn: 'th', death: 'nat', dt: 'Starb 408 in Konstantinopel eines natürlichen Todes.',
  co: 'Mitkaiser seines Vaters seit 383; sein Bruder Honorius (Westen), sein Sohn Theodosius II. (ab 402)', born: 'Hispanien', prov: 'Hispanien', alias: ['Arkadius'],
  facts: [
    'Älterer Sohn Theodosius’ I., erhielt 395 den Osten – Beginn der dauerhaften Reichsteilung.',
    'Stand unter dem Einfluss seiner Minister Rufinus und Eutropius und seiner Frau Eudoxia.',
    'Ließ den Bischof von Konstantinopel, Johannes Chrysostomos, verbannen.'
  ] },
{ n: 74, id: 'honorius', name: 'Honorius', full: 'Flavius Honorius',
  r: [['395-01-17', '423-08-15']], ep: 'vt', dyn: 'th', death: 'nat', dt: 'Starb 423 in Ravenna an Wassersucht.',
  co: 'Mitkaiser seines Vaters seit 393; im Osten Arcadius und Theodosius II.; 421 Constantius III.', riv: 'u. a. Konstantin III. (407–411, zeitweise anerkannt) und Priscus Attalus (409–410)', born: 'Konstantinopel', prov: 'Konstantinopel',
  alias: [],
  facts: [
    'Jüngerer Sohn Theodosius’ I., erhielt 395 den Westen.',
    'Verlegte 402 die Residenz von Mailand ins leichter zu verteidigende Ravenna.',
    'Ließ 408 seinen Heermeister Stilicho hinrichten.',
    'In seiner Regierungszeit plünderten die Westgoten unter Alarich 410 Rom.'
  ] },
{ n: 75, id: 'theodosius2', name: 'Theodosius II.', full: 'Flavius Theodosius',
  r: [['408-05-01', '450-07-28']], ep: 'vt', dyn: 'th', death: 'unfall', dt: 'Starb 450 an den Folgen eines Sturzes vom Pferd.',
  pre: 'arcadius', co: 'Mitkaiser seines Vaters seit 402; im Westen Honorius und Valentinian III.', born: 'Konstantinopel', prov: 'Konstantinopel', alias: [],
  facts: [
    'Wurde mit sieben Jahren Kaiser des Ostens.',
    'Unter ihm entstanden die gewaltigen Theodosianischen Landmauern Konstantinopels.',
    'Ließ 438 den Codex Theodosianus veröffentlichen, eine Sammlung der Kaisergesetze.',
    'Zahlte den Hunnen unter Attila hohe Tribute.'
  ] },
{ n: 76, id: 'constantius3', name: 'Constantius III.', full: 'Flavius Constantius',
  r: [['421-02-08', '421-09-02']], ep: 'vt', dyn: 'th', death: 'nat', dt: 'Starb 421 nach sieben Monaten als Mitkaiser an einer Krankheit.',
  co: 'Honorius', born: 'Naissus (Niš)', prov: 'Balkan', alias: ['Konstantius III'],
  facts: [
    'Erfolgreicher Heermeister des Honorius, besiegte Usurpatoren und drängte die Westgoten zurück.',
    'Heiratete Galla Placidia, die Halbschwester des Honorius.',
    'Wurde 421 Mitkaiser im Westen, vom Ostkaiser aber nicht anerkannt.'
  ] },
{ n: 77, id: 'valentinian3', name: 'Valentinian III.', full: 'Flavius Placidus Valentinianus',
  r: [['425-10-23', '455-03-16']], ep: 'vt', dyn: 'th', death: 'mord', dt: 'Wurde 455 auf dem Marsfeld in Rom von zwei früheren Leibwächtern des Aëtius ermordet.',
  pre: 'honorius', riv: 'Johannes (423–425), der Usurpator zwischen Honorius und ihm', born: 'Ravenna', prov: 'Italien',
  alias: ['Valentinianus III', 'Valentinian', 'Valentinianus'],
  facts: [
    'Sohn des Constantius III. und der Galla Placidia; mit sechs Jahren Kaiser.',
    'In seiner Zeit eroberten die Vandalen Afrika (Karthago 439).',
    'Sein Heermeister Aëtius besiegte 451 Attila auf den Katalaunischen Feldern.',
    'Tötete Aëtius 454 eigenhändig.'
  ] },
{ n: 78, id: 'marcian', name: 'Markian', full: 'Flavius Marcianus',
  r: [['450-08-25', '457-01-27']], ep: 'vt', dyn: 'th', death: 'nat', dt: 'Starb 457 nach längerer Krankheit.',
  pre: 'theodosius2', co: 'im Westen Valentinian III., Petronius Maximus, Avitus', born: 'Thrakien oder Illyricum', prov: 'Balkan', alias: ['Marcian', 'Marcianus'],
  facts: [
    'Offizier, der durch die Heirat mit Pulcheria, der Schwester Theodosius’ II., Kaiser des Ostens wurde.',
    'Stellte die Tributzahlungen an Attila ein.',
    'Berief 451 das Konzil von Chalkedon ein.'
  ] },
/* ── Letzte Westkaiser ── */
{ n: 79, id: 'petronius', name: 'Petronius Maximus', full: 'Petronius Maximus',
  r: [['455-03-17', '455-05-31']], ep: 'ew', dyn: 'none', death: 'mord', dt: 'Wurde 455 auf der Flucht vor den anrückenden Vandalen von einer aufgebrachten Menge getötet.',
  pre: 'valentinian3', born: 'Italien', prov: 'Italien', alias: ['Petronius', 'Maximus'],
  facts: [
    'Reicher Senator, der wohl an der Ermordung seines Vorgängers beteiligt war.',
    'Zwang die Kaiserwitwe Licinia Eudoxia zur Heirat.',
    'Kurz nach seinem Tod plünderten die Vandalen unter Geiserich zwei Wochen lang Rom.',
    'Regierte nur 75 Tage.'
  ] },
{ n: 80, id: 'avitus', name: 'Avitus', full: 'Marcus Maecilius Flavius Eparchius Avitus',
  r: [['455-07-09', '456-10-17']], ep: 'ew', dyn: 'none', death: 'unklar', dt: 'Starb 456/457 kurz nach seiner Absetzung – ob ermordet oder eines natürlichen Todes, ist unklar.',
  pre: 'petronius', born: 'Auvergne (Gallien)', prov: 'Gallien', alias: [],
  facts: [
    'Gallischer Aristokrat, mit Unterstützung der Westgoten zum Kaiser erhoben.',
    'Wurde 456 von Ricimer und Majorian bei Placentia (Piacenza) besiegt.',
    'Wurde nach seiner Absetzung zum Bischof von Placentia geweiht.'
  ] },
{ n: 81, id: 'majorian', name: 'Majorian', full: 'Flavius Iulius Valerius Maiorianus',
  r: [['457-12-28', '461-08-02']], ep: 'ew', dyn: 'none', death: 'hinr', dt: 'Wurde 461 von seinem Heermeister Ricimer abgesetzt und bei Dertona enthauptet.',
  pre: 'avitus', born: 'unbekannt', prov: 'unbekannt', alias: ['Maiorianus', 'Majorianus', 'Maiorian'],
  facts: [
    'Gilt als letzter tatkräftiger Kaiser des Westens.',
    'Erließ Gesetze, die alte Bauten Roms vor dem Abbruch schützen sollten.',
    'Seine Flotte gegen die Vandalen wurde 460 bei Carthago Nova (Cartagena) vernichtet.',
    'Vom Heer schon im April 457 ausgerufen, offiziell ab Dezember 457 Augustus.'
  ] },
{ n: 82, id: 'libius', name: 'Libius Severus', full: 'Flavius Libius Severus',
  r: [['461-11-19', '465-11-14']], ep: 'ew', dyn: 'none', death: 'nat', dt: 'Starb 465 in Rom, wohl eines natürlichen Todes (Gerüchte über Gift durch Ricimer).',
  pre: 'majorian', born: 'Lukanien', prov: 'Italien', alias: ['Libius', 'Severus III', 'Severus'],
  facts: [
    'Marionette des Heermeisters Ricimer.',
    'Wurde vom Ostkaiser Leo I. nie anerkannt.',
    'Stammte aus Lukanien in Süditalien.'
  ] },
{ n: 83, id: 'anthemius', name: 'Anthemius', full: 'Procopius Anthemius',
  r: [['467-04-12', '472-07-11']], ep: 'ew', dyn: 'none', death: 'mord', dt: 'Wurde 472 nach der Eroberung Roms durch Ricimer von dessen Neffen Gundobad getötet.',
  pre: 'libius', born: 'Konstantinopel', prov: 'Konstantinopel', alias: [],
  facts: [
    'Oströmischer Aristokrat und Schwiegersohn Markians, von Leo I. in den Westen geschickt.',
    'Die gemeinsame Flottenexpedition von Ost und West gegen die Vandalen scheiterte 468.',
    'Geriet mit seinem Schwiegersohn Ricimer in einen offenen Krieg um Rom.'
  ] },
{ n: 84, id: 'olybrius', name: 'Olybrius', full: 'Anicius Olybrius',
  r: [['472-04-15', '472-11-02']], ep: 'ew', dyn: 'none', death: 'nat', dt: 'Starb im November 472 an Wassersucht.',
  pre: 'anthemius', born: 'Rom', prov: 'Italien', alias: ['Olibrius'],
  facts: [
    'Ehemann der Placidia, einer Tochter Valentinians III.',
    'Von Ricimer zum Kaiser erhoben – der starb wenige Wochen später.',
    'Regierte nur gut ein halbes Jahr.'
  ] },
{ n: 85, id: 'glycerius', name: 'Glycerius', full: 'Glycerius',
  r: [['473-03-03', '474-06-24']], ep: 'ew', dyn: 'none', death: 'unklar', dt: 'Lebte nach seiner Absetzung als Bischof von Salona; Todesjahr und -umstände sind unbekannt.',
  pre: 'olybrius', born: 'unbekannt', prov: 'unbekannt', alias: ['Glyzerius'],
  facts: [
    'Kommandant der Leibgarde, von Gundobad zum Kaiser erhoben.',
    'Wurde vom Ostkaiser nicht anerkannt, der Julius Nepos gegen ihn schickte.',
    'Ergab sich 474 kampflos und wurde Bischof von Salona.'
  ] },
{ n: 86, id: 'nepos', name: 'Julius Nepos', full: 'Iulius Nepos',
  r: [['474-06-24', '475-08-28']], ep: 'ew', dyn: 'none', death: 'mord', dt: 'Wurde 480 in Dalmatien von eigenen Gefolgsleuten ermordet.',
  pre: 'glycerius', born: 'Dalmatien', prov: 'Balkan', alias: ['Iulius Nepos', 'Nepos'],
  facts: [
    'Statthalter von Dalmatien, mit oströmischer Hilfe auf den Thron gebracht.',
    'Musste 475 vor seinem Heermeister Orestes nach Dalmatien fliehen.',
    'Galt im Osten bis 480 als rechtmäßiger Westkaiser – manche sehen daher ihn als letzten Kaiser des Westens.'
  ] },
{ n: 87, id: 'romulus', name: 'Romulus Augustulus', full: 'Romulus Augustus',
  r: [['475-10-31', '476-09-04']], ep: 'ew', dyn: 'none', death: 'unklar', dt: 'Wurde 476 abgesetzt und lebte mit einer Pension in Kampanien; wann und wie er starb, ist unbekannt.',
  pre: 'nepos', born: 'unbekannt', prov: 'unbekannt', alias: ['Romulus Augustus', 'Romulus', 'Augustulus'],
  facts: [
    'Von seinem Vater, dem Heermeister Orestes, als Kind auf den Thron gesetzt.',
    'Trug die Namen des Stadtgründers und des ersten Kaisers; „Augustulus“ heißt „Kaiserlein“.',
    'Seine Absetzung durch Odoaker 476 gilt traditionell als Ende des Weströmischen Reiches.',
    'Verbrachte sein weiteres Leben im Castellum Lucullanum bei Neapel.'
  ] },
/* ── Ostrom bis 476 (Leonidische Dynastie) ── */
{ n: 88, id: 'leo1', name: 'Leo I.', full: 'Flavius Valerius Leo',
  r: [['457-02-07', '474-01-18']], ep: 'ew', dyn: 'le', death: 'nat', dt: 'Starb 474 in Konstantinopel an der Ruhr.',
  pre: 'marcian', co: 'sein Enkel Leo II. (ab 473); im Westen u. a. Anthemius', born: 'Thrakien oder Dakien', prov: 'Balkan', alias: ['Leon I', 'Leo', 'Leon'],
  facts: [
    'Offizier vom Balkan, den der mächtige Heermeister Aspar auf den Thron brachte.',
    'Ließ Aspar 471 ermorden und stützte sich auf isaurische Truppen unter Zenon.',
    'Organisierte 468 die gescheiterte Großexpedition gegen die Vandalen.',
    'Bestimmte mehrfach mit, wer im Westen Kaiser wurde (Anthemius, Julius Nepos).'
  ] },
{ n: 89, id: 'leo2', name: 'Leo II.', full: 'Leo',
  r: [['474-01-18', '474-11-15']], ep: 'ew', dyn: 'le', death: 'nat', dt: 'Starb Ende 474 als Kind an einer Krankheit.',
  pre: 'leo1', co: 'Mitkaiser seines Großvaters seit November 473; sein Vater Zenon (ab Februar 474)', born: 'Konstantinopel', prov: 'Konstantinopel', alias: ['Leon II', 'Leo', 'Leon'],
  facts: [
    'Enkel Leos I., Sohn Zenons und der Kaisertochter Ariadne.',
    'Wurde mit etwa sieben Jahren Kaiser und erhob seinen Vater zum Mitkaiser.',
    'Regierte weniger als ein Jahr.'
  ] },
{ n: 90, id: 'zenon', name: 'Zenon', full: 'Flavius Zeno (geb. Tarasis)',
  r: [['474-01-29', '475-01-09'], ['476-08-15', '491-04-09']], ep: 'ew', dyn: 'le', death: 'nat', dt: 'Starb 491 an der Ruhr oder an Epilepsie.',
  pre: 'leo2', co: 'sein Sohn Leo II. (474)', riv: 'Basiliskos (475–476), der ihn zeitweise vertrieb', born: 'Isaurien (Kleinasien)', prov: 'Kleinasien',
  alias: ['Zeno'],
  facts: [
    'Isaurischer Offizier und Schwiegersohn Leos I.',
    'Wurde 475 von Basiliskos vertrieben und kehrte 476 auf den Thron zurück.',
    'Erhielt 476 von Odoaker die westlichen Kaiserinsignien – fortan gab es nur noch einen Kaiser, in Konstantinopel.',
    'Schickte 488 den Ostgotenkönig Theoderich nach Italien gegen Odoaker.'
  ] }
];

/* Ereignisse für den Zeitstrahl: [Jahr, Text] (negativ = v. Chr.) */
const EVENTS = [
  [-31, 'Schlacht bei Actium'],
  [9, 'Varusschlacht im Teutoburger Wald'],
  [43, 'Beginn der Eroberung Britanniens'],
  [64, 'Großer Brand Roms'],
  [70, 'Zerstörung Jerusalems und des Tempels'],
  [79, 'Vesuvausbruch verschüttet Pompeji'],
  [80, 'Einweihung des Kolosseums'],
  [117, 'Größte Ausdehnung des Reiches'],
  [122, 'Baubeginn des Hadrianswalls'],
  [165, 'Antoninische Pest breitet sich aus'],
  [212, 'Bürgerrecht für fast alle freien Reichsbewohner'],
  [235, 'Beginn der Reichskrise des 3. Jahrhunderts'],
  [248, 'Tausendjahrfeier Roms'],
  [260, 'Valerian in persischer Gefangenschaft; Gallisches Sonderreich'],
  [271, 'Bau der Aurelianischen Mauer beginnt'],
  [274, 'Reich wieder vereint (Ende des Gallischen Sonderreichs)'],
  [293, 'Tetrarchie: zwei Augusti, zwei Caesares'],
  [303, 'Beginn der Großen Christenverfolgung'],
  [312, 'Schlacht an der Milvischen Brücke'],
  [313, 'Mailänder Vereinbarung: Religionsfreiheit'],
  [325, 'Konzil von Nicäa'],
  [330, 'Einweihung Konstantinopels'],
  [375, 'Hunnen treiben die Goten über die Donau (Völkerwanderung)'],
  [378, 'Schlacht bei Adrianopel'],
  [380, 'Christentum wird Staatsreligion'],
  [395, 'Reichsteilung in West und Ost'],
  [410, 'Westgoten plündern Rom'],
  [439, 'Vandalen erobern Karthago'],
  [451, 'Schlacht auf den Katalaunischen Feldern'],
  [455, 'Vandalen plündern Rom'],
  [476, 'Absetzung des Romulus Augustulus – Ende Westroms'],
  [480, 'Tod des Julius Nepos in Dalmatien']
];

/* Zeitabschnitte für den Zeitstrahl */
const ERAS = [
  [-27, 'Frühe Kaiserzeit'],
  [96, 'Hohe Kaiserzeit'],
  [235, 'Reichskrise'],
  [284, 'Spätantike'],
  [395, 'Geteiltes Reich']
];

/* Kurioses für die Statistik */
const TRIVIA = [
  'Im Jahr 238 gab es sechs Kaiser: Maximinus Thrax, Gordian I. und II., Pupienus, Balbinus und Gordian III. – das „Sechskaiserjahr“.',
  '69 war das Vierkaiserjahr (Galba, Otho, Vitellius, Vespasian), 193 das Fünfkaiserjahr mit Pertinax, Didius Julianus, Septimius Severus und den Gegenkaisern Niger und Albinus.',
  'Valerian ist der einzige römische Kaiser, der in die Gefangenschaft eines äußeren Feindes geriet.',
  'Romulus Augustulus trug die Namen des Stadtgründers und des ersten Kaisers – und war der letzte Kaiser des Westens.',
  'Theodosius II. regierte nach dieser Zählung länger als Augustus – war aber beim Regierungsantritt erst sieben Jahre alt.',
  'Viele Soldatenkaiser stammten aus dem Balkanraum: Sirmium allein war Heimat von Probus, Constantius II. und Gratian, und Maximian kam aus der Umgebung.',
  'Diokletian ist der einzige Kaiser dieser Zeit, der freiwillig abdankte und danach noch Jahre in Ruhe lebte.',
  'Vespasians Steuer auf Latrinen lebt sprachlich weiter: In Frankreich heißen öffentliche Pissoirs „vespasiennes“.',
  'Hadrian machte den Vollbart unter Kaisern zur Mode – viele Nachfolger trugen ihn ebenfalls.'
];
