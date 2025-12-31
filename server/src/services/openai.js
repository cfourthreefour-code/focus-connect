const fs = require('fs');
const path = require('path');
const OpenAI = require('openai');

// Load policy documents for context
const policiesPath = path.join(__dirname, '..', 'data', 'policies.json');
const policies = JSON.parse(fs.readFileSync(policiesPath, 'utf8'));

// Initialise OpenAI client (will be null if API key is missing)
let openai = null;

// Debug: Log API key status at startup
const apiKey = process.env.OPENAI_API_KEY;
if (apiKey) {
  const maskedKey = apiKey.substring(0, 7) + '...' + apiKey.substring(apiKey.length - 4);
  console.log(`[OpenAI] API key loaded: ${maskedKey} (length: ${apiKey.length})`);
  openai = new OpenAI({
    apiKey: apiKey
  });
  console.log('[OpenAI] Client initialized successfully');
} else {
  console.warn('[OpenAI] WARNING: OPENAI_API_KEY not found in environment variables');
  console.warn('[OpenAI] Make sure .env file exists in server/ directory with OPENAI_API_KEY=sk-...');
}

/**
 * Build context string from policy documents
 * @returns {string} Formatted policy context for the AI
 */
function buildPolicyContext() {
  return policies.map(policy => {
    return `## ${policy.title} (v${policy.version}, updated ${policy.last_updated})
Category: ${policy.category}
${policy.content}`;
  }).join('\n\n');
}

/**
 * Extract which policies were referenced in the answer
 * @param {string} answer - The AI-generated answer
 * @returns {string[]} Array of policy titles that were likely used
 */
function extractSources(answer) {
  const sources = [];
  
  for (const policy of policies) {
    // Check if the policy title or key terms appear in the answer
    if (answer.toLowerCase().includes(policy.title.toLowerCase())) {
      sources.push(policy.title);
    }
  }
  
  return sources;
}

/**
 * Ask a policy-related question using OpenAI GPT-3.5-turbo
 * @param {string} question - The user's question
 * @returns {Promise<{answer: string, sources: string[], processingTime: number}>}
 */
async function askPolicyQuestion(question) {
  const startTime = Date.now();

  // Check for missing API key
  if (!openai) {
    throw new Error('OpenAI API key not configured. Please set OPENAI_API_KEY environment variable.');
  }

  const policyContext = buildPolicyContext();

  const systemPrompt = `You are a helpful assistant for Focus Ireland staff. Your role is to answer questions about organisational policies and procedures.

Use ONLY the following policy documents to answer questions. If the answer isn't covered in these policies, say so clearly and suggest the user contact their line manager or HR.

Be concise but thorough. Use numbered lists for step-by-step guidance. Always mention which policy document your answer comes from.

POLICY DOCUMENTS:
${policyContext}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: question }
      ],
      temperature: 0.3,
      max_tokens: 1000
    });

    const answer = completion.choices[0]?.message?.content || 'Unable to generate a response.';
    const sources = extractSources(answer);
    const processingTime = Date.now() - startTime;

    return { answer, sources, processingTime };

  } catch (error) {
    // Log full error details for debugging
    console.error('[OpenAI] API call failed:', {
      message: error.message,
      status: error.status,
      code: error.code,
      type: error.type,
      cause: error.cause?.message || error.cause
    });

    // Handle specific OpenAI errors
    if (error.status === 401) {
      throw new Error('Invalid OpenAI API key. Please check your OPENAI_API_KEY.');
    }
    if (error.status === 429) {
      throw new Error('OpenAI rate limit exceeded. Please try again in a moment.');
    }
    if (error.status === 500 || error.status === 503) {
      throw new Error('OpenAI service is temporarily unavailable. Please try again later.');
    }
    
    // Handle connection/network errors
    if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND' || 
        error.message?.includes('fetch') || error.message?.includes('Connection')) {
      throw new Error(`Network error connecting to OpenAI. Check your internet connection. Details: ${error.message}`);
    }
    
    // Re-throw with a clearer message for other errors
    throw new Error(`Failed to get AI response: ${error.message}`);
  }
}

module.exports = { askPolicyQuestion };
