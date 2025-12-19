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

// Simple in-memory user store (in production, use a real database)
const users = new Map<string, { id: number; name: string; email: string; password: string }>();

// Pre-populate with demo accounts
users.set("demo@example.com", {
  id: 1,
  name: "Demo User",
  email: "demo@example.com",
  password: "demo123"
});

users.set("test@test.com", {
  id: 2,
  name: "Test User",
  email: "test@test.com",
  password: "test123"
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }
      
      // Check if user exists
      const user = users.get(email.toLowerCase());
      
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      // Validate password
      if (user.password !== password) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      // Generate token
      const token = `token-${user.id}-${Date.now()}`;
      
      // Return user without password
      res.json({ 
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }, 
        token 
      });
    } catch (error) {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { name, email, password } = req.body;
      
      if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email, and password are required" });
      }
      
      // Check if email is valid
      if (!email.includes('@')) {
        return res.status(400).json({ message: "Invalid email format" });
      }
      
      // Check if password is strong enough
      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      
      // Check if user already exists
      if (users.has(email.toLowerCase())) {
        return res.status(400).json({ message: "Email already registered" });
      }
      
      // Create new user
      const newUser = {
        id: users.size + 1,
        name: name,
        email: email.toLowerCase(),
        password: password
      };
      
      users.set(email.toLowerCase(), newUser);
      
      // Generate token
      const token = `token-${newUser.id}-${Date.now()}`;
      
      // Return user without password
      res.json({ 
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email
        }, 
        token 
      });
    } catch (error) {
      res.status(400).json({ message: "Registration failed" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    // In production, this would invalidate the token
    res.json({ message: "Logged out successfully" });
  });

  app.get("/auth/google", async (req, res) => {
    const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
    const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/auth/google/callback';
    
    // If no credentials configured, use demo mode
    if (!GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID === 'your_client_id_here') {
      const user = {
        id: 1,
        name: "Demo User",
        email: "demo@example.com",
      };
      const token = `demo-token-${Date.now()}`;
      return res.redirect(`/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(user))}`);
    }
    
    // Real Google OAuth URL
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${GOOGLE_CLIENT_ID}&` +
      `redirect_uri=${encodeURIComponent(REDIRECT_URI)}&` +
      `response_type=code&` +
      `scope=${encodeURIComponent('openid email profile')}&` +
      `access_type=offline&` +
      `prompt=select_account`;
    
    res.redirect(googleAuthUrl);
  });

  app.get("/auth/google/callback", async (req, res) => {
    const { code } = req.query;
    const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
    const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
    const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/auth/google/callback';
    
    if (!code) {
      return res.redirect('/?error=auth_failed');
    }
    
    try {
      // Exchange code for tokens
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code: code as string,
          client_id: GOOGLE_CLIENT_ID!,
          client_secret: GOOGLE_CLIENT_SECRET!,
          redirect_uri: REDIRECT_URI,
          grant_type: 'authorization_code',
        }),
      });
      
      const tokens = await tokenResponse.json();
      
      if (!tokens.access_token) {
        throw new Error('No access token received');
      }
      
      // Get user info from Google
      const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      
      const googleUser = await userInfoResponse.json();
      
      // Create or update user in our system
      let user = users.get(googleUser.email.toLowerCase());
      
      if (!user) {
        user = {
          id: users.size + 1,
          name: googleUser.name,
          email: googleUser.email.toLowerCase(),
          password: '' // Google OAuth users don't have passwords
        };
        users.set(googleUser.email.toLowerCase(), user);
      }
      
      // Generate token
      const token = `token-${user.id}-${Date.now()}`;
      
      // Redirect to frontend with auth data
      res.redirect(`/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email
      }))}`);
    } catch (error) {
      console.error('Google OAuth error:', error);
      res.redirect('/?error=auth_failed');
    }
  });
  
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

  app.post("/api/cv/translate", async (req, res) => {
    try {
      const { cvData, targetLanguage } = req.body;
      
      console.log('Translation request:', { targetLanguage, hasCvData: !!cvData });
      
      if (!cvData || !targetLanguage) {
        return res.status(400).json({ error: "CV data and target language are required" });
      }

      // Check if API key is configured
      if (!process.env.GROQ_API_KEY) {
        console.error('GROQ_API_KEY not configured');
        return res.status(500).json({ 
          error: "Translation service not configured. Please add GROQ_API_KEY to your .env file." 
        });
      }

      // Prepare the CV content for translation
      const contentToTranslate = {
        summary: cvData.personalInfo?.summary || '',
        experiences: cvData.experience?.map((exp: any) => ({
          position: exp.position,
          company: exp.company,
          description: exp.description
        })) || [],
        education: cvData.education?.map((edu: any) => ({
          degree: edu.degree,
          field: edu.field,
          institution: edu.institution
        })) || [],
        skills: cvData.skills || []
      };

      console.log('Content to translate:', JSON.stringify(contentToTranslate, null, 2));

      // Create translation prompt
      const prompt = `Translate the following CV content to ${targetLanguage}. Maintain professional tone and keep the structure. Return ONLY a JSON object with the translated content, nothing else.

