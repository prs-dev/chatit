import ChatDisplay from "./ChatDisplay"
import ChatInput from "./ChatInput"
import { useState } from "react"

const ChatPage = () => {
    const [body, setBody] = useState('')
    const [think, setThink] = useState('')
    const [text, setText] = useState('')
  return (
    <div>
      <ChatDisplay body={body} text={text} think={think}/>
      <ChatInput setBody={setBody} text={text} setText={setText} setThink={setThink}/>
    </div>
  )
}

export default ChatPage