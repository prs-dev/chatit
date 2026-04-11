import { ChatOpenAI } from '@langchain/openai'
import { PromptTemplate, ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts'
import { AIMessage, HumanMessage } from '@langchain/core/messages'
import { readDb, writeDb } from './db.cjs'
import crypto from 'node:crypto'

import express from 'express'

const app = express()

app.use(express.json())

const model = new ChatOpenAI({
    configuration: {
        baseURL: "http://localhost:8080/v1"
    },
    // streaming: true,
    apiKey: ''
})

// const streamBetter = async (res, text) => {
//     // this function will send reasoning data as well

//     res.setHeader("Content-Type", "text/plain")

//     const prompt = ChatPromptTemplate.fromMessages([
//         new MessagesPlaceholder("chat_history")
//     ])

//     const model = new ChatOpenAI({
//         configuration: {
//             baseURL: "http://localhost:8080/v1"
//         },
//         streaming: true,
//         apiKey: '',
//         callbacks: [
//             {
//                 //final works
//                 // * note that if you remove any check whether if(reasoningContent) or if(token), it crashes, i think because there is something else too when these both does not exits, some unknown value that causes JSON.parse to not work
//                 handleLLMNewToken: async (token, idx, id, parent, tags, fields) => {
//                     const reasoningContent = fields.chunk.message.additional_kwargs.reasoning_content
//                     // const answer = [] //not required, it outputs final chunk after stream
//                     if (reasoningContent) {
//                         res.write(JSON.stringify({
//                             type: "reasoning",
//                             content: reasoningContent
//                         }))
//                     }
//                     if (token) {
//                         res.write(JSON.stringify({
//                             type: "answer",
//                             content: token
//                         }))
//                         // answer.push(token)
//                     }
//                     // return answer
//                 }
//             },
//             {
//                 handleLLMEnd: async () => res.end()

//             }
//         ]
//     })

//     const chain = prompt.pipe(model)

//     chatHistory.push(new HumanMessage(text))

//     const response = await chain.invoke({ input: text, chat_history: chatHistory })

//     // const response = await model.invoke(chatHistory)

//     chatHistory.push(new AIMessage(response.content))

//     console.log("chat", chatHistory, response)
// }

const randomId = () => {
    return crypto.randomUUID()
}

app.post('/api/chat', async (req, res) => {
    const { prompt } = req.body
    const chatSessionId = req.query.chat
    const chats = readDb()
    const chatHistory = chats?.filter(item => item.id === chatSessionId)[0]?.chats
    const langchainChatHistory = chatHistory?.map(item => item.user ? new HumanMessage(item.user) : new AIMessage(item.AI)) //converted to langchain format
    // console.log("chat_history", chatHistory, langchainChatHistory)
    // return
    const answer = await model.invoke(chatSessionId ? [...langchainChatHistory, new HumanMessage(prompt)] : prompt)
    // console.log([...langchainChatHistory, new HumanMessage(prompt)])
    const chatId = randomId()

    //wrong - because objects can't store duplicate keys
    // const newChats = chatSessionId ? chats.map(chat => {
    //     return chat.id === chatSessionId ? {
    //         ...chat,
    //         user: prompt,
    //         AI: answer.content
    //     } : chat
    // }) : [...chats, {
    //     id: chatId,
    //     user: prompt,
    //     AI: answer.content
    // }]

    const newChats = chatSessionId ? chats.map(chat => {
        return chat.id === chatSessionId ?
            { ...chat, chats: [...chat.chats, { user: prompt }, { AI: answer.content }] } : chat
    }) : [
        ...chats,
        {
            id: chatId,
            chats: [
                {
                    user: prompt
                },
                {
                    AI: answer.content
                }
            ]
        }
    ]

    writeDb(newChats)
    // console.log("existingchat", existingChat)
    return res.json({ msg: "chat updated", chat: newChats.filter(item => chatSessionId ? item.id === chatSessionId : item.id === chatId)[0] })
    // console.log("done")
    // console.log("answer", answer, chatId)
    // return streamBetter(res, prompt)

})

app.listen(5000, () => {
    console.log('server running on port 5000')
})

// const chat = readDb()

// const newChat = [...chat, {
//     user: 'testing writing to db'
// }]

// writeDb(newChat)