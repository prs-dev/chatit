import React from 'react'
import { useChatContext } from './ChatContext'

const Sidebar = () => {
  const {chats} = useChatContext()
  return (
    <div>
      {chats && chats.map(item => <li>{item.id}</li>)}
    </div>
  )
}

export default Sidebar