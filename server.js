const express = require('express');
const path = require('path');
const { processNewLead } = require('./src/leadGenerator');
const { sendColdSMS, sendColdEmail, handleInbound } = require('./src/agents/outreachAgent');
const { generateAssetPreviews } = require('./src/agents/previewAgent');
const { fulfillPaidCustomer } = require('./src/agents/fulfillmentAgent');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store (replace with DB)
const leads = new Map();

app.get('/api/leads', (req, res) => {
  res.json(Array.from(leads.values()));
});

app.post('/leads', async (req, res) => {
  const lead = processNewLead(req.body);
  leads.set(lead.id, lead);
  // Auto start cold outreach
  if (lead.phone) await sendColdSMS(lead).catch(console.error);
  if (lead.email) await sendColdEmail(lead).catch(console.error);
  res.json({ success: true, lead });
});

app.post('/outreach/cold', async (req, res) => {
  const lead = leads.get(req.body.leadId) || req.body;
  await sendColdSMS(lead);
  await sendColdEmail(lead);
  res.json({ success: true });
});

app.post('/webhooks/sms', async (req, res) => {
  const from = req.body.From;
  const body = req.body.Body;
  // Find lead by phone...
  const lead = Array.from(leads.values()).find(l => l.phone === from) || { phone: from, businessName: 'Unknown' };
  const reply = await handleInbound(body, 'sms', lead);
  // Send reply via Twilio
  res.type('text/xml').send(`<Response><Message>${reply}</Message></Response>`);
});

app.post('/preview/:leadId', async (req, res) => {
  const lead = leads.get(req.params.leadId);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  const previews = await generateAssetPreviews(lead);
  // Store preview on lead
  lead.preview = previews;
  leads.set(lead.id, lead);
  res.json(previews);
});

app.post('/convert/:leadId', async (req, res) => {
  const lead = leads.get(req.params.leadId);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  lead.status = 'paid';
  const results = await fulfillPaidCustomer(lead);
  lead.fulfillment = results;
  leads.set(lead.id, lead);
  res.json({ success: true, results });
});

app.get('/health', (req, res) => res.json({ status: 'ok', leads: leads.size }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`AI Marketing Agency running on port ${PORT}`));
