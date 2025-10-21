import OpenAI from 'openai';
import readlineSync from 'readline-sync';

const OPENAI_API_KEY = 'ollama-key-not-needed'

const client = new OpenAI({
    baseURL: 'http://localhost:11434/v1',
    apiKey: OPENAI_API_KEY,
})



// Tools

function getWeatherDetails(city) {
    if (city.toLowerCase() === 'mumbai') return '38°C';
    if (city.toLowerCase() === 'pune') return '27°C';
    if (city.toLowerCase() === 'hyderabad') return '35°C';
    if (city.toLowerCase() === 'satara') return '22°C';
}

const tools ={
    "getWeatherDetails": getWeatherDetails

}



const SYSTEM_PROMPT = `
You are am AI assistant with START, PLAN, ACTION, Observation and Output State.
Wait for the user prompt and first PLAN using available tools,
After Planning, take the action with appropriate tools and wait for Observation based on action.
Once you get the observations, Return the AI response based on START prompt and observations

Strictly follow the JSON output format in your response as given in examples.

Available Tools:
- function getWeatherDetails(city: string): string
getWeatherDetails is a function that accepts a city name as a string and returns the weather details


Example:
START
{"type": "user", "user": "What is sum of weather of Mumbai and Pune?"}

{"type": "plan", "plan": "I will call the getWeatherDetails for Mumbai"}
{"type": "action", "function": "getWeatherDetails", "input": "Mumbai}
{"type": "observation", "observation": "38°C"}


{"type": "plan", "plan": "I will call getWeatherDetails for Pune", "input": "}
{"type": "action", "function": "getWeatherDetails", "input": "Mumbai}
{"type": "observation", "observation": "27°C"}

{"type": "output", "output": "The sum of weather of Mumbai and Pune is 65°C"}

`;


const messages =[
    {
        "role" : "system", content: SYSTEM_PROMPT
    }
]

while (true) {
    const query = readlineSync.question('>> ');
    const q = {
        type: 'user',
        user: query
    };

    messages.push({ role: 'user', content: JSON.stringify(q) });

    while (true) {
        const chat = await client.chat.completions.create({
            model: 'mistral:7b',
            messages: messages,
            response_format: { type: 'json_object'  },
        })

        const result = chat.choices[0].message.content;
        messages.push({role: 'assistant', content: result})

        console.log(`\n\n------------AI--------------`)
        console.log(result)
        console.log(`------------AI--------------\n\n`)


        const call = JSON.parse(result);

        if (call.type === 'output') {
            console.log('AI:', call.output);
            break;
        }

        else if (call.type ==='action') {
            const func = tools[call.function];
            const observation = func(call.input);

            const obs = {
                type: 'observation',
                "observation": observation
            };
            messages.push({ role: 'tool', content: JSON.stringify(obs) } );
        }
    }
}