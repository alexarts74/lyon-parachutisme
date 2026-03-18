export const services = [
  {
    title: "Saut en Tandem",
    description:
      "Découvrez la chute libre en toute sécurité, attaché à un moniteur professionnel. Aucune expérience requise, sensations garanties !",
    icon: "Users",
    href: "/saut-en-tandem",
    altitude: "4000m",
    duration: "50s de chute libre",
    image: "/images/hero-tandem.webp",
  },
  {
    title: "Saut d'Initiation",
    description:
      "Votre premier saut autonome encadré par deux moniteurs. Une journée de formation puis un saut inoubliable à 4000m.",
    icon: "GraduationCap",
    href: "/saut-d-initiation",
    altitude: "4000m",
    duration: "50s de chute libre",
    image: "/images/hero-initiation.jpeg",
  },
  {
    title: "Stage PAC",
    description:
      "Programme complet de 5 jours pour devenir parachutiste autonome. De la théorie au saut solo, une progression encadrée.",
    icon: "Award",
    href: "/stage-pac",
    altitude: "4000m",
    duration: "5 jours de stage",
    image: "/images/hero-pac.jpeg",
  },
];

export const stats = [
  { value: 4000, suffix: "m", label: "Altitude de saut" },
  { value: 200, suffix: "km/h", label: "Vitesse en chute libre" },
  { value: 50, suffix: "s", label: "De chute libre" },
  { value: 15, suffix: "min", label: "De montée en avion" },
];

export const features = [
  {
    title: "Expérience incroyable",
    description:
      "Un saut en parachute est une expérience unique qui marquera votre vie. Sensations fortes et émotions garanties.",
    icon: "Sparkles",
  },
  {
    title: "Équipe de passionnés",
    description:
      "Nos moniteurs sont tous des passionnés de parachutisme avec des milliers de sauts à leur actif.",
    icon: "Heart",
  },
  {
    title: "Vue imprenable",
    description:
      "Survolez la plaine de l'Ain avec une vue à couper le souffle sur les Alpes et le Mont-Blanc par temps clair.",
    icon: "Mountain",
  },
  {
    title: "École labellisée FFP",
    description:
      "Notre école est labellisée par la Fédération Française de Parachutisme, gage de qualité et de sécurité.",
    icon: "Shield",
  },
];

export const testimonials = [
  {
    name: "Christine",
    text: "Pour mes 50 ans, on m'a offert un saut en parachute. Le rêve d'une vie ! Et voilà, c'est fait. Des moments magiques, de la préparation à l'atterrissage. Merci aux moniteurs pour leur professionnalisme et leur gentillesse.",
    rating: 5,
  },
  {
    name: "Frédéric",
    text: "Un cadeau d'anniversaire inoubliable. L'accueil est super, les moniteurs mettent en confiance rapidement. La chute libre est une sensation indescriptible. L'atterrissage tout en douceur. Je recommande à 100% !",
    rating: 5,
  },
  {
    name: "Nonolas",
    text: "J'ai fait mon baptême en tandem chez Lyon Parachutisme et c'était tout simplement incroyable. L'équipe est très professionnelle et met vraiment à l'aise. Les sensations sont juste extraordinaires. J'y retourne bientôt pour un saut d'initiation !",
    rating: 5,
  },
];

export const teamMembers = [
  // Le Staff
  {
    name: "François RUTAN",
    role: "Président / Directeur Technique",
    category: "staff",
    description:
      "Plus de 10 000 sauts. Brevet d'État, moniteur tandem et PAC. Pilote avion et parachutiste depuis plus de 30 ans.",
  },
  {
    name: "Laurence RUTAN",
    role: "Secrétaire générale",
    category: "staff",
    description:
      "Gestion administrative de l'école. Accueil des élèves et organisation des stages.",
  },
  {
    name: "Alexandre NARDONE",
    role: "Trésorier",
    category: "staff",
    description:
      "Gestion financière de l'association. Parachutiste confirmé et passionné.",
  },
  // Les Moniteurs
  {
    name: "Jean-Charles Music",
    role: "Moniteur Tandem & PAC",
    category: "moniteurs",
    description:
      "Moniteur expérimenté, spécialiste du tandem et de la progression accompagnée en chute.",
  },
  {
    name: "Louis SANCHEZ",
    role: "Moniteur Tandem & PAC",
    category: "moniteurs",
    description:
      "Passionné de chute libre, il transmet son expérience avec enthousiasme et professionnalisme.",
  },
  {
    name: "Roland FINE",
    role: "Moniteur Tandem & PAC",
    category: "moniteurs",
    description:
      "Des milliers de sauts au compteur. Moniteur chevronné et pédagogue reconnu.",
  },
  {
    name: "Flo MUSIC",
    role: "Monitrice Tandem & PAC",
    category: "moniteurs",
    description:
      "Monitrice passionnée, elle accompagne les élèves avec bienveillance et rigueur.",
  },
  // Les Pilotes
  {
    name: "Yannick BALLOT",
    role: "Pilote Pilatus PC-6",
    category: "pilotes",
    description:
      "Pilote expérimenté du Pilatus PC-6 Porter, l'avion mythique du parachutisme.",
  },
  {
    name: "Jean-François MUSIC",
    role: "Pilote",
    category: "pilotes",
    description: "Pilote passionné, il assure les montées avec précision et sécurité.",
  },
  // Les Indépendants
  {
    name: "Grégory MUSIC",
    role: "Vidéoman / Photographe",
    category: "independants",
    description:
      "Spécialiste de la vidéo et photo en chute libre. Il immortalise vos sauts avec talent.",
  },
  {
    name: "Stéphane MUSIC",
    role: "Plieur de parachutes",
    category: "independants",
    description:
      "Expert en pliage de parachutes. Il assure la maintenance et la conformité du matériel.",
  },
];

