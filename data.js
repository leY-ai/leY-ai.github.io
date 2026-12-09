/* ==========================================================================
   Données structurées des SAÉ et projets — Yvan Knoepfler (BUT2 GEII - ESE)
   Toutes les informations, mesures et médias proviennent des réalisations réelles.
   ========================================================================== */

const PROJECTS = [
  {
    id: "sae-1-2-robot",
    code: "SAÉ 1.2",
    semester: "Semestre 1 · Déc. 2025",
    category: ["sae", "embarque"],
    categoryLabel: "SAÉ · Systèmes Embarqués",
    title: "Robot mobile omnidirectionnel télécommandé",
    shortDesc:
      "Pilotage temps réel d'un robot à 4 roues Mecanum via joystick analogique en langage C sur Arduino : génération PWM, zone morte logicielle et validation à l'oscilloscope.",
    coverType: "image",
    coverSrc: "assets/sae12-robot.jpg",
    coverAlt: "Robot mobile 4 roues Mecanum équipé d'un Arduino, shield moteur DFRobot et joystick analogique",
    tags: ["C / Arduino", "PWM", "4 Moteurs CC", "Joystick", "Oscilloscope"],
    competences: ["Concevoir", "Vérifier", "Implanter"],
    team: "Binôme (Y. Knoepfler & A. Guiot — Gr. A15)",
    context:
      "Dans le cadre de la SAÉ 1.2 de première année de BUT GEII à l'IUT Sénart-Fontainebleau, l'objectif était de concevoir la commande embarquée d'un robot mobile à 4 moteurs indépendants (châssis à roues Mecanum) piloté par un joystick analogique 2 axes.",
    steps: [
      "Cartographie complète des broches de commande sur le shield DFRobot Quad Motor Driver (M1 : 4/3, M2 : 12/11, M3 : 8/5, M4 : 7/6).",
      "Acquisition temps réel des axes X et Y du joystick sur les entrées analogiques A0 et A1 (plage 0–1023, point de repos calibré à 502).",
      "Implémentation d'une zone morte logicielle autour du point neutre pour éliminer les micro-mouvements parasites à l'arrêt.",
      "Génération des signaux PWM (analogWrite) et validation expérimentale du rapport cyclique à 50 % sur oscilloscope Keysight DSO-X 2012A.",
      "Programmation complète des déplacements (avance, recul, rotation gauche et droite) avec retour diagnostic sur le moniteur série."
    ],
    results: [
      { label: "Rapport cyclique mesuré", value: "49,81 %" },
      { label: "Résolution ADC joystick", value: "10 bits (0–1023)" },
      { label: "Actionneurs pilotés", value: "4 moteurs CC" },
      { label: "Point neutre calibré", value: "502 (X & Y)" }
    ],
    media: [
      {
        type: "image",
        src: "assets/sae12-robot.jpg",
        caption: "Prototype final du robot 4 roues Mecanum — Arduino Uno, shield DFRobot Quad Motor Driver, borniers WAGO et joystick 2 axes."
      },
      {
        type: "image",
        src: "assets/sae12-oscillo-pwm.png",
        caption: "Relevé réel Keysight DSO-X 2012A (11/12/2025) : validation du signal PWM moteur M1 à 50 % (Rcyc+ mesuré = 49,806 %)."
      }
    ],
    codeSnippet: {
      filename: "GUIOT_KNOEPFLER_TD2_A15_Q5.ino — Extrait commande moteur & joystick",
      code: `// Acquisition joystick 2 axes & pilotage 4 moteurs (Zone morte intégrée)
x = analogRead(A0); // 0..1023 (repos ≈ 502)
y = analogRead(A1);

if (x > 600) {          // Marche avant (PWM 50% : 127/255)
  digitalWrite(4, HIGH);  analogWrite(3, 127);   // Moteur M1
  digitalWrite(12, HIGH); analogWrite(11, 127);  // Moteur M2
  digitalWrite(8, HIGH);  analogWrite(5, 127);   // Moteur M3
  digitalWrite(7, HIGH);  analogWrite(6, 127);   // Moteur M4
} else if (x < 400) {   // Marche arrière
  // Inversion des broches de direction M1..M4
} else {                // Zone morte : arrêt propre des 4 moteurs
  analogWrite(3, 0); analogWrite(11, 0);
  analogWrite(5, 0); analogWrite(6, 0);
}`
    }
  },
  {
    id: "sae-2-1-gradateur",
    code: "SAÉ 2.1",
    semester: "Semestre 2 · Mai 2026",
    category: ["sae", "electronique"],
    categoryLabel: "SAÉ · Électronique & Puissance",
    title: "Conception d'une carte électronique gradateur de puissance",
    shortDesc:
      "Réalisation matérielle, soudure et caractérisation complète à l'oscilloscope d'un circuit de contrôle de puissance de chauffe par angle de phase (0° à 180°).",
    coverType: "image",
    coverSrc: "assets/sae21-carte.jpg",
    coverAlt: "Carte électronique prototypée sur plaque à pastilles avec composant de puissance TO-220, résistance de puissance et pointe d'oscilloscope",
    tags: ["Électronique", "Soudure", "Angle de phase", "Oscilloscope Keysight", "Puissance"],
    competences: ["Concevoir", "Vérifier", "Maintenir"],
    team: "Binôme (Y. Knoepfler & A. Guiot — Soutenance commune SAÉ 2)",
    context:
      "Première partie de la SAÉ de semestre 2 (« Contrôle de la puissance de chauffe »), complémentaire à la partie automatisme API WAGO (SAÉ 2.2). L'objectif était de concevoir, souder et caractériser une carte gradateur capable de moduler la puissance délivrée à un convecteur à partir d'une tension de commande analogique.",
    steps: [
      "Étude du schéma structurel, implantation, soudure des composants (boîtier TO-220, condensateur électrolytique, résistance de puissance, potentiomètre, support CI) et câblage de la carte.",
      "Étape 1 — Vérification du détecteur de passage par zéro / redressement : identification de la conduction de D2 (alternance positive) et D1 (alternance négative).",
      "Étape 2 — Validation de la rampe synchronisée V10(t) (amplitude 10,5 V) et relevé de la loi linéaire angle d'amorçage ψ en fonction de V11 sur [0 ; 10 V].",
      "Étape 3 — Vérification de la sommation des impulsions de commande Vcom(t) = V14(t) + V15(t) synchronisées sur le secteur.",
      "Étape 4 — Acquisition de la tension découpée aux bornes de la charge Uc(t) = V2(t) − Vt2(t) et comparaison des courbes Pcharge = f(ψ) mesurées vs théoriques."
    ],
    results: [
      { label: "Plage de commande V11", value: "0 V à 10 V" },
      { label: "Angle d'amorçage ψ", value: "0° à 180°" },
      { label: "Amplitude rampe V10", value: "10,5 V max" },
      { label: "Instrumentation", value: "Keysight DSO-X 2012A" }
    ],
    media: [
      {
        type: "image",
        src: "assets/sae21-carte.jpg",
        caption: "Carte électronique réalisée et soudée sur banc de test avec sonde d'oscilloscope raccordée."
      },
      {
        type: "image",
        src: "assets/sae21-oscillo-rampe.png",
        caption: "Étape 2 (12/05/2026) — Génération de la rampe synchronisée V10(t) (jaune, 10,5 V max) sur la sinusoïde V2(t) (vert)."
      },
      {
        type: "image",
        src: "assets/sae21-oscillo-vcom.png",
        caption: "Étape 3 (12/05/2026) — Signal de commande sommé Vcom(t) = V14(t) + V15(t) (vert) synchronisé sur V2(t) (jaune)."
      },
      {
        type: "image",
        src: "assets/sae21-oscillo-charge.png",
        caption: "Étape 4 (12/05/2026) — Découpage de phase : tension charge Uc(t) = V2(t) − Vt2(t) et validation de la variation de puissance."
      }
    ]
  },
  {
    id: "sae-2-2-wago",
    code: "SAÉ 2.2",
    semester: "Semestre 2 · 2026",
    category: ["sae", "automatisme"],
    categoryLabel: "SAÉ · Automatisme & IHM",
    title: "Système de contrôle-commande domotique sur API WAGO",
    shortDesc:
      "Automatisation du chauffage (gradateur) et de l'éclairage graduel 5 LEDs d'une pièce sur automate programmable WAGO sous CodeSys (CFC & ST), réseau IP et IHM.",
    coverType: "svg-wago",
    tags: ["API WAGO", "CodeSys", "CFC & ST", "IHM", "IO_Check3", "Réseau IP"],
    competences: ["Concevoir", "Vérifier", "Implanter", "Maintenir"],
    team: "Projet SAÉ 2 — Soutenance commune avec la carte gradateur SAÉ 2.1",
    context:
      "Dans une démarche de sobriété énergétique (le chauffage représentant ~40 % de la consommation domestique), cette SAÉ visait à piloter automatiquement le gradateur de la SAÉ 2.1 et un plafonnier 5 LEDs via un Automate Programmable Industriel (API) WAGO série 750 et une Interface Homme-Machine (IHM) tactile.",
    steps: [
      "Configuration matérielle de l'API WAGO (750-841 / 873 / 880) et de ses modules E/S numériques & analogiques via IO_Check3, et paramétrage de l'adresse IP réseau.",
      "Développement progressif en simulation puis en expérimental sous CodeSys : architecture en CFC et création de blocs fonctionnels dédiés en Structured Text (ST).",
      "Régulation thermique intelligente avec hystérésis (limitation du nombre de commutations pour préserver le système) et prise en compte de la présence humaine (modes Confort / Absence).",
      "Commande graduelle du plafonnier (1 à 5 LEDs) à partir d'une cellule photo-résistive montée en pont diviseur (R = 1 kΩ) et calibrée expérimentalement au luxmètre.",
      "Création d'une IHM complète (boutons, sliders consigne/mesure, voyants, interrupteur présence) et ajout d'un compteur de temps de fonctionnement du gradateur sur 1 h."
    ],
    results: [
      { label: "Automate industriel", value: "WAGO Série 750" },
      { label: "Langages IEC 61131-3", value: "CFC & ST" },
      { label: "Gradation éclairage", value: "5 niveaux LED" },
      { label: "Suivi énergétique", value: "Compteur sur 1 h" }
    ],
    media: [
      {
        type: "svg-wago",
        caption: "Architecture complète du système de contrôle-commande API WAGO (capteurs analogiques/TOR, blocs CFC/ST, IHM et actionneurs)."
      }
    ]
  },
  {
    id: "pick-and-place",
    code: "TP / Projet",
    semester: "BUT1 · Juin 2026",
    category: ["automatisme"],
    categoryLabel: "Automatisme Industriel",
    title: "Station de manipulation « Pick & Place » pneumatique",
    shortDesc:
      "Mise en œuvre et programmation d'un robot industriel Festo MPS Handling multi-axes pneumatiques : commande de distributeurs, capteurs de position et logique séquentielle.",
    coverType: "image",
    coverSrc: "assets/pick-and-place.jpg",
    coverAlt: "Station Festo MPS Handling avec vérins pneumatiques, pince de préhension et distributeurs à l'IUT Sénart",
    tags: ["Festo MPS", "Pneumatique", "Vérins", "Capteurs", "Logique séquentielle"],
    competences: ["Vérifier", "Maintenir", "Implanter"],
    team: "Travaux pratiques d'automatisme — IUT Sénart-Fontainebleau",
    context:
      "Exploitation d'une station industrielle Festo MPS Handling au département GEII afin de maîtriser le pilotage d'actionneurs pneumatiques et la synchronisation de cycles automatisés de tri / transfert de pièces.",
    steps: [
      "Identification du câblage de la partie opérative : distributeurs électropneumatiques, régulateur de pression, vérins d'axes X/Z et préhenseur.",
      "Exploitation des capteurs de fin de course et capteurs optiques / inductifs de détection de pièce pour sécuriser chaque étape du cycle.",
      "Modélisation du cycle de préhension-transfert en logique séquentielle (Grafcet / Ladder / FBD) et validation sur maquette réelle."
    ],
    results: [
      { label: "Station industrielle", value: "Festo MPS Handling" },
      { label: "Actionneurs", value: "Vérins & pince" },
      { label: "Validation", value: "Cycle réel filmé" },
      { label: "Commande", value: "Séquentielle / API" }
    ],
    media: [
      {
        type: "video",
        src: "assets/pick-and-place.mp4",
        poster: "assets/pick-and-place.jpg",
        caption: "Vidéo réelle de la station Festo MPS Handling en fonctionnement lors de la validation en salle de TP à l'IUT."
      },
      {
        type: "image",
        src: "assets/pick-and-place.jpg",
        caption: "Vue d'ensemble du poste « Pick & Place » : rail linéaire, vérin vertical, préhenseur, bloc de distributeurs et bornier E/S."
      }
    ]
  },
  {
    id: "ese-pic18f",
    code: "Parcours ESE",
    semester: "BUT2 · S3 (2026)",
    category: ["embarque", "electronique"],
    categoryLabel: "Systèmes Embarqués · PIC18F",
    title: "Systèmes temps réel sur microcontrôleur PIC18F4550",
    shortDesc:
      "Programmation bas niveau en C (MikroC PRO) et simulation Proteus d'applications embarquées : horloge LCD à alarme, thermomètre OneWire DS18S20 et décompteur 7 segments.",
    coverType: "svg-pic",
    tags: ["PIC18F4550", "MikroC PRO", "Proteus", "Timer0 & IRQ", "OneWire DS1820", "ADC"],
    competences: ["Concevoir", "Vérifier", "Implanter"],
    team: "Spécialité ESE — Informatique Embarquée (BUT2 GEII)",
    context:
      "Au cœur du parcours Électronique et Systèmes Embarqués (ESE) en BUT2, cette série de réalisations vise la maîtrise directe des registres matériels d'un microcontrôleur PIC18F4550 cadencé à 8 MHz sous MikroC PRO et Proteus.",
    steps: [
      "TP Horloge LCD avec alarme : génération de la base de temps précise par interruption Timer0 (16 bits), affichage LCD LM016L (mode 4 bits sur PORTB) et machine d'états de réglage de l'alarme par boutons poussoirs (RD0–RD3).",
      "TP Thermomètre numérique DS18S20 : dialogue sur bus 1-Wire (RE2), conversion température et double affichage simultané sur LCD 16×2 et afficheurs 7 segments multiplexés (PORTD + validation RA1/RA2).",
      "Seuil d'alarme analogique : lecture du potentiomètre via le convertisseur CAN/ADC (RA0), mise à l'échelle 0–30 °C et déclenchement de la LED d'alerte (RC0).",
      "Développement complémentaire d'IHM PC en Python (tkinter + pyserial) pour le pilotage et l'acquisition série avec les cartes embarquées."
    ],
    results: [
      { label: "Microcontrôleur", value: "PIC18F4550 (8 MHz)" },
      { label: "Bus & Périphériques", value: "1-Wire · LCD · ADC" },
      { label: "Temps réel", value: "Interruptions TMR0" },
      { label: "Simulation & IDE", value: "Proteus · MikroC" }
    ],
    media: [
      {
        type: "svg-pic",
        caption: "Schéma matériel de l'architecture PIC18F4550 (TP4 Horloge LCD & TP5 Capteur DS18S20 + 7 segments + seuil ADC sur Proteus)."
      }
    ]
  },
  {
    id: "projet-tetris-microbit",
    code: "Projet Info",
    semester: "BUT1 · 2025–2026",
    category: ["embarque"],
    categoryLabel: "Informatique Embarquée",
    title: "Jeu Tetris embarqué sur carte Micro:Bit (Matrice 5×5)",
    shortDesc:
      "Développement en C++ embarqué d'un Tetris complet sur matrice LED 5×5 Micro:Bit : génération aléatoire de pièces, gestion des collisions, effacement de lignes et score.",
    coverType: "interactive-tetris",
    tags: ["C / C++", "Micro:Bit", "Matrice LED 5×5", "Algorithmique", "Travail d'équipe"],
    competences: ["Concevoir", "Implanter"],
    team: "Équipe de 4 (Y. Knoepfler, A. Guiot, P. Muzyka, I. Gherciuc)",
    context:
      "Projet collaboratif d'informatique embarquée consistant à concevoir un jeu vidéo complet sous fortes contraintes matérielles (écran matriciel 5×5 pixels et deux boutons physiques A/B) sur carte BBC Micro:Bit.",
    steps: [
      "Modélisation de l'aire de jeu par une matrice mémoire GRILLE[8][5] (incluant une zone tampon supérieure pour l'apparition des pièces L, I et Carré).",
      "Architecture modulaire en 8 fonctions (CHOIX, SHAPE, CLEAR, MOVE, AFFI, LOCK, COMPL, END) avec double affichage temps réel sur LEDs Micro:Bit et moniteur série.",
      "Gestion des entrées boutons A/B (gauche/droite) avec contrôle strict des bornes et des collisions latérales/verticales selon l'orientation de chaque pièce.",
      "Détection automatique des lignes complètes, décalage en cascade de la matrice, incrémentation du score (+5 pts/ligne) et écran de fin de partie."
    ],
    results: [
      { label: "Taille du code source", value: "735 lignes C++" },
      { label: "Affichage matériel", value: "Matrice LED 5×5" },
      { label: "Types de pièces", value: "L · I · Carré" },
      { label: "Équipe", value: "4 étudiants GEII" }
    ],
    media: [
      {
        type: "interactive-tetris",
        caption: "Simulation temps réel de la matrice LED 5×5 fidèle aux formes (L, I, Carré) et à la logique de chute implémentées sur Micro:Bit."
      }
    ],
    codeSnippet: {
      filename: "PROJET_TETRIS_PAUL.ino — Extrait détection ligne complète (COMPL)",
      code: `// Vérification ligne complète sur la matrice 5x5 & décalage vers le bas
for (int z = 3; z <= 7; z++) {
  if (GRILLE[z][0] && GRILLE[z][1] && GRILLE[z][2] && GRILLE[z][3] && GRILLE[z][4]) {
    for (int c = 0; c < 5; c++) {
      GRILLE[z][c] = 0;
      microbit.drawPixel(c, z - 3, LED_OFF);
    }
    // Descente de toutes les lignes supérieures
    for (int l = (z - 3) - 1; l >= 0; l--) {
      for (int c = 4; c >= 0; c--) {
        if (GRILLE[l + 3][c] == 1) {
          GRILLE[l + 3][c] = 0;
          GRILLE[l + 4][c] = 1;
          microbit.drawPixel(c, l, LED_OFF);
          microbit.drawPixel(c, l + 1, LED_ON);
        }
      }
    }
    TOTAL += 5; // +5 points par ligne complétée
  }
}`
    }
  }
];
