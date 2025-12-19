import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ProgressBar } from '@/components/ProgressBar';
import { ChecklistItem } from '@/components/ChecklistItem';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { 
  ChevronDown,
  MessageCircle,
  Code,
  Building2,
  Presentation,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { InterviewProgress, InsertInterviewProgress } from '@shared/schema';

interface ChecklistItemData {
  id: string;
  text: string;
  completed: boolean;
}

interface Topic {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: typeof MessageCircle;
  items: ChecklistItemData[];
}

const initialTopics: Topic[] = [
  {
    id: 'behavioral',
    titleKey: 'interview.topics.behavioral.title',
    descriptionKey: 'interview.topics.behavioral.description',
    icon: MessageCircle,
    items: [
      { id: 'b1', text: 'Practice the STAR method for answering behavioral questions', completed: false },
      { id: 'b2', text: 'Prepare 5 stories about your achievements', completed: false },
      { id: 'b3', text: 'Think about challenges you\'ve overcome', completed: false },
      { id: 'b4', text: 'Prepare examples of teamwork and collaboration', completed: false },
      { id: 'b5', text: 'Practice talking about a time you failed and learned', completed: false },
    ],
  },
  {
    id: 'technical',
    titleKey: 'interview.topics.technical.title',
    descriptionKey: 'interview.topics.technical.description',
    icon: Code,
    items: [
      { id: 't1', text: 'Review common technical questions for your field', completed: false },
      { id: 't2', text: 'Practice explaining your technical experience clearly', completed: false },
      { id: 't3', text: 'Prepare to discuss projects you\'ve worked on', completed: false },
      { id: 't4', text: 'Research industry-specific terminology', completed: false },
    ],
  },
  {
    id: 'company',
    titleKey: 'interview.topics.company.title',
    descriptionKey: 'interview.topics.company.description',
    icon: Building2,
    items: [
      { id: 'c1', text: 'Research the company\'s mission and values', completed: false },
      { id: 'c2', text: 'Understand the company\'s products or services', completed: false },
      { id: 'c3', text: 'Look up recent news about the company', completed: false },
      { id: 'c4', text: 'Check the company culture on LinkedIn and Glassdoor', completed: false },
      { id: 'c5', text: 'Prepare thoughtful questions to ask the interviewer', completed: false },
    ],
  },
  {
    id: 'presentation',
    titleKey: 'interview.topics.presentation.title',
    descriptionKey: 'interview.topics.presentation.description',
    icon: Presentation,
    items: [
      { id: 'p1', text: 'Prepare your 2-minute self-introduction pitch', completed: false },
      { id: 'p2', text: 'Practice speaking slowly and clearly', completed: false },
      { id: 'p3', text: 'Work on maintaining eye contact', completed: false },
      { id: 'p4', text: 'Choose professional attire for the interview', completed: false },
      { id: 'p5', text: 'Practice positive body language', completed: false },
    ],
  },
];

const iconMap: Record<string, typeof MessageCircle> = {
  behavioral: MessageCircle,
  technical: Code,
  company: Building2,
  presentation: Presentation,
};

function InterviewSkeleton() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Skeleton className="h-8 w-48 mb-2" />
      <Skeleton className="h-4 w-64 mb-8" />
      <Skeleton className="h-16 mb-6" />
      <div className="space-y-4">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
    </div>
  );
}

