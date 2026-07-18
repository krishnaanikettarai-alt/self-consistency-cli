import {
    askOpenAI,
    evaluateWithOpenAI,
} from "./openai.js";

import {
    askGemini,
    evaluateWithGemini,
} from "./gemini.js";

import {
    askClaude,
    evaluateWithClaude,
} from "./claude.js";

export const providers = [
    {
        name: "Gemini",
        ask: askGemini,
        evaluate: evaluateWithGemini,
    },
    {
        name: "OpenAI",
        ask: askOpenAI,
        evaluate: evaluateWithOpenAI,
    },
    {
        name: "Claude",
        ask: askClaude,
        evaluate: evaluateWithClaude,
    },
];