import dotenv from "dotenv";
dotenv.config();

import inquirer from "inquirer";
import ora from "ora";

import { providers } from "./services/providers.js";
import { evaluateResponses } from "./services/evaluator.js";

const answers = await inquirer.prompt([
    {
        type: "input",
        name: "question",
        message: "Ask me anything:",
    },
]);

const spinner = ora("Getting responses from AI models...").start();

try {
    // Ask every provider concurrently
    const results = await Promise.allSettled(
        providers.map((provider) => provider.ask(answers.question))
    );

    const answersByProvider = {};
    const providerResults = {};

    results.forEach((result, index) => {
        const provider = providers[index];

        providerResults[provider.name] = {
            status: result.status,
            provider,
        };

        answersByProvider[provider.name] =
            result.status === "fulfilled"
                ? result.value
                : `❌ ${provider.name} request failed.`;
    });

    // Find the first provider that succeeded
    const evaluatorProvider = Object.values(providerResults).find(
        (result) => result.status === "fulfilled"
    )?.provider;

    let finalAnswer =
        "Evaluation skipped because no AI model was available.";

    if (evaluatorProvider) {
        spinner.text = `Evaluating using ${evaluatorProvider.name}...`;

        finalAnswer = await evaluateResponses(
            answers.question,
            answersByProvider,
            evaluatorProvider
        );
    }

    spinner.succeed("Done!");

    Object.entries(answersByProvider).forEach(([provider, answer]) => {
        console.log("\n========================================");
        console.log(`🤖 ${provider}`);
        console.log("========================================");
        console.log(answer);
    });

    console.log("\n========================================");
    console.log("⭐ Final Evaluated Answer");
    console.log("========================================");
    console.log(finalAnswer);

} catch (error) {
    spinner.fail("Unexpected error.");
    console.error(error);
}