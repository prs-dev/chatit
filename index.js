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

// const streamData = async (res, prompt) => {
//     res.setHeader("Content-type", "text/plain; charset-utf-8")
//     res.setHeader("Transfer-Encoding", "chunked")
//     const model = new ChatOpenAI({
//         model: 'glm',
//         temperature: 0.9,
//         streaming: true,
//         configuration: {
//             baseURL: "http://localhost:8080/v1"
//         },
//         callbacks: [
//             {
//                 handleLLMNewToken: async (token) => {
//                     res.write(token)
//                 }
//             },
//             {
//                 handleLLMEnd: async() => {
//                     res.end()
//                 }
//             }
//         ],
//         apiKey: ""
//     })
//     // const chain = prompt.pipe(model)
//     await model.invoke(prompt)
// }

const streamBetter = async (res, prompt) => {
    // this function will send reasoning data as well
    // res.setHeader("Content-Type", "text/plain")
    res.setHeader("Content-Type", "text/plain")
    // res.setHeader("Connection", "keep-alive")
    // res.setHeader("Transfer-Encoding", "chunked")
    // let currentMode = 'answer'
    const model = new ChatOpenAI({
        configuration: {
            baseURL: "http://localhost:8080/v1"
        },
        streaming: true,
        apiKey: '',
        callbacks: [
            //old way
            // {
            //     handleLLMNewToken: async (token, idx, id, parent, tags, fields) => {
            //         const reasoningContent = fields.chunk.message.additional_kwargs.reasoning_content
            //         reasoningContent ? res.write(`<think>${reasoningContent}</think>`) : res.write(token)
            //         // console.log(token, fields.chunk.message.additional_kwargs)
            //     }
            // },
            //new way
            // {
            //     handleLLMNewToken: async (token, idx, runId, parent, tags, fields) => {
            //         const reasoningContent = fields.chunk.message.additional_kwargs.reasoning_content
            //         if (reasoningContent) {
            //             if (currentMode !== "think") {
            //                 res.write("\n<think>\n")
            //                 currentMode = 'think'
            //             }
            //             res.write(reasoningContent)
            //             return
            //         }
            //         if (currentMode !== "answer") {
            //             res.write("\n</think>\n")
            //             currentMode = "answer"
            //             // res.write(token)
            //         }
            //         res.write(token)
            //     }
            // },
            // {
            //     //best - does not work
            //     handleLLMNewToken: async (token, idx, id, parent, tags, fields) => {
            //         const reasoningContent = fields.chunk.message.additional_kwargs.reasoning_content
            //         if (reasoningContent) {
            //             res.write(JSON.stringify({
            //                 type: "reasoning",
            //                 content: reasoningContent
            //             }) + "\n")
            //             return
            //         }
            //         res.write(JSON.stringify({
            //             type: "answer",
            //             content: token
            //         }) + "\n")
            //     }
            // },
            // {
            //     handleLLMNewToken: async (token, idx, id, parent, tags, fields) => {
            //         const reasoningContent = fields.chunk.message.additional_kwargs.reasoning_content 
            //         if(reasoningContent) {
            //             res.write(`data: ${JSON.stringify({type: 'reasoning', content: reasoningContent})}\n\n`)
            //         } else {
            //             res.write(`data: ${JSON.stringify({type: 'answer', content: token})}\n\n`)
            //         }
            //     }
            // },
            {
                //final works
                // * note that if you remove any check whether if(reasoningContent) or if(token), it crashes, i think because there is something else too when these both does not exits, some unknown value that causes JSON.parse to not work
                handleLLMNewToken: async (token, idx, id, parent, tags, fields) => {
                    const reasoningContent = fields.chunk.message.additional_kwargs.reasoning_content
                    // if(reasoningContent) {
                    //     res.write(reasoningContent)
                    // } else {
                    //     res.write("<final>")
                    //     res.write(token)
                    // }
                    // res.write(JSON.stringify(fields))
                    if (reasoningContent) {
                        res.write(JSON.stringify({
                            type: "reasoning",
                            content: reasoningContent
                        }))
                    }
                    if (token) {
                        res.write(JSON.stringify({
                            type: "answer",
                            content: token
                        }))
                    }
                    // res.write(JSON.stringify({
                    //     type: "answer",
                    //     content: token
                    // }), + '\n')
                }
            },
            {
                handleLLMEnd: async () => {
                    // if (currentMode === "think") {
                    //     res.write('\n</think\n')
                    // }
                    res.end()
                }
            }
        ]
    })
    // const response = await model.invoke(prompt)
    // return res.json(response)
    await model.invoke(prompt)
}

app.post('/api/chat', async (req, res) => {
    const { prompt } = req.body
    return streamBetter(res, prompt)
    // return streamData(res, prompt)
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