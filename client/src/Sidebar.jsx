import React from 'react'
import { useChatContext } from './ChatContext'

const Sidebar = () => {
  const {chats} = useChatContext()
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
      }}>{item.id}</li>)}
    </ul>
  )
}

export default Sidebar