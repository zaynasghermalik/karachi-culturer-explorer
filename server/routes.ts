import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all places
  app.get("/api/places", async (req, res) => {
    try {
      const places = await storage.getAllPlaces();
      res.json(places);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch places" });
    }
  });

  // Get place by ID
  app.get("/api/places/:id", async (req, res) => {
    try {
      const place = await storage.getPlaceById(req.params.id);
      if (!place) {
        return res.status(404).json({ error: "Place not found" });
      }
      res.json(place);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch place" });
    }
  });

  // Search places
  app.get("/api/places/search/:query", async (req, res) => {
    try {
      const results = await storage.searchPlaces(req.params.query);
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: "Search failed" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
