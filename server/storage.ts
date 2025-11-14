import { randomUUID } from "crypto";
import type {
  User,
  InsertUser,
  Client,
  InsertClient,
  Task,
  InsertTask,
  Notice,
  InsertNotice,
  Document,
  InsertDocument,
  AuditWorkflow,
  InsertAuditWorkflow,
} from "@shared/schema";

// Storage interface for all compliance data
export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Client methods
  getAllClients(): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<Client>): Promise<Client | undefined>;
  deleteClient(id: string): Promise<boolean>;

  // Task methods
  getAllTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  getTasksByClient(clientId: string): Promise<Task[]>;
  getTasksByModule(module: string): Promise<Task[]>;
  getTasksByStatus(status: string): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;

  // Notice methods
  getAllNotices(): Promise<Notice[]>;
  getNotice(id: string): Promise<Notice | undefined>;
  createNotice(notice: InsertNotice): Promise<Notice>;
  updateNotice(id: string, notice: Partial<Notice>): Promise<Notice | undefined>;
  deleteNotice(id: string): Promise<boolean>;

  // Document methods
  getAllDocuments(): Promise<Document[]>;
  getDocument(id: string): Promise<Document | undefined>;
  createDocument(document: InsertDocument): Promise<Document>;
  deleteDocument(id: string): Promise<boolean>;

  // Audit Workflow methods
  getAllAuditWorkflows(): Promise<AuditWorkflow[]>;
  getAuditWorkflow(id: string): Promise<AuditWorkflow | undefined>;
  getAuditWorkflowsByClient(clientId: string): Promise<AuditWorkflow[]>;
  createAuditWorkflow(workflow: InsertAuditWorkflow): Promise<AuditWorkflow>;
  updateAuditWorkflow(id: string, workflow: Partial<AuditWorkflow>): Promise<AuditWorkflow | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private clients: Map<string, Client>;
  private tasks: Map<string, Task>;
  private notices: Map<string, Notice>;
  private documents: Map<string, Document>;
  private auditWorkflows: Map<string, AuditWorkflow>;

  constructor() {
    this.users = new Map();
    this.clients = new Map();
    this.tasks = new Map();
    this.notices = new Map();
    this.documents = new Map();
    this.auditWorkflows = new Map();

    // Initialize with dummy data
    this.initializeDummyData();
  }

  private initializeDummyData() {
    // Clients
    const clients = [
      { id: "1", name: "ABC Pvt Ltd", type: "Private Limited", gstNumber: "27AABCU9603R1ZM", panNumber: "AABCU9603R", status: "Active" },
      { id: "2", name: "Shree Traders", type: "Partnership", gstNumber: "27AACHS9356F1ZP", panNumber: "AACHS9356F", status: "Active" },
      { id: "3", name: "Maa Infra LLP", type: "LLP", gstNumber: "27AADFM8579A1ZK", panNumber: "AADFM8579A", status: "Active" },
      { id: "4", name: "Digital World Services", type: "Private Limited", gstNumber: "27AAJCD2345B1ZL", panNumber: "AAJCD2345B", status: "Active" },
    ];
    clients.forEach(c => this.clients.set(c.id, c));

    // Tasks
    const tasks = [
      { id: "1", title: "GSTR-1 - April 2024", clientId: "1", module: "GST", assignedTo: "Riya", dueDate: "2024-04-11", status: "In Progress", priority: "High", description: "File GSTR-1 for April 2024" },
      { id: "2", title: "GSTR-3B - April 2024", clientId: "2", module: "GST", assignedTo: "Arjun", dueDate: "2024-04-20", status: "Pending", priority: "High", description: "File GSTR-3B for April 2024" },
      { id: "3", title: "TDS 24Q Q1", clientId: "1", module: "TDS", assignedTo: "Meena", dueDate: "2024-07-31", status: "Not Started", priority: "Medium", description: "File TDS 24Q for Q1" },
      { id: "4", title: "ITR Filing - AY 24-25", clientId: "1", module: "Income Tax", assignedTo: "Riya", dueDate: "2024-07-31", status: "Waiting for Client", priority: "High", description: "File Income Tax Return for AY 24-25" },
      { id: "5", title: "AOC-4 Filing", clientId: "1", module: "ROC", assignedTo: "Arjun", dueDate: "2024-05-30", status: "Completed", priority: "Medium", description: "File AOC-4 with ROC" },
      { id: "6", title: "GSTR-1 - March 2024", clientId: "3", module: "GST", assignedTo: "Meena", dueDate: "2024-03-11", status: "Overdue", priority: "Critical", description: "File GSTR-1 for March 2024" },
      { id: "7", title: "PF Returns - March 2024", clientId: "2", module: "Payroll", assignedTo: "Riya", dueDate: "2024-04-15", status: "In Progress", priority: "Medium", description: "File PF returns for March 2024" },
      { id: "8", title: "Books Closing - FY 23-24", clientId: "4", module: "Accounting", assignedTo: "Arjun", dueDate: "2024-05-15", status: "Under Review", priority: "High", description: "Close books for FY 23-24" },
    ];
    tasks.forEach(t => this.tasks.set(t.id, t));

    // Notices
    const notices = [
      { id: "1", title: "GST Scrutiny Notice", clientId: "1", receivedDate: "2024-04-05", dueDate: "2024-04-20", assignedTo: "Riya", status: "In Progress", type: "GST" },
      { id: "2", title: "Income Tax Assessment", clientId: "2", receivedDate: "2024-03-15", dueDate: "2024-05-15", assignedTo: "Arjun", status: "Pending", type: "Income Tax" },
    ];
    notices.forEach(n => this.notices.set(n.id, n));

    // Documents
    const documents = [
      { id: "1", name: "GST Certificate", clientId: "1", type: "Certificate", expiryDate: null, uploadDate: "2024-01-15" },
      { id: "2", name: "PAN Card", clientId: "1", type: "Certificate", expiryDate: null, uploadDate: "2024-01-15" },
      { id: "3", name: "TAN Certificate", clientId: "1", type: "Certificate", expiryDate: null, uploadDate: "2024-01-15" },
      { id: "4", name: "Bank Statement - March 2024", clientId: "1", type: "Statement", expiryDate: null, uploadDate: "2024-04-01" },
      { id: "5", name: "DSC Certificate", clientId: "1", type: "Certificate", expiryDate: "2025-08-15", uploadDate: "2023-08-15" },
      { id: "6", name: "GST Certificate", clientId: "2", type: "Certificate", expiryDate: null, uploadDate: "2024-01-20" },
    ];
    documents.forEach(d => this.documents.set(d.id, d));

    // Audit Workflows
    const workflows = [
      { id: "1", clientId: "1", phase: "Planning", status: "Completed", startDate: "2024-03-01" },
      { id: "2", clientId: "1", phase: "PBC", status: "Completed", startDate: "2024-03-15" },
      { id: "3", clientId: "1", phase: "Execution", status: "In Progress", startDate: "2024-04-01" },
      { id: "4", clientId: "1", phase: "Review", status: "Not Started", startDate: "2024-05-01" },
      { id: "5", clientId: "1", phase: "Closure", status: "Not Started", startDate: "2024-06-01" },
    ];
    workflows.forEach(w => this.auditWorkflows.set(w.id, w));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Client methods
  async getAllClients(): Promise<Client[]> {
    return Array.from(this.clients.values());
  }

  async getClient(id: string): Promise<Client | undefined> {
    return this.clients.get(id);
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const id = randomUUID();
    const client: Client = { id, ...insertClient };
    this.clients.set(id, client);
    return client;
  }

  async updateClient(id: string, updates: Partial<Client>): Promise<Client | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    const updated = { ...client, ...updates };
    this.clients.set(id, updated);
    return updated;
  }

  async deleteClient(id: string): Promise<boolean> {
    return this.clients.delete(id);
  }

  // Task methods
  async getAllTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async getTasksByClient(clientId: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(t => t.clientId === clientId);
  }

  async getTasksByModule(module: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(t => t.module === module);
  }

  async getTasksByStatus(status: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(t => t.status === status);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = { id, ...insertTask };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    const updated = { ...task, ...updates };
    this.tasks.set(id, updated);
    return updated;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  // Notice methods
  async getAllNotices(): Promise<Notice[]> {
    return Array.from(this.notices.values());
  }

  async getNotice(id: string): Promise<Notice | undefined> {
    return this.notices.get(id);
  }

  async createNotice(insertNotice: InsertNotice): Promise<Notice> {
    const id = randomUUID();
    const notice: Notice = { id, ...insertNotice };
    this.notices.set(id, notice);
    return notice;
  }

  async updateNotice(id: string, updates: Partial<Notice>): Promise<Notice | undefined> {
    const notice = this.notices.get(id);
    if (!notice) return undefined;
    const updated = { ...notice, ...updates };
    this.notices.set(id, updated);
    return updated;
  }

  async deleteNotice(id: string): Promise<boolean> {
    return this.notices.delete(id);
  }

  // Document methods
  async getAllDocuments(): Promise<Document[]> {
    return Array.from(this.documents.values());
  }

  async getDocument(id: string): Promise<Document | undefined> {
    return this.documents.get(id);
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const id = randomUUID();
    const document: Document = { id, ...insertDocument };
    this.documents.set(id, document);
    return document;
  }

  async deleteDocument(id: string): Promise<boolean> {
    return this.documents.delete(id);
  }

  // Audit Workflow methods
  async getAllAuditWorkflows(): Promise<AuditWorkflow[]> {
    return Array.from(this.auditWorkflows.values());
  }

  async getAuditWorkflow(id: string): Promise<AuditWorkflow | undefined> {
    return this.auditWorkflows.get(id);
  }

  async getAuditWorkflowsByClient(clientId: string): Promise<AuditWorkflow[]> {
    return Array.from(this.auditWorkflows.values()).filter(w => w.clientId === clientId);
  }

  async createAuditWorkflow(insertWorkflow: InsertAuditWorkflow): Promise<AuditWorkflow> {
    const id = randomUUID();
    const workflow: AuditWorkflow = { id, ...insertWorkflow };
    this.auditWorkflows.set(id, workflow);
    return workflow;
  }

  async updateAuditWorkflow(id: string, updates: Partial<AuditWorkflow>): Promise<AuditWorkflow | undefined> {
    const workflow = this.auditWorkflows.get(id);
    if (!workflow) return undefined;
    const updated = { ...workflow, ...updates };
    this.auditWorkflows.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
