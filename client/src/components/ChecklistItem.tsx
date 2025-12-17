import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';

interface ChecklistItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  className?: string;
}

export function ChecklistItem({ id, text, completed, onToggle, className }: ChecklistItemProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 p-3 rounded-md transition-colors hover-elevate',
        completed && 'bg-muted/50',
        className
      )}
      data-testid={`checklist-item-${id}`}
    >
      <Checkbox
        id={id}
        checked={completed}
        onCheckedChange={() => onToggle(id)}
        className="mt-0.5"
        data-testid={`checkbox-${id}`}
      />
      <label
        htmlFor={id}
        className={cn(
          'text-sm leading-relaxed cursor-pointer flex-1',
          completed && 'text-muted-foreground line-through'
        )}
      >
        {text}
      </label>
      {completed && (
        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
      )}
    </div>
  );
}
