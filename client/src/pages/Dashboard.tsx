import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { CircularProgress } from '@/components/CircularProgress';
import { ProgressBar } from '@/components/ProgressBar';
import { 
  ArrowRight, 
  FileText, 
  MessageSquare, 
  GraduationCap,
  CheckCircle2,
  Lock,
  Circle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { UserProgress, CVData, InterviewProgress, SkillProgress } from '@shared/schema';

const defaultRoadmapSteps = [
  {
    id: '1',
    title: 'Complete your profile',
    description: 'Fill in your basic information to get started',
    completed: true,
    locked: false,
    current: false,
  },
  {
    id: '2',
    title: 'Build your CV',
    description: 'Create a professional CV that stands out',
    completed: false,
    locked: false,
    current: true,
  },
  {
    id: '3',
    title: 'Prepare for interviews',
    description: 'Learn how to ace your interviews',
    completed: false,
    locked: false,
    current: false,
  },
  {
    id: '4',
    title: 'Develop key skills',
    description: 'Master essential professional skills',
    completed: false,
    locked: true,
    current: false,
  },
  {
    id: '5',
    title: 'Apply for opportunities',
    description: 'Start applying with confidence',
    completed: false,
    locked: true,
    current: false,
  },
];

const nextAction = {
  title: 'Continue building your CV',
  description: 'Add your work experience to make your CV more compelling',
  link: '/cv-builder',
  icon: FileText,
};

function DashboardSkeleton() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-4 w-64" />
      </div>
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <Skeleton className="h-64" />
        <Skeleton className="h-64 lg:col-span-2" />
      </div>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { t } = useTranslation();

  const { data: cvData } = useQuery<CVData>({
    queryKey: ['/api/cv/current'],
    retry: false,
  });

  const { data: interviewData } = useQuery<InterviewProgress>({
    queryKey: ['/api/interview-progress/current'],
    retry: false,
  });

  const { data: skillData, isLoading } = useQuery<SkillProgress>({
    queryKey: ['/api/skill-progress/current'],
    retry: false,
  });

  const calculateCVProgress = () => {
    if (!cvData) return 0;
    let score = 0;
    if (cvData.personalInfo?.fullName) score += 20;
    if (cvData.personalInfo?.email) score += 10;
    if (cvData.personalInfo?.summary) score += 20;
    if (cvData.experience && cvData.experience.length > 0) score += 25;
    if (cvData.education && cvData.education.length > 0) score += 15;
    if (cvData.skills && cvData.skills.length > 0) score += 10;
    return Math.min(score, 100);
  };

  const cvProgress = calculateCVProgress();
  const interviewProgress = interviewData?.overallProgress || 0;
  const skillsProgress = skillData?.overallProgress || 0;
  const overallProgress = Math.round((cvProgress + interviewProgress + skillsProgress) / 3);

  const progress = {
    overall: overallProgress,
    cvProgress,
    interviewProgress,
    skillsProgress,
  };

  const roadmapSteps = defaultRoadmapSteps.map(step => {
    if (step.id === '2') {
      return { ...step, completed: cvProgress >= 80, current: cvProgress < 80 };
    }
    if (step.id === '3') {
      return { ...step, completed: interviewProgress >= 80, current: cvProgress >= 80 && interviewProgress < 80, locked: cvProgress < 50 };
    }
    if (step.id === '4') {
      return { ...step, completed: skillsProgress >= 80, current: interviewProgress >= 50 && skillsProgress < 80, locked: interviewProgress < 50 };
    }
    if (step.id === '5') {
      return { ...step, locked: skillsProgress < 50 };
    }
    return step;
  });

  if (isLoading) {
    return (
      <AppLayout>
        <DashboardSkeleton />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-1" data-testid="text-dashboard-welcome">
            {t('dashboard.welcome')}
          </h1>
          <p className="text-muted-foreground">
            {t('dashboard.progressSubtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                {t('dashboard.progressTitle')}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center py-6">
              <CircularProgress value={progress.overall} size={140} strokeWidth={10} />
              <p className="text-sm text-muted-foreground mt-4 text-center">
                {t('dashboard.progressSubtitle')}
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 border-primary/30 bg-primary/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                {t('dashboard.nextAction.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <nextAction.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium mb-1">{nextAction.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {nextAction.description}
                  </p>
                  <Link href={nextAction.link}>
                    <Button className="gap-2" data-testid="button-next-action">
                      {t('dashboard.nextAction.cta')}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Link href="/cv-builder">
            <Card className="hover-elevate cursor-pointer h-full">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-chart-1/10 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-chart-1" />
                  </div>
                  <span className="font-medium">{t('nav.cvBuilder')}</span>
                </div>
                <ProgressBar value={progress.cvProgress} size="sm" />
                <p className="text-xs text-muted-foreground mt-2">{Math.round(progress.cvProgress)}% complete</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/interview">
            <Card className="hover-elevate cursor-pointer h-full">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-chart-2/10 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-chart-2" />
                  </div>
                  <span className="font-medium">{t('nav.interview')}</span>
                </div>
                <ProgressBar value={progress.interviewProgress} size="sm" />
                <p className="text-xs text-muted-foreground mt-2">{Math.round(progress.interviewProgress)}% complete</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/skills">
            <Card className="hover-elevate cursor-pointer h-full">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-chart-3/10 flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-chart-3" />
                  </div>
                  <span className="font-medium">{t('nav.skills')}</span>
                </div>
                <ProgressBar value={progress.skillsProgress} size="sm" />
                <p className="text-xs text-muted-foreground mt-2">{Math.round(progress.skillsProgress)}% complete</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('dashboard.roadmap.title')}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {t('dashboard.roadmap.subtitle')}
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {roadmapSteps.map((step, index) => (
                <div 
                  key={step.id}
                  className={cn(
                    'flex items-start gap-4 p-4 rounded-lg transition-colors',
                    step.current && 'bg-primary/5 border border-primary/20',
                    step.locked && 'opacity-50'
                  )}
                  data-testid={`roadmap-step-${step.id}`}
                >
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center',
                      step.completed && 'bg-primary text-primary-foreground',
                      step.current && 'bg-primary/20 text-primary ring-2 ring-primary/30',
                      !step.completed && !step.current && 'bg-muted text-muted-foreground'
                    )}>
                      {step.completed ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : step.locked ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <Circle className="w-3 h-3" />
                      )}
                    </div>
                    {index < roadmapSteps.length - 1 && (
                      <div className={cn(
                        'w-0.5 h-8 mt-2',
                        step.completed ? 'bg-primary' : 'bg-muted'
                      )} />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <h4 className={cn(
                      'font-medium mb-0.5',
                      step.locked && 'text-muted-foreground'
                    )}>
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                  {step.current && (
                    <Button size="sm" className="flex-shrink-0" data-testid={`button-step-${step.id}`}>
                      {t('dashboard.nextAction.cta')}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
