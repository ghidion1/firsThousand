import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

const onboardingBase = z.object({
  currentSituation: z.string().nullish(),
  mainGoal: z.string().nullish(),
  timeAvailable: z.string().nullish(),
  experienceLevel: z.string().nullish(),
  preferredLanguage: z.string().nullish(),
  completedAt: z.string().nullish(),
});

export const insertOnboardingDataSchema = onboardingBase.partial();
export const onboardingDataSchema = onboardingBase.extend({ 
  id: z.string(), 
  userId: z.string().optional() 
});

export type OnboardingData = z.infer<typeof onboardingDataSchema>;
export type InsertOnboardingData = z.infer<typeof insertOnboardingDataSchema>;

const personalInfoBase = z.object({
  fullName: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  location: z.string().nullish(),
  summary: z.string().nullish(),
});

const experienceItemBase = z.object({
  id: z.string().optional(),
  company: z.string().nullish(),
  position: z.string().nullish(),
  startDate: z.string().nullish(),
  endDate: z.string().nullish(),
  description: z.string().nullish(),
  current: z.boolean().nullish(),
});

const educationItemBase = z.object({
  id: z.string().optional(),
  institution: z.string().nullish(),
  degree: z.string().nullish(),
  field: z.string().nullish(),
  startDate: z.string().nullish(),
  endDate: z.string().nullish(),
});

const languageItemBase = z.object({
  language: z.string().nullish(),
  level: z.string().nullish(),
});

const cvBase = z.object({
  personalInfo: personalInfoBase.partial().nullish(),
  experience: z.array(experienceItemBase.partial()).nullish(),
  education: z.array(educationItemBase.partial()).nullish(),
  skills: z.array(z.string()).nullish(),
  languages: z.array(languageItemBase.partial()).nullish(),
  lastSaved: z.string().nullish(),
});

export const insertCvDataSchema = cvBase.partial();
export const cvDataSchema = cvBase.extend({ 
  id: z.string(), 
  userId: z.string().optional() 
});

export type CVData = z.infer<typeof cvDataSchema>;
export type InsertCVData = z.infer<typeof insertCvDataSchema>;

const interviewItemBase = z.object({
  id: z.string().optional(),
  text: z.string().nullish(),
  completed: z.boolean().nullish(),
});

const interviewTopicBase = z.object({
  id: z.string().optional(),
  title: z.string().nullish(),
  description: z.string().nullish(),
  items: z.array(interviewItemBase.partial()).nullish(),
});

const interviewBase = z.object({
  topics: z.array(interviewTopicBase.partial()).nullish(),
  overallProgress: z.coerce.number().nullish(),
});

export const insertInterviewProgressSchema = interviewBase.partial();
export const interviewProgressSchema = interviewBase.extend({ 
  id: z.string(), 
  userId: z.string().optional() 
});

export type InterviewTopic = z.infer<typeof interviewTopicBase>;
export type InterviewProgress = z.infer<typeof interviewProgressSchema>;
export type InsertInterviewProgress = z.infer<typeof insertInterviewProgressSchema>;

const skillModuleBase = z.object({
  id: z.string().optional(),
  title: z.string().nullish(),
  description: z.string().nullish(),
  category: z.string().nullish(),
  totalLessons: z.coerce.number().nullish(),
  completedLessons: z.coerce.number().nullish(),
  status: z.enum(["not_started", "in_progress", "completed"]).nullish(),
  locked: z.boolean().nullish(),
});

const skillBase = z.object({
  modules: z.array(skillModuleBase.partial()).nullish(),
  overallProgress: z.coerce.number().nullish(),
});

export const insertSkillProgressSchema = skillBase.partial();
export const skillProgressSchema = skillBase.extend({ 
  id: z.string(), 
  userId: z.string().optional() 
});

export type SkillModule = z.infer<typeof skillModuleBase>;
export type SkillProgress = z.infer<typeof skillProgressSchema>;
export type InsertSkillProgress = z.infer<typeof insertSkillProgressSchema>;

const roadmapStepBase = z.object({
  id: z.string().optional(),
  title: z.string().nullish(),
  description: z.string().nullish(),
  completed: z.boolean().nullish(),
  locked: z.boolean().nullish(),
  current: z.boolean().nullish(),
});

const userProgressBase = z.object({
  overallProgress: z.coerce.number().nullish(),
  onboardingCompleted: z.boolean().nullish(),
  cvProgress: z.coerce.number().nullish(),
  interviewProgress: z.coerce.number().nullish(),
  skillsProgress: z.coerce.number().nullish(),
  currentStep: z.string().nullish(),
  nextAction: z.string().nullish(),
  roadmapSteps: z.array(roadmapStepBase.partial()).nullish(),
});

export const insertUserProgressSchema = userProgressBase.partial();
export const userProgressSchema = userProgressBase.extend({ 
  id: z.string(), 
  userId: z.string().optional() 
});

export type UserProgress = z.infer<typeof userProgressSchema>;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
