# Self-Consistency CLI

A Node.js CLI application that queries multiple AI models (OpenAI, Gemini, and Claude) and synthesizes their responses into a single final answer using an available AI model as the evaluator.

## Features

- Query multiple AI models simultaneously
- Supports:
  - OpenAI
  - Google Gemini
  - Anthropic Claude
- Uses `Promise.allSettled()` for fault tolerance
- Automatically selects an available model to evaluate responses
- Interactive CLI using Inquirer and Ora
- Modular architecture for easily adding new AI providers

---

## Project Structure

```
self-consistency-cli/
│
├── index.js
├── package.json
├── .env.example
├── .gitignore
│
└── services/
    ├── openai.js
    ├── gemini.js
    ├── claude.js
    ├── providers.js
    └── evaluator.js
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/krishnaanikettarai-alt/self-consistency-cli.git
cd self-consistency-cli
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file:

```env
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
```

---

## Run

```bash
node index.js
```

---

## Example

```
? Ask me anything:
What is Retrieval-Augmented Generation?

🤖 OpenAI
...

🤖 Gemini
...

🤖 Claude
...

⭐ Final Evaluated Answer
...
```

---

## Tech Stack

- Node.js
- OpenAI SDK
- Google GenAI SDK
- Anthropic SDK
- Inquirer
- Ora
- Dotenv

---

## License

MIT