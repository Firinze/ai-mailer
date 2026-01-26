export interface Contact {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  jobTitle: string;
  location: string;
  status: 'idle' | 'generating' | 'ready' | 'sending' | 'sent' | 'delivered' | 'bounced' | 'error';
  language: 'fr' | 'en';
  subject?: string;
  body?: string;
  errorDetail?: string;
  emailId?: string; // ID de l'email Resend pour le tracking
}

export interface Credentials {
  openaiKey: string;
  resendKey: string;
  senderName: string;
  senderEmail: string;
}