CV Content:
${JSON.stringify(contentToTranslate, null, 2)}

Return format:
{
  "summary": "translated summary",
  "experiences": [{"position": "translated", "company": "keep original", "description": "translated"}],
  "education": [{"degree": "translated", "field": "translated", "institution": "keep original"}],
  "skills": ["translated skill 1", "translated skill 2"]
}`;

      console.log('Calling Groq AI API...');
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are a professional translator. Respond only with valid JSON, no additional text."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.3,
          stream: false
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Groq AI API error:', {
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries()),
          body: errorText
        });
        throw new Error(`AI translation failed: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('Groq AI response received');
      
      const translatedContent = JSON.parse(data.choices[0].message.content);

      // Merge translated content back into CV data
      const translatedData = {
        ...cvData,
        personalInfo: {
          ...cvData.personalInfo,
          summary: translatedContent.summary
        },
        experience: cvData.experience?.map((exp: any, index: number) => ({
          ...exp,
          position: translatedContent.experiences[index]?.position || exp.position,
          description: translatedContent.experiences[index]?.description || exp.description
        })),
        education: cvData.education?.map((edu: any, index: number) => ({
          ...edu,
          degree: translatedContent.education[index]?.degree || edu.degree,
          field: translatedContent.education[index]?.field || edu.field
        })),
        skills: translatedContent.skills || cvData.skills
      };

      console.log('Translation successful');
      res.json({ translatedData });
    } catch (error) {
      console.error('Translation error:', error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to translate CV" 
      });
    }
  });

  app.post("/api/cv/export/pdf", async (req, res) => {
    try {
      const { cvData, language } = req.body;
      
      if (!cvData) {
        return res.status(400).json({ error: "CV data is required" });
      }

      // Import jsPDF dynamically
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF();
      
      let yPos = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      
      // Header - Personal Info
      doc.setFontSize(24);
      doc.text(cvData.personalInfo?.fullName || 'Your Name', margin, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      if (cvData.personalInfo?.email) {
        doc.text(cvData.personalInfo.email, margin, yPos);
        yPos += 5;
      }
      if (cvData.personalInfo?.phone) {
        doc.text(cvData.personalInfo.phone, margin, yPos);
        yPos += 5;
      }
      if (cvData.personalInfo?.location) {
        doc.text(cvData.personalInfo.location, margin, yPos);
        yPos += 5;
      }
      
      yPos += 5;
      doc.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 10;
      
      // Summary
      if (cvData.personalInfo?.summary) {
        doc.setFontSize(14);
        doc.text('Professional Summary', margin, yPos);
        yPos += 7;
        
        doc.setFontSize(10);
        const summaryLines = doc.splitTextToSize(cvData.personalInfo.summary, pageWidth - 2 * margin);
        doc.text(summaryLines, margin, yPos);
        yPos += summaryLines.length * 5 + 10;
      }
      
      // Experience
      if (cvData.experience && cvData.experience.length > 0) {
        doc.setFontSize(14);
        doc.text('Work Experience', margin, yPos);
        yPos += 7;
        
        cvData.experience.forEach((exp: any) => {
          if (yPos > 250) {
            doc.addPage();
            yPos = 20;
          }
          
          doc.setFontSize(12);
          doc.text(exp.position || 'Position', margin, yPos);
          yPos += 5;
          
          doc.setFontSize(10);
          doc.text(exp.company || 'Company', margin, yPos);
          yPos += 5;
          
          doc.text(`${exp.startDate || 'Start'} - ${exp.current ? 'Present' : exp.endDate || 'End'}`, margin, yPos);
          yPos += 5;
          
          if (exp.description) {
            const descLines = doc.splitTextToSize(exp.description, pageWidth - 2 * margin);
            doc.text(descLines, margin, yPos);
            yPos += descLines.length * 5;
          }
          
          yPos += 8;
        });
      }
      
      // Education
      if (cvData.education && cvData.education.length > 0) {
        if (yPos > 220) {
          doc.addPage();
          yPos = 20;
        }
        
        doc.setFontSize(14);
        doc.text('Education', margin, yPos);
        yPos += 7;
        
        cvData.education.forEach((edu: any) => {
          if (yPos > 250) {
            doc.addPage();
            yPos = 20;
          }
          
          doc.setFontSize(12);
          doc.text(`${edu.degree || 'Degree'} in ${edu.field || 'Field'}`, margin, yPos);
          yPos += 5;
          
          doc.setFontSize(10);
          doc.text(edu.institution || 'Institution', margin, yPos);
          yPos += 5;
          
          doc.text(`${edu.startDate || 'Start'} - ${edu.endDate || 'End'}`, margin, yPos);
          yPos += 8;
        });
      }
      
      // Skills
      if (cvData.skills && cvData.skills.length > 0) {
        if (yPos > 240) {
          doc.addPage();
          yPos = 20;
        }
        
        doc.setFontSize(14);
        doc.text('Skills', margin, yPos);
        yPos += 7;
        
        doc.setFontSize(10);
        const skillsText = cvData.skills.join(', ');
        const skillsLines = doc.splitTextToSize(skillsText, pageWidth - 2 * margin);
        doc.text(skillsLines, margin, yPos);
        yPos += skillsLines.length * 5 + 8;
      }
      
      // Languages
      if (cvData.languages && cvData.languages.length > 0) {
        if (yPos > 240) {
          doc.addPage();
          yPos = 20;
        }
        
        doc.setFontSize(14);
        doc.text('Languages', margin, yPos);
        yPos += 7;
        
        doc.setFontSize(10);
        cvData.languages.forEach((lang: any) => {
          doc.text(`${lang.language || 'Language'}: ${lang.level || 'Level'}`, margin, yPos);
          yPos += 5;
        });
      }
      
      const pdfBuffer = doc.output('arraybuffer');
      
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=CV_${cvData.personalInfo?.fullName?.replace(/\s+/g, '_') || 'Document'}.pdf`);
      res.send(Buffer.from(pdfBuffer));
    } catch (error) {
      console.error('PDF export error:', error);
      res.status(500).json({ error: "Failed to generate PDF" });
    }
  });

  app.post("/api/cv/export/docx", async (req, res) => {
    try {
      const { cvData, language } = req.body;
      
      if (!cvData) {
        return res.status(400).json({ error: "CV data is required" });
      }

      // Import docx dynamically
      const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } = await import('docx');
      
      const sections: any[] = [];
      
      // Header - Personal Info with styling
      sections.push(
        new Paragraph({
          children: [
            new TextRun({
              text: cvData.personalInfo?.fullName || 'Your Name',
              bold: true,
              size: 32,
              color: "2563EB",
            })
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
        })
      );
      
      const contactInfo: string[] = [];
      if (cvData.personalInfo?.email) contactInfo.push(`📧 ${cvData.personalInfo.email}`);
      if (cvData.personalInfo?.phone) contactInfo.push(`📞 ${cvData.personalInfo.phone}`);
      if (cvData.personalInfo?.location) contactInfo.push(`📍 ${cvData.personalInfo.location}`);
      
      if (contactInfo.length > 0) {
        sections.push(new Paragraph({
          children: [
            new TextRun({
              text: contactInfo.join('  •  '),
              size: 20,
            })
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 300 },
        }));
      }
      
      // Add a horizontal line
      sections.push(new Paragraph({
        border: {
          bottom: {
            color: "2563EB",
            space: 1,
            style: BorderStyle.SINGLE,
            size: 6,
          },
        },
        spacing: { after: 200 },
      }));
      
      // Summary with background color effect
      if (cvData.personalInfo?.summary) {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: '📄 PROFESSIONAL SUMMARY',
                bold: true,
                size: 24,
                color: "2563EB",
              })
            ],
            spacing: { before: 200, after: 150 },
          })
        );
        sections.push(new Paragraph({ text: cvData.personalInfo.summary }));
        sections.push(new Paragraph({ text: '' }));
      }
      
      // Experience
      if (cvData.experience && cvData.experience.length > 0) {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: '💼 WORK EXPERIENCE',
                bold: true,
                size: 24,
                color: "2563EB",
              })
            ],
            spacing: { before: 300, after: 150 },
          })
        );
        
        cvData.experience.forEach((exp: any, index: number) => {
          sections.push(new Paragraph({
            children: [
              new TextRun({ 
                text: exp.position || 'Position', 
                bold: true,
                size: 24,
              }),
            ],
            spacing: { before: index > 0 ? 200 : 0, after: 50 },
          }));
          
          sections.push(new Paragraph({
            children: [
              new TextRun({
                text: exp.company || 'Company',
                bold: true,
                color: "2563EB",
              })
            ],
            spacing: { after: 50 },
          }));
          
          sections.push(new Paragraph({
            children: [
              new TextRun({
                text: `${exp.startDate || 'Start'} - ${exp.current ? 'Present' : exp.endDate || 'End'}`,
                size: 18,
                italics: true,
              })
            ],
            spacing: { after: 100 },
          }));
          
          if (exp.description) {
            sections.push(new Paragraph({ 
              text: exp.description,
              spacing: { after: 150 },
            }));
          }
          
          sections.push(new Paragraph({ text: '' }));
        });
      }
      
      // Education
      if (cvData.education && cvData.education.length > 0) {
        sections.push(
          new Paragraph({
            text: 'Education',
            heading: HeadingLevel.HEADING_2,
          })
        );
        
        cvData.education.forEach((edu: any) => {
          sections.push(new Paragraph({
            children: [
              new TextRun({ text: `${edu.degree || 'Degree'} in ${edu.field || 'Field'}`, bold: true }),
            ],
          }));
          
          sections.push(new Paragraph({ text: edu.institution || 'Institution' }));
          sections.push(new Paragraph({
            text: `${edu.startDate || 'Start'} - ${edu.endDate || 'End'}`,
          }));
          sections.push(new Paragraph({ text: '' }));
        });
      }
      
      // Skills
      if (cvData.skills && cvData.skills.length > 0) {
        sections.push(
          new Paragraph({
            text: 'Skills',
            heading: HeadingLevel.HEADING_2,
          })
        );
        sections.push(new Paragraph({ text: cvData.skills.join(', ') }));
        sections.push(new Paragraph({ text: '' }));
      }
      
      // Languages
      if (cvData.languages && cvData.languages.length > 0) {
        sections.push(
          new Paragraph({
            text: 'Languages',
            heading: HeadingLevel.HEADING_2,
          })
        );
        
        cvData.languages.forEach((lang: any) => {
          sections.push(new Paragraph({
            text: `${lang.language || 'Language'}: ${lang.level || 'Level'}`,
          }));
        });
      }
      
      const doc = new Document({
        sections: [{
          properties: {},
          children: sections,
        }],
      });
      
      const buffer = await Packer.toBuffer(doc);
      
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename=CV_${cvData.personalInfo?.fullName?.replace(/\s+/g, '_') || 'Document'}.docx`);
      res.send(buffer);
    } catch (error) {
      console.error('DOCX export error:', error);
      res.status(500).json({ error: "Failed to generate DOCX" });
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

  app.post("/api/ai/improve-experience", async (req, res) => {
    try {
      const { position, description, language } = req.body;
      
      const apiKey = process.env.XAI_API_KEY;
      
      const prompt = `Improve this job experience description to make it more professional, impactful, and concise. Position: ${position}. Current description: ${description}. Respond with only the improved description, no additional text.`;
      
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "grok-beta",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      });
      
      let improved = description;
      if (!response.ok) {
        // Fallback improvement when API fails
        improved = description
          .replace(/\b(i|I)\b/g, 'I') // Capitalize 'I'
          .replace(/([.!?]\s*)([a-z])/g, (_match: string, p1: string, p2: string) => p1 + p2.toUpperCase()) // Capitalize after punctuation
          .replace(/\s+/g, ' ') // Remove extra spaces
          .trim();
        
        if (!improved || improved.length < 10) {
          improved = `Responsible for ${position.toLowerCase()} duties including daily operations, team coordination, and achieving departmental goals.`;
        }
      } else {
        const data = await response.json();
        improved = data.choices[0].message.content.trim();
      }
      
      res.json({ improved });
    } catch (error) {
      console.error("Error calling Grok API:", error);
      res.status(500).json({ error: "Failed to improve experience" });
    }
  });

  app.post("/api/ai/cv-suggestions", async (req, res) => {
    try {
      const { personalInfo, experience, education, skills, languages } = req.body;
      
      const apiKey = process.env.XAI_API_KEY;
      
      const cvSummary = `
Personal Info: ${JSON.stringify(personalInfo)}
Experience: ${JSON.stringify(experience)}
Education: ${JSON.stringify(education)}
Skills: ${JSON.stringify(skills)}
Languages: ${JSON.stringify(languages)}
      `;
      
      const prompt = `Analyze this CV data and provide specific, actionable suggestions to make it better. Focus on:
1. Missing important sections or information
2. Ways to strengthen existing content
3. Professional presentation improvements
4. Industry-specific recommendations
5. Quantifiable achievements to add
Provide 5-7 specific suggestions in a numbered list. Be concise but helpful.`;
      
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "grok-beta",
          messages: [
            {
              role: "user",
              content: prompt + "\n\nCV Data:\n" + cvSummary,
            },
          ],
          max_tokens: 800,
          temperature: 0.7,
        }),
      });
      
      let suggestions = "";
      if (!response.ok) {
        // Fallback suggestions when API fails
        suggestions = `1. Add quantifiable achievements to your experience descriptions (e.g., "Increased team productivity by 25%" instead of "Improved productivity")
2. Include relevant skills and technologies you've worked with
3. Add a professional summary highlighting your key strengths and career goals
4. Consider adding volunteer work or projects if you have limited work experience
5. Ensure all dates are included and consistent formatting is used
6. Tailor your CV for each job application by emphasizing relevant experience
7. Use action verbs (Led, Developed, Implemented, Managed) to start bullet points`;
      } else {
        const data = await response.json();
        suggestions = data.choices[0].message.content.trim();
      }
      
      res.json({ suggestions });
    } catch (error) {
      console.error("Error getting CV suggestions:", error);
      res.status(500).json({ error: "Failed to get CV suggestions" });
    }
  });

  app.post("/api/ai/cv-assistant", async (req, res) => {
    try {
      const { messages, currentData, language } = req.body;

      if (!process.env.GROQ_API_KEY) {
        return res.status(500).json({ error: "AI service not configured" });
      }

      // Get the last user message
      const lastMessage = messages[messages.length - 1];
      const conversationHistory = messages.slice(0, -1);

      // Check if we have enough information to generate CV
      const hasEnoughInfo = conversationHistory.length >= 4;

      const languageNames: Record<string, string> = {
        en: 'English',
        es: 'Spanish',
        ro: 'Romanian',
        ru: 'Russian',
        de: 'German'
      };

      const targetLanguage = languageNames[language] || 'English';

      let systemPrompt = `You are an expert CV writing assistant. IMPORTANT: Respond ONLY in ${targetLanguage} language.

Your job is to:
1. Ask the user questions about their work experience, education, and skills IN ${targetLanguage}
2. After gathering enough information (at least 3 exchanges), generate a complete CV in JSON format
3. Be friendly, professional, and encouraging
4. ALL your responses must be in ${targetLanguage}

Current CV Data: ${JSON.stringify(currentData)}

If you need more information, ask follow-up questions. If you have enough information, respond with ONLY a JSON object in this format:
{
  "personalInfo": {
    "fullName": "string",
    "email": "string",
    "phone": "string",
    "location": "string",
    "summary": "string"
  },
  "experience": [
    {
      "id": "string",
      "company": "string",
      "position": "string",
      "startDate": "string",
      "endDate": "string",
      "description": "string",
      "current": boolean
    }
  ],
  "education": [
    {
      "id": "string",
      "institution": "string",
      "degree": "string",
      "field": "string",
      "startDate": "string",
      "endDate": "string"
    }
  ],
  "skills": ["string"],
  "languages": [
    {
      "language": "string",
      "level": "string"
    }
  ]
}`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            ...conversationHistory.map((m: any) => ({
              role: m.role,
              content: m.content
            })),
            { role: "user", content: lastMessage.content }
          ],
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        throw new Error("AI service error");
      }

      const data = await response.json();
      const aiMessage = data.choices[0].message.content.trim();

      // Check if response is JSON (CV data)
      let isComplete = false;
      let cvData = null;
      let message = aiMessage;

      if (aiMessage.startsWith("{") && aiMessage.includes("personalInfo")) {
        try {
          cvData = JSON.parse(aiMessage);
          isComplete = true;
          const completionMessages: Record<string, string> = {
            en: "Perfect! I've filled out your CV with all the information you provided. Review it and make any adjustments you'd like!",
            es: "¡Perfecto! He completado tu CV con toda la información que proporcionaste. ¡Revísalo y haz los ajustes que desees!",
            ro: "Perfect! Am completat CV-ul tău cu toate informațiile pe care le-ai furnizat. Revizuiește-l și fă ajustările pe care le dorești!",
            ru: "Отлично! Я заполнил твое резюме всей информацией, которую ты предоставил. Просмотри его и внеси нужные изменения!",
            de: "Perfekt! Ich habe deinen Lebenslauf mit allen Informationen ausgefüllt, die du bereitgestellt hast. Überprüfe ihn und nimm gewünschte Anpassungen vor!"
          };
          message = completionMessages[language] || completionMessages.en;
        } catch (e) {
          // Not valid JSON, continue conversation
        }
      }

      res.json({ message, isComplete, cvData });
    } catch (error) {
      console.error("Error in AI assistant:", error);
      res.status(500).json({ error: "Failed to process request" });
    }
  });

  return httpServer;
}
