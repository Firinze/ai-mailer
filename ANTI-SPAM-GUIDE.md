# Guide Anti-Spam - AI Mailer 📧

## 🚨 Pourquoi vos emails vont en spam ?

### 1. **Authentification du Domaine** ⭐ (CRITIQUE)

C'est la raison #1 ! Sans authentification, **100% de vos emails iront en spam**.

#### Configuration Resend Obligatoire :

1. **Allez sur Resend Dashboard** → Domains
2. **Ajoutez votre domaine** (ex: `votredomaine.com`)
3. **Configurez les DNS** :

```dns
# SPF Record (TXT)
v=spf1 include:resend.com ~all

# DKIM Record (TXT) 
[Fourni par Resend - copiez-collez exactement]

# DMARC Record (TXT)
v=DMARC1; p=none; rua=mailto:dmarc@votredomaine.com
```

4. **Vérifiez** : Tous les records doivent avoir une ✓ verte

⚠️ **IMPORTANT** : N'utilisez PAS `@resend.dev` en production, utilisez votre propre domaine !

---

### 2. **Email d'Expédition**

❌ **Mauvais** :
```
noreply@votredomaine.com
contact@resend.dev
```

✅ **Bon** :
```
prenom@votredomaine.com
hello@votredomaine.com
```

**Conseil** : Utilisez un email réel que vous pouvez consulter pour les réponses.

---

### 3. **Contenu de l'Email**

#### Mots à ÉVITER absolument :

```
❌ Gratuit, Free, Urgent, Cliquez ici
❌ Offre limitée, Garantie 100%
❌ Argent facile, Gagnez de l'argent
❌ Félicitations, Vous avez gagné
❌ Promotion exclusive, Dernière chance
❌ MAJUSCULES EXCESSIVES
❌ !!!! Points d'exclamation multiples
```

#### Bonnes Pratiques :

✅ **Sujet court** : 30-50 caractères
✅ **Personnalisé** : Utilisez le prénom et le poste
✅ **Professionnel** : Ton respectueux
✅ **Spécifique** : Mentionnez des détails réels
✅ **Texte brut** : Pas de HTML complexe

---

### 4. **Structure de l'Email**

#### Template Recommandé :

```
Bonjour [Prénom],

[Phrase d'accroche personnalisée mentionnant leur poste/entreprise]

[1-2 phrases expliquant pourquoi vous les contactez]

[Proposition de valeur claire et concise]

[Appel à l'action simple]

Cordialement,
[Votre Nom]
[Votre Poste]
[Votre Email]
```

---

### 5. **Ratio Texte/Liens**

- **Maximum 2-3 liens** par email
- **Ratio 80/20** : 80% texte, 20% liens
- Évitez les liens raccourcis (bit.ly, etc.)
- Utilisez des liens complets et clairs

---

### 6. **Volume d'Envoi**

⚠️ **Attention au volume** :

- **Nouveaux domaines** : Commencez par 10-20 emails/jour
- **Augmentez progressivement** : +10% par semaine
- **Warm-up** : Envoyez d'abord à des emails que vous connaissez
- **Délai entre envois** : 500ms minimum (déjà configuré dans l'app)

---

### 7. **Réputation de l'IP**

Resend gère cela pour vous, mais :

- Surveillez votre **taux de rebond** (< 5%)
- Surveillez votre **taux de plainte** (< 0.1%)
- Nettoyez votre liste : retirez les emails invalides

---

### 8. **Test Anti-Spam**

#### Outils pour tester vos emails :

1. **Mail-Tester** : https://www.mail-tester.com
   - Envoyez un email de test
   - Obtenez un score /10
   - Visez 8/10 minimum

2. **GlockApps** : https://glockapps.com
   - Test de délivrabilité
   - Vérification spam

3. **Resend Analytics** :
   - Consultez vos stats d'ouverture
   - Taux de rebond
   - Plaintes spam

---

### 9. **Checklist Avant Envoi**

```
□ Domaine vérifié sur Resend (SPF, DKIM, DMARC)
□ Email expéditeur professionnel
□ Sujet court et sans mots spam
□ Contenu personnalisé avec prénom
□ Pas de majuscules excessives
□ Maximum 1 point d'exclamation
□ Pas de promesses irréalistes
□ Signature professionnelle complète
□ Testé sur mail-tester.com (score > 8/10)
□ Volume d'envoi raisonnable
```

---

### 10. **Monitoring**

Surveillez dans Resend Dashboard :

- **Delivered** : Taux de livraison (visez > 95%)
- **Opened** : Taux d'ouverture (10-20% est normal)
- **Bounced** : Rebonds (< 5%)
- **Complained** : Plaintes spam (< 0.1%)

---

## 🎯 Configuration Recommandée

### Pour Débuter :

1. **Jour 1-3** : 10 emails/jour à des contacts connus
2. **Jour 4-7** : 20 emails/jour
3. **Semaine 2** : 50 emails/jour
4. **Semaine 3+** : 100-200 emails/jour

### Prompt Optimal :

```
"Contacte-les de manière professionnelle pour discuter de [sujet précis]. 
Mentionne leur poste et leur entreprise. Sois bref et direct. 
Propose un échange de 15 minutes."
```

---

## ⚠️ Signes d'Alerte

Si vous voyez :

- **Taux d'ouverture < 5%** → Vos emails vont en spam
- **Taux de rebond > 10%** → Liste de contacts invalide
- **Aucune réponse** → Contenu pas engageant

**Action** : Arrêtez, vérifiez votre configuration, testez avec mail-tester.com

---

## 📞 Support

Si problème persiste :

1. Vérifiez Resend Dashboard → Logs
2. Testez avec mail-tester.com
3. Consultez la documentation Resend
4. Contactez le support Resend

---

**Bonne chance avec vos campagnes ! 🚀**
