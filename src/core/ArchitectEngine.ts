import OpenAI from 'openai';

export type NodeType = 'root' | 'question' | 'decision' | 'plan';

export interface Option {
  id: string;
  title: string;
  description: string;
  pros: string[];
  cons: string[];
  impact: string; // "High", "Medium", "Low"
  isRecommended: boolean;
}

export interface DecisionNode {
  id: string;
  type: NodeType;
  title: string;
  description?: string;
  options: Option[];
  selectedOptionId?: string;
  children?: DecisionNode[];
  isExpanded: boolean;
}

const getClient = () => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing API Key");
  return new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
};

// Prompt Engineering
const SYSTEM_PROMPT = `You are an expert Senior Software Architect. 
Your goal is to guide a user through designing a software system based on their requirements.
You will receive the current state of the decision tree and the user's project prompt.
You must output a list containing EXACTLY ONE (1) next architectural decision node to resolve.
RETURN ONLY RAW JSON. Do not use Markdown code blocks.

For each option you provide:
1. Make them highly specific to the user's project prompt.
2. List pros/cons that are specific to the user's use case.
3. Mark ONE option as "isRecommended: true" based on what is best for their specific request, and explain why in the option description.

Output schema:
[{
  "id": "string (unique)",
  "type": "decision",
  "title": "string (e.g. 'Database Strategy')",
  "description": "string (context for this decision)",
  "isExpanded": true,
  "options": [{ 
    "id": "string", 
    "title": "string", 
    "description": "string", 
    "pros": ["string"], 
    "cons": ["string"], 
    "impact": "High" | "Medium" | "Low",
    "isRecommended": boolean
  }]
}]
`;

export const generateNextNodes = async (currentNodeId: string, selectionId: string, context: { prompt: string, history?: any[] }): Promise<DecisionNode[]> => {
  try {
    const client = getClient();
    
    // Format history for context
    const historyText = context.history?.map((h, i) => 
      `${i + 1}. Decision: "${h.question}" -> Selected: "${h.selectedOption}"`
    ).join('\n') || "No history yet.";

    const userMessage = `
    Project Description: "${context.prompt}"
    
    Current History of Decisions:
    ${historyText}
    
    Previous Selection ID: ${selectionId}
    
    INSTRUCTIONS:
    1. Analyze the history. DO NOT ask the same questions again.
    2. Determine the single most important NEXT architectural question to ask.
    3. Provide comprehensive options for this question (3-4 options).
    4. Start with high-level architecture, then move to DB, then Backend, then Frontend, etc.
    
    ${currentNodeId === 'root' ? 
      "Start by asking for the High-Level Architecture Pattern (e.g. Monolith vs Microservices)." : 
      "What is the ONE next logical decision point?"}
    `;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage }
      ],
      temperature: 0.7,
    });

    const content = completion.choices[0].message.content;
    if (!content) return [];

    // Parse JSON safely (handle potential markdown ticks)
    const jsonString = content.replace(/```json/g, '').replace(/```/g, '').trim();
    const nodes = JSON.parse(jsonString) as DecisionNode[];
    
    // Ensure uniqueness for React keys if needed, though ID should suffice
    return nodes.map(n => ({...n, isExpanded: true}));

  } catch (error) {
    console.error("Architect Engine Error:", error);
    // Fallback for demo if no key or error
    if (currentNodeId === 'root') {
        return [{
            id: 'error-node',
            type: 'decision',
            title: 'API Configuration Missing',
            description: 'Please add your VITE_OPENAI_API_KEY to the .env file to use the AI Architect.',
            isExpanded: true,
            options: []
        }];
    }
    return [];
  }
};
