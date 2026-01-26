# AI MAILER 🚀

Une application Next.js premium pour l'envoi d'emails ultra-personnalisés assistés par IA.

## Fonctionnalités

- ✨ **Design Premium** : Interface moderne avec mode sombre automatique et animations fluides.
- 📁 **Import JSON** : Importez vos listes de contacts en un clic.
- 🌍 **Détection de Langue** : Adaptation automatique (Français pour Bénin/France, Anglais sinon).
- 🧠 **Génération GPT-4o-mini** : Rédaction d'emails B2B percutants basés sur vos consignes.
- 📧 **Envoi via Resend** : Intégration fiable pour vos campagnes d'outreach.
- 👁️ **Aperçu & Édition** : Vérifiez et modifiez les mails générés avant l'envoi.
- 🎨 **Mode Clair/Sombre** : Thème adaptatif avec support du mode système.
- 📄 **Pagination** : Affichage par lot de 25 contacts pour une meilleure performance.
- 🚀 **Envoi Groupé** : Envoyez tous vos emails prêts en un clic.
- 📊 **Tracking Resend** : Suivi des statuts de livraison (envoyé, délivré, rebond).

## Contrôles Disponibles

### Génération
- **Tout Générer** : Génère tous les emails en attente
- **Arrêter** : Stoppe la génération en cours
- **Régénérer** : Relance la génération pour tous les emails
- **Supprimer tout** : Réinitialise tous les emails générés (sauf envoyés)

### Envoi
- **Tout Envoyer** : Envoie tous les emails prêts
- **Envoi individuel** : Bouton d'envoi par contact

## Installation

1. Clonez le dépôt
2. Installez les dépendances : `npm install`
3. Lancez le serveur de développement : `npm run dev`

## Format JSON attendu

```json
[
  {
    "Email": "contact@example.com",
    "First name": "Prénom",
    "Last name": "Nom",
    "Job title": "Poste",
    "Location": "Pays"
  }
]
```

## Configuration

Vous aurez besoin de :
- Une clé API **OpenAI**
- Une clé API **Resend**
- Un domaine ou email vérifié sur Resend pour l'expédition

## Statuts de Livraison

L'application stocke l'ID de chaque email envoyé via Resend. Vous pouvez suivre les statuts :
- **Envoyé** : Email transmis à Resend
- **Délivré** : Email reçu par le destinataire (nécessite webhooks Resend)
- **Rebond** : Email rejeté (nécessite webhooks Resend)

> **Note** : Pour activer le tracking automatique des statuts "Délivré" et "Rebond", vous devez configurer les webhooks Resend dans votre compte. L'application stocke déjà les `emailId` nécessaires pour ce suivi.

---
Développé avec ❤️ pour une efficacité maximale.
