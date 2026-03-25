import type { HighlightData } from './highlights';

export const reflections: HighlightData[] = [
  {
    id: 'r1',
    priority: 'urgent',
    badgeLabel: 'P1',
    tag: 'Priorité 1',
    title: 'Ouvrir le routing sur les pages P1 non configurées',
    summary: 'Estimation : +40 à +60 demandes/mois sans aucun travail SEO ni nouvelle offre.',
    expand: {
      impactStat: {
        value: '+57',
        label: 'demandes/mois estimées non captées',
        sublabel: 'en ouvrant le routing sur les 5 pages P1 concernées',
      },
      deeperHtml: 'Les pages Algarve, Catalogne, Pays Basque, Toscane et Sporades cumulent ~1 200 sessions/mois sans aucune conversion possible. En appliquant le taux des régions bien routées (4,8%), ce gain est atteignable sans changer une ligne de contenu ni lancer un seul chantier SEO.',
    },
  },
  {
    id: 'r2',
    priority: 'watch',
    badgeLabel: 'P2',
    tag: 'Priorité 2',
    title: 'Ajouter la région dans le TripForm — commencer par l\'Italie',
    summary: 'Résoudrait le mismatch agence/voyageur pour 18% des cas. Effort tech à évaluer avant de décider du périmètre.',
    expand: {
      impactStat: {
        value: '+8%',
        label: 'de complétion post-demande estimée',
        sublabel: 'sur les voyageurs à intention régionale · Italie en premier',
      },
      deeperHtml: 'Techniquement contraint (la région doit être rattachée à une destination parente). Pour l\'Italie uniquement : effort estimé à 3–5 jours de développement. À tester avant de généraliser à l\'Espagne et la Grèce.',
    },
  },
  {
    id: 'r3',
    priority: 'info',
    badgeLabel: 'P3',
    tag: 'Priorité 3',
    title: 'Définir comment on mesure que CTH crée de la valeur nette',
    summary: 'Sans ce KPI, impossible de savoir si la stratégie région fonctionne ou si elle redistribue l\'existant.',
    expand: {
      impactStat: {
        value: '+3pts',
        label: 'de part "from région" vs Y-1',
        sublabel: 'mais total TA1 CTH stagne — redistribution ou croissance nette ?',
      },
      deeperHtml: 'Le KPI le plus propre : volume de TA1 de nouveaux utilisateurs "from région" — en excluant ceux qui avaient visité une page Destination CTH dans les 30 jours précédents. Ce KPI n\'existe pas encore dans Amplitude. C\'est une décision de tracking à prendre avant le prochain sprint de mesure.',
    },
  },
];
