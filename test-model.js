import { GoogleGenAI } from '@google/genai';


const ai = new GoogleGenAI({});

// --- Prompt Setup ---
const USER_PROMPT = "Write a short, professional summary of why Node.js is a good environment for asynchronous network requests.";

/**
 * Calls the Gemini API using the GoogleGenAI SDK and prints the generated content.
 * @param {string} prompt The text prompt to send to the model.
 */


async function generateContent(prompt) {

    const modelList = await ai.models.list();
            
    let modelCount = 0;

    // Iterate over the models and print key information
    for await (const model of modelList) {
        console.log(`Model ID: ${model.name}`);
        console.log(`    Max Tokens: ${model.inputTokenLimit}`);
        console.log("---");
        modelCount++;
    }

    console.log(`\nSuccessfully listed ${modelCount} models.`);



    try {
        // Use the SDK's generateContent method
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt, // Simple text prompt is sufficient here
            config: {
                // Optional system instruction
                systemInstruction: "You are a concise and expert software engineer."
            }
        });

        // The SDK response object is slightly different, we directly access the text property
        const generatedText = response.text;

        if (generatedText) {
            console.log("--- Generated Content ---");
            console.log(generatedText);
            console.log("-------------------------");
        } else {
            console.log("Received an empty response from the API.");
        }

    } catch (error) {
        // The SDK handles retries and detailed error reporting internally
        console.error("An error occurred during the API call:", error.message);
    }
}

// Execute the main function
generateContent(USER_PROMPT);
