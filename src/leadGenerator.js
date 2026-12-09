// Hook for your existing lead generator
// Call this from scrapers, form submissions, ad webhooks, etc.

function processNewLead(rawLead) {
  const lead = {
    id: Date.now().toString(),
    businessName: rawLead.name || rawLead.businessName,
    phone: rawLead.phone,
    email: rawLead.email,
    industry: rawLead.industry || 'local service',
    city: rawLead.city || 'Bakersfield',
    source: rawLead.source || 'generator',
    status: 'new',
    createdAt: new Date().toISOString()
  };
  // Save to DB / CRM
  console.log('New lead processed:', lead);
  return lead;
}

module.exports = { processNewLead };
