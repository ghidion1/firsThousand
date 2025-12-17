import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Target, Briefcase, Rocket, ArrowRight } from 'lucide-react';

const stepIcons = [Target, Briefcase, Rocket];

export default function Landing() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: Target,
      title: t('landing.steps.step1.title'),
      description: t('landing.steps.step1.description'),
    },
    {
      icon: Briefcase,
      title: t('landing.steps.step2.title'),
      description: t('landing.steps.step2.description'),
    },
    {
      icon: Rocket,
      title: t('landing.steps.step3.title'),
      description: t('landing.steps.step3.description'),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-bold text-sm">
              100
            </div>
            <span className="font-semibold text-lg">oneHundred</span>
          </Link>
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 
                className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6 leading-tight"
                data-testid="text-hero-title"
              >
                {t('landing.hero.title')}
              </h1>
              <p 
                className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
                data-testid="text-hero-subtitle"
              >
                {t('landing.hero.subtitle')}
              </p>
              <Link href="/onboarding">
                <Button size="lg" className="gap-2 px-8" data-testid="button-get-started">
                  {t('landing.cta')}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {steps.map((step, index) => (
                <Card 
                  key={index} 
                  className="relative overflow-visible"
                  data-testid={`card-step-${index + 1}`}
                >
                  <CardContent className="pt-8 pb-6 px-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        {index + 1}
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mt-2">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Ready to begin?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Join thousands of people who have taken their first step toward financial independence.
            </p>
            <Link href="/onboarding">
              <Button size="lg" className="gap-2 px-8" data-testid="button-cta-bottom">
                {t('landing.cta')}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded bg-primary text-primary-foreground font-bold text-xs">
                100
              </div>
              <span className="text-sm text-muted-foreground">oneHundred</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your first real step toward online income
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
