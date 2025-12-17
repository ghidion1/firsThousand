import { 
  type User, 
  type InsertUser,
  type OnboardingData,
  type InsertOnboardingData,
  type CVData,
  type InsertCVData,
  type InterviewProgress,
  type InsertInterviewProgress,
  type SkillProgress,
  type InsertSkillProgress,
  type UserProgress,
  type InsertUserProgress,
} from "@shared/schema";
import { randomUUID } from "crypto";

const DEMO_USER_ID = 'demo-user';

function deepMerge<T extends Record<string, unknown>>(target: T, source: Record<string, unknown>): T {
  const result = { ...target } as Record<string, unknown>;
  
  for (const key of Object.keys(source)) {
    const sourceVal = source[key];
    const targetVal = result[key];
    
    if (sourceVal === undefined) continue;
    
    if (sourceVal === null) {
      result[key] = null;
    } else if (Array.isArray(sourceVal)) {
      result[key] = sourceVal;
    } else if (
      typeof sourceVal === 'object' &&
      !Array.isArray(sourceVal) &&
      targetVal !== null &&
      typeof targetVal === 'object' &&
      !Array.isArray(targetVal)
    ) {
      result[key] = deepMerge(
        targetVal as Record<string, unknown>,
        sourceVal as Record<string, unknown>
      );
    } else {
      result[key] = sourceVal;
    }
  }
  
  return result as T;
}

const defaultOnboarding: Omit<OnboardingData, 'id'> = {
  currentSituation: null,
  mainGoal: null,
  timeAvailable: null,
  experienceLevel: null,
  preferredLanguage: null,
  completedAt: null,
};

const defaultCV: Omit<CVData, 'id'> = {
  personalInfo: null,
  experience: null,
  education: null,
  skills: null,
  languages: null,
  lastSaved: null,
};

const defaultInterview: Omit<InterviewProgress, 'id'> = {
  topics: null,
  overallProgress: null,
};

const defaultSkills: Omit<SkillProgress, 'id'> = {
  modules: null,
  overallProgress: null,
};

const defaultProgress: Omit<UserProgress, 'id'> = {
  overallProgress: null,
  onboardingCompleted: null,
  cvProgress: null,
  interviewProgress: null,
  skillsProgress: null,
  currentStep: null,
  nextAction: null,
  roadmapSteps: null,
};

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCurrentOnboardingData(): Promise<OnboardingData | undefined>;
  saveOnboardingData(data: InsertOnboardingData): Promise<OnboardingData>;
  
  getCurrentCVData(): Promise<CVData | undefined>;
  saveCVData(data: InsertCVData): Promise<CVData>;
  
  getCurrentInterviewProgress(): Promise<InterviewProgress | undefined>;
  saveInterviewProgress(data: InsertInterviewProgress): Promise<InterviewProgress>;
  
  getCurrentSkillProgress(): Promise<SkillProgress | undefined>;
  saveSkillProgress(data: InsertSkillProgress): Promise<SkillProgress>;
  
  getCurrentUserProgress(): Promise<UserProgress | undefined>;
  saveUserProgress(data: InsertUserProgress): Promise<UserProgress>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private onboardingData: OnboardingData | null;
  private cvData: CVData | null;
  private interviewProgress: InterviewProgress | null;
  private skillProgress: SkillProgress | null;
  private userProgress: UserProgress | null;

  constructor() {
    this.users = new Map();
    this.onboardingData = null;
    this.cvData = null;
    this.interviewProgress = null;
    this.skillProgress = null;
    this.userProgress = null;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCurrentOnboardingData(): Promise<OnboardingData | undefined> {
    return this.onboardingData || undefined;
  }

  async saveOnboardingData(data: InsertOnboardingData): Promise<OnboardingData> {
    const id = this.onboardingData?.id || `onboarding-${DEMO_USER_ID}`;
    const existing = this.onboardingData || { ...defaultOnboarding, id };
    this.onboardingData = deepMerge(existing as Record<string, unknown>, data as Record<string, unknown>) as OnboardingData;
    this.onboardingData.id = id;
    return this.onboardingData;
  }

  async getCurrentCVData(): Promise<CVData | undefined> {
    return this.cvData || undefined;
  }

  async saveCVData(data: InsertCVData): Promise<CVData> {
    const id = this.cvData?.id || `cv-${DEMO_USER_ID}`;
    const existing = this.cvData || { ...defaultCV, id };
    this.cvData = deepMerge(existing as Record<string, unknown>, data as Record<string, unknown>) as CVData;
    this.cvData.id = id;
    return this.cvData;
  }

  async getCurrentInterviewProgress(): Promise<InterviewProgress | undefined> {
    return this.interviewProgress || undefined;
  }

  async saveInterviewProgress(data: InsertInterviewProgress): Promise<InterviewProgress> {
    const id = this.interviewProgress?.id || `interview-${DEMO_USER_ID}`;
    const existing = this.interviewProgress || { ...defaultInterview, id };
    this.interviewProgress = deepMerge(existing as Record<string, unknown>, data as Record<string, unknown>) as InterviewProgress;
    this.interviewProgress.id = id;
    return this.interviewProgress;
  }

  async getCurrentSkillProgress(): Promise<SkillProgress | undefined> {
    return this.skillProgress || undefined;
  }

  async saveSkillProgress(data: InsertSkillProgress): Promise<SkillProgress> {
    const id = this.skillProgress?.id || `skills-${DEMO_USER_ID}`;
    const existing = this.skillProgress || { ...defaultSkills, id };
    this.skillProgress = deepMerge(existing as Record<string, unknown>, data as Record<string, unknown>) as SkillProgress;
    this.skillProgress.id = id;
    return this.skillProgress;
  }

  async getCurrentUserProgress(): Promise<UserProgress | undefined> {
    return this.userProgress || undefined;
  }

  async saveUserProgress(data: InsertUserProgress): Promise<UserProgress> {
    const id = this.userProgress?.id || `progress-${DEMO_USER_ID}`;
    const existing = this.userProgress || { ...defaultProgress, id };
    this.userProgress = deepMerge(existing as Record<string, unknown>, data as Record<string, unknown>) as UserProgress;
    this.userProgress.id = id;
    return this.userProgress;
  }
}

export const storage = new MemStorage();
