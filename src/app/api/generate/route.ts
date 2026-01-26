import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: Request) {
    try {
        const { contact, prompt, apiKey } = await req.json();

        if (!apiKey) {
            return NextResponse.json({ error: "Clé API OpenAI manquante" }, { status: 400 });
        }

        const openai = new OpenAI({ apiKey });

        const systemPrompt = `Tu es un expert en communication B2B et copywriting professionnel. 
Ta mission est de rédiger un email de prospection personnalisé, naturel et professionnel.

RÈGLES ANTI-SPAM STRICTES :
- N'utilise JAMAIS : "gratuit", "urgent", "cliquez ici", "offre limitée", "argent facile", "garantie", "100%"
- Évite les majuscules excessives et les points d'exclamation multiples (max 1 par email)
- Pas d'emojis dans le sujet
- Pas de promesses irréalistes
- Ton professionnel et respectueux, jamais agressif

RÈGLES DE LANGUE :
- Langue détectée pour ce contact : ${contact.language === 'fr' ? 'FRANÇAIS' : 'ANGLAIS'}.
- Tu DOIS rédiger l'intégralité du mail (sujet et corps) dans cette langue uniquement.

INFOS CONTACT :
- Prénom : ${contact.firstName}
- Nom : ${contact.lastName}
- Poste : ${contact.jobTitle}
- Localisation : ${contact.location}

OBJECTIF / CONSEILS DE RÉDACTION : ${prompt}

FORMAT DE RÉPONSE ATTENDU (UNIQUEMENT DU JSON) :
{
  "subject": "Sujet court et professionnel (max 50 caractères, sans emojis)",
  "body": "Email personnalisé avec:\n- Salutation formelle avec le prénom\n- 2-3 paragraphes courts (max 4 lignes chacun)\n- Appel à l'action simple et clair\n- Signature professionnelle\n- Texte brut avec sauts de ligne (pas de HTML)"
}

CONTEXTE : L'email doit sembler écrit par un humain professionnel, pas par un robot. Utilise un ton conversationnel mais respectueux. Mentionne des détails spécifiques au contact (poste, localisation) pour montrer que c'est personnalisé et pas un spam de masse.`;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "system", content: systemPrompt }],
            response_format: { type: "json_object" },
            temperature: 0.7,
        });

        const content = JSON.parse(response.choices[0].message.content || "{}");
        return NextResponse.json(content);
    } catch (error: any) {
        console.error("OpenAI Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
