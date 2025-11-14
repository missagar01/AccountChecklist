import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertClientSchema, insertTaskSchema, insertNoticeSchema, insertDocumentSchema, insertAuditWorkflowSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Client routes
  app.get("/api/clients", async (_req, res) => {
    const clients = await storage.getAllClients();
    res.json(clients);
  });

  app.get("/api/clients/:id", async (req, res) => {
    const client = await storage.getClient(req.params.id);
    if (!client) {
      return res.status(404).json({ error: "Client not found" });
    }
    res.json(client);
  });

  app.post("/api/clients", async (req, res) => {
    try {
      const data = insertClientSchema.parse(req.body);
      const client = await storage.createClient(data);
      res.status(201).json(client);
    } catch (error) {
      res.status(400).json({ error: "Invalid client data" });
    }
  });

  app.patch("/api/clients/:id", async (req, res) => {
    const client = await storage.updateClient(req.params.id, req.body);
    if (!client) {
      return res.status(404).json({ error: "Client not found" });
    }
    res.json(client);
  });

  app.delete("/api/clients/:id", async (req, res) => {
    const deleted = await storage.deleteClient(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Client not found" });
    }
    res.status(204).send();
  });

  // Task routes
  app.get("/api/tasks", async (req, res) => {
    const { clientId, module, status } = req.query;
    
    let tasks;
    if (clientId) {
      tasks = await storage.getTasksByClient(clientId as string);
    } else if (module) {
      tasks = await storage.getTasksByModule(module as string);
    } else if (status) {
      tasks = await storage.getTasksByStatus(status as string);
    } else {
      tasks = await storage.getAllTasks();
    }
    
    res.json(tasks);
  });

  app.get("/api/tasks/:id", async (req, res) => {
    const task = await storage.getTask(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(task);
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const data = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(data);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    const task = await storage.updateTask(req.params.id, req.body);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(task);
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    const deleted = await storage.deleteTask(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(204).send();
  });

  // Notice routes
  app.get("/api/notices", async (_req, res) => {
    const notices = await storage.getAllNotices();
    res.json(notices);
  });

  app.get("/api/notices/:id", async (req, res) => {
    const notice = await storage.getNotice(req.params.id);
    if (!notice) {
      return res.status(404).json({ error: "Notice not found" });
    }
    res.json(notice);
  });

  app.post("/api/notices", async (req, res) => {
    try {
      const data = insertNoticeSchema.parse(req.body);
      const notice = await storage.createNotice(data);
      res.status(201).json(notice);
    } catch (error) {
      res.status(400).json({ error: "Invalid notice data" });
    }
  });

  app.patch("/api/notices/:id", async (req, res) => {
    const notice = await storage.updateNotice(req.params.id, req.body);
    if (!notice) {
      return res.status(404).json({ error: "Notice not found" });
    }
    res.json(notice);
  });

  app.delete("/api/notices/:id", async (req, res) => {
    const deleted = await storage.deleteNotice(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Notice not found" });
    }
    res.status(204).send();
  });

  // Document routes
  app.get("/api/documents", async (_req, res) => {
    const documents = await storage.getAllDocuments();
    res.json(documents);
  });

  app.get("/api/documents/:id", async (req, res) => {
    const document = await storage.getDocument(req.params.id);
    if (!document) {
      return res.status(404).json({ error: "Document not found" });
    }
    res.json(document);
  });

  app.post("/api/documents", async (req, res) => {
    try {
      const data = insertDocumentSchema.parse(req.body);
      const document = await storage.createDocument(data);
      res.status(201).json(document);
    } catch (error) {
      res.status(400).json({ error: "Invalid document data" });
    }
  });

  app.delete("/api/documents/:id", async (req, res) => {
    const deleted = await storage.deleteDocument(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Document not found" });
    }
    res.status(204).send();
  });

  // Audit Workflow routes
  app.get("/api/audit-workflows", async (req, res) => {
    const { clientId } = req.query;
    
    let workflows;
    if (clientId) {
      workflows = await storage.getAuditWorkflowsByClient(clientId as string);
    } else {
      workflows = await storage.getAllAuditWorkflows();
    }
    
    res.json(workflows);
  });

  app.get("/api/audit-workflows/:id", async (req, res) => {
    const workflow = await storage.getAuditWorkflow(req.params.id);
    if (!workflow) {
      return res.status(404).json({ error: "Audit workflow not found" });
    }
    res.json(workflow);
  });

  app.post("/api/audit-workflows", async (req, res) => {
    try {
      const data = insertAuditWorkflowSchema.parse(req.body);
      const workflow = await storage.createAuditWorkflow(data);
      res.status(201).json(workflow);
    } catch (error) {
      res.status(400).json({ error: "Invalid audit workflow data" });
    }
  });

  app.patch("/api/audit-workflows/:id", async (req, res) => {
    const workflow = await storage.updateAuditWorkflow(req.params.id, req.body);
    if (!workflow) {
      return res.status(404).json({ error: "Audit workflow not found" });
    }
    res.json(workflow);
  });

  const httpServer = createServer(app);
  return httpServer;
}
