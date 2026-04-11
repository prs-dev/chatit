//testing new storage integrated chats

import React from 'react'
import { useState } from 'react'

const TestNew = () => {
    const [answer, setAnswer] = useState('')
    const [user, setUser] = useState('')
    const [chatId, setChatId] = useState(null) //if it exists then it will be sent via the endpoint
    const [think, setThink] = useState('')
    const [chat, setChat] = useState([])
    // const [stream, setStream] = useState('')
    const fetchChats = async() => {
        setThink('')
        setAnswer('')
        const res = await fetch(`/api/chat${chatId ? "?chat=" + chatId : ''}`, {
            method: 'post',
            body: JSON.stringify({prompt: user}),
            headers: {
                "content-type": "application/json"
            }
        })
        // const data = await res.json()
        // setChat(data?.chat?.chats)
        // setChatId(data?.chat?.id)
        // console.log("res", data)
        const reader = res.body.getReader()
        const textDecoder = new TextDecoder()
        while(true) {
            const {value, done} = await reader.read()
            if(done) break
            const decodedValue = textDecoder.decode(value)
            const data = JSON.parse(decodedValue)
            console.log(data)
            if(data.type === "reasoning") setThink(prev => prev + data.content)
            if(data.type === "answer") setAnswer(prev => prev + data.content)
            if(data.chat) {
                setChat(data?.chat?.chats)
                setChatId(data?.chat?.id)
            }
        }
    }
    // console.log("think", think)
  return (
    <div>
        <textarea type="text" onChange={e => setUser(e.target.value)} value={user}/>
        <button onClick={fetchChats}>save</button>
        {think}
        {answer}
        {chat.map(item => <>
            {item.user && <p>User: {item.user}</p>}
            {item.AI && <p>AI: {item.AI}</p>}
        </>)}
    </div>
  )
}

export default TestNew