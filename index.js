import { ChatOpenAI } from '@langchain/openai'
import { PromptTemplate } from '@langchain/core/prompts'

import express from 'express'

const app = express()

app.use(express.json())
// const prompt = "do you know about game called prototype?"

const model = new ChatOpenAI({
    modelName: "glm",
    configuration: {
        baseURL: "http://localhost:8080/v1",
    },
    apiKey: "llama-cpp"
})

const streamData = async (res, prompt) => {
    res.setHeader("Content-type", "text/plain; charset-utf-8")
    res.setHeader("Transfer-Encoding", "chunked")
    const model = new ChatOpenAI({
        model: 'glm',
        temperature: 0.9,
        streaming: true,
        configuration: {
            baseURL: "http://localhost:8080/v1"
        },
        callbacks: [
            {
                handleLLMNewToken: async (token) => {
                    res.write(token)
                }
            },
            {
                handleLLMEnd: async() => {
                    res.end()
                }
            }
        ],
        apiKey: ""
    })
    // const chain = prompt.pipe(model)
    await model.invoke(prompt)
}

app.post('/api/chat', async (req, res) => {
    const { prompt } = req.body
    return streamData(res, prompt)
    // const response = await model.invoke(prompt)
    // return res.json(response)
})


// const prompt = new PromptTemplate({
//     inputVariables: ['input'],
//     template: "what could you tell me about the game {input}"
// })

// const chain = prompt.pipe(model)

// const res = await model.invoke(prompt)
// console.log(res)

app.listen(5000, () => {
    console.log('server running on port 5000')
})