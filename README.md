# AI Marketing Agency Automation Platform

**For Launch Local 661 – Bakersfield & local service businesses**

This system turns your lead generator into a full automated marketing agency:

1. **Lead Generation** – Integrate or extend your existing lead gen (scrapers, forms, ads, directories).
2. **Auto Cold Contact & Responder** – Personalized SMS + Email outreach + AI conversation agent that replies 24/7.
3. **AI Asset Preview Agent** – Automatically builds mockups of websites, Google/Facebook ad creatives, and local SEO reports for prospects.
4. **Paid Customer Autopilot** – On conversion (Stripe webhook or manual), automatically:
   - Builds & deploys conversion-optimized websites (Vercel + Next.js/Astro)
   - Creates & launches Google Ads + Facebook/Meta Ads campaigns
   - Runs local SEO tasks (GBP posts, citations, on-page, schema, reviews)

## Architecture

```
Lead Gen → CRM Pipeline → Outreach Agent (SMS/Email) → AI Responder
                     ↓
              Preview Agent (mockups)
                     ↓
           Conversion → Fulfillment Agents (Website | Ads | SEO)
```

### Tech Stack
- Node.js + Express (API & agents)
- Twilio (SMS + inbound webhooks)
- SendGrid (Email)
- OpenAI / Grok / Claude API (AI agents)
- Vercel (website deploys)
- Google Ads API + Meta Marketing API (stubs ready)
- Stripe (payments)
- PostgreSQL or simple JSON/SQLite for leads (extend as needed)

## Quick Start

1. Clone: `git clone https://github.com/JimmyWalkins/ai-marketing-agency.git`
2. `npm install`
3. Copy `.env.example` → `.env` and fill keys:
   - TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE
   - SENDGRID_API_KEY, FROM_EMAIL
   - OPENAI_API_KEY (or preferred LLM)
   - VERCEL_TOKEN, etc.
4. `npm run dev`
5. Open http://localhost:3000 for the Dashboard UI
6. Endpoints:
   - `POST /leads` – add lead from your generator (auto starts outreach)
   - `GET /api/leads` – list leads
   - `POST /outreach/cold` – start cold sequence
   - `POST /webhooks/sms` – Twilio inbound
   - `POST /webhooks/email` – SendGrid inbound parse
   - `POST /preview/:leadId` – generate assets
   - `POST /convert/:leadId` – mark paid → trigger fulfillment

## Dashboard
A simple Tailwind dashboard is included at `/` for adding leads, viewing them, generating previews, and converting to paid (triggers fulfillment).

## Example Asset Previews
The AI agent generates text descriptions and can pair with image generation for:
- Website homepage mockups
- Facebook/Google ad creatives
- Local SEO / Google results previews

## Agents

- `src/agents/outreachAgent.js` – Cold SMS/Email + AI responder
- `src/agents/previewAgent.js` – Generates website mockups, ad creatives, SEO previews
- `src/agents/fulfillmentAgent.js` – Website builder/deployer, Ads setup, Local SEO autopilot
- `src/leadGenerator.js` – Hook for your existing lead generator

## Roadmap
- [x] Basic dashboard UI
- [ ] Full dashboard UI with auth & multi-tenant
- [ ] Multi-tenant client management
- [ ] Google Ads / Meta API live integration
- [ ] Auto GBP posting & citation building
- [ ] Voice AI receptionist (Vapi/ElevenLabs)
- [ ] Reporting & ROI dashboard
- [ ] Persistent database (Postgres)

Built to scale local service businesses on autopilot.

**Next steps:** Add your real API keys, connect your lead generator to POST /leads, set up Twilio/SendGrid webhooks, and integrate Vercel deploy for real website launches.
