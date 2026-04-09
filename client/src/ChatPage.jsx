import ChatDisplay from "./ChatDisplay"
import ChatInput from "./ChatInput"
import { useState } from "react"

const ChatPage = () => {
    const [body, setBody] = useState('')
    const [text, setText] = useState('')
  return (
    <div>
      <ChatDisplay body={body} text={text}/>
      <ChatInput setBody={setBody} text={text} setText={setText}/>
    </div>
  )
}

export default ChatPage