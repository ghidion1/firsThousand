import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ProgressBar } from '@/components/ProgressBar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageSquare,
  Mail,
  Linkedin,
  Clock,
  Users,
  Laptop,
  Lock,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SkillProgress, InsertSkillProgress } from '@shared/schema';

interface SkillModule {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: typeof MessageSquare;
  category: 'essential' | 'professional' | 'technical';
  totalLessons: number;
  completedLessons: number;
  status: 'not_started' | 'in_progress' | 'completed';
  locked: boolean;
}

const iconMap: Record<string, typeof MessageSquare> = {
  communication: MessageSquare,
  email: Mail,
  linkedin: Linkedin,
  timeManagement: Clock,
  networking: Users,
  remoteWork: Laptop,
};

const initialSkillModules: SkillModule[] = [
  {
    id: 'communication',
    titleKey: 'skills.modules.communication.title',
    descriptionKey: 'skills.modules.communication.description',
    icon: MessageSquare,
    category: 'essential',
    totalLessons: 8,
    completedLessons: 0,
    status: 'not_started',
    locked: false,
  },
  {
    id: 'email',
    titleKey: 'skills.modules.email.title',
    descriptionKey: 'skills.modules.email.description',
    icon: Mail,
    category: 'essential',
    totalLessons: 6,
    completedLessons: 3,
    status: 'in_progress',
    locked: false,
  },
  {
    id: 'linkedin',
    titleKey: 'skills.modules.linkedin.title',
    descriptionKey: 'skills.modules.linkedin.description',
    icon: Linkedin,
    category: 'professional',
    totalLessons: 5,
    completedLessons: 5,
    status: 'completed',
    locked: false,
  },
  {
    id: 'timeManagement',
    titleKey: 'skills.modules.timeManagement.title',
    descriptionKey: 'skills.modules.timeManagement.description',
    icon: Clock,
    category: 'professional',
    totalLessons: 7,
    completedLessons: 0,
    status: 'not_started',
    locked: false,
  },
  {
    id: 'networking',
    titleKey: 'skills.modules.networking.title',
    descriptionKey: 'skills.modules.networking.description',
    icon: Users,
    category: 'professional',
    totalLessons: 6,
    completedLessons: 0,
    status: 'not_started',
    locked: true,
  },
  {
    id: 'remoteWork',
    titleKey: 'skills.modules.remoteWork.title',
    descriptionKey: 'skills.modules.remoteWork.description',
    icon: Laptop,
    category: 'technical',
    totalLessons: 8,
    completedLessons: 0,
    status: 'not_started',
    locked: true,
  },
];