export const tandemTimeline = [
  {
    step: 1,
    title: "Formation au sol",
    duration: "15 minutes",
    description:
      "Briefing de sécurité et présentation du matériel. Votre moniteur vous explique le déroulement du saut et les positions à adopter.",
  },
  {
    step: 2,
    title: "Montée en Pilatus",
    duration: "12 minutes jusqu'à 4000m",
    description:
      "Embarquez à bord du Pilatus PC-6 Porter pour une montée progressive jusqu'à 4000 mètres d'altitude. Profitez de la vue !",
  },
  {
    step: 3,
    title: "Chute libre",
    duration: "50 secondes à 200 km/h",
    description:
      "Le grand moment ! Saut dans le vide et chute libre à 200 km/h. Des sensations absolument incroyables et uniques.",
  },
  {
    step: 4,
    title: "Vol sous voile",
    duration: "10 minutes sous parachute",
    description:
      "Ouverture du parachute à 1500m. Profitez d'un vol paisible avec une vue panoramique exceptionnelle sur la région.",
  },
  {
    step: 5,
    title: "Atterrissage",
    duration: "En douceur",
    description:
      "Atterrissage en douceur sur la zone de posé. Retrouvez vos proches pour partager vos émotions !",
  },
];

export const initiationTimeline = [
  {
    step: 1,
    title: "Formation théorique",
    duration: "1 journée complète",
    description:
      "Apprentissage des techniques de chute libre, des procédures de sécurité, du pilotage de la voile et des situations d'urgence.",
  },
  {
    step: 2,
    title: "Saut à 4000m",
    duration: "Avec 2 moniteurs",
    description:
      "Vous sautez encadré par deux moniteurs qui vous accompagnent en chute libre et veillent à votre sécurité.",
  },
  {
    step: 3,
    title: "Chute libre",
    duration: "50 secondes",
    description:
      "Vous effectuez votre chute libre en position stable. Vos moniteurs sont à vos côtés et corrigent votre position si nécessaire.",
  },
  {
    step: 4,
    title: "Ouverture du parachute",
    duration: "À 1500m d'altitude",
    description:
      "Vous ouvrez vous-même votre parachute à 1500 mètres. Un moment clé de votre saut !",
  },
  {
    step: 5,
    title: "Pilotage radio-assisté",
    duration: "Guidé depuis le sol",
    description:
      "Un moniteur au sol vous guide par radio pour piloter votre parachute et effectuer un atterrissage en toute sécurité.",
  },
];

export const pacProgression = [
  {
    day: "Jour 1",
    title: "Formation théorique",
    description:
      "Journée complète de formation au sol : aérodynamique, matériel, positions de chute, procédures de sécurité, pilotage voile.",
  },
  {
    day: "Jour 2",
    title: "Premiers sauts accompagnés",
    description:
      "Sauts 1 à 3 avec deux moniteurs. Apprentissage de la stabilité, des rotations et de la conscience altimétrique.",
  },
  {
    day: "Jour 3",
    title: "Sauts avec un moniteur",
    description:
      "Sauts 4 et 5 avec un seul moniteur. Perfectionnement des acquis et travail de l'autonomie en chute libre.",
  },
  {
    day: "Jour 4",
    title: "Vers l'autonomie",
    description:
      "Saut 6 avec moniteur puis premier saut solo (saut 7). Vous démontrez votre capacité à sauter seul en toute sécurité.",
  },
  {
    day: "Jour 5",
    title: "Consolidation",
    description:
      "Sauts solo supplémentaires pour consolider vos acquis. Débriefing et remise de l'attestation de réussite.",
  },
];

