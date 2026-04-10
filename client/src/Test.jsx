import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

//tested working of textdecoders and how to render stream content from llm

const Test = () => {
    const [body, setBody] = useState('')
    const [think, setThink] = useState('')

    // const extractThink = (text) => {
    //     const extracted = text.match(/<think>(*.?)<\/think>/)
    //     const normal = text.split("</think>")[1]
    //     setThink(extracted)
    //     setBody(normal)
    // }

    const testingChat = async () => {
        const res = await fetch('/api/chat', {
            method: "post",
            body: JSON.stringify({ prompt: "hey" }),
            headers: {
                "content-type": "application/json"
            }
        })
        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        while(true){
        const {value, done} = await reader.read()
        if(done) break
        const token = decoder.decode(value)
        const data = JSON.parse(token)
        // console.log(token, clean)
        // setBody(prev => prev + token)
        // const clean = token.trim()
        // const data = JSON.parse(clean)
        // console.log(data)
        if(data.type === "reasoning") setThink(prev => prev + data.content)
        else setBody(prev => prev + data.content)
        // console.log(token)
        }
        // console.log(reader, decoder)
        // console.log(body)
        
    }
    return (
        <>
            <div>Test</div>
            <button onClick={testingChat}>test</button>
            <p>{think}</p>
            <p>{body}</p>
        </>
    )
}

export default Test