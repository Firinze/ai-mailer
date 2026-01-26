"use client";

import { useState } from "react";
import { Key, User, Mail, ShieldCheck } from "lucide-react";
import { Credentials } from "@/types";

interface Props {
  onSave: (creds: Credentials) => void;
  initialValues?: Credentials;
}

export default function CredentialsForm({ onSave, initialValues }: Props) {
  const [creds, setCreds] = useState<Credentials>(
    initialValues || {
      openaiKey: "",
      resendKey: "",
      senderName: "",
      senderEmail: "",
    }
  );

  return (
    <div className="premium-card p-4 sm:p-6 space-y-4 max-w-md w-full mx-4 sm:mx-0">
      <div className="flex items-center gap-2 mb-2">
        <ShieldCheck className="w-5 h-5 text-accent" />
        <h2 className="text-base sm:text-lg font-semibold">Configuration API</h2>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs sm:text-sm font-medium block mb-1">OpenAI API Key</label>
          <div className="relative">
            <Key className="absolute left-3 top-2.5 w-4 h-4 opacity-40" />
            <input
              type="password"
              placeholder="sk-..."
              className="input-field pl-10 text-sm"
              value={creds.openaiKey}
              onChange={(e) => setCreds({ ...creds, openaiKey: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="text-xs sm:text-sm font-medium block mb-1">Resend API Key</label>
          <div className="relative">
            <Key className="absolute left-3 top-2.5 w-4 h-4 opacity-40" />
            <input
              type="password"
              placeholder="re_..."
              className="input-field pl-10 text-sm"
              value={creds.resendKey}
              onChange={(e) => setCreds({ ...creds, resendKey: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs sm:text-sm font-medium block mb-1">Nom d'affichage</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 opacity-40" />
              <input
                type="text"
                placeholder="Fadel"
                className="input-field pl-10 text-sm"
                value={creds.senderName}
                onChange={(e) => setCreds({ ...creds, senderName: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="text-xs sm:text-sm font-medium block mb-1">Email d'envoi</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 opacity-40" />
              <input
                type="email"
                placeholder="me@domain.com"
                className="input-field pl-10 text-sm"
                value={creds.senderEmail}
                onChange={(e) => setCreds({ ...creds, senderEmail: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => onSave(creds)}
        className="btn-primary w-full mt-2 text-sm sm:text-base"
      >
        Enregistrer la configuration
      </button>
    </div>
  );
}
