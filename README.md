# test-generateContent

To successfully run this code you must:

* Have a Gemini API key that you can get here: https://ai.google.dev/gemini-api/docs/quickstart#before_you_begin
* Run the command:
    ```
    npm init
    ```
* Install the necessary libraries:
    ```
    npm install @google/genai @genkit-ai/google-genai genkit
    ```
* Then, create a `.env` file in the same folder where you are running the code with the next format:
    ```
    GEMINI_API_KEY=YOUR_API_KEY
    ```
* Finally, run the application with the command:
    ```bash
    node --env-file=.env test-model.js 
    ```
    (You can also run the `test-genkit.js` instead of `test-model.js`)
