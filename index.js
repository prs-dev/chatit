import { ChatOpenAI } from '@langchain/openai'
import { PromptTemplate } from '@langchain/core/prompts'

import express from 'express'

// const app = express()

// const prompt = "do you know about game called prototype?"

const model = new ChatOpenAI({
    modelName: "glm",
    configuration: {
        baseURL: "http://localhost:8080/v1",
    },
    apiKey: "llama-cpp"
})

const prompt = new PromptTemplate({
    inputVariables: ['input'],
    template: "what could you tell me about the game {input}"
})

const chain = prompt.pipe(model)

const res = await chain.invoke({input: "elden ring"})
console.log(res)

// app.listen(5000, () => {
//     console.log('server running on port 5000')
// })