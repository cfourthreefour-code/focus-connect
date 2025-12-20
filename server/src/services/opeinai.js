/**
 * Mock AI Policy Search
 * Returns pre-written answers based on keyword matching
 * This allows us to test the feature without spending OpenAI credits yet.
 */
async function askPolicyQuestion(question) {
  const startTime = Date.now();
  
  // Simulate AI processing delay (makes it feel real)
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));
  
  const lowerQuestion = question.toLowerCase();
  let answer = '';
  let sources = [];

  // 1. Emergency Accommodation
  if (lowerQuestion.includes('emergency') || lowerQuestion.includes('accommodation') || lowerQuestion.includes('refused')) {
    answer = `When a family is refused emergency accommodation, you should follow these steps:

1. Document the refusal details including time, location, and reason given.
2. Contact the Dublin Regional Homeless Executive (DRHE) duty manager immediately.
3. If outside office hours (after 5pm or weekends), use the emergency out-of-hours service.
4. Ensure the family has access to emergency supplies (food vouchers, blankets) if needed.
5. Log all interactions in the case management system within 24 hours.

This information comes from our Emergency Accommodation Protocol (v2.1).`;
    sources = ['Emergency Accommodation Protocol'];
  }
  // 2. Confidentiality / GDPR
  else if (lowerQuestion.includes('confidential') || lowerQuestion.includes('share') || lowerQuestion.includes('gdpr')) {
    answer = `Client information must be treated as strictly confidential under GDPR. You may only share client details in these circumstances:

1. With Focus Ireland staff directly involved in the client's case.
2. With external agencies (HSE, Tusla) only with explicit written client consent.
3. With statutory authorities when legally required (court orders).

Breaches may result in disciplinary action. When in doubt, consult your line manager.`;
    sources = ['Client Confidentiality Policy'];
  }
  // 3. Safeguarding / Volunteers
  else if (lowerQuestion.includes('volunteer') || lowerQuestion.includes('safeguarding') || lowerQuestion.includes('garda')) {
    answer = `All volunteers must adhere to these safeguarding requirements:

1. Complete Garda vetting before any client contact.
2. Attend mandatory safeguarding training within the first month.
3. Never be alone with vulnerable clients, especially children.
4. Report any concerns immediately to your coordinator.

See our Volunteer Safeguarding Guidelines (v1.5).`;
    sources = ['Volunteer Safeguarding Guidelines'];
  }
  // 4. Mental Health Crisis
  else if (lowerQuestion.includes('mental health') || lowerQuestion.includes('crisis') || lowerQuestion.includes('self-harm')) {
    answer = `When a client presents in mental health crisis:

1. Ensure immediate safety - move to a quiet, private space if possible.
2. Stay calm and use a reassuring tone. Don't leave them alone if there's risk.
3. Listen without judgment and acknowledge their distress.
4. Contact the mental health crisis team on the emergency number in your office.
5. If there's immediate danger, call 999/112.

This is from our Mental Health Crisis Response protocol (v2.0).`;
    sources = ['Mental Health Crisis Response'];
  }
  // 5. Expenses
  else if (lowerQuestion.includes('expense') || lowerQuestion.includes('mileage') || lowerQuestion.includes('claim')) {
    answer = `For expenses and mileage claims:

1. Mileage: €0.59/km for first 1,500km annually, then €0.38/km thereafter.
2. Submit claims monthly via HR portal by the 5th of the following month.
3. Include receipts for expenses over €10.
4. Get pre-approval for expenses over €50.

See our Expenses and Mileage Claims policy (v4.2).`;
    sources = ['Expenses and Mileage Claims'];
  }
  // 6. Fallback for unknown questions
  else {
    answer = `I couldn't find specific guidance on this in our policies. 
    
Try asking about: "Emergency accommodation", "Client confidentiality", "Volunteer safeguarding", "Mental health crisis", or "Expense claims".`;
    sources = [];
  }

  const processingTime = Date.now() - startTime;

  return {
    answer,
    sources,
    processingTime
  };
}

module.exports = { askPolicyQuestion };