export default function Interview() {
  const { t } = useTranslation();
  const [topics, setTopics] = useState<Topic[]>(initialTopics);
  const [initialized, setInitialized] = useState(false);
  const [openTopics, setOpenTopics] = useState<Record<string, boolean>>({
    behavioral: true,
  });

  const { data: savedProgress, isLoading } = useQuery<InterviewProgress>({
    queryKey: ['/api/interview-progress/current'],
    retry: false,
  });

  useEffect(() => {
    if (savedProgress && !initialized) {
      const loadedTopics = initialTopics.map(topic => {
        const savedTopic = savedProgress.topics?.find(t => t.id === topic.id);
        if (savedTopic) {
          return {
            ...topic,
            items: topic.items.map(item => {
              const savedItem = savedTopic.items?.find(i => i.id === item.id);
              return savedItem ? { ...item, completed: savedItem.completed ?? false } : item;
            }),
          };
        }
        return topic;
      });
      setTopics(loadedTopics);
      setInitialized(true);
    } else if (!isLoading && !savedProgress && !initialized) {
      setInitialized(true);
    }
  }, [savedProgress, isLoading, initialized]);

  const saveProgressMutation = useMutation({
    mutationFn: async (progressData: InsertInterviewProgress) => {
      return await apiRequest('POST', '/api/interview-progress', progressData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/interview-progress/current'] });
    },
  });

  const toggleTopic = (topicId: string) => {
    setOpenTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  };

  const toggleItem = (topicId: string, itemId: string) => {
    const updatedTopics = topics.map((topic) =>
      topic.id === topicId
        ? {
            ...topic,
            items: topic.items.map((item) =>
              item.id === itemId ? { ...item, completed: !item.completed } : item
            ),
          }
        : topic
    );
    setTopics(updatedTopics);
    
    const overallProgress = getOverallProgressFromTopics(updatedTopics);
    const progressData: InsertInterviewProgress = {
      topics: updatedTopics.map(t => ({
        id: t.id,
        title: t.titleKey,
        description: t.descriptionKey,
        items: t.items,
      })),
      overallProgress,
    };
    saveProgressMutation.mutate(progressData);
  };

  const getTopicProgress = (topic: Topic) => {
    const completed = topic.items.filter((item) => item.completed).length;
    return (completed / topic.items.length) * 100;
  };

  const getOverallProgressFromTopics = (topicsList: Topic[]) => {
    const totalItems = topicsList.reduce((acc, topic) => acc + topic.items.length, 0);
    const completedItems = topicsList.reduce(
      (acc, topic) => acc + topic.items.filter((item) => item.completed).length,
      0
    );
    return (completedItems / totalItems) * 100;
  };

  const getOverallProgress = () => getOverallProgressFromTopics(topics);

  if (isLoading) {
    return (
      <AppLayout>
        <InterviewSkeleton />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-1" data-testid="text-interview-title">
            {t('interview.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('interview.subtitle')}
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{t('common.progress')}</span>
              <span className="text-sm text-muted-foreground">
                {Math.round(getOverallProgress())}%
              </span>
            </div>
            <ProgressBar value={getOverallProgress()} size="md" />
          </CardContent>
        </Card>

        <div className="space-y-4">
          {topics.map((topic) => {
            const progress = getTopicProgress(topic);
            const Icon = topic.icon;
            const isOpen = openTopics[topic.id];

            return (
              <Card key={topic.id} data-testid={`card-topic-${topic.id}`}>
                <Collapsible open={isOpen} onOpenChange={() => toggleTopic(topic.id)}>
                  <CollapsibleTrigger className="w-full">
                    <CardHeader className="py-4 hover-elevate rounded-t-lg">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="flex items-center justify-between gap-4">
                            <CardTitle className="text-base">{t(topic.titleKey)}</CardTitle>
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-muted-foreground">
                                {Math.round(progress)}%
                              </span>
                              <ChevronDown className={cn(
                                'w-4 h-4 text-muted-foreground transition-transform',
                                isOpen && 'rotate-180'
                              )} />
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {t(topic.descriptionKey)}
                          </p>
                          <div className="mt-3">
                            <ProgressBar value={progress} size="sm" />
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="pt-0 pb-4">
                      <div className="space-y-1 ml-14">
                        {topic.items.map((item) => (
                          <ChecklistItem
                            key={item.id}
                            id={item.id}
                            text={item.text}
                            completed={item.completed}
                            onToggle={() => toggleItem(topic.id, item.id)}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
