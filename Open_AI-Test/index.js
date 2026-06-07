import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function testOpenAI() {
  try {
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: "Hello, this is a test message.",
    });

    console.log("API Key is working.");
    console.log("Response:", response.output_text);
  } catch (error) {
    console.error("Error:");
    console.error(error.message);
  }
}

testOpenAI();