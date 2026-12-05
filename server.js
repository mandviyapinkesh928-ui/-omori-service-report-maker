import express from "express";
import path from "path";
import { fileURLToPath } from "url";
const app = express(), dir = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({limit:"100kb"}));
app.use(express.static(path.join(dir,"public")));
app.get("/", (req, res) => {
  res.sendFile(path.join(dir, "index.html"));
});
app.post("/api/rewrite", async (req,res) => {
  const key = process.env.OPENAI_API_KEY;
  const notes = String(req.body?.notes || "").trim();
  if (!key) return res.status(503).json({error:"Server API key is not configured."});
  if (!notes) return res.status(400).json({error:"Enter service notes first."});
  try {
    const r = await fetch("https://api.openai.com/v1/responses", {
      method:"POST",
      headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model:"gpt-6",
        instructions:"Rewrite the engineer's field notes as professional technical English for an industrial machinery service report. Preserve all facts, numbers, speeds, measurements, model numbers and unresolved issues. Do not invent details. Return only the rewritten report.",
        input:notes
      })
    });
    const j = await r.json();
    if (!r.ok) return res.status(r.status).json({error:j?.error?.message || "AI request failed."});
    const text = (j.output || []).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n").trim();
    if (!text) return res.status(502).json({error:"Empty AI response."});
    res.json({text});
  } catch { res.status(500).json({error:"Server error. Please try again."}); }
});
app.listen(process.env.PORT||3000,()=>console.log("Omori app running"));
