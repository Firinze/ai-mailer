# Guide Anti-Spam et Délivrabilité - AI Mailer

Ce guide rassemble les règles essentielles à appliquer avant et pendant vos campagnes avec AI Mailer pour éviter le dossier spam et préserver la réputation de votre domaine.

---

## 1. Authentification du domaine (Priorité critique)

Sans authentification DNS correcte, la grande majorité de vos emails sera filtrée ou placée en spam.

### Configuration obligatoire sur Resend

1. Ouvrez **Resend Dashboard -> Domains**.
2. Ajoutez votre domaine d'envoi (exemple : `votredomaine.com`).
3. Configurez les enregistrements DNS suivants chez votre registraire :

```dns
# SPF Record (TXT)
v=spf1 include:resend.com ~all

# DKIM Record (TXT)
[Valeur fournie par Resend, à copier exactement]

# DMARC Record (TXT)
v=DMARC1; p=none; rua=mailto:dmarc@votredomaine.com
```

4. Vérifiez dans Resend que tous les enregistrements sont validés.

> [!IMPORTANT]
> N'utilisez jamais une adresse `@resend.dev` pour une campagne de prospection en production. Expédiez toujours depuis votre propre domaine vérifié.

---

## 2. Adresse d'expédition

| À éviter | Recommandé |
| :--- | :--- |
| `noreply@votredomaine.com` | `prenom@votredomaine.com` |
| `contact@resend.dev` | `bonjour@votredomaine.com` ou `hello@votredomaine.com` |

Utilisez une boîte réelle que vous consultez afin de traiter rapidement les réponses et les demandes de désinscription.

---

## 3. Contenu et mots à éviter

### Mots et pratiques déclencheurs de filtres anti-spam
- Termes commerciaux agressifs : `gratuit`, `free`, `urgent`, `cliquez ici`, `offre limitée`, `garantie 100%`, `argent facile`, `félicitations`, `vous avez gagné`, `promotion exclusive`, `dernière chance`.
- Mise en forme agressive : mots entiers en MAJUSCULES, points d'exclamation multiples (`!!!!`), emojis dans l'objet.

### Bonnes pratiques de rédaction
- **Objet court** : 30 à 50 caractères maximum, informatif et sobre.
- **Personnalisation réelle** : Mentionnez le prénom, le poste ou le contexte géographique.
- **Ton professionnel** : Direct, respectueux et conversationnel.
- **Format simple** : Texte sobre sans HTML lourd ni images promotionnelles.

---

## 4. Structure recommandée d'un email B2B

```text
Bonjour [Prénom],

[Phrase d'accroche personnalisée mentionnant son poste ou son contexte]

[1 à 2 phrases expliquant la raison précise de votre prise de contact]

[Proposition de valeur claire et concrète, sans promesse exagérée]

[Appel à l'action simple, par exemple proposer un échange de 15 minutes]

Cordialement,
[Votre Nom]
[Votre Poste]
[Votre Email]
```

---

## 5. Liens et ratio texte / liens

- Limitez le nombre de liens à **1 ou 2 maximum** par message (idéalement aucun lien dans le tout premier email de prise de contact).
- Privilégiez au moins **80% de texte** pour **20% de liens** maximum.
- Évitez les raccourcisseurs d'URL (`bit.ly`, etc.) : utilisez uniquement des URL complètes et explicites.

---

## 6. Volume d'envoi et montée en charge (Warm-up)

Si votre domaine est récent, augmentez les volumes progressivement :

| Période | Volume conseillé | Objectif |
| :--- | :--- | :--- |
| **Jours 1 à 3** | 10 emails / jour | Envoyer à des contacts connus pour générer des ouvertures et réponses |
| **Jours 4 à 7** | 20 emails / jour | Vérifier l'absence de rebonds et la bonne réception en boîte principale |
| **Semaine 2** | 50 emails / jour | Stabiliser la réputation du domaine |
| **Semaine 3 et suivantes** | 100 à 200 emails / jour | Augmenter progressivement (+10% à +20% par semaine maximum) |

L'application intègre déjà un délai de **500 ms** entre chaque envoi lors de l'action **Tout Envoyer** pour éviter les pics de requêtes.

---

## 7. Hygiène de liste et réputation

Surveillez ces indicateurs dans le tableau de bord Resend :
- **Taux de livraison** : supérieur à `95%`.
- **Taux d'ouverture** : généralement entre `10%` et `20%` (ou plus selon le ciblage).
- **Taux de rebond (Bounce)** : strictement inférieur à `5%`.
- **Taux de plainte spam** : strictement inférieur à `0.1%`.

Retirez immédiatement toute adresse invalide ou ayant généré un rebond.

---

## 8. Outils de test avant campagne

1. **Mail-Tester** ([mail-tester.com](https://www.mail-tester.com)) : Envoyez un email de test pour obtenir une note sur 10 et vérifier SPF/DKIM/DMARC. Visez au minimum `8/10`.
2. **GlockApps** ([glockapps.com](https://glockapps.com)) : Vérifiez le placement en boîte principale vs onglet promotions ou spam selon les fournisseurs (Gmail, Outlook, etc.).
3. **Resend Logs & Analytics** : Contrôlez chaque envoi via son `emailId`.

---

## 9. Checklist avant envoi

- [ ] Domaine vérifié sur Resend (SPF, DKIM et DMARC valides)
- [ ] Adresse expéditrice nominative et consultée régulièrement
- [ ] Objet court (moins de 50 caractères), sans majuscules excessives ni emojis
- [ ] Contenu personnalisé avec prénom et poste du destinataire
- [ ] Aucun mot déclencheur de spam ni promesse irréaliste
- [ ] Maximum un point d'exclamation dans l'ensemble du message
- [ ] Signature professionnelle complète
- [ ] Score supérieur à `8/10` sur Mail-Tester
- [ ] Volume quotidien adapté à l'ancienneté du domaine

---

## 10. Exemple de consigne optimale pour l'IA

```text
Contacte-les de manière professionnelle pour échanger au sujet de [sujet précis].
Mentionne leur poste et leur localisation de façon naturelle.
Sois bref, direct et courtois. Propose un échange de 15 minutes la semaine prochaine.
```

---

## 11. Signes d'alerte et actions correctives

| Symptôme observé | Cause probable | Action immédiate |
| :--- | :--- | :--- |
| **Ouverture inférieure à 5%** | Placement en spam ou objet trop commercial | Suspendre les envois, tester sur Mail-Tester et revoir les DNS |
| **Rebond supérieur à 10%** | Base de contacts obsolète ou mal vérifiée | Nettoyer le fichier JSON avant tout nouvel envoi |
| **Aucune réponse** | Message trop générique ou proposition floue | Affiner la consigne de rédaction et raccourcir le texte |
