import { useState } from 'react';
import { Download, FileDown, Languages, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface CVExportProps {
  cvData: any;
  currentLanguage: string;
  onLanguageChange: (lang: string) => void;
  onTranslationComplete?: (translatedData: any) => void;
}

const supportedLanguages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'ro', name: 'Romanian', flag: '🇷🇴' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
];

export function CVExportPanel({ cvData, currentLanguage, onLanguageChange, onTranslationComplete }: CVExportProps) {
  const [isTranslating, setIsTranslating] = useState(false);
  
  const handleLanguageChange = async (newLanguage: string) => {
    // Update the language immediately for UI
    onLanguageChange(newLanguage);
    
    // If the language is different, trigger AI translation
    if (newLanguage !== currentLanguage) {
      setIsTranslating(true);
      try {
        const languageNames: Record<string, string> = {
          en: 'English',
          es: 'Spanish',
          ro: 'Romanian',
          de: 'German',
          fr: 'French',
          it: 'Italian',
        };
        
        console.log('Sending translation request for:', languageNames[newLanguage]);
        const response = await fetch('/api/cv/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            cvData, 
            targetLanguage: languageNames[newLanguage] || 'English'
          }),
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Translation failed');
        }
        
        const result = await response.json();
        console.log('Translation result received:', result);
        
        if (result.translatedData && onTranslationComplete) {
          onTranslationComplete(result.translatedData);
        }
      } catch (error) {
        console.error('Translation error:', error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to translate CV. Please try again.';
        alert(errorMessage);
      } finally {
        setIsTranslating(false);
      }
    }
  };
  
  const handleExportPDF = async () => {
    // Implementation will use jsPDF or similar
    try {
      const response = await fetch('/api/cv/export/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvData, language: currentLanguage }),
      });
      
      if (!response.ok) throw new Error('Export failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `CV_${cvData.personalInfo?.fullName || 'Resume'}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('PDF export error:', error);
      alert('Failed to export PDF. Please try again.');
    }
  };

  const handleExportDOCX = async () => {
    // Implementation will use docx or similar
    try {
      const response = await fetch('/api/cv/export/docx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvData, language: currentLanguage }),
      });
      
      if (!response.ok) throw new Error('Export failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `CV_${cvData.personalInfo?.fullName || 'Resume'}.docx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('DOCX export error:', error);
      alert('Failed to export DOCX. Please try again.');
    }
  };

  const currentLang = supportedLanguages.find(l => l.code === currentLanguage) || supportedLanguages[0];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold mb-3">Export Options</h3>
        <div className="space-y-2">
          <Button
            onClick={handleExportPDF}
            variant="outline"
            className="w-full justify-start gap-3"
          >
            <FileDown className="w-4 h-4" />
            <div className="flex-1 text-left">
              <div className="font-medium">Download as PDF</div>
              <div className="text-xs text-muted-foreground">Perfect for online applications</div>
            </div>
          </Button>
          
          <Button
            onClick={handleExportDOCX}
            variant="outline"
            className="w-full justify-start gap-3"
          >
            <Download className="w-4 h-4" />
            <div className="flex-1 text-left">
              <div className="font-medium">Download as DOCX</div>
              <div className="text-xs text-muted-foreground">Editable Word document</div>
            </div>
          </Button>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">CV Language</h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between" disabled={isTranslating}>
              <div className="flex items-center gap-2">
                {isTranslating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Languages className="w-4 h-4" />
                )}
                <span>{currentLang.flag} {currentLang.name}</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Select CV Language</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {supportedLanguages.map((lang) => (
              <DropdownMenuItem
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={currentLanguage === lang.code ? 'bg-accent' : ''}
              >
                <span className="mr-2">{lang.flag}</span>
                {lang.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <p className="text-xs text-muted-foreground mt-2">
          {isTranslating ? (
            <span className="flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin" />
              Translating your CV with AI...
            </span>
          ) : (
            'Switch language to translate your entire CV with AI'
          )}
        </p>
      </div>
    </div>
  );
}
