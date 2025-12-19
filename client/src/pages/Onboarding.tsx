import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { 
  nextStep, 
  prevStep, 
  updateOnboardingData, 
  completeOnboarding,
  type RootState 
} from '@/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Stepper } from '@/components/Stepper';
import { ProgressBar } from '@/components/ProgressBar';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ArrowLeft, ArrowRight, Check, Sparkles, Loader2 } from 'lucide-react';
import { Link } from 'wouter';
import { cn } from '@/lib/utils';
import type { InsertOnboardingData } from '@shared/schema';

const situationOptions = [
  { key: 'student', icon: '1' },
  { key: 'unemployed', icon: '2' },
  { key: 'career_change', icon: '3' },
  { key: 'immigrant', icon: '4' },
  { key: 'freelance', icon: '5' },
];

const goalOptions = [
  { key: 'first_job', icon: '1' },
  { key: 'better_job', icon: '2' },
  { key: 'remote_work', icon: '3' },
  { key: 'side_income', icon: '4' },
  { key: 'new_skills', icon: '5' },
];

const timeOptions = [
  { key: 'few_hours', icon: '1' },
  { key: 'part_time', icon: '2' },
  { key: 'full_time', icon: '3' },
];

const experienceOptions = [
  { key: 'beginner', icon: '1' },
  { key: 'some_experience', icon: '2' },
  { key: 'experienced', icon: '3' },
];

interface OptionCardProps {
  optionKey: string;
  label: string;
  selected: boolean;
  onClick: () => void;
  index: number;
}

function OptionCard({ optionKey, label, selected, onClick, index }: OptionCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left p-4 rounded-lg border transition-all duration-200',
        'hover-elevate active-elevate-2',
        selected 
          ? 'border-primary bg-primary/5 ring-2 ring-primary/20' 
          : 'border-border bg-card'
      )}
      data-testid={`option-${optionKey}`}
    >
      <div className="flex items-center gap-3">
        <div className={cn(
          'w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors',
          selected 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-muted text-muted-foreground'
        )}>
          {selected ? <Check className="w-3 h-3" /> : index + 1}
        </div>
        <span className={cn('text-sm', selected && 'font-medium')}>
          {label}
        </span>
      </div>
    </button>
  );
}

export default function Onboarding() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [, navigate] = useLocation();
  
  const { currentStep, totalSteps, data, completed } = useSelector(
    (state: RootState) => state.onboarding
  );
  const currentLanguage = useSelector((state: RootState) => state.app.currentLanguage);

  const progress = ((currentStep - 1) / totalSteps) * 100;

  const saveOnboardingMutation = useMutation({
    mutationFn: async (onboardingData: InsertOnboardingData) => {
      const response = await apiRequest('POST', '/api/onboarding', onboardingData);
      return response;
    },
    onSuccess: () => {
      dispatch(completeOnboarding());
    },
  });

  const handleNext = () => {
    if (currentStep < totalSteps) {
      dispatch(nextStep());
    } else {
      const onboardingData: InsertOnboardingData = {
        currentSituation: data.currentSituation || '',
        mainGoal: data.mainGoal || '',
        timeAvailable: data.timeAvailable || '',
        experienceLevel: data.experienceLevel || '',
        preferredLanguage: currentLanguage,
        completedAt: new Date().toISOString(),
      };
      saveOnboardingMutation.mutate(onboardingData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      dispatch(prevStep());
    }
  };

  const handleComplete = () => {
    navigate('/dashboard');
  };

  const getStepOptions = () => {
    switch (currentStep) {
      case 1:
        return {
          key: 'situation',
          title: t('onboarding.questions.situation.title'),
          options: situationOptions,
          selectedValue: data.currentSituation,
          onSelect: (value: string) => dispatch(updateOnboardingData({ currentSituation: value })),
        };
      case 2:
        return {
          key: 'goal',
          title: t('onboarding.questions.goal.title'),
          options: goalOptions,
          selectedValue: data.mainGoal,
          onSelect: (value: string) => dispatch(updateOnboardingData({ mainGoal: value })),
        };
      case 3:
        return {
          key: 'time',
          title: t('onboarding.questions.time.title'),
          options: timeOptions,
          selectedValue: data.timeAvailable,
          onSelect: (value: string) => dispatch(updateOnboardingData({ timeAvailable: value })),
        };
      case 4:
        return {
          key: 'experience',
          title: t('onboarding.questions.experience.title'),
          options: experienceOptions,
          selectedValue: data.experienceLevel,
          onSelect: (value: string) => dispatch(updateOnboardingData({ experienceLevel: value })),
        };
      default:
        return null;
    }
  };

  const stepData = getStepOptions();
  const canProceed = stepData?.selectedValue;

  if (completed) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
          <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 text-primary-foreground font-bold text-sm shadow-md">
                1K
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">firsthousand</span>
            </Link>
            <div className="flex items-center gap-1">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-8 pb-6 px-6 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-semibold mb-2" data-testid="text-complete-title">
                {t('onboarding.complete.title')}
              </h1>
              <p className="text-muted-foreground mb-8">
                {t('onboarding.complete.subtitle')}
              </p>
              <Button 
                onClick={handleComplete} 
                className="w-full gap-2"
                data-testid="button-go-to-dashboard"
              >
                {t('onboarding.complete.cta')}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-bold text-sm">
              1K
              </div>
            <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">firsthousand</span>
          </Link>
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="w-full bg-muted/30 py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">
                {t('onboarding.progress', { current: currentStep, total: totalSteps })}
              </span>
              <span className="text-sm font-medium">{Math.round(progress)}%</span>
            </div>
            <ProgressBar value={progress} size="sm" />
          </div>
        </div>
      </div>

      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <div className="w-full max-w-2xl">
          <div className="mb-8">
            <Stepper currentStep={currentStep} totalSteps={totalSteps} />
          </div>

          <Card>
            <CardContent className="pt-8 pb-6 px-6">
              <h2 
                className="text-xl md:text-2xl font-semibold mb-6 text-center"
                data-testid="text-question-title"
              >
                {stepData?.title}
              </h2>

              <div className="space-y-3 max-w-md mx-auto">
                {stepData?.options.map((option, index) => (
                  <OptionCard
                    key={option.key}
                    optionKey={option.key}
                    label={t(`onboarding.questions.${stepData.key}.options.${option.key}`)}
                    selected={stepData.selectedValue === option.key}
                    onClick={() => stepData.onSelect(option.key)}
                    index={index}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="gap-2"
                  data-testid="button-back"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t('common.back')}
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed || saveOnboardingMutation.isPending}
                  className="gap-2"
                  data-testid="button-next"
                >
                  {saveOnboardingMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t('common.saving')}
                    </>
                  ) : (
                    <>
                      {currentStep === totalSteps ? t('common.completed') : t('common.next')}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
