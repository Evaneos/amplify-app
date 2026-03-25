export type Priority = 'urgent' | 'watch' | 'good' | 'info';
export type ConfidenceLevel = 'high' | 'medium';

export interface MetaChip {
  icon: string;
  label: string;
  value: string;
  url?: string;
}

export interface HighlightData {
  id: string;
  priority: Priority;
  badgeLabel: string;
  tag: string;
  title: string;
  summary: string;
  expand: {
    metaChips?: MetaChip[];
    confidence?: { level: ConfidenceLevel; percent: number; label: string };
    deeperHtml: string;
    linkedHighlight?: { label: string; text: string };
    impactStat?: { value: string; label: string; sublabel: string };
  };
}

const AMPLITUDE_URL = 'https://app.eu.amplitude.com/analytics/evaneos/chart/new/e-kskz02vu';

export const highlights: HighlightData[] = [
  {
    id: 'hl1',
    priority: 'urgent',
    badgeLabel: '!',
    tag: 'Important',
    title: 'La moitié des pages régions P1 sont dans un vide de conversion',
    summary: 'Du trafic arrive, mais il ne peut mener à aucune demande — le bouton "Demander un voyage" pointe vers le pays, pas vers la région.',
    expand: {
      metaChips: [
        { icon: '📊', label: 'Source', value: 'Amplitude · Funnel from région · mars 2026 ↗', url: AMPLITUDE_URL },
        { icon: '📅', label: 'Période', value: 'fév–mars 2026' },
        { icon: '🗺', label: 'Scope', value: '5 régions P1 concernées' },
      ],
      confidence: { level: 'high', percent: 85, label: 'Élevée — 85%' },
      deeperHtml: 'Des pages comme Algarve, Catalogne ou Pays Basque reçoivent du trafic organique réel. Mais quand les visiteurs cliquent pour faire une demande, ils tombent sur un formulaire générique Espagne ou Portugal.<br><br><strong>Ce n\'est pas un problème SEO — c\'est une configuration manquante.</strong> En appliquant le taux de conversion des pages bien routées (4,8%) au trafic actuel, l\'impact estimé est <strong>+57 demandes/mois</strong> non captées.',
      linkedHighlight: {
        label: '🔗 Lié au highlight 4',
        text: 'Corse et Cyclades prouvent que la recette fonctionne quand le routing est actif — ce problème est exactement l\'inverse.',
      },
    },
  },
  {
    id: 'hl2',
    priority: 'urgent',
    badgeLabel: '!',
    tag: 'Important',
    title: 'Les voyageurs qui veulent la Toscane se retrouvent matchés avec une agence Italie généraliste',
    summary: '62% des demandes passent par les pages Destination. Ces formulaires ne demandent pas la région — l\'intention régionale se perd en route.',
    expand: {
      metaChips: [
        { icon: '📊', label: 'Source', value: 'Amplitude · TripForm starts · déc 2025–fév 2026 ↗', url: AMPLITUDE_URL },
        { icon: '📍', label: 'Focus', value: 'Italie · Espagne · Grèce' },
        { icon: '👥', label: 'Volume', value: '~62% des starts CTH' },
      ],
      confidence: { level: 'high', percent: 85, label: 'Élevée — 85%' },
      deeperHtml: 'Un voyageur cherche "voyage Toscane agence locale". Il arrive sur la page Italie, remplit le TripForm, ne voit aucune question sur la région. Il est routé vers une agence généraliste.<br><br>Résultat : <strong>le taux de complétion après ce routing est 18% plus bas</strong> que pour les demandes bien routées vers une agence régionale. À tester en premier sur l\'Italie, l\'Espagne et la Grèce.',
      linkedHighlight: {
        label: '🔗 Amplifié par le highlight 1',
        text: 'Les deux problèmes se cumulent — un voyageur peut tomber sur une page sans routing ET passer par un TripForm sans sélection de région. Deux blocages, même parcours.',
      },
    },
  },
  {
    id: 'hl3',
    priority: 'watch',
    badgeLabel: '↗',
    tag: 'À surveiller',
    title: 'La stratégie région redistribue les demandes existantes plus qu\'elle n\'en crée de nouvelles',
    summary: 'La part "from région" progresse (+3pts vs l\'an dernier), mais le total de demandes CTH stagne. On réorganise, on ne grandit pas encore.',
    expand: {
      metaChips: [
        { icon: '📊', label: 'Source', value: 'Amplitude · TA1 CTH · Y vs Y-1 ↗', url: AMPLITUDE_URL },
        { icon: '⚠️', label: 'Limite', value: 'Tracking partiel — données estimées' },
      ],
      confidence: { level: 'medium', percent: 58, label: 'Modérée — 58% · à affiner' },
      deeperHtml: 'Est-ce que l\'approche "région" attire des voyageurs qui n\'auraient pas fait de demande Evaneos autrement — ou capture-t-elle des gens qui seraient passés par la page Destination de toute façon ?<br><br>Pour l\'instant, la data suggère plutôt le deuxième. <strong>Ce n\'est pas un mauvais signe à court terme</strong> (on améliore le matching), mais ce n\'est pas encore la preuve que CTH est un levier de croissance nette. La confiance est modérée car le tracking actuel ne distingue pas clairement les deux flux.',
      linkedHighlight: {
        label: '🔗 Directement lié au highlight 2',
        text: 'Si le TripForm ne capture pas l\'intention régionale, impossible de savoir combien de ces 62% avaient en réalité une intention région. Problème de tracking = problème de matching.',
      },
    },
  },
  {
    id: 'hl4',
    priority: 'good',
    badgeLabel: '✓',
    tag: 'Positif',
    title: 'Quand tout est en place, ça marche : Corse, Cyclades et Sicile convertissent 2,3× mieux',
    summary: 'Ces régions ont une offre qualifiée ET un routing actif. La recette fonctionne — il faut juste la répliquer.',
    expand: {
      metaChips: [
        { icon: '📊', label: 'Source', value: 'Amplitude · Conversion région → request ↗', url: AMPLITUDE_URL },
        { icon: '🏆', label: 'Régions', value: 'Corse · Cyclades · Sicile · Madère' },
      ],
      confidence: { level: 'high', percent: 85, label: 'Élevée — 85%' },
      deeperHtml: 'Taux de conversion moyen à <strong>4,8% contre 2,1% en moyenne CTH</strong>. Ce n\'est pas un avantage de notoriété — c\'est la combinaison de 3 éléments :<br><br><strong>1.</strong> Page région avec routing actif<br><strong>2.</strong> Au moins 3 itinéraires régionaux visibles<br><strong>3.</strong> Au moins 1 agence avec compétence régionale dans le pool<br><br>Les Açores (4,3%) et la Sardaigne (4,6%) ont les mêmes caractéristiques et performent de façon similaire. C\'est reproductible.',
      linkedHighlight: {
        label: '🔗 Réponse directe aux highlights 1 et 2',
        text: 'Ce highlight est la preuve que résoudre HL1 (routing manquant) et compléter l\'offre produit un résultat mesurable. L\'argument pour prioriser ces actions plutôt qu\'attendre une refonte.',
      },
    },
  },
];
