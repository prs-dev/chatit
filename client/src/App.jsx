import React from 'react'
// import ChatPage from './ChatPage'
// import Test from './Test'
// import TestNew from './TestNew'
import { useChatContext } from './ChatContext'
import Sidebar from './Sidebar'
import ChatPage from './ChatPage'

const App = () => {
  const value = useChatContext()
  console.log(value)
  return (
    // <div><TestNew /></div>
    // <div><Test /></div>
    <div>
      <Sidebar />
      <ChatPage />
    </div>
  )
}

export default App