import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { body, validationResult } from "express-validator";
import { insertContributionSchema, insertMessageSchema, insertApprovalSchema } from "@shared/schema";
import multer from "multer";
import { randomUUID } from "crypto";

const upload = multer({ dest: "uploads/" });

declare module "express-session" {
  interface SessionData {
    userId: string;
    userRole: string;
  }
}

function requireAuth(req: Request, res: Response, next: () => void) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: () => void) => {
    if (!req.session.userRole || !roles.includes(req.session.userRole)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/auth/login", 
    body("email").isEmail(),
    body("password").notEmpty(),
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const user = await storage.verifyPassword(email, password);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      req.session.userRole = user.role;

      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    }
  );

  app.post("/api/auth/logout", (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", requireAuth, async (req: Request, res: Response) => {
    const user = await storage.getUser(req.session.userId!);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  });

  app.get("/api/users", requireAuth, async (req: Request, res: Response) => {
    const users = await storage.getAllUsers();
    const usersWithoutPasswords = users.map(({ password, ...user }) => user);
    res.json({ users: usersWithoutPasswords });
  });

  app.post("/api/users",
    requireAuth,
    requireRole("developer", "chairperson"),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("name").notEmpty(),
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const existingUser = await storage.getUserByEmail(req.body.email);
      if (existingUser) {
        return res.status(409).json({ error: "Email already exists" });
      }

      const user = await storage.createUser(req.body);
      const { password: _, ...userWithoutPassword } = user;
      res.status(201).json({ user: userWithoutPassword });
    }
  );

  app.patch("/api/users/:id",
    requireAuth,
    requireRole("developer", "chairperson"),
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const user = await storage.updateUser(id, req.body);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    }
  );

  app.get("/api/contributions", requireAuth, async (req: Request, res: Response) => {
    const { userId } = req.query;
    
    let contributions;
    if (userId && typeof userId === "string") {
      contributions = await storage.getContributionsByUser(userId);
    } else {
      contributions = await storage.getAllContributions();
    }

    const contributionsWithUsers = await Promise.all(
      contributions.map(async (contribution) => {
        const user = await storage.getUser(contribution.userId);
        return {
          ...contribution,
          user: user ? { id: user.id, name: user.name, email: user.email } : null,
        };
      })
    );

    res.json({ contributions: contributionsWithUsers });
  });

  app.post("/api/contributions",
    requireAuth,
    async (req: Request, res: Response) => {
      const contributionData = {
        ...req.body,
        userId: req.session.userId,
      };

      const contribution = await storage.createContribution(contributionData);
      res.status(201).json({ contribution });
    }
  );

  app.patch("/api/contributions/:id/approve",
    requireAuth,
    requireRole("treasurer", "chairperson"),
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const { transactionRef } = req.body;

      const contribution = await storage.updateContributionStatus(id, "approved", transactionRef);
      if (!contribution) {
        return res.status(404).json({ error: "Contribution not found" });
      }

      res.json({ contribution });
    }
  );

  app.get("/api/profits", requireAuth, async (req: Request, res: Response) => {
    const profits = await storage.getAllProfits();
    res.json({ profits });
  });

  app.post("/api/profits",
    requireAuth,
    requireRole("treasurer", "chairperson"),
    async (req: Request, res: Response) => {
      const totalAmount = parseFloat(req.body.totalAmount);
      const distributedAmount = totalAmount * 0.3;
      const reinvestedAmount = totalAmount * 0.7;

      const profit = await storage.createProfit({
        totalAmount: totalAmount.toString(),
        distributedAmount: distributedAmount.toString(),
        reinvestedAmount: reinvestedAmount.toString(),
        source: req.body.source || "manual",
        period: req.body.period,
      });

      const allUsers = await storage.getAllUsers();
      const allContributions = await storage.getAllContributions();

      const totalContributions = allContributions
        .filter(c => c.status === "approved")
        .reduce((sum, c) => sum + parseFloat(c.amount), 0);

      for (const user of allUsers) {
        if (user.role === "member" || user.role === "treasurer" || user.role === "secretary") {
          const userContributions = allContributions
            .filter(c => c.userId === user.id && c.status === "approved")
            .reduce((sum, c) => sum + parseFloat(c.amount), 0);

          const percentage = totalContributions > 0 ? (userContributions / totalContributions) * 100 : 0;
          const userShare = (distributedAmount * percentage) / 100;

          await storage.createProfitDistribution({
            profitId: profit.id,
            userId: user.id,
            amount: userShare.toString(),
            percentage: percentage.toString(),
          });
        }
      }

      res.status(201).json({ profit });
    }
  );

  app.get("/api/distributions", requireAuth, async (req: Request, res: Response) => {
    const distributions = await storage.getDistributionsByUser(req.session.userId!);
    res.json({ distributions });
  });

  app.get("/api/constitution", requireAuth, async (req: Request, res: Response) => {
    const constitution = await storage.getActiveConstitution();
    if (!constitution) {
      return res.status(404).json({ error: "No active constitution" });
    }

    const agreements = await storage.getAgreementsByConstitution(constitution.id);
    const allUsers = await storage.getAllUsers();
    const totalUsers = allUsers.filter(u => u.role !== "developer").length;
    const agreedCount = agreements.filter(a => a.agreed).length;

    res.json({ 
      constitution,
      agreedCount,
      totalUsers,
      agreements,
    });
  });

  app.post("/api/constitution",
    requireAuth,
    requireRole("secretary"),
    async (req: Request, res: Response) => {
      const previousConstitution = await storage.getActiveConstitution();
      if (previousConstitution) {
        await storage.updateConstitutionStatus(previousConstitution.id, false);
      }

      const agreementDeadline = new Date();
      agreementDeadline.setDate(agreementDeadline.getDate() + 7);

      const constitution = await storage.createConstitution({
        content: req.body.content,
        fileUrl: req.body.fileUrl,
        createdBy: req.session.userId!,
        requiresAgreement: true,
        agreementDeadline,
      });

      res.status(201).json({ constitution });
    }
  );

  app.post("/api/constitution/:id/agree",
    requireAuth,
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const { agreed } = req.body;

      const existing = await storage.getUserAgreement(id, req.session.userId!);
      if (existing) {
        return res.status(409).json({ error: "Already responded" });
      }

      const agreement = await storage.createAgreement({
        constitutionId: id,
        userId: req.session.userId!,
        agreed: agreed === true,
      });

      res.status(201).json({ agreement });
    }
  );

  app.get("/api/messages", requireAuth, async (req: Request, res: Response) => {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
    const messages = await storage.getAllMessages(limit);

    const messagesWithUsers = await Promise.all(
      messages.map(async (message) => {
        const user = await storage.getUser(message.userId);
        return {
          ...message,
          user: user ? { id: user.id, name: user.name, role: user.role } : null,
        };
      })
    );

    res.json({ messages: messagesWithUsers });
  });

  app.post("/api/messages",
    requireAuth,
    body("content").notEmpty(),
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const message = await storage.createMessage({
        userId: req.session.userId!,
        content: req.body.content,
      });

      const user = await storage.getUser(message.userId);

      res.status(201).json({ 
        message: {
          ...message,
          user: user ? { id: user.id, name: user.name, role: user.role } : null,
        },
      });
    }
  );

  app.get("/api/files", requireAuth, async (req: Request, res: Response) => {
    const { category } = req.query;
    
    let files;
    if (category && typeof category === "string") {
      files = await storage.getFilesByCategory(category);
    } else {
      files = await storage.getAllFiles();
    }

    const filesWithUsers = await Promise.all(
      files.map(async (file) => {
        const user = await storage.getUser(file.uploadedBy);
        return {
          ...file,
          uploadedBy: user ? user.name : "Unknown",
        };
      })
    );

    res.json({ files: filesWithUsers });
  });

  app.post("/api/files",
    requireAuth,
    requireRole("secretary", "treasurer", "chairperson"),
    upload.single("file"),
    async (req: Request, res: Response) => {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const file = await storage.createFile({
        filename: req.file.originalname,
        category: req.body.category || "other",
        fileSize: `${Math.round(req.file.size / 1024)} KB`,
        fileUrl: `/uploads/${req.file.filename}`,
        uploadedBy: req.session.userId!,
      });

      res.status(201).json({ file });
    }
  );

  app.delete("/api/files/:id",
    requireAuth,
    requireRole("secretary", "chairperson"),
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const deleted = await storage.deleteFile(id);

      if (!deleted) {
        return res.status(404).json({ error: "File not found" });
      }

      res.json({ message: "File deleted successfully" });
    }
  );

  app.get("/api/approvals", requireAuth, async (req: Request, res: Response) => {
    const { status } = req.query;
    const approvals = await storage.getAllApprovals(status as string | undefined);

    const approvalsWithUsers = await Promise.all(
      approvals.map(async (approval) => {
        const requester = await storage.getUser(approval.requesterId);
        return {
          ...approval,
          requester: requester ? { id: requester.id, name: requester.name } : null,
        };
      })
    );

    res.json({ approvals: approvalsWithUsers });
  });

  app.post("/api/approvals",
    requireAuth,
    async (req: Request, res: Response) => {
      const approval = await storage.createApproval({
        requesterId: req.session.userId!,
        actionType: req.body.actionType,
        description: req.body.description,
        amount: req.body.amount,
        requiredApprovals: req.body.requiredApprovals || 3,
        metadata: req.body.metadata,
      });

      res.status(201).json({ approval });
    }
  );

  app.post("/api/approvals/:id/approve",
    requireAuth,
    requireRole("chairperson", "secretary", "treasurer"),
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const approval = await storage.updateApproval(id, req.session.userId!);

      if (!approval) {
        return res.status(404).json({ error: "Approval not found or already processed" });
      }

      res.json({ approval });
    }
  );

  app.post("/api/approvals/:id/reject",
    requireAuth,
    requireRole("chairperson"),
    async (req: Request, res: Response) => {
      const { id } = req.params;
      const approval = await storage.rejectApproval(id);

      if (!approval) {
        return res.status(404).json({ error: "Approval not found or already processed" });
      }

      res.json({ approval });
    }
  );

  app.get("/api/settings", requireAuth, async (req: Request, res: Response) => {
    const appName = await storage.getSetting("app_name");
    const groupEmail = await storage.getSetting("group_email");
    const tagline = await storage.getSetting("tagline");

    res.json({
      settings: {
        appName: appName || "B.C GroupFund",
        groupEmail: groupEmail || "",
        tagline: tagline || "Together We Grow",
      },
    });
  });

  app.patch("/api/settings",
    requireAuth,
    requireRole("chairperson"),
    async (req: Request, res: Response) => {
      const { appName, groupEmail, tagline } = req.body;

      if (appName) await storage.setSetting("app_name", appName);
      if (groupEmail) await storage.setSetting("group_email", groupEmail);
      if (tagline) await storage.setSetting("tagline", tagline);

      res.json({ message: "Settings updated successfully" });
    }
  );

  app.get("/api/stats", requireAuth, async (req: Request, res: Response) => {
    const users = await storage.getAllUsers();
    const contributions = await storage.getAllContributions();
    const approvedContributions = contributions.filter(c => c.status === "approved");
    
    const totalContributions = approvedContributions.reduce(
      (sum, c) => sum + parseFloat(c.amount), 
      0
    );

    const latestProfit = await storage.getLatestProfit();
    const activeMembers = users.filter(u => u.role !== "developer").length;

    res.json({
      stats: {
        totalContributions: totalContributions.toFixed(2),
        activeMembers,
        monthlyProfit: latestProfit ? parseFloat(latestProfit.totalAmount).toFixed(2) : "0.00",
        reinvestmentFund: latestProfit ? parseFloat(latestProfit.reinvestedAmount).toFixed(2) : "0.00",
      },
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
