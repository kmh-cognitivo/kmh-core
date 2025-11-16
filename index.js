import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { supabase } from "./supabase.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    version: "KMH Core v0.1",
    time: new Date()
  });
});

app.post("/webhook/create-service", async (req, res) => {
  try {
    const { service_name, function_role, dashboard_url, login_email } = req.body;

    if (!service_name) {
      return res.status(400).json({ error: "service_name é obrigatório" });
    }

    const { data, error } = await supabase
      .from("services_master")
      .insert([{
        service_name,
        function: function_role || null,
        dashboard_url: dashboard_url || null,
        login_email: login_email || null,
        status: "created"
      }])
      .select()
      .single();

    if (error) throw error;

    await supabase.from("kmh_logs").insert([{
      level: "info",
      message: `Criado serviço ${service_name}`,
      meta: { service_id: data.id }
    }]);

    res.json({ ok: true, service: data });

  } catch (e) {
    console.error("Erro ao criar serviço:", e);
    res.status(500).json({ error: e.toString() });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`?? KMH Core rodando na porta ${PORT}`);
});
