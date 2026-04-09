import React, { useState } from 'react'

const ChatInput = ({setBody, text, setText}) => {
  // const [chat, setChat] = useState([])
  const handleChat = async() => {
    setBody('')
    const res = await fetch('/api/chat', {
      body: JSON.stringify({prompt: text}),
      method: "post",
      headers: {
        "content-type": "application/json"
      }
    })
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    while(true) {
      const {value, done} = await reader.read()
      if(done) break
      const chunkValue = decoder.decode(value)
      setBody(prev => prev + chunkValue)
      // setBody(prev => prev + value)
    }
    console.log(res, body)
  }
  return (
    <div>
      <textarea style={{
        padding: '10px',
        width: '100%',
        resize: 'none'
      }} name='input' value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleChat}>Send</button>
      {/* {body} */}
    </div>
  )
}

export default ChatInput