const twilio = require('twilio');
const sgMail = require('@sendgrid/mail');
const OpenAI = require('openai');
require('dotenv').config();

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generatePersonalizedMessage(lead, channel = 'email') {
  const prompt = `You are a local marketing expert for Launch Local. Write a short, personalized ${channel} outreach to ${lead.businessName} in ${lead.city || 'their area'}.
Business type: ${lead.industry || 'local service'}.
Offer: Free website mockup + local SEO audit + Google Ads preview.
Keep it under 160 chars for SMS, or 3-4 sentences for email. Professional but friendly.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }]
  });
  return completion.choices[0].message.content.trim();
}

async function sendColdSMS(lead) {
  const body = await generatePersonalizedMessage(lead, 'sms');
  return client.messages.create({
    body,
    from: process.env.TWILIO_PHONE,
    to: lead.phone
  });
}

async function sendColdEmail(lead) {
  const body = await generatePersonalizedMessage(lead, 'email');
  const msg = {
    to: lead.email,
    from: process.env.FROM_EMAIL,
    subject: `Free website & ads preview for ${lead.businessName}`,
    text: body,
    html: `<p>${body.replace(/\n/g, '<br>')}</p><p>Reply to see your custom preview.</p>`
  };
  return sgMail.send(msg);
}

async function handleInbound(message, channel, lead) {
  const prompt = `You are an AI sales agent for Launch Local marketing agency.
Lead info: ${JSON.stringify(lead)}
Incoming ${channel} message: "${message}"
Respond helpfully, qualify them, offer to generate a free website/ad/SEO preview, and push toward a paid package (website + ads + local SEO).
Keep responses short and conversational.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }]
  });
  return completion.choices[0].message.content.trim();
}

module.exports = { sendColdSMS, sendColdEmail, handleInbound, generatePersonalizedMessage };
