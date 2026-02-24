import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  // Seed data function
  async function seedData() {
    const existingProjects = await storage.getProjects();
    if (existingProjects.length === 0) {
      await storage.createProject({
        title: "Enterprise RAG Architecture",
        description: "High-throughput retrieval-augmented generation system for regulatory compliance.",
        category: "AI",
        details: "Built with Python, LangChain, and ChromaDB on Azure AI infrastructure.",
        technologies: ["Python", "LangChain", "RAG", "Azure AI", "Vector DBs"],
      });
      await storage.createProject({
        title: "Quant Risk Engine",
        description: "Real-time portfolio optimization and Monte Carlo risk modeling system.",
        category: "Quant",
        details: "Developed using R and SQL for high-stakes financial decision engines.",
        technologies: ["R", "SQL", "Statistical Modeling", "Monte Carlo"],
      });
      await storage.createProject({
        title: "Distributed Control Plane",
        description: "Scalable cloud infrastructure as a control plane for autonomous agents.",
        category: "Architecture",
        details: "Containerized orchestration using Docker and Kubernetes on GCP.",
        technologies: ["Go", "Kubernetes", "Docker", "GCP", "Terraform"],
      });
    }
  }

  seedData().catch(console.error);

  return httpServer;
}