function SkillCard({ module, onStartModule }: { module: SkillModule; onStartModule: (id: string) => void }) {
  const { t } = useTranslation();
  const Icon = module.icon;
  const progress = (module.completedLessons / module.totalLessons) * 100;

  return (
    <Card 
      className={cn(
        'relative overflow-hidden transition-opacity',
        module.locked && 'opacity-60'
      )}
      data-testid={`card-skill-${module.id}`}
    >
      {module.locked && (
        <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px] z-10 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Lock className="w-6 h-6" />
            <span className="text-sm font-medium">{t('common.locked')}</span>
          </div>
        </div>
      )}
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start gap-3 mb-4">
          <div className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
            module.status === 'completed' ? 'bg-green-500/10' : 'bg-primary/10'
          )}>
            {module.status === 'completed' ? (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            ) : (
              <Icon className={cn(
                'w-5 h-5',
                module.status === 'in_progress' ? 'text-primary' : 'text-muted-foreground'
              )} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium mb-1 truncate">{t(module.titleKey)}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {t(module.descriptionKey)}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {module.completedLessons}/{module.totalLessons} {t('skills.lessons')}
            </span>
            {module.status === 'completed' && (
              <Badge variant="secondary" className="text-xs bg-green-500/10 text-green-600 dark:text-green-400">
                {t('skills.completed')}
              </Badge>
            )}
          </div>
          <ProgressBar value={progress} size="sm" />
          
          {!module.locked && (
            <Button
              variant={module.status === 'completed' ? 'outline' : 'default'}
              size="sm"
              className="w-full gap-2 mt-2"
              onClick={() => onStartModule(module.id)}
              data-testid={`button-module-${module.id}`}
            >
              {module.status === 'not_started' && (
                <>
                  <Play className="w-3 h-3" />
                  {t('skills.startModule')}
                </>
              )}
              {module.status === 'in_progress' && t('skills.continueModule')}
              {module.status === 'completed' && t('skills.completed')}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function SkillsSkeleton() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Skeleton className="h-8 w-48 mb-2" />
      <Skeleton className="h-4 w-64 mb-8" />
      <Skeleton className="h-16 mb-6" />
      <Skeleton className="h-10 w-96 mb-6" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('all');
  const [skillModules, setSkillModules] = useState<SkillModule[]>(initialSkillModules);
  const [initialized, setInitialized] = useState(false);

  const { data: savedProgress, isLoading } = useQuery<SkillProgress>({
    queryKey: ['/api/skill-progress/current'],
    retry: false,
  });

  useEffect(() => {
    if (savedProgress && !initialized) {
      const loadedModules = initialSkillModules.map(module => {
        const savedModule = savedProgress.modules?.find(m => m.id === module.id);
        if (savedModule) {
          return {
            ...module,
            completedLessons: savedModule.completedLessons ?? 0,
            status: savedModule.status as SkillModule['status'],
            locked: savedModule.locked ?? false,
          };
        }
        return module;
      });
      setSkillModules(loadedModules);
      setInitialized(true);
    } else if (!isLoading && !savedProgress && !initialized) {
      setInitialized(true);
    }
  }, [savedProgress, isLoading, initialized]);

  const saveProgressMutation = useMutation({
    mutationFn: async (progressData: InsertSkillProgress) => {
      return await apiRequest('POST', '/api/skill-progress', progressData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/skill-progress/current'] });
    },
  });

  const handleStartModule = (moduleId: string) => {
    const updatedModules = skillModules.map(m => 
      m.id === moduleId && m.status === 'not_started'
        ? { ...m, status: 'in_progress' as const, completedLessons: 1 }
        : m.id === moduleId && m.status === 'in_progress'
        ? { ...m, completedLessons: Math.min(m.completedLessons + 1, m.totalLessons), status: m.completedLessons + 1 >= m.totalLessons ? 'completed' as const : 'in_progress' as const }
        : m
    );
    setSkillModules(updatedModules);

    const overallProgress = getTotalProgressFromModules(updatedModules);
    const progressData: InsertSkillProgress = {
      modules: updatedModules.map(m => ({
        id: m.id,
        title: m.titleKey,
        description: m.descriptionKey,
        category: m.category,
        totalLessons: m.totalLessons,
        completedLessons: m.completedLessons,
        status: m.status,
        locked: m.locked,
      })),
      overallProgress,
    };
    saveProgressMutation.mutate(progressData);
  };

  const filteredModules = activeTab === 'all' 
    ? skillModules 
    : skillModules.filter(m => m.category === activeTab);

  const getTotalProgressFromModules = (modules: SkillModule[]) => {
    const totalLessons = modules.reduce((acc, m) => acc + m.totalLessons, 0);
    const completedLessons = modules.reduce((acc, m) => acc + m.completedLessons, 0);
    return (completedLessons / totalLessons) * 100;
  };

  const totalProgress = () => getTotalProgressFromModules(skillModules);

  if (isLoading) {
    return (
      <AppLayout>
        <SkillsSkeleton />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-1" data-testid="text-skills-title">
            {t('skills.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('skills.subtitle')}
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{t('common.progress')}</span>
              <span className="text-sm text-muted-foreground">
                {Math.round(totalProgress())}%
              </span>
            </div>
            <ProgressBar value={totalProgress()} size="md" />
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
            <TabsTrigger value="essential" data-testid="tab-essential">
              {t('skills.categories.essential')}
            </TabsTrigger>
            <TabsTrigger value="professional" data-testid="tab-professional">
              {t('skills.categories.professional')}
            </TabsTrigger>
            <TabsTrigger value="technical" data-testid="tab-technical">
              {t('skills.categories.technical')}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredModules.map((module) => (
            <SkillCard 
              key={module.id} 
              module={module} 
              onStartModule={handleStartModule}
            />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
