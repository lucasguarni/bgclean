# Quickstart: Como Ativar o Google Analytics 4 (GA4)

1. No painel do Google Analytics 4 (**Admin → Fluxos de dados → Web**), copie o **ID da métrica** (`G-XXXXXXXXXX`).
2. Na Vercel (**Settings → Environment Variables** → Production), adicione:
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"`
3. Faça um novo deploy (ou teste localmente em `.env.local`).
4. No GA4 (**Relatórios → Tempo real** ou **Admin → DebugView**), verifique os eventos:
   - `page_view` (a cada rota visitada)
   - `generate_lead` (ao enviar o formulário de orçamento)
   - `whatsapp_click` (ao clicar em qualquer botão de WhatsApp)
5. Marque `generate_lead` e `whatsapp_click` como **Eventos principais (Key Events / Conversões)** no GA4.
