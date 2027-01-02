/* Configuration d'Architmind CI.
   Ces valeurs Firebase sont publiques par nature : la sécurité des données
   repose sur les règles Firestore (fichier firestore.rules), pas sur ces clés.
   Ne mettez JAMAIS ici de clé secrète (CinetPay, Brevo, compte de service Firebase). */
window.ARCHITMIND_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDSLPtkkKHg5h6SQToNQMDhBGJSaBBkATI",
    authDomain: "architmind-74294.firebaseapp.com",
    projectId: "architmind-74294",
    storageBucket: "architmind-74294.firebasestorage.app",
    messagingSenderId: "116282524581",
    appId: "1:116282524581:web:86cb4bc35924bdebbbde4c"
  },

  // Comptes administrateurs : accès à toutes les fonctionnalités, sans abonnement.
  // Ce sont les empreintes SHA-256 des adresses e-mail (en minuscules), pour ne pas
  // publier les adresses. L'accès s'active quand l'adresse est confirmée par e-mail.
  admins: [
    "c50349cea005a4034076c7032ef5003757100ac764227bce7db80104227cde25",
    "d7c8c4615a2e44e72fd1d15ce452f0f14360444b6ee84c9b6ea3fd77d44f72dd"
  ],

  // Adresse du serveur de paiement (Vercel), sans barre finale.
  // Exemple : "https://architmind-paiement.vercel.app"
  // Tant qu'elle est vide, les boutons des Tarifs annoncent « paiement bientôt disponible ».
  paiementUrl: "https://architmind-paiement.cheickcamra24ht.workers.dev",

  // Agent architecte : IA gratuite de Cloudflare. false : caché, le site marche comme avant.
  architecte: true,

  // Statistiques de visite (Cloudflare Web Analytics, sans cookie) : jeton de 32 caractères donné par Cloudflare.
  // Ce jeton est public, ce n'est pas un secret. Tant qu'il est vide, aucune statistique n'est recueillie.
  // Après l'avoir renseigné, le site doit être reconstruit (les règles de sécurité de la page en dépendent).
  statsToken: ""
};
