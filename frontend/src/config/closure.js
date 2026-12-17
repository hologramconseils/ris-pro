// Fermeture définitive du service RIS Pro : les ventes sont arrêtées.
// Le webhook Stripe reste actif pour les paiements déjà initiés.
export const SALES_CLOSED = true
export const CLOSURE_DATE_LABEL = '31 décembre 2026'
export const CLOSURE_MESSAGE = `RIS Pro fermera définitivement le ${CLOSURE_DATE_LABEL}. La vente de nouvelles analyses est arrêtée. Pensez à télécharger vos bilans avant cette date : toutes les données seront supprimées à la fermeture.`
