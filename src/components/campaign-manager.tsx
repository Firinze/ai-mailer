"use client";

import { Sparkles } from "lucide-react";

interface Props {
  prompt: string;
  onChange: (value: string) => void;
}

export default function CampaignManager({ prompt, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-accent" />
        <h2 className="text-sm font-bold uppercase tracking-widest opacity-40">2. Consigne de rédaction</h2>
      </div>
      
      <div className="premium-card p-4 space-y-3">
        <textarea
          className="input-field min-h-[140px] text-sm resize-none leading-relaxed"
          placeholder="Ex: Invite-les à un café pour discuter de design graphique au Bénin. Sois amical mais formel. Mentionne que j'ai vu leur profil sur LinkedIn."
          value={prompt}
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="flex justify-between items-center text-[10px] opacity-40 italic">
          <p>* L'IA s'adapte automatiquement à la langue du contact.</p>
          <p>{prompt.length} caractères</p>
        </div>
      </div>
    </div>
  );
}
