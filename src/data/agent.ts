export const suggestedChips = [
  {
    label: 'Pourquoi la conversion baisse ?',
    question: 'Pourquoi la conversion a baissé malgré plus de trafic sur les pages régions ?',
  },
  {
    label: 'Quelles régions prioriser ?',
    question: 'Quelles régions P1 dois-je prioriser en premier pour avoir le plus d\'impact rapidement ?',
  },
  {
    label: "C'est quoi le routing ?",
    question: "Explique-moi simplement ce qu'est le routing région et pourquoi c'est bloquant",
  },
  {
    label: 'Pourquoi Corse & Cyclades marchent ?',
    question: "Comment la Corse et les Cyclades arrivent à 4,8% de conversion — qu'est-ce qu'elles ont de différent ?",
  },
];

const responses: Record<string, string> = {
  default:
    "Je cherche dans les données Amplitude et le contexte Notion… Sur la base du mapping offre actuel, voici ce que je peux vous dire :",
  routing:
    'Sur les régions P1 sans routing actif, on identifie principalement : <strong>Algarve, Catalogne, Pays Basque, Toscane, Îles Sporades</strong>. Ces 5 régions cumulent environ 1 200 sessions/mois. En appliquant le taux de conversion des régions bien routées (4,8%), l\'estimation est de <strong>+57 demandes/mois supplémentaires</strong> — sans aucun travail SEO ou offre. C\'est le levier le plus immédiat disponible.',
  tripform:
    'L\'ajout d\'une sélection de région dans le TripForm est techniquement contraint : chaque région doit être rattachée à une destination parente existante. Pour l\'Italie uniquement (Toscane, Sicile, Sardaigne, Ombrie), l\'effort est estimé à <strong>3–5 jours de développement</strong>. L\'impact attendu : réduire le mismatch routing de 18%, ce qui représente environ <strong>+8% de complétion post-demande</strong> sur les voyageurs à intention régionale.',
  kpi: 'Pour mesurer l\'additivité, le KPI le plus propre serait : <strong>volume de TA1 CTH de nouveaux utilisateurs "from région"</strong> — en excluant les utilisateurs qui avaient déjà visité une page Destination CTH dans les 30 jours précédents. Si ce segment croît, la stratégie région attire genuinement de nouveaux voyageurs. Si seul le total "from région" croît, c\'est de la redistribution.',
  corsecyclades:
    'Corse et Cyclades partagent 3 caractéristiques absentes dans les régions qui ne convertissent pas : <strong>(1) routing actif configuré</strong> depuis la page région directement, <strong>(2) ≥3 itinéraires régionaux</strong> visibles sur la page, <strong>(3) ≥1 agence avec compétence régionale explicite</strong> dans le pool de routing. La combinaison de ces trois éléments crée un parcours complet. La Sardaigne et les Açores ont les mêmes caractéristiques et performent de façon similaire (4,6% et 4,3%).',
  baisse:
    'La baisse de conversion (-0,4pts) malgré plus de trafic (+22%) s\'explique principalement par un <strong>effet de composition</strong> : le trafic additionnel vient en majorité de nouvelles pages régions (Algarve, Catalogne…) qui n\'ont pas de routing actif. Ces pages génèrent du trafic mais zéro conversion, ce qui dilue la moyenne globale. Les régions déjà bien configurées maintiennent ou améliorent leur conversion.',
  prioriser:
    'En croisant trafic SEO, routing absent et offre existante, les 3 régions à traiter en priorité sont : <strong>1. Algarve</strong> (fort trafic P1, offre partielle, juste le routing manque) · <strong>2. Toscane</strong> (trafic très fort, routing partiel, 3 itis disponibles) · <strong>3. Catalogne</strong> (trafic P2 mais croissant, offre à renforcer + routing). Ces 3 régions seules représentent ~65% du potentiel non capté estimé.',
};

export function getResponse(q: string): string {
  const lower = q.toLowerCase();
  if (lower.includes('routing') || lower.includes('pages p1') || lower.includes('demandes supplémentaires'))
    return responses.routing;
  if (lower.includes('tripform') || lower.includes('région dans le') || lower.includes('italie uniquement'))
    return responses.tripform;
  if (lower.includes('kpi') || lower.includes('additiv') || lower.includes('valeur nette') || lower.includes('redistribution'))
    return responses.kpi;
  if (lower.includes('corse') || lower.includes('cyclades') || lower.includes('différent') || lower.includes('marchent'))
    return responses.corsecyclades;
  if (lower.includes('baisse') || (lower.includes('conversion') && lower.includes('malgré')))
    return responses.baisse;
  if (lower.includes('prioriser') || lower.includes('priorité') || lower.includes('impact rapidement'))
    return responses.prioriser;
  return responses.default + " La question porte sur un aspect que je cherche à préciser — pourriez-vous reformuler ou cliquer sur l'un des points du rapport pour plus de contexte ?";
}
