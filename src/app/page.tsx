"use client";

import { useState, useEffect, useRef } from "react";
import { Mail, Sparkles, Settings, LayoutDashboard } from "lucide-react";
import CredentialsForm from "@/components/credentials-form";
import FileUploader from "@/components/file-uploader";
import ContactTable from "@/components/contact-table";
import CampaignManager from "@/components/campaign-manager";
import ThemeToggle from "@/components/theme-toggle";
import { Contact, Credentials } from "@/types";

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [config, setConfig] = useState<Credentials | null>(null);
  const [globalPrompt, setGlobalPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [step, setStep] = useState(1);
  const shouldStopRef = useRef(false);

  // Persistence locale des config
  useEffect(() => {
    const saved = localStorage.getItem("mailer-config");
    if (saved) setConfig(JSON.parse(saved));
  }, []);

  const saveConfig = (newConfig: Credentials) => {
    setConfig(newConfig);
    localStorage.setItem("mailer-config", JSON.stringify(newConfig));
    setStep(2);
  };

  const updateContact = (id: string, updates: Partial<Contact>) => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const generateEmail = async (id: string) => {
    if (!config?.openaiKey) return alert("Veuillez configurer votre clé OpenAI");
    
    updateContact(id, { status: 'generating', errorDetail: undefined });
    
    const contact = contacts.find(c => c.id === id);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify({
          contact,
          prompt: globalPrompt,
          apiKey: config.openaiKey
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      updateContact(id, { 
        status: 'ready', 
        subject: data.subject, 
        body: data.body 
      });
    } catch (err: any) {
      updateContact(id, { status: 'error', errorDetail: err.message });
    }
  };

  const sendEmail = async (id: string) => {
    if (!config?.resendKey) return alert("Veuillez configurer votre clé Resend");
    
    updateContact(id, { status: 'sending', errorDetail: undefined });
    
    const contact = contacts.find(c => c.id === id);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        body: JSON.stringify({
          email: contact?.email,
          firstName: contact?.firstName,
          subject: contact?.subject,
          body: contact?.body,
          config,
          apiKey: config.resendKey
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      updateContact(id, { 
        status: 'sent',
        emailId: data.emailId // Stocker l'ID pour le tracking
      });
    } catch (err: any) {
      updateContact(id, { status: 'error', errorDetail: err.message });
    }
  };

  const generateAll = async () => {
    shouldStopRef.current = false;
    setLoading(true);
    const pending = contacts.filter(c => c.status === 'idle' || c.status === 'error' || c.status === 'ready');
    
    for (const contact of pending) {
      if (shouldStopRef.current) {
        break;
      }
      await generateEmail(contact.id);
    }
    
    setLoading(false);
  };

  const sendAll = async () => {
    setSending(true);
    const readyContacts = contacts.filter(c => c.status === 'ready');
    
    for (const contact of readyContacts) {
      await sendEmail(contact.id);
      // Petit délai pour éviter de surcharger l'API
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    setSending(false);
  };

  const stopGeneration = () => {
    shouldStopRef.current = true;
    setLoading(false);
  };

  const resetGenerated = () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer tous les emails générés ?")) {
      setContacts(prev => prev.map(c => ({
        ...c,
        status: c.status === 'sent' || c.status === 'delivered' ? c.status : 'idle',
        subject: c.status === 'sent' || c.status === 'delivered' ? c.subject : undefined,
        body: c.status === 'sent' || c.status === 'delivered' ? c.body : undefined,
        errorDetail: undefined
      })));
    }
  };

  return (
    <main className="min-h-screen p-3 sm:p-6 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-6 sm:space-y-8 md:space-y-12">
      {/* Header - Mobile First */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-accent font-black tracking-tighter text-lg sm:text-xl">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
            <span>AI MAILER</span>
          </div>
          <p className="opacity-40 text-xs sm:text-sm font-medium uppercase tracking-widest">Premium Email Outreach</p>
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto items-center">
            <ThemeToggle />
            <div className="flex gap-2 flex-1 sm:flex-none">
              <button 
                onClick={() => setStep(2)}
                className={`flex-1 sm:flex-none p-2 sm:p-2.5 rounded-xl transition-all ${step === 2 ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-foreground/5 opacity-60 hover:opacity-100'}`}
                title="Dashboard"
                aria-label="Dashboard"
              >
                <LayoutDashboard className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" />
              </button>
              <button 
                onClick={() => setStep(1)}
                className={`flex-1 sm:flex-none p-2 sm:p-2.5 rounded-xl transition-all ${step === 1 ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-foreground/5 opacity-60 hover:opacity-100'}`}
                title="Paramètres"
                aria-label="Paramètres"
              >
                <Settings className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" />
              </button>
            </div>
        </div>
      </header>

      {/* Content */}
      <div className="grid grid-cols-1 gap-8 sm:gap-12">
        {step === 1 ? (
          <div className="flex flex-col items-center justify-center py-8 sm:py-12 space-y-6 sm:space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center space-y-2 max-w-md px-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Configuration</h2>
                <p className="opacity-50 text-sm">Entrez vos clés API pour commencer à générer des emails personnalisés.</p>
            </div>
            <CredentialsForm onSave={saveConfig} initialValues={config || undefined} />
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Import & Campaign Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-xs shrink-0">1</div>
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-40">Import des contacts</h2>
                </div>
                <FileUploader onUpload={(newContacts) => setContacts(newContacts)} />
                {contacts.length > 0 && (
                    <div className="flex items-center gap-2 text-[10px] font-bold text-green-500 bg-green-500/10 w-fit px-2 py-1 rounded">
                        {contacts.length} CONTACT{contacts.length > 1 ? 'S' : ''} IMPORTÉ{contacts.length > 1 ? 'S' : ''}
                    </div>
                )}
              </div>
              
              <CampaignManager prompt={globalPrompt} onChange={setGlobalPrompt} />
            </section>

            {/* Contact Table Section */}
            {contacts.length > 0 && (
              <section className="space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-xs shrink-0">3</div>
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-40">Aperçu & Envoi</h2>
                </div>
                <ContactTable 
                  contacts={contacts} 
                  onGenerate={generateEmail} 
                  onSend={sendEmail}
                  isGeneratingAll={loading}
                  onGenerateAll={generateAll}
                  onUpdateContact={updateContact}
                  onStopGeneration={stopGeneration}
                  onResetGenerated={resetGenerated}
                  onSendAll={sendAll}
                  isSendingAll={sending}
                />
              </section>
            )}
            
            {/* Empty State */}
            {contacts.length === 0 && !loading && (
                <div className="py-12 sm:py-20 flex flex-col items-center justify-center opacity-20 space-y-4 border-2 border-dashed border-foreground/10 rounded-2xl sm:rounded-3xl">
                    <Mail className="w-10 h-10 sm:w-12 sm:h-12" />
                    <p className="font-medium text-sm sm:text-base">En attente de vos contacts...</p>
                </div>
            )}
          </div>
        )}
      </div>

      {/* Footer - Mobile Responsive */}
      <footer className="pt-8 sm:pt-12 border-t border-foreground/5 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 opacity-30 text-[10px] uppercase font-bold tracking-widest">
        <span className="text-center sm:text-left">AI MAILER v0.1.0</span>
        <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition-colors">Docs</a>
            <a href="#" className="hover:text-accent transition-colors">Support</a>
        </div>
      </footer>
    </main>
  );
}
