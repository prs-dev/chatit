import { useEffect, useState, createContext, useContext } from 'react'

export const ChatContext = createContext()

export const ChatContextProvider = ({ children }) => {
  const [chats, setChats] = useState([]) //all chats
  const [answer, setAnswer] = useState('')
  const [user, setUser] = useState('')
  const [chatId, setChatId] = useState(() => {
    if(localStorage.getItem("chatId")) return localStorage.getItem("chatId")
  }) //if it exists then it will be sent via the endpoint
  const [think, setThink] = useState('')
  const [chat, setChat] = useState([]) //single chat for that particular id
  // const [stream, setStream] = useState('')
  const handleChat = async () => {
    setThink('')
    setAnswer('')
    const res = await fetch(`/api/chat${chatId ? "?chat=" + chatId : ''}`, {
      method: 'post',
      body: JSON.stringify({ prompt: user }),
      headers: {
        "content-type": "application/json"
      }
    })
  
    const reader = res.body.getReader()
    const textDecoder = new TextDecoder()
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      const decodedValue = textDecoder.decode(value)
      const data = JSON.parse(decodedValue)
      // console.log(data)
      if (data.type === "reasoning") setThink(prev => prev + data.content)
      if (data.type === "answer") setAnswer(prev => prev + data.content)
      if (data.chat) {
        setChat(data?.chat?.chats)
        setChatId(data?.chat?.id)
      }
    }
  }

  const fetchActiveChat = async() => {
    const res = await fetch(`/api/chat/${chatId}`)
    const data = await res.json()
    // console.log(data)
    setChat(data.chats)
  }

  useEffect(() => {
    if(chatId) {
      localStorage.setItem("chatId", chatId)
    }
  }, [chatId])

  useEffect(() => {
    if(chatId) {
      fetchActiveChat()
    }
  }, [chatId])


  const getAllChats = async () => {
    const res = await fetch('/api/all')
    const data = await res.json()
    setChats(data)
  }

  return (
    <ChatContext.Provider value={{ chats, getAllChats, handleChat, think, answer, chat, user, setUser, setChatId }}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChatContext = () => {
  const value = useContext(ChatContext)
  return value
}

export default ChatContext