import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cvTemplates, CVTemplateCard, type CVTemplate } from './CVTemplates';
import { ArrowRight } from 'lucide-react';

interface TemplateSelectionDialogProps {
  open: boolean;
  onClose: () => void;
  onSelect: (template: CVTemplate) => void;
}

export function TemplateSelectionDialog({ open, onClose, onSelect }: TemplateSelectionDialogProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<CVTemplate | null>(null);

  const handleConfirm = () => {
    if (selectedTemplate) {
      onSelect(selectedTemplate);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Choose Your CV Template</DialogTitle>
          <DialogDescription>
            Select a professionally designed template that best matches your career goals
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          {cvTemplates.map((template) => (
            <CVTemplateCard
              key={template.id}
              template={template}
              selected={selectedTemplate?.id === template.id}
              onSelect={() => setSelectedTemplate(template)}
            />
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedTemplate}
            className="gap-2"
          >
            Continue with Template
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
