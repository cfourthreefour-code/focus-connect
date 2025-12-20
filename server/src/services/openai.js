const fs = require('fs');
const path = require('path');

// Load policies from JSON file
const policiesPath = path.join(__dirname, '..', 'data', 'policies.json');
const policies = JSON.parse(fs.readFileSync(policiesPath, 'utf8'));

/**
 * Mock AI Policy Search
 * Returns pre-written answers based on keyword matching
 * Can be replaced with real OpenAI integration later
 */
async function askPolicyQuestion(question) {
  const startTime = Date.now();
  
  // Simulate AI processing delay (300-800ms)
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));
  
  const lowerQuestion = question.toLowerCase();
  let answer = '';
  let sources = [];

  // Match questions to relevant policies
  if (lowerQuestion.includes('emergency') || lowerQuestion.includes('accommodation') || lowerQuestion.includes('refused')) {
    answer = `When a family is refused emergency accommodation, you should follow these steps:

1. Document the refusal details including time, location, and reason given
2. Contact the Dublin Regional Homeless Executive (DRHE) duty manager immediately
3. If outside office hours (after 5pm or weekends), use the emergency out-of-hours service
4. Ensure the family has access to emergency supplies (food vouchers, blankets) if needed
5. Log all interactions in the case management system within 24 hours
6. Follow up with the family within 48 hours

This information comes from our Emergency Accommodation Protocol (v2.1, updated September 2024).`;
    sources = ['Emergency Accommodation Protocol'];
  }
  else if (lowerQuestion.includes('confidential') || lowerQuestion.includes('share') || lowerQuestion.includes('client information') || lowerQuestion.includes('gdpr')) {
    answer = `Client information must be treated as strictly confidential under GDPR. You may only share client details in these circumstances:

1. With Focus Ireland staff directly involved in the client's case
2. With external agencies (HSE, Tusla, local authorities) only with explicit written client consent
3. With statutory authorities when legally required (court orders, authorized Garda requests)
4. In anonymized form for research or reporting

Breaches may result in disciplinary action. When in doubt, consult your line manager first.

This is covered in our Client Confidentiality Policy (v3.0, updated June 2024).`;
    sources = ['Client Confidentiality Policy'];
  }
  else if (lowerQuestion.includes('volunteer') || lowerQuestion.includes('safeguarding') || lowerQuestion.includes('garda')) {
    answer = `All volunteers must adhere to these safeguarding requirements:

1. Complete Garda vetting before any client contact - no exceptions
2. Attend mandatory safeguarding training within the first month
3. Never be alone with vulnerable clients, especially children
4. Log all client interactions in the volunteer activity sheet
5. Report any concerns immediately to your coordinator
6. Do not share personal contact details with clients
7. Maintain professional boundaries at all times

Concerns can also be reported anonymously through the staff feedback system.

See our Volunteer Safeguarding Guidelines (v1.5, updated August 2024).`;
    sources = ['Volunteer Safeguarding Guidelines'];
  }
  else if (lowerQuestion.includes('mental health') || lowerQuestion.includes('crisis') || lowerQuestion.includes('self-harm') || lowerQuestion.includes('suicide')) {
    answer = `When a client presents in mental health crisis:

1. Ensure immediate safety - move to a quiet, private space if possible
2. Stay calm and use a reassuring tone. Don't leave them alone if there's risk of self-harm
3. Listen without judgment and acknowledge their distress
4. Ask directly if they're thinking of harming themselves - this does not increase risk
5. Contact the mental health crisis team on the emergency number in your office
6. If there's immediate danger, call 999/112
7. Document the incident and notify your line manager within 2 hours
8. Access peer support or supervision if you need to debrief

This is from our Mental Health Crisis Response protocol (v2.0, updated October 2024).`;
    sources = ['Mental Health Crisis Response'];
  }
  else if (lowerQuestion.includes('expense') || lowerQuestion.includes('mileage') || lowerQuestion.includes('claim') || lowerQuestion.includes('travel')) {
    answer = `For expenses and mileage claims:

1. Mileage: €0.59/km for first 1,500km annually, then €0.38/km thereafter
2. Submit claims monthly via HR portal by the 5th of the following month
3. Include receipts for expenses over €10
4. Get pre-approval for expenses over €50
5. Use public transport where practical
6. Overnight accommodation requires department head approval
7. Claims over 3 months old may not be reimbursed

See our Expenses and Mileage Claims policy (v4.2, updated January 2024).`;
    sources = ['Expenses and Mileage Claims'];
  }
  else {
    answer = `I couldn't find specific guidance on this in our policies. Here are some suggestions:

1. Check the full policy library on the HR portal
2. Contact your line manager or supervisor
3. For urgent matters, contact the relevant department directly

You can also try rephrasing your question with specific keywords like "emergency accommodation", "confidentiality", "safeguarding", "mental health crisis", or "expenses".`;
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