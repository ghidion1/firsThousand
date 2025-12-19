import { useState } from 'react';
import { Sparkles, Send, Loader2, CheckCircle2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';

interface Message {
  role: 'assistant' | 'user';
  content: string;
}

interface AIAssistantDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: (cvData: any) => void;
  currentData: any;
  language: string;
}

const initialMessages: Record<string, string> = {
  en: "Hi! I'm your AI CV assistant. I'll help you create an outstanding CV by asking you a few questions. Let's start:\n\n1. What is your current or desired job title?\n2. What are your main responsibilities or what would you like to do?\n3. What are your biggest achievements or proudest moments in your career?",
  es: "¡Hola! Soy tu asistente de CV con IA. Te ayudaré a crear un CV sobresaliente haciéndote algunas preguntas. Comencemos:\n\n1. ¿Cuál es tu puesto de trabajo actual o deseado?\n2. ¿Cuáles son tus responsabilidades principales o qué te gustaría hacer?\n3. ¿Cuáles son tus mayores logros o momentos de los que te sientes más orgulloso en tu carrera?",
  ro: "Bună! Sunt asistentul tău AI pentru CV. Te voi ajuta să creezi un CV remarcabil punându-ți câteva întrebări. Să începem:\n\n1. Care este postul tău actual sau dorit?\n2. Care sunt responsabilitățile tale principale sau ce ai dori să faci?\n3. Care sunt cele mai mari realizări sau momente de mândrie din cariera ta?",
  ru: "Привет! Я твой AI-ассистент по резюме. Я помогу тебе создать выдающееся резюме, задав несколько вопросов. Давай начнем:\n\n1. Какая у тебя текущая или желаемая должность?\n2. Каковы твои основные обязанности или чем ты хотел бы заниматься?\n3. Какие твои самые большие достижения или гордые моменты в карьере?",
  de: "Hallo! Ich bin dein KI-Lebenslauf-Assistent. Ich helfe dir, einen hervorragenden Lebenslauf zu erstellen, indem ich dir ein paar Fragen stelle. Lass uns anfangen:\n\n1. Was ist deine aktuelle oder gewünschte Berufsbezeichnung?\n2. Was sind deine Hauptverantwortlichkeiten oder was möchtest du tun?\n3. Was sind deine größten Erfolge oder stolzesten Momente in deiner Karriere?"
};

export function AIAssistantDialog({ 
  open, 
  onOpenChange, 
  onComplete,
  currentData,
  language 
}: AIAssistantDialogProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: initialMessages[language] || initialMessages.en
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/cv-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          currentData,
          language
        }),
      });

      if (!response.ok) throw new Error('Failed to get AI response');

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.message
      }]);

      // If AI says it's complete, apply the CV data
      if (data.isComplete && data.cvData) {
        setIsComplete(true);
        setTimeout(() => {
          onComplete(data.cvData);
          onOpenChange(false);
        }, 2000);
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            AI CV Assistant
          </DialogTitle>
          <DialogDescription>
            Answer a few questions and I'll help you build a professional CV
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <Card 
                key={index} 
                className={`p-4 ${
                  message.role === 'assistant' 
                    ? 'bg-primary/5 border-primary/20' 
                    : 'bg-muted/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'assistant' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted-foreground text-background'
                  }`}>
                    {message.role === 'assistant' ? '🤖' : '👤'}
                  </div>
                  <div className="flex-1 whitespace-pre-wrap text-sm">
                    {message.content}
                  </div>
                </div>
              </Card>
            ))}
            {isLoading && (
              <Card className="p-4 bg-primary/5 border-primary/20">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                    🤖
                  </div>
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">Thinking...</span>
                  </div>
                </div>
              </Card>
            )}
            {isComplete && (
              <Card className="p-4 bg-green-500/10 border-green-500/20">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium">CV data applied successfully!</span>
                </div>
              </Card>
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-2 pt-4 border-t">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your answer here... (Press Enter to send)"
            className="resize-none min-h-[60px]"
            disabled={isLoading || isComplete}
          />
          <Button 
            onClick={sendMessage}
            disabled={isLoading || !input.trim() || isComplete}
            size="icon"
            className="h-[60px] w-[60px]"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
