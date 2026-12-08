<div align="center">

<h1>AI MAILER</h1>

[![Next.js](https://img.shields.io/badge/Next.js-16.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?style=for-the-badge&logo=openai&logoColor=white)](https://platform.openai.com/)
[![Resend](https://img.shields.io/badge/Delivery-Resend_SDK-000000?style=for-the-badge&logo=resend&logoColor=white)](https://resend.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Author](https://img.shields.io/badge/Author-Firinze_Gbenito_Dossou-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Firinze)

<br />

### Application de prospection email B2B personnalisée par IA et envoyée via Resend

**Importez une liste de contacts JSON, rédigez une consigne de campagne, générez des emails adaptés à la langue et au poste de chaque destinataire avec GPT-4o-mini, relisez puis expédiez via Resend.**

<br />

<p align="center">
  <strong>Documentation Principale</strong> &nbsp;|&nbsp; <a href="./ANTI-SPAM-GUIDE.md">Guide Anti-Spam &amp; Délivrabilité (ANTI-SPAM-GUIDE.md)</a> &nbsp;|&nbsp; <a href="./contacts-sample.json">Exemple JSON (contacts-sample.json)</a>
</p>

</div>

---

## Table des matières

1. [Présentation](#1-présentation)
2. [Fonctionnalités principales](#2-fonctionnalités-principales)
3. [Flux de fonctionnement](#3-flux-de-fonctionnement)
4. [Format JSON des contacts](#4-format-json-des-contacts)
5. [Endpoints API internes](#5-endpoints-api-internes)
6. [Statuts et suivi de livraison](#6-statuts-et-suivi-de-livraison)
7. [Installation et démarrage rapide](#7-installation-et-démarrage-rapide)
8. [Bonnes pratiques de sécurité](#8-bonnes-pratiques-de-sécurité)
9. [Arborescence du projet](#9-arborescence-du-projet)
10. [Auteur](#10-auteur)

---

## 1. Présentation

**AI Mailer** est une application Next.js 16 conçue pour automatiser la rédaction et l'envoi d'emails de prospection B2B sans sacrifier la personnalisation ni la délivrabilité.

Contrairement aux outils d'envoi génériques basés sur de simples variables `{{prenom}}`, chaque email est rédigé individuellement par **OpenAI (`gpt-4o-mini`)** à partir du poste, de la localisation, du prénom et de votre consigne de campagne, tout en respectant des règles anti-spam intégrées au prompt système. L'envoi est assuré par **Resend**.

---

## 2. Fonctionnalités principales

- **Configuration simple sans base de données** : Saisie des clés OpenAI, Resend, nom d'affichage et adresse d'envoi stockés localement dans le navigateur (`localStorage`, clé `mailer-config`).
- **Import JSON par glisser-déposer** : Chargement d'un fichier `.json` (tableau ou objet unique) avec fichier d'exemple prêt à l'emploi ([contacts-sample.json](./contacts-sample.json)).
- **Détection automatique de la langue** : Passage automatique en français (`fr`) lorsque `Location` correspond à `Benin` ou `France` (`/benin|france/i`), et en anglais (`en`) dans les autres cas.
- **Rédaction IA structurée (`gpt-4o-mini`)** : Génération au format JSON strict (`subject` + `body`) avec contraintes anti-spam (sujet limité à 50 caractères, pas d'emojis dans le sujet, vocabulaire naturel sans mots déclencheurs de spam).
- **Aperçu et édition avant envoi** : Chaque ligne du tableau peut être dépliée pour relire et modifier manuellement l'objet et le corps du mail avant expédition.
- **Contrôles de campagne complets** :
  - **Tout Générer** / **Arrêter** : Génération séquentielle avec interruption propre à la demande.
  - **Régénérer** : Relance la génération sur les contacts non encore envoyés.
  - **Supprimer tout** : Réinitialise les brouillons générés tout en préservant les contacts déjà `sent` ou `delivered`.
  - **Tout Envoyer** : Envoi en lot des emails au statut `ready` avec un délai de 500 ms entre chaque requête.
  - **Envoi individuel** : Bouton d'expédition ligne par ligne.
- **Tableau paginé et thème adaptatif** : Pagination par lots de 25 contacts et bascule Clair / Sombre / Système (`localStorage`, clé `ai-mailer-theme`).

---

## 3. Flux de fonctionnement

```mermaid
flowchart LR
  A["1. Configuration API<br/>(OpenAI + Resend + Expéditeur)"] --> B["2. Import Contacts JSON<br/>(Détection langue FR/EN)"]
  B --> C["3. Consigne de rédaction<br/>(Prompt campagne)"]
  C --> D["4. Génération GPT-4o-mini<br/>(POST /api/generate)"]
  D --> E["5. Relecture et édition<br/>(Tableau paginé 25/page)"]
  E --> F["6. Envoi Resend<br/>(POST /api/send + emailId)"]
```

---

## 4. Format JSON des contacts

L'importateur ([src/components/file-uploader.tsx](./src/components/file-uploader.tsx)) accepte les clés standardisées de exports CRM ou leurs équivalents en camelCase (`email`, `firstName`, `lastName`, `jobTitle`):

```json
[
  {
    "Email": "fadel@example.bj",
    "First name": "Fadel",
    "Last name": "Adjou",
    "Job title": "Directeur Innovation",
    "Location": "Benin"
  },
  {
    "Email": "alice@example.fr",
    "First name": "Alice",
    "Last name": "Dubois",
    "Job title": "Product Designer",
    "Location": "France"
  },
  {
    "Email": "john@example.com",
    "First name": "John",
    "Last name": "Smith",
    "Job title": "Data Scientist",
    "Location": "USA"
  }
]
```

| Champ | Clés acceptées | Usage |
| :--- | :--- | :--- |
| **Email** | `Email` ou `email` | Adresse du destinataire |
| **Prénom** | `First name` ou `firstName` | Salutation et personnalisation |
| **Nom** | `Last name` ou `lastName` | Affichage et contexte |
| **Poste** | `Job title` ou `jobTitle` | Personnalisation de l'accroche B2B |
| **Pays / Lieu** | `Location` | Détection de langue (`Benin` / `France` -> `fr`, sinon `en`) |

---

## 5. Endpoints API internes

L'application expose deux routes serveur Next.js App Router :

### `POST /api/generate`
Appelle OpenAI (`gpt-4o-mini`, `temperature: 0.7`, `response_format: { type: "json_object" }`) pour produire l'objet et le corps de l'email.

- **Corps de requête attendu** : `{ contact, prompt, apiKey }`
- **Réponse JSON** : `{ "subject": "...", "body": "..." }`

### `POST /api/send`
Envoie l'email via le SDK Resend en convertissant les sauts de ligne (`\n`) en balises `<br>`.

- **Corps de requête attendu** : `{ email, firstName, subject, body, config, apiKey }`
- **Réponse JSON** : `{ "success": true, "emailId": "..." }`

---

## 6. Statuts et suivi de livraison

Le modèle [Contact](./src/types/index.ts) gère les états suivants :

| Statut | Libellé UI | Signification |
| :--- | :--- | :--- |
| `idle` | En attente | Contact importé, aucun brouillon généré |
| `generating` | Rédaction... | Requête en cours vers `/api/generate` |
| `ready` | Prêt | Objet et corps générés, prêts à être relus ou envoyés |
| `sending` | Envoi... | Requête en cours vers `/api/send` |
| `sent` | Envoyé | Email accepté par Resend, `emailId` enregistré |
| `delivered` | Délivré | Livraison confirmée (nécessite un webhook Resend dédié) |
| `bounced` | Rebond | Email rejeté (nécessite un webhook Resend dédié) |
| `error` | Erreur | Échec de génération ou d'envoi (`errorDetail` renseigné) |

> [!NOTE]
> **À propos des webhooks Resend** : L'application enregistre déjà l'`emailId` retourné par Resend lors de l'envoi. Pour passer automatiquement les statuts de `sent` à `delivered` ou `bounced` en temps réel, ajoutez un endpoint webhook Resend et une persistance côté serveur.

---

## 7. Installation et démarrage rapide

### Prérequis
- **Node.js** 20+
- Une **clé API OpenAI** (`sk-...`)
- Une **clé API Resend** (`re_...`) et un **domaine vérifié sur Resend** (consultez [ANTI-SPAM-GUIDE.md](./ANTI-SPAM-GUIDE.md))

### Lancement local

```bash
# 1. Cloner le dépôt
git clone https://github.com/Firinze/ai-mailer.git
cd ai-mailer

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement
npm run dev
```

Ouvrez `http://localhost:3000` dans votre navigateur.

### Scripts disponibles

| Script | Commande | Description |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Démarre le serveur Next.js en développement |
| `build` | `npm run build` | Compile l'application pour la production |
| `start` | `npm run start` | Lance le serveur de production Next.js |
| `lint` | `npm run lint` | Exécute ESLint sur le code source |

---

## 8. Bonnes pratiques de sécurité

- **Usage local / personnel par défaut** : Les clés API OpenAI et Resend saisies dans l'interface sont stockées dans `localStorage` et transmises aux routes Next.js à chaque requête. Ce fonctionnement convient parfaitement à un poste personnel en local.
- **Déploiement multi-utilisateurs ou public** : Avant d'exposer l'application publiquement, ajoutez une authentification utilisateur et déplacez les clés API vers des variables d'environnement côté serveur (`process.env.OPENAI_API_KEY`, `process.env.RESEND_API_KEY`).
- **Délivrabilité** : N'utilisez pas `@resend.dev` en production. Vérifiez votre propre domaine (SPF, DKIM, DMARC) en suivant [ANTI-SPAM-GUIDE.md](./ANTI-SPAM-GUIDE.md).

---

## 9. Arborescence du projet

```text
ai-mailer/
|-- src/
|   |-- app/
|   |   |-- api/
|   |   |   |-- generate/route.ts       # Route API de génération IA (OpenAI gpt-4o-mini)
|   |   |   -- send/route.ts           # Route API d'envoi (Resend)
|   |   |-- globals.css
|   |   |-- layout.tsx                  # Polices Geist et ThemeProvider
|   |   -- page.tsx                    # Orchestration campagne, états et envois
|   |-- components/
|   |   |-- campaign-manager.tsx        # Saisie de la consigne de rédaction
|   |   |-- contact-table.tsx           # Tableau paginé, édition et actions par lot
|   |   |-- credentials-form.tsx        # Formulaire de configuration API et expéditeur
|   |   |-- file-uploader.tsx           # Import JSON et détection de langue
|   |   |-- theme-provider.tsx          # Gestion du thème Clair / Sombre / Système
|   |   -- theme-toggle.tsx            # Bouton de bascule du thème
|   -- types/
|       -- index.ts                    # Interfaces Contact et Credentials
|-- ANTI-SPAM-GUIDE.md                  # Guide complet de délivrabilité email
|-- contacts-sample.json                # Fichier d'exemple pour l'import
|-- next.config.ts
|-- package.json
-- tsconfig.json
```

---

## 10. Auteur

<div align="center">

### Conçu et développé par

**Firinze Gbenito Dossou**

[![GitHub](https://img.shields.io/badge/GitHub-Firinze-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Firinze)
[![Repository](https://img.shields.io/badge/Repository-ai--mailer-412991?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Firinze/ai-mailer)

</div>
