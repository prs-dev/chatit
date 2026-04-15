import { ChatOpenAI } from '@langchain/openai'
import { PromptTemplate, ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts'
import { AIMessage, HumanMessage } from '@langchain/core/messages'
import { readDb, writeDb, backupDb } from './db.cjs'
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

app.get('/api/chat/:id', (req, res) => {
    const chats = readDb()
    const id = req.params.id
    const selectedChat = chats.filter(item => item.id === id)[0]
    return res.status(200).json(selectedChat)
})

app.get('/api/all', (req, res) => {
    const chats = readDb()
    return res.status(200).json(chats)
})

app.post('/api/chat', async (req, res) => {
    backupDb()
    const headers = new Headers({
        "Content-Type": "text/plain",
        "Transfer-Encoding": "chunked"
    })
    res.setHeaders(headers)
    const { prompt } = req.body
    const chatSessionId = req.query.chat
    const chats = readDb()
    const chatHistory = chats?.filter(item => item.id === chatSessionId)[0]?.chats
    const langchainChatHistory = chatHistory?.map(item => item.user ? //converted to langchain format
        new HumanMessage(item.user) :
        new AIMessage(item.AI))

    // const answer = await model.stream(chatSessionId ?
    //     [...langchainChatHistory, new HumanMessage(prompt)]
    //     : prompt)
    const answer = await model.stream(chatSessionId ?
        [...langchainChatHistory, new HumanMessage(prompt)]
        : prompt)

        let response = ""; //variable for AI response accumulation

    for await (let chunk of answer) {
        // const data = chunk?.additional_kwargs?.reasoning_content ? {
        //     type: "reasoning",
        //     content: chunk?.additional_kwargs?.reasoning_content
        // } : {
        //     type: "answer",
        //     content: chunk.content
        // }
        let data='';
        if(chunk.additional_kwargs.reasoning_content) {
            data = chunk.additional_kwargs.reasoning_content
            res.write(JSON.stringify({type: "reasoning", content: data}))
        }
        if(chunk.content) {
            data = chunk.content
            res.write(JSON.stringify({type: "answer", content: data}))
            response = response + chunk.content
        }
        // console.log(data)
        // res.write(chunk.additional_kwargs?.reasoning_content)
        // res.write(JSON.stringify(data))
    }
    // for await (let chunk of answer) {
    //     console.log(chunk)
    //     // process.stdout.write(chunk.content)
    // }
    // return 

    const chatId = randomId()

    const newChats = chatSessionId ? chats.map(chat => {
        return chat.id === chatSessionId ?
            {
                ...chat,
                chats: [...chat.chats, { user: prompt }, { AI: response }]
            }
            : chat
    }) : [
        ...chats,
        {
            id: chatId,
            chats: [
                {
                    user: prompt
                },
                {
                    AI: response
                }
            ]
        }
    ]

    writeDb(newChats)
    res.write(JSON.stringify(
        {
            msg: "chat updated",
            chat: newChats.filter(item => chatSessionId
                ? item.id === chatSessionId
                : item.id === chatId)[0]
        }
    ))
    return res.end()
    // return res.json({ msg: "chat updated", 
    //     chat: newChats.filter(item => chatSessionId 
    //     ? item.id === chatSessionId 
    //     : item.id === chatId)[0] })

})

app.listen(5000, () => {
    console.log('server running on port 5000')
})

// const chat = readDb()

// const newChat = [...chat, {
//     user: 'testing writing to db'
// }]

// writeDb(newChat)