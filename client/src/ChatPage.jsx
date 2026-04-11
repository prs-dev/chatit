// import ChatDisplay from "./ChatDisplay"
// import ChatInput from "./ChatInput"
// import { useState } from "react"

// const dummyChat = [
//   {
//     user: "hello"
//   },
//   {
//     AI: "hello user"
//   },
//   {
//     user: "testing chat"
//   },
//   {
//     AI: "why..."
//   }
// ]

// const ChatPage = () => {
//     const [body, setBody] = useState('')
//     const [think, setThink] = useState('')
//     const [text, setText] = useState('')
//     const [chat, setChat] = useState(dummyChat)
//   return (
//     <div>
//       <ChatDisplay body={body} text={text} think={think} chat={chat}/>
//       <ChatInput setBody={setBody} text={text} setText={setText} setThink={setThink} setChat={setChat}/>
//     </div>
//   )
// }

// export default ChatPage

import { useEffect } from 'react'
import {useChatContext} from './ChatContext'
import ChatDisplay from './ChatDisplay'
import ChatInput from './ChatInput'

const ChatPage = () => {
  const {getAllChats} = useChatContext()
  useEffect(() => {
    getAllChats()
  }, [])
  return (
    <div>
      <ChatDisplay />
      <ChatInput />
    </div>
  )
}

export default ChatPage