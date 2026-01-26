"use client";

import { useState, useCallback } from "react";
import { Upload, FileJson, CheckCircle2, AlertCircle } from "lucide-react";
import { Contact } from "@/types";

interface Props {
  onUpload: (contacts: Contact[]) => void;
}

export default function FileUploader({ onUpload }: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = (file: File) => {
    if (file.type !== "application/json") {
      setError("Veuillez uploader un fichier JSON valide.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        const contacts: Contact[] = (Array.isArray(json) ? json : [json]).map((item: any, index: number) => {
          const location = item.Location || "";
          const isFrench = /benin|france/i.test(location);
          
          return {
            id: Math.random().toString(36).substr(2, 9),
            email: item.Email || item.email,
            firstName: item["First name"] || item.firstName,
            lastName: item["Last name"] || item.lastName,
            jobTitle: item["Job title"] || item.jobTitle,
            location: location,
            status: 'idle',
            language: isFrench ? 'fr' : 'en',
          };
        });
        
        onUpload(contacts);
        setError(null);
      } catch (err) {
        setError("Erreur lors de la lecture du JSON. Vérifiez le format.");
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, []);

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all
          ${isDragging ? "border-accent bg-accent/5" : "border-card-border hover:border-accent/50"}
        `}
      >
        <input
          type="file"
          accept=".json"
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])}
        />
        
        <div className="p-4 bg-foreground/5 rounded-full mb-4">
          <Upload className="w-8 h-8 opacity-60" />
        </div>
        
        <h3 className="text-lg font-medium mb-1">Importez vos contacts</h3>
        <p className="text-sm opacity-50 mb-4 text-center">
          Glissez-déposez votre fichier JSON ici ou cliquez pour parcourir
        </p>

        {error && (
          <div className="flex items-center gap-2 text-red-500 text-sm bg-red-500/10 px-3 py-2 rounded-lg">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
