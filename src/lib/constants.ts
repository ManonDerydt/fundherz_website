export const CALENDLY_URL = 'https://calendly.com/contact-fundherz/30min';
export const CALENDLY_SHORT_URL = 'https://calendly.com/contact-fundherz/15min';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/fundherz';

export const STATS = [
  { value: 50, suffix: 'M+', label: 'Euros leves' },
  { value: 200, suffix: '+', label: 'Entreprises accompagnees' },
  { value: 96, suffix: '%', label: 'Taux de succes' },
  { value: 3, suffix: ' ans', label: "D'experience" },
];

export const QUARTERLY_DATA = [
  { name: 'T1 2024', value: 3.2, label: '3,2M' },
  { name: 'T2 2024', value: 4.8, label: '4,8M' },
  { name: 'T3 2024', value: 5.1, label: '5,1M' },
  { name: 'T4 2024', value: 7.3, label: '7,3M' },
  { name: 'T1 2025', value: 6.9, label: '6,9M' },
  { name: 'T2 2025', value: 8.4, label: '8,4M' },
  { name: 'T3 2025', value: 9.2, label: '9,2M' },
  { name: 'T4 2025', value: 11.5, label: '11,5M' },
];

export const FUNDING_TYPE_DATA = [
  { name: 'Dilutif', value: 55, fill: '#7bf2ff' },
  { name: 'Non-Dilutif', value: 30, fill: '#7bf2ff' },
  { name: 'Mixte', value: 15, fill: '#7bf2ff' },
];

export const TESTIMONIALS = [
  {
    quote: "Fundherz a structure notre levee de A a Z. En 3 mois, on avait boucle 1,2 million. Leur reseau d'investisseurs a fait toute la difference.",
    author: 'Sophie M.',
    role: 'CEO',
    company: 'SaaS B2B',
    amount: '1,2M',
    duration: '3 mois',
  },
  {
    quote: "On pensait que le non-dilutif etait inaccessible. Fundherz nous a obtenu 800K en subventions et prets d'honneur sans toucher a notre capital.",
    author: 'Thomas R.',
    role: 'Co-fondateur',
    company: 'DeepTech',
    amount: '800K',
    duration: '4 mois',
  },
  {
    quote: "Le modele au succes nous a rassures. Pas de frais fixes, pas de risque. Et le resultat a depasse nos attentes : 2,5M leves en financement mixte.",
    author: 'Amira K.',
    role: 'CEO',
    company: 'HealthTech',
    amount: '2,5M',
    duration: '5 mois',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Quel est le montant minimum pour travailler avec Fundherz ?',
    answer:
      'Nous accompagnons les startups avec un objectif de levee a partir de 500 000 euros. Ce seuil nous permet de mobiliser notre reseau de maniere efficace et de vous offrir un accompagnement personnalise de qualite.',
  },
  {
    question: 'Comment fonctionne votre modele de remuneration ?',
    answer:
      'Notre rémunération, comprise entre 3 % et 6 % des fonds levés, est conditionnée au succès de votre opération. Un acompte initial de 5 000 € est requis. Ce modèle garantit un alignement total de nos intérêts avec les vôtres.',
  },
  {
    question: 'Combien de temps dure une levee de fonds en moyenne ?',
    answer:
      "En moyenne, nos clients bouclent leur financement en 6 mois. Ce delai varie selon la complexite du dossier, le type de financement et le montant vise. Notre objectif est de garantir un minimum de financement en trois mois.",
  },
  {
    question: 'Quels types de financement proposez-vous ?',
    answer:
      'Nous couvrons trois axes : le financement dilutif (Business Angels, VC, Seed/Serie A), le non-dilutif (subventions, prets d\'honneur, aides a l\'innovation), et le financement mixte qui combine les deux pour optimiser votre dilution.',
  },
  {
    question: 'A quel stade de maturite dois-je etre pour lever des fonds ?',
    answer:
      "Nous travaillons principalement avec des startups en phase seed et pre-seed, generalement avec moins de 15 employes. L'essentiel est d'avoir un produit ou un prototype solide et une vision claire de votre marche.",
  },
  {
    question: "Qu'est-ce qui vous differencie des autres leveurs de fonds ?",
    answer:
      "Notre approche combine expertise multi-financement (dilutif + non-dilutif), un reseau de plus de 500 investisseurs qualifies ainsi qu'un réseau de financeurs non dilutifs. Nous structurons votre dossier, preparons votre pitch et vous accompagnons jusqu'au closing.",
  },
];

export const PROCESS_STEPS = [
  {
    icon: 'Search',
    title: 'Diagnostic',
    description: 'Analyse de votre projet, marche et besoins de financement',
  },
  {
    icon: 'Target',
    title: 'Strategie',
    description: 'Elaboration du plan de financement optimal et preparation du dossier',
  },
  {
    icon: 'Rocket',
    title: 'Execution',
    description: 'Mise en relation avec investisseurs et montage complet du dossier',
  },
  {
    icon: 'CheckCircle2',
    title: 'Closing',
    description: 'Negociation finale et securisation du financement',
  },
];

export const formatEUR = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
};

