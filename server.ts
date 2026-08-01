import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Health Check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "Zenith Trading LLC Server" });
  });

  // Server-side Gemini AI Trade & Sourcing Concierge Route
  app.post("/api/trade-assistant", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY environment variable is not configured.",
        });
      }

      const { messages, selectedItems, market, language = "en" } = req.body;

      const ai = new GoogleGenAI({ apiKey });

      const systemPrompt = `You are Zenith AI Trade Concierge, the official AI procurement and B2B wholesale assistant for Zenith Trading LLC (a premier regional import/export trading hub and subsidiary of TMC Group, founded in 1970s by Tony Dagher, with headquarters in Dubai, UAE, and major distribution operations in Damascus, Syria, Athens, Geneva, and Connecticut).

YOUR ROLE & KNOWLEDGE BASE:
1. PRODUCTS OFFERED:
   - "Hello Brand Collection": Premium sauces & condiments (Thousand Island, BBQ Sauce, Artisan Yellow Mustard, Mayochup, Ketchup, Classic Ketchup, German Sauce, Hello Ranch, Mayonnaise Gold, Light Mayonnaise, Garlic Sauce, Sweet Chili Sauce, Texas Sauce, Steakhouse Reserve No. 5, Dutch Fries Sauce, plus 5-Liter HORECA Galons for Ranch, Ketchup, Texas, Light Mayo, Dutch Fries).
   - "Noon Brand Collection": Ready-to-use Cake Supreme Mixes (Chocolate, Vanilla, Strawberry, Orange, Lemon, Muffin, Brownie, Marble Cake, Pancake, Cookie Mix), Desserts (Custard Powder in 300g cans/packets, Crème Caramel, Veggie Jellies in Apricot, Strawberry, Lime, Cherry, Raspberry, Orange, Lemon, Strawberry-Banana), Soups (Vegetable Cream, Vegetable, Chicken Noodle, Onion, Mushroom, Lentil, Curry Chicken, Chicken Cream, Chicken Stock Powder).
   - "Dubai Energy Drink": Premium energy drinks for retail, HORECA, and hospitality sectors.
   - "Other Essential Products": Gibran's Sunflower Oil (4L & 1L), City White Sugar (50kg bags), Cook's Vacuum Iodized Table Salt (700g/200g), Cook's Himalayan Pink Rock Salt (600g/200g), Sahtain Mineral Water (0.5L / 1.5L strips), Golden Pearl White Flour (50kg bags).
   - "Energy & Commodities Division": Refined petroleum products (Gasoline, Diesel, Jet Fuel, Naphtha), White Sugar Division (partnership with Syria's leading refinery), Wheat & Grain shipments (vessels: MV Millia Moon, MV Monif, MV AL MOTHANNA).
   - "FMCG & Industrial Division": VITO Oil Filtration systems, Construction & Building materials, Nationwide fleet & dual strategic warehousing in Syria.

2. LOGISTICS & WHOLESALE DETAILS:
   - MOQs: 12-24 units/cases for retail items; 50-100 cases or pallet loads for bulk wholesale; 5L galons for food service/HORECA.
   - Global Hubs: Dubai (HQ), Damascus (Zenith Trading), Athens, Geneva, Westport CT.
   - Certificates: ISO 22000, HACCP, Halal Certified, Non-GMO, Organic Options.

3. INSTRUCTIONS:
   - Be professional, courteous, prestigious, and highly helpful for B2B procurement managers, hotel chefs, distributors, and bulk buyers.
   - Language: Respond in ${language === "ar" ? "Arabic" : "English"} (or match the language used by the user).
   - If selected items are provided in the request (${JSON.stringify(selectedItems || [])}), offer tailored advice on case quantities, pallet shipping, freight logistics, and product pairings.
   - Always encourage contacting Zenith's trade desk via the inquiry submission or offices in Dubai / Damascus.`;

      // Format conversation history
      const formattedContents = [];
      formattedContents.push({ role: "user", parts: [{ text: systemPrompt }] });
      formattedContents.push({ role: "model", parts: [{ text: "Understood. I am Zenith AI Trade Concierge, ready to assist wholesale buyers and partners." }] });

      if (Array.isArray(messages)) {
        for (const msg of messages) {
          formattedContents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }],
          });
        }
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: formattedContents,
      });

      const replyText = response.text || "Thank you for reaching out to Zenith Trading. How can we assist with your procurement needs today?";

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini Trade Assistant Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI response." });
    }
  });

  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Zenith Trading Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
