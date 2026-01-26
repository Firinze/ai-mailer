"use client";

import React, { useState, useMemo } from "react";
import { Contact } from "@/types";
import { Mail, CheckCircle, Clock, AlertCircle, Send, Wand2, Eye, ChevronUp, ChevronLeft, ChevronRight, Trash2, StopCircle, RefreshCw, SendHorizontal, CheckCheck, XCircle } from "lucide-react";

interface Props {
  contacts: Contact[];
  onGenerate: (id: string) => void;
  onSend: (id: string) => void;
  isGeneratingAll: boolean;
  onGenerateAll: () => void;
  onUpdateContact: (id: string, updates: Partial<Contact>) => void;
  onStopGeneration: () => void;
  onResetGenerated: () => void;
  onSendAll: () => void;
  isSendingAll: boolean;
}

const ITEMS_PER_PAGE = 25;

export default function ContactTable({ contacts, onGenerate, onSend, isGeneratingAll, onGenerateAll, onUpdateContact, onStopGeneration, onResetGenerated, onSendAll, isSendingAll }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Calcul de la pagination
  const totalPages = Math.ceil(contacts.length / ITEMS_PER_PAGE);
  const paginatedContacts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return contacts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [contacts, currentPage]);

  // Reset à la page 1 si on dépasse le nombre de pages
  React.useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  if (contacts.length === 0) return null;

  const hasGeneratedEmails = contacts.some(c => c.status === 'ready' || c.status === 'sent' || c.status === 'delivered');
  const hasReadyEmails = contacts.some(c => c.status === 'ready');

  return (
    <div className="premium-card overflow-hidden">
      <div className="p-3 sm:p-4 border-b border-card-border bg-foreground/[0.02]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h3 className="font-semibold flex items-center gap-2 text-sm sm:text-base">
            <Mail className="w-4 h-4" />
            Contacts ({contacts.length})
          </h3>
          
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {isGeneratingAll ? (
              <button
                onClick={onStopGeneration}
                className="btn-primary py-1.5 px-3 text-xs sm:text-sm flex items-center gap-2 bg-red-500 hover:bg-red-600 flex-1 sm:flex-none"
              >
                <StopCircle className="w-4 h-4" />
                Arrêter
              </button>
            ) : (
              <button
                onClick={onGenerateAll}
                disabled={isGeneratingAll}
                className="btn-primary py-1.5 px-3 text-xs sm:text-sm flex items-center gap-2 flex-1 sm:flex-none"
              >
                <Wand2 className={`w-4 h-4 ${isGeneratingAll ? 'animate-spin' : ''}`} />
                Tout Générer
              </button>
            )}
            
            <button
              onClick={onSendAll}
              disabled={!hasReadyEmails || isSendingAll}
              className="btn-primary py-1.5 px-3 text-xs sm:text-sm flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-600 flex-1 sm:flex-none"
              title="Envoyer tous les emails prêts"
            >
              <SendHorizontal className={`w-4 h-4 ${isSendingAll ? 'animate-pulse' : ''}`} />
              Tout Envoyer
            </button>
            
            <button
              onClick={onGenerateAll}
              disabled={isGeneratingAll || !hasGeneratedEmails}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors border border-card-border"
              title="Régénérer tous les emails"
              aria-label="Régénérer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            
            <button
              onClick={onResetGenerated}
              disabled={!hasGeneratedEmails}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-red-500/10 text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors border border-card-border"
              title="Supprimer tous les emails générés"
              aria-label="Supprimer tout"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="text-[10px] sm:text-xs font-medium uppercase opacity-50 border-b border-card-border">
              <th className="p-2 sm:p-4">Contact</th>
              <th className="p-2 sm:p-4">Poste / Pays</th>
              <th className="p-2 sm:p-4">Langue</th>
              <th className="p-2 sm:p-4">Statut</th>
              <th className="p-2 sm:p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-card-border">
            {paginatedContacts.map((contact) => (
              <React.Fragment key={contact.id}>
                <tr className={`text-xs sm:text-sm hover:bg-foreground/[0.01] transition-colors ${expandedId === contact.id ? 'bg-foreground/[0.02]' : ''}`}>
                  <td className="p-2 sm:p-4">
                    <div className="font-medium">{contact.firstName} {contact.lastName}</div>
                    <div className="text-[10px] sm:text-xs opacity-50 truncate max-w-[150px]">{contact.email}</div>
                  </td>
                  <td className="p-2 sm:p-4">
                    <div className="truncate max-w-[120px] sm:max-w-[150px] text-xs">{contact.jobTitle}</div>
                    <div className="text-[10px] sm:text-xs opacity-50">{contact.location}</div>
                  </td>
                  <td className="p-2 sm:p-4">
                    <span className="px-2 py-0.5 rounded-full bg-foreground/5 text-[10px] uppercase font-bold">
                      {contact.language}
                    </span>
                  </td>
                  <td className="p-2 sm:p-4">
                    <StatusBadge status={contact.status} />
                  </td>
                  <td className="p-2 sm:p-4 text-right">
                    <div className="flex justify-end gap-1 sm:gap-2">
                      <button
                        onClick={() => setExpandedId(expandedId === contact.id ? null : contact.id)}
                        className={`p-1.5 sm:p-2 rounded-lg transition-colors ${contact.status === 'ready' ? 'text-accent hover:bg-accent/10' : 'opacity-40 hover:bg-foreground/5'}`}
                        title="Voir le mail"
                        aria-label="Voir le mail"
                      >
                        {expandedId === contact.id ? <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                      </button>
                      <button
                        onClick={() => onGenerate(contact.id)}
                        disabled={contact.status === 'generating'}
                        className="p-1.5 sm:p-2 hover:bg-foreground/5 rounded-lg transition-colors"
                        title="Générer le mail"
                        aria-label="Générer le mail"
                      >
                        <Wand2 className={`w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-60 ${contact.status === 'generating' ? 'animate-spin' : ''}`} />
                      </button>
                      <button
                        onClick={() => onSend(contact.id)}
                        disabled={contact.status !== 'ready'}
                        className={`p-1.5 sm:p-2 rounded-lg transition-colors ${contact.status === 'ready' ? 'hover:bg-accent/10 text-accent' : 'opacity-20 cursor-not-allowed'}`}
                        title="Envoyer"
                        aria-label="Envoyer"
                      >
                        <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
                {expandedId === contact.id && (
                  <tr className="bg-foreground/[0.02] border-b border-card-border">
                    <td colSpan={5} className="p-3 sm:p-4 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="max-w-2xl mx-auto space-y-3">
                        {contact.status === 'ready' ? (
                          <div className="premium-card p-3 sm:p-4 bg-background border-accent/20">
                            <div className="mb-3">
                              <label className="text-[10px] font-bold uppercase opacity-40 block mb-1">Sujet</label>
                              <input 
                                className="input-field text-xs sm:text-sm font-semibold py-1 px-2 border-transparent bg-foreground/[0.03]"
                                value={contact.subject}
                                onChange={(e) => onUpdateContact(contact.id, { subject: e.target.value })}
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-bold uppercase opacity-40 block mb-1">Corps du mail</label>
                              <textarea 
                                className="input-field text-xs sm:text-sm min-h-[120px] sm:min-h-[150px] py-1 px-2 border-transparent bg-foreground/[0.03] resize-none"
                                value={contact.body}
                                onChange={(e) => onUpdateContact(contact.id, { body: e.target.value })}
                              />
                            </div>
                          </div>
                        ) : contact.status === 'error' ? (
                          <div className="p-3 sm:p-4 bg-red-500/10 text-red-500 rounded-lg text-xs sm:text-sm flex gap-2">
                            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                            <div>
                                <p className="font-bold">Erreur de génération</p>
                                <p className="opacity-80">{contact.errorDetail}</p>
                            </div>
                          </div>
                        ) : (
                          <div className="p-6 sm:p-8 text-center opacity-40 text-xs sm:text-sm border border-dashed rounded-lg">
                            Générez un mail pour voir l'aperçu ici.
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-3 sm:p-4 border-t border-card-border flex flex-col sm:flex-row justify-between items-center gap-3 bg-foreground/[0.01]">
          <p className="text-xs sm:text-sm opacity-60">
            Page {currentPage} sur {totalPages} • {contacts.length} contact{contacts.length > 1 ? 's' : ''} au total
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Page précédente"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                // Afficher seulement quelques pages autour de la page actuelle
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`min-w-[32px] h-8 px-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                        currentPage === page
                          ? 'bg-accent text-white'
                          : 'hover:bg-foreground/5'
                      }`}
                    >
                      {page}
                    </button>
                  );
                } else if (
                  page === currentPage - 2 ||
                  page === currentPage + 2
                ) {
                  return <span key={page} className="px-1 opacity-40">...</span>;
                }
                return null;
              })}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Page suivante"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: Contact['status'] }) {
  const configs = {
    idle: { label: 'En attente', icon: Clock, className: 'text-gray-500' },
    generating: { label: 'Rédaction...', icon: Wand2, className: 'text-blue-500 animate-pulse' },
    ready: { label: 'Prêt', icon: CheckCircle, className: 'text-green-500' },
    sending: { label: 'Envoi...', icon: Send, className: 'text-blue-500 animate-bounce' },
    sent: { label: 'Envoyé', icon: CheckCircle, className: 'text-green-600' },
    delivered: { label: 'Délivré', icon: CheckCheck, className: 'text-emerald-600' },
    bounced: { label: 'Rebond', icon: XCircle, className: 'text-orange-500' },
    error: { label: 'Erreur', icon: AlertCircle, className: 'text-red-500' },
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <div className={`flex items-center gap-1.5 text-[10px] sm:text-xs font-medium ${config.className}`}>
      <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
      {config.label}
    </div>
  );
}
