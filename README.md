# KMH Core - Ativação Rápida

Kernel Cognitivo KMH v3.5

Este projeto é o núcleo do KMH Cognitivo, responsável por:

- Receber comandos via webhook
- Registrar serviços na ABA MÃE (Supabase)
- Registrar logs de atividades
- Expor healthcheck
- Servir como backend mínimo da IA

## Endpoints

### GET /health
Retorna o status da API

### POST /webhook/create-service
Insere um serviço na tabela "services_master"

Body:
{
  "service_name": "SUPABASE",
  "function_role": "DB Backbone",
  "dashboard_url": "https://supabase.com/dashboard",
  "login_email": "contato@maisenergia.online"
}
