const OpenAI = require('openai');
require('dotenv').config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateAssetPreviews(lead) {
  const prompt = `Create a detailed preview package for ${lead.businessName} (${lead.industry}) in ${lead.city}.
Include:
1. Website concept: 3-page structure (Home, Services, Contact), headline, key sections, CTA.
2. Google Ads: 3 headlines + 2 descriptions + keywords.
3. Facebook Ads: ad copy + audience suggestions.
4. Local SEO: 5 quick wins (GBP, citations, schema, content, reviews).
Format as clean markdown.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }]
  });

  return {
    textPreview: completion.choices[0].message.content,
    // Image mockups can be generated separately via image API or Grok Imagine
    mockupPrompts: [
      `Professional website homepage mockup for ${lead.businessName}, ${lead.industry}, modern clean design, mobile responsive, high conversion`,
      `Google search results page showing ${lead.businessName} at top with local pack`,
      `Facebook ad creative for ${lead.businessName}`
    ]
  };
}

module.exports = { generateAssetPreviews };
