const express = require("express");
const cors = require("cors");
let leads = require("./dados/leads.json");

const app = express();
app.use(cors());
app.use(express.json());

// GET /leads - Retorna todos os leads
app.get("/leads", (req, res) => {
  res.json(leads);
});

// PATCH /leads/:id/contact - Atualiza o lead
app.patch("/leads/:id/contact", (req, res) => {
  const { id } = req.params;
  const leadIndex = leads.findIndex((l) => l.id === id);

  if (leadIndex === -1) {
    return res.status(404).json({ error: "Lead não encontrado" });
  }

  // Atualiza o lead em memória
  leads[leadIndex] = {
    ...leads[leadIndex],
    status: "contacted",
    lastContactAt: new Date().toISOString(),
  };

  res.json(leads[leadIndex]);
});

module.exports = app;
