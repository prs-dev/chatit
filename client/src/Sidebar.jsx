import React from 'react'
import { useChatContext } from './ChatContext'

const Sidebar = () => {
  const { chats, setChatId } = useChatContext()
  // console.log("fun",setChatId)
  return (

    <ul style={{
      minWidth: '200px',
      background: '#333',
      color: 'white',
      padding: "10px",
      alignItems: 'center',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      gap: "20px",
      fontSize: "14px",
      fontWeight: '300',
      fontStyle: 'italic'
    }}>
      {chats && chats.map(item => <li style={{
        cursor: 'pointer'
      }} onClick={() => {
        setChatId(item.id)
        localStorage.setItem("chatId", item.id)
      }}>{item.id}</li>)}
      <button onClick={() => {
        localStorage.removeItem('chatId')
        setChatId('')
        }} style={{ position: 'fixed', bottom: "10px", width: "100px", padding: "5px 10px", color: "white", background: '#333', border: '1px solid white' }}>New Chat</button>
    </ul>
  )
}

export default Sidebar