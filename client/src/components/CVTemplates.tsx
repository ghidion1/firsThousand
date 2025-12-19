import { Card, CardContent } from '@/components/ui/card';
import { Check, FileText, Briefcase, Palette, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CVTemplate {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  preview: string;
  fields: string[];
  color: string;
}

export const cvTemplates: CVTemplate[] = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean and contemporary design perfect for tech and creative roles',
    icon: Zap,
    preview: '/templates/modern.png',
    color: 'from-blue-500 to-blue-600',
    fields: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'languages'],
  },
  {
    id: 'classic',
    name: 'Classic Professional',
    description: 'Traditional format ideal for corporate and formal industries',
    icon: FileText,
    preview: '/templates/classic.png',
    color: 'from-gray-600 to-gray-700',
    fields: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'certifications'],
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated layout for senior positions and leadership roles',
    icon: Briefcase,
    preview: '/templates/executive.png',
    color: 'from-purple-600 to-purple-700',
    fields: ['personalInfo', 'executive-summary', 'experience', 'achievements', 'education', 'skills'],
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and colorful design for creative professionals and portfolios',
    icon: Palette,
    preview: '/templates/creative.png',
    color: 'from-pink-500 to-orange-500',
    fields: ['personalInfo', 'portfolio', 'experience', 'projects', 'skills', 'awards'],
  },
];

interface CVTemplateCardProps {
  template: CVTemplate;
  selected: boolean;
  onSelect: () => void;
}

export function CVTemplateCard({ template, selected, onSelect }: CVTemplateCardProps) {
  const Icon = template.icon;

  return (
    <Card
      className={cn(
        'relative cursor-pointer transition-all hover:shadow-lg',
        selected && 'ring-2 ring-primary shadow-lg'
      )}
      onClick={onSelect}
    >
      <CardContent className="p-6">
        {selected && (
          <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
            <Check className="w-4 h-4" />
          </div>
        )}
        
        <div className={cn(
          'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4',
          template.color
        )}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        <h3 className="font-semibold text-lg mb-2">{template.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
        
        <div className="flex flex-wrap gap-2">
          {template.fields.slice(0, 3).map((field) => (
            <span
              key={field}
              className="text-xs px-2 py-1 rounded-full bg-accent text-accent-foreground"
            >
              {field}
            </span>
          ))}
          {template.fields.length > 3 && (
            <span className="text-xs px-2 py-1 rounded-full bg-accent text-accent-foreground">
              +{template.fields.length - 3} more
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
