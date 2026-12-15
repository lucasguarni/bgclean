# Contract: GA4 Events & Privacy Guarantees

- **Env Var**: `NEXT_PUBLIC_GA_MEASUREMENT_ID` (regex `/^G-[A-Z0-9]+$/i`). Quando ausente/inválida, nenhum script é carregado.
- **`page_view`**: `{ page_path: string, page_location?: string }`
- **`generate_lead`**: `{ lead_source: "quote_form", service_slug: string, service_name: string, source_path: string }` — **PROIBIDO** incluir `name`, `whatsapp` ou `email`.
- **`whatsapp_click`**: `{ cta_location: WhatsAppCtaLocation, service_name?: string, city_name?: string }`
