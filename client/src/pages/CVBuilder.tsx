import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { 
  Plus, 
  Trash2, 
  ChevronDown, 
  Check,
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Languages,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CVData, InsertCVData } from '@shared/schema';

interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  current: boolean;
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

interface LanguageEntry {
  language: string;
  level: string;
}

const emptyPersonalInfo = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  summary: '',
};

function CVBuilderSkeleton() {
  return (
    <div className="flex h-full">
      <div className="flex-1 p-6 border-r">
        <div className="max-w-2xl mx-auto">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64 mb-6" />
          <div className="space-y-4">
            <Skeleton className="h-64" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        </div>
      </div>
      <div className="w-[400px] p-6 hidden lg:block">
        <Skeleton className="h-96" />
      </div>
    </div>
  );
}

export default function CVBuilder() {
  const { t } = useTranslation();
  const [saved, setSaved] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const [personalInfo, setPersonalInfo] = useState(emptyPersonalInfo);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [languages, setLanguages] = useState<LanguageEntry[]>([]);

  const [openSections, setOpenSections] = useState({
    personal: true,
    experience: false,
    education: false,
    skills: false,
    languages: false,
  });

  const { data: cvData, isLoading } = useQuery<CVData>({
    queryKey: ['/api/cv/current'],
    retry: false,
  });

  useEffect(() => {
    if (cvData && !initialized) {
      setPersonalInfo(cvData.personalInfo || emptyPersonalInfo);
      setExperiences(cvData.experience || []);
      setEducation(cvData.education || []);
      setSkills(cvData.skills || []);
      setLanguages(cvData.languages || []);
      setInitialized(true);
    } else if (!isLoading && !cvData && !initialized) {
      setInitialized(true);
    }
  }, [cvData, isLoading, initialized]);

  const saveCVMutation = useMutation({
    mutationFn: async (data: InsertCVData) => {
      return await apiRequest('POST', '/api/cv', data);
    },
    onSuccess: () => {
      setSaved(true);
      queryClient.invalidateQueries({ queryKey: ['/api/cv/current'] });
      setTimeout(() => setSaved(false), 2000);
    },
  });

  const handleSave = () => {
    const cvData: InsertCVData = {
      personalInfo,
      experience: experiences,
      education,
      skills,
      languages,
      lastSaved: new Date().toISOString(),
    };
    saveCVMutation.mutate(cvData);
  };

  useEffect(() => {
    if (!initialized) return;
    const autoSave = setTimeout(() => {
      if (personalInfo.fullName || experiences.length > 0 || education.length > 0 || skills.length > 0) {
        handleSave();
      }
    }, 5000);
    return () => clearTimeout(autoSave);
  }, [personalInfo, experiences, education, skills, languages, initialized]);

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: Date.now().toString(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
        current: false,
      },
    ]);
  };

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    setExperiences(
      experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  const addEducation = () => {
    setEducation([
      ...education,
      {
        id: Date.now().toString(),
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
      },
    ]);
  };

  const removeEducation = (id: string) => {
    setEducation(education.filter((edu) => edu.id !== id));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducation(
      education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const addLanguage = () => {
    setLanguages([...languages, { language: '', level: 'Beginner' }]);
  };

  const removeLanguage = (index: number) => {
    setLanguages(languages.filter((_, i) => i !== index));
  };

  const updateLanguage = (index: number, field: keyof LanguageEntry, value: string) => {
    setLanguages(
      languages.map((lang, i) =>
        i === index ? { ...lang, [field]: value } : lang
      )
    );
  };

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const SectionHeader = ({ 
    section, 
    icon: Icon, 
    title 
  }: { 
    section: keyof typeof openSections;
    icon: typeof User;
    title: string;
  }) => (
    <CollapsibleTrigger className="flex items-center justify-between w-full p-4 hover-elevate rounded-lg">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <span className="font-medium">{title}</span>
      </div>
      <ChevronDown className={cn(
        'w-4 h-4 text-muted-foreground transition-transform',
        openSections[section] && 'rotate-180'
      )} />
    </CollapsibleTrigger>
  );

  if (isLoading) {
    return (
      <AppLayout>
        <CVBuilderSkeleton />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex h-full">
        <div className="flex-1 overflow-auto p-6 border-r">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-semibold mb-1" data-testid="text-cv-title">
                  {t('cv.title')}
                </h1>
                <p className="text-muted-foreground text-sm">
                  {t('cv.subtitle')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {saved && (
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Check className="w-4 h-4 text-green-500" />
                    {t('cv.autoSaved')}
                  </span>
                )}
                <Button 
                  onClick={handleSave} 
                  disabled={saveCVMutation.isPending}
                  data-testid="button-save-cv"
                >
                  {saveCVMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t('common.saving')}
                    </>
                  ) : (
                    t('common.save')
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <Collapsible open={openSections.personal} onOpenChange={() => toggleSection('personal')}>
                  <SectionHeader section="personal" icon={User} title={t('cv.sections.personal')} />
                  <CollapsibleContent>
                    <CardContent className="pt-0 pb-4">
                      <div className="grid gap-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="fullName">{t('cv.fields.fullName')}</Label>
                            <Input
                              id="fullName"
                              value={personalInfo.fullName}
                              onChange={(e) => setPersonalInfo({ ...personalInfo, fullName: e.target.value })}
                              data-testid="input-fullName"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">{t('cv.fields.email')}</Label>
                            <Input
                              id="email"
                              type="email"
                              value={personalInfo.email}
                              onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                              data-testid="input-email"
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone">{t('cv.fields.phone')}</Label>
                            <Input
                              id="phone"
                              value={personalInfo.phone}
                              onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                              data-testid="input-phone"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="location">{t('cv.fields.location')}</Label>
                            <Input
                              id="location"
                              value={personalInfo.location}
                              onChange={(e) => setPersonalInfo({ ...personalInfo, location: e.target.value })}
                              data-testid="input-location"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="summary">{t('cv.fields.summary')}</Label>
                          <Textarea
                            id="summary"
                            value={personalInfo.summary}
                            onChange={(e) => setPersonalInfo({ ...personalInfo, summary: e.target.value })}
                            rows={4}
                            data-testid="input-summary"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              <Card>
                <Collapsible open={openSections.experience} onOpenChange={() => toggleSection('experience')}>
                  <SectionHeader section="experience" icon={Briefcase} title={t('cv.sections.experience')} />
                  <CollapsibleContent>
                    <CardContent className="pt-0 pb-4">
                      <div className="space-y-4">
                        {experiences.map((exp) => (
                          <div key={exp.id} className="p-4 border rounded-lg space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Experience Entry</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeExperience(exp.id)}
                                data-testid={`button-remove-experience-${exp.id}`}
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>{t('cv.fields.company')}</Label>
                                <Input
                                  value={exp.company}
                                  onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                  data-testid={`input-company-${exp.id}`}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>{t('cv.fields.position')}</Label>
                                <Input
                                  value={exp.position}
                                  onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                                  data-testid={`input-position-${exp.id}`}
                                />
                              </div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>{t('cv.fields.startDate')}</Label>
                                <Input
                                  type="month"
                                  value={exp.startDate}
                                  onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                                  data-testid={`input-startDate-${exp.id}`}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>{t('cv.fields.endDate')}</Label>
                                <Input
                                  type="month"
                                  value={exp.endDate}
                                  onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                                  disabled={exp.current}
                                  data-testid={`input-endDate-${exp.id}`}
                                />
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id={`current-${exp.id}`}
                                checked={exp.current}
                                onCheckedChange={(checked) => updateExperience(exp.id, 'current', checked as boolean)}
                                data-testid={`checkbox-current-${exp.id}`}
                              />
                              <Label htmlFor={`current-${exp.id}`} className="text-sm">
                                {t('cv.fields.current')}
                              </Label>
                            </div>
                            <div className="space-y-2">
                              <Label>{t('cv.fields.description')}</Label>
                              <Textarea
                                value={exp.description}
                                onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                rows={3}
                                data-testid={`input-description-${exp.id}`}
                              />
                            </div>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={addExperience}
                          className="w-full gap-2"
                          data-testid="button-add-experience"
                        >
                          <Plus className="w-4 h-4" />
                          {t('cv.actions.addExperience')}
                        </Button>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              <Card>
                <Collapsible open={openSections.education} onOpenChange={() => toggleSection('education')}>
                  <SectionHeader section="education" icon={GraduationCap} title={t('cv.sections.education')} />
                  <CollapsibleContent>
                    <CardContent className="pt-0 pb-4">
                      <div className="space-y-4">
                        {education.map((edu) => (
                          <div key={edu.id} className="p-4 border rounded-lg space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Education Entry</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeEducation(edu.id)}
                                data-testid={`button-remove-education-${edu.id}`}
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                            <div className="space-y-2">
                              <Label>{t('cv.fields.institution')}</Label>
                              <Input
                                value={edu.institution}
                                onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                                data-testid={`input-institution-${edu.id}`}
                              />
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>{t('cv.fields.degree')}</Label>
                                <Input
                                  value={edu.degree}
                                  onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                  data-testid={`input-degree-${edu.id}`}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>{t('cv.fields.field')}</Label>
                                <Input
                                  value={edu.field}
                                  onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                                  data-testid={`input-field-${edu.id}`}
                                />
                              </div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>{t('cv.fields.startDate')}</Label>
                                <Input
                                  type="month"
                                  value={edu.startDate}
                                  onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                                  data-testid={`input-eduStartDate-${edu.id}`}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>{t('cv.fields.endDate')}</Label>
                                <Input
                                  type="month"
                                  value={edu.endDate}
                                  onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                                  data-testid={`input-eduEndDate-${edu.id}`}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={addEducation}
                          className="w-full gap-2"
                          data-testid="button-add-education"
                        >
                          <Plus className="w-4 h-4" />
                          {t('cv.actions.addEducation')}
                        </Button>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              <Card>
                <Collapsible open={openSections.skills} onOpenChange={() => toggleSection('skills')}>
                  <SectionHeader section="skills" icon={Wrench} title={t('cv.sections.skills')} />
                  <CollapsibleContent>
                    <CardContent className="pt-0 pb-4">
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="gap-1 pr-1"
                            >
                              {skill}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-4 w-4 ml-1"
                                onClick={() => removeSkill(skill)}
                                data-testid={`button-remove-skill-${skill}`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add a skill..."
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                            data-testid="input-new-skill"
                          />
                          <Button onClick={addSkill} data-testid="button-add-skill">
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              <Card>
                <Collapsible open={openSections.languages} onOpenChange={() => toggleSection('languages')}>
                  <SectionHeader section="languages" icon={Languages} title={t('cv.sections.languages')} />
                  <CollapsibleContent>
                    <CardContent className="pt-0 pb-4">
                      <div className="space-y-4">
                        {languages.map((lang, index) => (
                          <div key={index} className="flex items-center gap-4">
                            <div className="flex-1">
                              <Input
                                placeholder={t('cv.fields.language')}
                                value={lang.language}
                                onChange={(e) => updateLanguage(index, 'language', e.target.value)}
                                data-testid={`input-language-${index}`}
                              />
                            </div>
                            <div className="w-32">
                              <select
                                value={lang.level}
                                onChange={(e) => updateLanguage(index, 'level', e.target.value)}
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                                data-testid={`select-level-${index}`}
                              >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                                <option value="Native">Native</option>
                              </select>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeLanguage(index)}
                              data-testid={`button-remove-language-${index}`}
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={addLanguage}
                          className="w-full gap-2"
                          data-testid="button-add-language"
                        >
                          <Plus className="w-4 h-4" />
                          {t('cv.actions.addLanguage')}
                        </Button>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            </div>
          </div>
        </div>

        <div className="w-[400px] flex-shrink-0 bg-muted/30 overflow-auto p-6 hidden lg:block">
          <div className="sticky top-0">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              {t('cv.preview')}
              {saved && (
                <Badge variant="secondary" className="text-xs gap-1">
                  <Check className="w-3 h-3" />
                  {t('cv.autoSaved')}
                </Badge>
              )}
            </h2>
            <Card className="bg-background">
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div className="text-center border-b pb-4">
                    <h3 className="text-xl font-semibold">
                      {personalInfo.fullName || 'Your Name'}
                    </h3>
                    <div className="text-sm text-muted-foreground mt-1 space-y-0.5">
                      {personalInfo.email && <div>{personalInfo.email}</div>}
                      {personalInfo.phone && <div>{personalInfo.phone}</div>}
                      {personalInfo.location && <div>{personalInfo.location}</div>}
                    </div>
                  </div>

                  {personalInfo.summary && (
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Professional Summary</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {personalInfo.summary}
                      </p>
                    </div>
                  )}

                  {experiences.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Experience</h4>
                      <div className="space-y-3">
                        {experiences.map((exp) => (
                          <div key={exp.id} className="text-sm">
                            <div className="font-medium">{exp.position || 'Position'}</div>
                            <div className="text-muted-foreground">
                              {exp.company || 'Company'} | {exp.startDate || 'Start'} - {exp.current ? 'Present' : exp.endDate || 'End'}
                            </div>
                            {exp.description && (
                              <p className="text-muted-foreground mt-1 text-xs">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {education.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Education</h4>
                      <div className="space-y-3">
                        {education.map((edu) => (
                          <div key={edu.id} className="text-sm">
                            <div className="font-medium">{edu.degree || 'Degree'} in {edu.field || 'Field'}</div>
                            <div className="text-muted-foreground">
                              {edu.institution || 'Institution'} | {edu.startDate || 'Start'} - {edu.endDate || 'End'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {skills.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        {skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {languages.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Languages</h4>
                      <div className="space-y-1">
                        {languages.map((lang, index) => (
                          <div key={index} className="text-sm flex justify-between">
                            <span>{lang.language || 'Language'}</span>
                            <span className="text-muted-foreground">{lang.level}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
