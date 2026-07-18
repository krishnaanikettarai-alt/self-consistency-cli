export async function evaluateResponses(
  question,
  answersByProvider,
  evaluatorProvider
) {
  const validResponses = Object.entries(answersByProvider)
    .filter(([_, answer]) => !answer.startsWith("❌"))
    .map(([provider, answer]) => `${provider}:\n${answer}`)
    .join("\n\n");

  const prompt = `
You are an expert AI evaluator.

A user asked the following question:

"${question}"

Below are responses from multiple AI models:

${validResponses}

Your tasks are:

1. Compare all responses.
2. Ignore any failed models.
3. Remove incorrect or misleading information.
4. Combine the strongest points from all responses.
5. Produce one clear, accurate, and well-structured final answer.

Do NOT mention the model names.
Return ONLY the final answer.
`;

  return await evaluatorProvider.evaluate(prompt);
}