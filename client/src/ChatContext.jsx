import {useEffect, useState, createContext, useContext} from 'react'

export const ChatContext = createContext()

export const ChatContextProvider = ({children}) => {
  const [chats, setChats] = useState([])
  const getAllChats = async() => {
    const res = await fetch('/api/all') 
    const data = await res.json()
    setChats(data)
  }

  return (
    <ChatContext.Provider value={{chats, getAllChats}}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChatContext = () => {
  const value = useContext(ChatContext)
  return value
}

export default ChatContext