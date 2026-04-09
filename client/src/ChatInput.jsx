import React, { useState } from 'react'

const ChatInput = () => {
  const [text, setText] = useState('')
  const [chat, setChat] = useState([])
  const handleChat = async() => {
    const res = await fetch('/api/chat', {
      body: JSON.stringify({prompt: text}),
      method: "post",
      headers: {
        "content-type": "application/json"
      }
    })
    console.log(res)
  }
  return (
    <div>
      <textarea style={{
        padding: '10px',
        width: '100%',
        resize: 'none'
      }} name='input' value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleChat}>Send</button>
    </div>
  )
}

export default ChatInput