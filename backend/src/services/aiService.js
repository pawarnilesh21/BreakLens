import {
  systemPrompt,
  buildPrompt,
} from '../prompts/compatibilityPrompt.js';

const GROQ_URL =
  'https://api.groq.com/openai/v1/chat/completions';

// Determine deployment recommendation
const getRecommendation = (status) => {
  const recommendations = {
    COMPATIBLE: 'PROCEED',
    REVIEW_REQUIRED: 'REVIEW',
    INCOMPATIBLE: 'BLOCK',
  };

  return recommendations[status] || 'REVIEW';
};

// Validate AI-generated response
const validateInsights = (data) => {
  const isValidList = (list) =>
    Array.isArray(list) &&
    list.length <= 5 &&
    list.every(
      (item) =>
        typeof item === 'string' &&
        item.trim().length > 0 &&
        item.length <= 500
    );

  if (
    !data ||
    typeof data.summary !== 'string' ||
    !data.summary.trim() ||
    data.summary.length > 1500 ||
    !isValidList(data.frontendImpact) ||
    !isValidList(data.suggestedFixes)
  ) {
    throw new Error('Invalid AI response format.');
  }

  return {
    summary: data.summary.trim(),
    frontendImpact: data.frontendImpact,
    suggestedFixes: data.suggestedFixes,
  };
};

// Generate AI insights
export const generateAIInsights = async (report) => {
  const apiKey = process.env.GROQ_API;
  const model = process.env.GROQ_MODEL;

  if (!apiKey || !model) {
    throw new Error('Groq API configuration is missing.');
  }

  const recommendation = getRecommendation(report.status);

  const prompt = buildPrompt(report, recommendation);

  let response;

  try {
    response = await fetch(GROQ_URL, {
      method: 'POST',

      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        model,

        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: prompt,
          },
        ],

        temperature: 0.2,
        max_completion_tokens: 1000,

        response_format: {
          type: 'json_object',
        },
      }),

      signal: AbortSignal.timeout(20000),
    });
  } catch (error) {
    if (error.name === 'TimeoutError') {
      throw new Error('AI request timed out. Please try again.');
    }

    throw new Error('Unable to connect to the AI service.');
  }

  if (response.status === 429) {
    throw new Error('AI rate limit reached. Please try again later.');
  }

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));

    console.error('Groq HTTP Status:', response.status);
    console.error('Groq Error Code:', data.error?.code);

    throw new Error('Failed to generate AI insights.');
    }

  let parsedInsights;

  try {
    const data = await response.json();

    parsedInsights = JSON.parse(
      data.choices[0].message.content
    );
  } catch {
    throw new Error('Unable to process the AI response.');
  }

  const insights = validateInsights(parsedInsights);

  return {
    ...insights,
    deploymentRecommendation: recommendation,
    generatedAt: new Date(),
  };
};