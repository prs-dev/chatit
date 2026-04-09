import React, {useState} from 'react'

const ChatInput = () => {
    const [text, setText] = useState(null)
  return (
    <textarea style={{
        padding: '10px',
        width: '100%', 
        resize: 'none'
    }} name='input' value={text} onChange={e => setText(e.target.value)}/>
  )
}

export default ChatInput