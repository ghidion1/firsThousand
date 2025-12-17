import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertOnboardingDataSchema, 
  insertCvDataSchema,
  insertInterviewProgressSchema,
  insertSkillProgressSchema,
  insertUserProgressSchema,
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/onboarding/current", async (req, res) => {
    try {
      const result = await storage.getCurrentOnboardingData();
      res.json(result || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to get onboarding data" });
    }
  });

  app.post("/api/onboarding", async (req, res) => {
    try {
      const data = insertOnboardingDataSchema.parse(req.body);
      const result = await storage.saveOnboardingData(data);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to save onboarding data" });
      }
    }
  });

  app.get("/api/cv/current", async (req, res) => {
    try {
      const result = await storage.getCurrentCVData();
      res.json(result || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to get CV data" });
    }
  });

  app.post("/api/cv", async (req, res) => {
    try {
      const data = insertCvDataSchema.parse(req.body);
      const result = await storage.saveCVData(data);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to save CV data" });
      }
    }
  });

  app.get("/api/interview-progress/current", async (req, res) => {
    try {
      const result = await storage.getCurrentInterviewProgress();
      res.json(result || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to get interview progress" });
    }
  });

  app.post("/api/interview-progress", async (req, res) => {
    try {
      const data = insertInterviewProgressSchema.parse(req.body);
      const result = await storage.saveInterviewProgress(data);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to save interview progress" });
      }
    }
  });

  app.get("/api/skill-progress/current", async (req, res) => {
    try {
      const result = await storage.getCurrentSkillProgress();
      res.json(result || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to get skill progress" });
    }
  });

  app.post("/api/skill-progress", async (req, res) => {
    try {
      const data = insertSkillProgressSchema.parse(req.body);
      const result = await storage.saveSkillProgress(data);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to save skill progress" });
      }
    }
  });

  app.get("/api/user-progress/current", async (req, res) => {
    try {
      const result = await storage.getCurrentUserProgress();
      res.json(result || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to get user progress" });
    }
  });

  app.post("/api/user-progress", async (req, res) => {
    try {
      const data = insertUserProgressSchema.parse(req.body);
      const result = await storage.saveUserProgress(data);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        res.status(500).json({ error: "Failed to save user progress" });
      }
    }
  });

  return httpServer;
}
