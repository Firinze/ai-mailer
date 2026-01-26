import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
    try {
        const { email, firstName, subject, body, config, apiKey } = await req.json();

        if (!apiKey) {
            return NextResponse.json({ error: "Clé API Resend manquante" }, { status: 400 });
        }

        const resend = new Resend(apiKey);

        const { data, error } = await resend.emails.send({
            from: `${config.senderName} <${config.senderEmail}>`,
            to: [email],
            subject: subject,
            html: body.replace(/\n/g, '<br>'),
        });

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({
            success: true,
            emailId: data?.id // ID de l'email pour le tracking
        });
    } catch (error: any) {
        console.error("Resend Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