export const certifications = [
  {
    name: "Brevet A",
    jumps: "15 sauts minimum",
    description:
      "Premier brevet de parachutiste. Il atteste de votre capacité à sauter seul et à évoluer en chute libre en toute sécurité. Vous pouvez sauter dans tous les centres de parachutisme français.",
    skills: [
      "Stabilité en chute libre",
      "Ouverture du parachute",
      "Pilotage de la voile",
      "Atterrissage en sécurité",
    ],
  },
  {
    name: "Brevet B",
    jumps: "30 sauts minimum + Brevet A",
    description:
      "Brevet intermédiaire qui ouvre l'accès aux sauts en groupe (relative) et aux différentes disciplines du parachutisme. Il comprend plusieurs modules spécialisés (B1 à B5).",
    skills: [
      "Sauts en groupe",
      "Figures en chute libre",
      "Travail relatif",
      "Modules de spécialité",
    ],
  },
  {
    name: "Brevet C",
    jumps: "200 sauts minimum + Brevet B",
    description:
      "Brevet confirmé qui permet d'accéder aux sauts de démonstration, aux grands groupes et aux compétitions fédérales.",
    skills: [
      "Grands groupes",
      "Compétitions",
      "Sauts de démonstration",
      "Encadrement débutants",
    ],
  },
  {
    name: "Brevet BPA",
    jumps: "500+ sauts + Brevet C",
    description:
      "Brevet de Parachutiste Autonome. Le plus haut niveau de brevet fédéral. Il atteste d'une maîtrise complète du parachutisme.",
    skills: [
      "Autonomie complète",
      "Toutes disciplines",
      "Conditions météo variées",
      "Responsabilité accrue",
    ],
  },
];

export const disciplines = [
  {
    name: "Précision d'Atterrissage (B1)",
    code: "B1",
    description:
      "Discipline historique du parachutisme. L'objectif est d'atterrir le plus près possible d'une cible au sol. Précision et maîtrise de la voile sont essentielles.",
  },
  {
    name: "Vol Relatif (B2)",
    code: "B2",
    description:
      "Discipline reine du parachutisme. Les parachutistes réalisent des figures en groupe en chute libre. Travail d'équipe et coordination sont les maîtres mots.",
  },
  {
    name: "Voile Contact (B3)",
    code: "B3",
    description:
      "Les parachutistes réalisent des figures en s'accrochant les uns aux autres sous voile ouverte. Une discipline spectaculaire qui demande beaucoup de précision.",
  },
  {
    name: "Freefly (B4)",
    code: "B4",
    description:
      "Chute libre dans toutes les positions : tête en haut, tête en bas, assis. Une discipline artistique et spectaculaire en constante évolution.",
  },
  {
    name: "Pilotage de voile (B5)",
    code: "B5",
    description:
      "Discipline de vitesse et de précision sous voile. Les parachutistes enchaînent des manœuvres spectaculaires à grande vitesse près du sol.",
  },
  {
    name: "Wingsuit",
    code: "WS",
    description:
      "Vol en combinaison ailée. Le parachutiste vole comme un oiseau grâce à une combinaison spéciale qui transforme son corps en aile. Accessible après 200 sauts minimum.",
  },
];

export const infrastructure = [
  {
    title: "Le Club House",
    description:
      "Notre club house vous accueille dans une ambiance conviviale. Espace détente, bar, terrasse avec vue sur la piste et la zone de posé. C'est le cœur de la vie du club où parachutistes et visiteurs se retrouvent.",
    icon: "Home",
  },
  {
    title: "Le Pilatus PC-6 Porter",
    description:
      "Notre avion, le mythique Pilatus PC-6 Porter, est l'avion de référence pour le parachutisme. Il peut emmener jusqu'à 10 parachutistes à 4000 mètres en seulement 12 minutes.",
    icon: "Plane",
  },
  {
    title: "Le Matériel",
    description:
      "Matériel moderne et régulièrement contrôlé. Parachutes tandem Sigma, parachutes école Navigator, harnais, altimètres, casques et combinaisons sont à disposition.",
    icon: "Wrench",
  },
  {
    title: "Espace Camping",
    description:
      "Un espace camping est disponible sur le terrain pour les parachutistes souhaitant passer le week-end ou la semaine. Douches et sanitaires à disposition.",
    icon: "Tent",
  },
];

export const nearbyActivities = [
  {
    title: "Aéroclub du Bugey",
    description:
      "Découvrez le pilotage d'avion léger avec l'aéroclub situé sur le même aérodrome.",
  },
  {
    title: "Centre de Vol à Voile",
    description:
      "Planeurs et vol à voile sur l'aérodrome d'Ambérieu. Baptêmes et formation disponibles.",
  },
  {
    title: "Ailes Anciennes",
    description:
      "Collection d'avions historiques à découvrir sur l'aérodrome. Visites et événements réguliers.",
  },
];

export const contactInfo = {
  name: "Lyon Parachutisme - EPLC",
  fullName: "École de Parachutisme de Lyon Corbas",
  address: "Aérodrome d'Ambérieu-en-Bugey",
  city: "01500 Ambérieu-en-Bugey",
  phone: "06 82 55 14 76",
  email: "contact@parachutisme-lyon.fr",
  instagram: "https://www.instagram.com/lyonparachutisme/",
  facebook: "https://www.facebook.com/lyonparachutisme/",
  directions: {
    car: "Depuis Lyon, prendre l'A42 direction Genève, sortie Ambérieu-en-Bugey. Suivre la direction de l'aérodrome. Environ 45 minutes depuis Lyon.",
    transport:
      "Train TER Lyon Part-Dieu → Ambérieu-en-Bugey (environ 35 min). L'aérodrome est situé à quelques kilomètres de la gare.",
  },
};
