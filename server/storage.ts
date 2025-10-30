import {
  type User, type InsertUser,
  type Contribution, type InsertContribution,
  type Profit, type InsertProfit,
  type ProfitDistribution, type InsertProfitDistribution,
  type Constitution, type InsertConstitution,
  type ConstitutionAgreement, type InsertConstitutionAgreement,
  type Message, type InsertMessage,
  type File, type InsertFile,
  type Approval, type InsertApproval,
} from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  verifyPassword(email: string, password: string): Promise<User | undefined>;
  
  createContribution(contribution: InsertContribution): Promise<Contribution>;
  getContributionsByUser(userId: string): Promise<Contribution[]>;
  getAllContributions(): Promise<Contribution[]>;
  updateContributionStatus(id: string, status: string, transactionRef?: string): Promise<Contribution | undefined>;
  
  createProfit(profit: InsertProfit): Promise<Profit>;
  getAllProfits(): Promise<Profit[]>;
  getLatestProfit(): Promise<Profit | undefined>;
  
  createProfitDistribution(distribution: InsertProfitDistribution): Promise<ProfitDistribution>;
  getDistributionsByProfit(profitId: string): Promise<ProfitDistribution[]>;
  getDistributionsByUser(userId: string): Promise<ProfitDistribution[]>;
  
  createConstitution(constitution: InsertConstitution): Promise<Constitution>;
  getActiveConstitution(): Promise<Constitution | undefined>;
  getAllConstitutions(): Promise<Constitution[]>;
  updateConstitutionStatus(id: string, isActive: boolean): Promise<Constitution | undefined>;
  
  createAgreement(agreement: InsertConstitutionAgreement): Promise<ConstitutionAgreement>;
  getAgreementsByConstitution(constitutionId: string): Promise<ConstitutionAgreement[]>;
  getUserAgreement(constitutionId: string, userId: string): Promise<ConstitutionAgreement | undefined>;
  
  createMessage(message: InsertMessage): Promise<Message>;
  getAllMessages(limit?: number): Promise<Message[]>;
  
  createFile(file: InsertFile): Promise<File>;
  getAllFiles(): Promise<File[]>;
  getFilesByCategory(category: string): Promise<File[]>;
  deleteFile(id: string): Promise<boolean>;
  
  createApproval(approval: InsertApproval): Promise<Approval>;
  getAllApprovals(status?: string): Promise<Approval[]>;
  updateApproval(id: string, approverId: string): Promise<Approval | undefined>;
  rejectApproval(id: string): Promise<Approval | undefined>;
  
  getSetting(key: string): Promise<string | undefined>;
  setSetting(key: string, value: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contributions: Map<string, Contribution>;
  private profits: Map<string, Profit>;
  private profitDistributions: Map<string, ProfitDistribution>;
  private constitutions: Map<string, Constitution>;
  private agreements: Map<string, ConstitutionAgreement>;
  private messages: Map<string, Message>;
  private files: Map<string, File>;
  private approvals: Map<string, Approval>;
  private settings: Map<string, string>;

  constructor() {
    this.users = new Map();
    this.contributions = new Map();
    this.profits = new Map();
    this.profitDistributions = new Map();
    this.constitutions = new Map();
    this.agreements = new Map();
    this.messages = new Map();
    this.files = new Map();
    this.approvals = new Map();
    this.settings = new Map();
    
    this.seedDefaultData();
  }

  private async seedDefaultData() {
    const defaultUsers = [
      {
        email: "blackcelestial254@gmail.com",
        password: "Nathan@0792533282",
        name: "Nathan (Developer)",
        role: "developer",
        phoneNumber: "+254792533282",
      },
      {
        email: "group@gmail.com",
        password: "123456",
        name: "Chairperson",
        role: "chairperson",
        phoneNumber: "+254712345678",
      },
      {
        email: "secretary@group.com",
        password: "123456",
        name: "Secretary",
        role: "secretary",
        phoneNumber: "+254723456789",
      },
      {
        email: "treasurer@group.com",
        password: "123456",
        name: "Treasurer",
        role: "treasurer",
        phoneNumber: "+254734567890",
      },
      {
        email: "member@group.com",
        password: "123456",
        name: "John Kamau",
        role: "member",
        phoneNumber: "+254745678901",
      },
    ];

    for (const userData of defaultUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user: User = {
        id: randomUUID(),
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        role: userData.role,
        phoneNumber: userData.phoneNumber,
        createdAt: new Date(),
      };
      this.users.set(user.id, user);
    }

    this.settings.set("app_name", "B.C GroupFund");
    this.settings.set("group_email", "group@gmail.com");
    this.settings.set("tagline", "Together We Grow");
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = {
      id: randomUUID(),
      email: insertUser.email,
      password: hashedPassword,
      name: insertUser.name,
      role: insertUser.role || "member",
      phoneNumber: insertUser.phoneNumber || null,
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    if (updates.password) {
      updatedUser.password = await bcrypt.hash(updates.password, 10);
    }
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async verifyPassword(email: string, password: string): Promise<User | undefined> {
    const user = await this.getUserByEmail(email);
    if (!user) return undefined;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : undefined;
  }

  async createContribution(insertContribution: InsertContribution): Promise<Contribution> {
    const contribution: Contribution = {
      id: randomUUID(),
      userId: insertContribution.userId,
      amount: insertContribution.amount,
      frequency: insertContribution.frequency,
      paymentMethod: insertContribution.paymentMethod,
      status: "pending",
      transactionRef: insertContribution.transactionRef || null,
      createdAt: new Date(),
    };
    this.contributions.set(contribution.id, contribution);
    return contribution;
  }

  async getContributionsByUser(userId: string): Promise<Contribution[]> {
    return Array.from(this.contributions.values())
      .filter(c => c.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAllContributions(): Promise<Contribution[]> {
    return Array.from(this.contributions.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updateContributionStatus(id: string, status: string, transactionRef?: string): Promise<Contribution | undefined> {
    const contribution = this.contributions.get(id);
    if (!contribution) return undefined;
    
    const updated = { ...contribution, status, transactionRef: transactionRef || null };
    this.contributions.set(id, updated);
    return updated;
  }

  async createProfit(insertProfit: InsertProfit): Promise<Profit> {
    const profit: Profit = {
      id: randomUUID(),
      totalAmount: insertProfit.totalAmount,
      distributedAmount: insertProfit.distributedAmount,
      reinvestedAmount: insertProfit.reinvestedAmount,
      source: insertProfit.source,
      period: insertProfit.period || null,
      createdAt: new Date(),
    };
    this.profits.set(profit.id, profit);
    return profit;
  }

  async getAllProfits(): Promise<Profit[]> {
    return Array.from(this.profits.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getLatestProfit(): Promise<Profit | undefined> {
    const profits = await this.getAllProfits();
    return profits[0];
  }

  async createProfitDistribution(insertDistribution: InsertProfitDistribution): Promise<ProfitDistribution> {
    const distribution: ProfitDistribution = {
      id: randomUUID(),
      ...insertDistribution,
      createdAt: new Date(),
    };
    this.profitDistributions.set(distribution.id, distribution);
    return distribution;
  }

  async getDistributionsByProfit(profitId: string): Promise<ProfitDistribution[]> {
    return Array.from(this.profitDistributions.values())
      .filter(d => d.profitId === profitId);
  }

  async getDistributionsByUser(userId: string): Promise<ProfitDistribution[]> {
    return Array.from(this.profitDistributions.values())
      .filter(d => d.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createConstitution(insertConstitution: InsertConstitution): Promise<Constitution> {
    const version = Array.from(this.constitutions.values()).length + 1;
    const constitution: Constitution = {
      id: randomUUID(),
      version,
      content: insertConstitution.content,
      fileUrl: insertConstitution.fileUrl || null,
      createdBy: insertConstitution.createdBy,
      isActive: true,
      requiresAgreement: insertConstitution.requiresAgreement || false,
      agreementDeadline: insertConstitution.agreementDeadline || null,
      createdAt: new Date(),
    };
    this.constitutions.set(constitution.id, constitution);
    return constitution;
  }

  async getActiveConstitution(): Promise<Constitution | undefined> {
    return Array.from(this.constitutions.values())
      .find(c => c.isActive);
  }

  async getAllConstitutions(): Promise<Constitution[]> {
    return Array.from(this.constitutions.values())
      .sort((a, b) => b.version - a.version);
  }

  async updateConstitutionStatus(id: string, isActive: boolean): Promise<Constitution | undefined> {
    const constitution = this.constitutions.get(id);
    if (!constitution) return undefined;
    
    const updated = { ...constitution, isActive };
    this.constitutions.set(id, updated);
    return updated;
  }

  async createAgreement(insertAgreement: InsertConstitutionAgreement): Promise<ConstitutionAgreement> {
    const agreement: ConstitutionAgreement = {
      id: randomUUID(),
      ...insertAgreement,
      createdAt: new Date(),
    };
    this.agreements.set(agreement.id, agreement);
    return agreement;
  }

  async getAgreementsByConstitution(constitutionId: string): Promise<ConstitutionAgreement[]> {
    return Array.from(this.agreements.values())
      .filter(a => a.constitutionId === constitutionId);
  }

  async getUserAgreement(constitutionId: string, userId: string): Promise<ConstitutionAgreement | undefined> {
    return Array.from(this.agreements.values())
      .find(a => a.constitutionId === constitutionId && a.userId === userId);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const message: Message = {
      id: randomUUID(),
      ...insertMessage,
      createdAt: new Date(),
    };
    this.messages.set(message.id, message);
    return message;
  }

  async getAllMessages(limit: number = 100): Promise<Message[]> {
    const messages = Array.from(this.messages.values())
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
    return messages.slice(-limit);
  }

  async createFile(insertFile: InsertFile): Promise<File> {
    const file: File = {
      id: randomUUID(),
      ...insertFile,
      createdAt: new Date(),
    };
    this.files.set(file.id, file);
    return file;
  }

  async getAllFiles(): Promise<File[]> {
    return Array.from(this.files.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getFilesByCategory(category: string): Promise<File[]> {
    return Array.from(this.files.values())
      .filter(f => f.category === category)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async deleteFile(id: string): Promise<boolean> {
    return this.files.delete(id);
  }

  async createApproval(insertApproval: InsertApproval): Promise<Approval> {
    const approval: Approval = {
      id: randomUUID(),
      requesterId: insertApproval.requesterId,
      actionType: insertApproval.actionType,
      description: insertApproval.description,
      amount: insertApproval.amount || null,
      status: "pending",
      requiredApprovals: insertApproval.requiredApprovals || 3,
      currentApprovals: 0,
      approverIds: null,
      metadata: insertApproval.metadata || null,
      createdAt: new Date(),
    };
    this.approvals.set(approval.id, approval);
    return approval;
  }

  async getAllApprovals(status?: string): Promise<Approval[]> {
    let approvals = Array.from(this.approvals.values());
    if (status) {
      approvals = approvals.filter(a => a.status === status);
    }
    return approvals.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updateApproval(id: string, approverId: string): Promise<Approval | undefined> {
    const approval = this.approvals.get(id);
    if (!approval || approval.status !== "pending") return undefined;
    
    if (approval.approverIds?.includes(approverId)) return approval;
    
    const approverIds = [...(approval.approverIds || []), approverId];
    const currentApprovals = approverIds.length;
    const status = currentApprovals >= approval.requiredApprovals ? "approved" : "pending";
    
    const updated = { ...approval, approverIds, currentApprovals, status };
    this.approvals.set(id, updated);
    return updated;
  }

  async rejectApproval(id: string): Promise<Approval | undefined> {
    const approval = this.approvals.get(id);
    if (!approval || approval.status !== "pending") return undefined;
    
    const updated = { ...approval, status: "rejected" };
    this.approvals.set(id, updated);
    return updated;
  }

  async getSetting(key: string): Promise<string | undefined> {
    return this.settings.get(key);
  }

  async setSetting(key: string, value: string): Promise<void> {
    this.settings.set(key, value);
  }
}

export const storage = new MemStorage();
