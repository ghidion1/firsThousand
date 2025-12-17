import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export function Stepper({ currentStep, totalSteps, className }: StepperProps) {
  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step, index) => (
        <div key={step} className="flex items-center">
          <div
            className={cn(
              'flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all duration-300',
              step < currentStep && 'bg-primary text-primary-foreground',
              step === currentStep && 'bg-primary text-primary-foreground ring-4 ring-primary/20',
              step > currentStep && 'bg-muted text-muted-foreground'
            )}
            data-testid={`stepper-step-${step}`}
          >
            {step < currentStep ? (
              <Check className="w-4 h-4" />
            ) : (
              step
            )}
          </div>
          {index < totalSteps - 1 && (
            <div
              className={cn(
                'w-8 h-0.5 mx-1 transition-all duration-300',
                step < currentStep ? 'bg-primary' : 'bg-muted'
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
