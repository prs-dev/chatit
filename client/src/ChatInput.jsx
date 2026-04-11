import React, { useState } from 'react'
import { useChatContext } from './ChatContext'

// const ChatInput = ({setBody, text, setText, setThink, setChat}) => {
//   // const [chat, setChat] = useState([])
//   const handleChat = async() => {
//     setBody('')
//     setThink('')
//     const res = await fetch('/api/chat', {
//       body: JSON.stringify({prompt: text}),
//       method: "post",
//       headers: {
//         "content-type": "application/json"
//       }
//     })
//     const reader = res.body.getReader()
//     const decoder = new TextDecoder()
//     while(true) {
//       const {value, done} = await reader.read()
//       if(done) break
//       const chunkValue = decoder.decode(value)
//       const data = JSON.parse(chunkValue)
//       data.type === 'reasoning' ? setThink(prev => prev + data.content) : setBody(prev => prev + data.content)
//       // setBody(prev => prev + chunkValue)
//       // setBody(prev => prev + value)
//     }
//     // console.log(res, body)
//   }
//   return (
//     <div style={{position: "fixed", width: "100%", bottom: 0, padding: "10px"}}>
//       <textarea style={{
//         padding: '10px',
//         width: '100%',
//         resize: 'none'
//       }} name='input' value={text} onChange={e => setText(e.target.value)} />
//       <button onClick={handleChat}>Send</button>
//       {/* {body} */}
//     </div>
//   )
// }

// export default ChatInput


const ChatInput = () => {
    const {user, setUser, handleChat} = useChatContext()
    return (
        <div style={{ display: 'flex', gap: "10px", position: "fixed", width: "calc(100% - 200px)", bottom: 0, padding: "10px" }}>
            <textarea style={{
                padding: '10px',
                width: '100%',
                resize: 'none',
                height: '60px'
            }} name='input' value={user} onChange={e => setUser(e.target.value)} />
            <button onClick={handleChat} style={{
                padding: "5px 10px",
                // border: "none",
                // boxShadow: "2px 2px 2px rgba(0,0,0,.5)"
            }}>Send</button>
            {/* {body} */}
        </div>
    )
}

export default ChatInput