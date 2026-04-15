import React from 'react'
// import ChatPage from './ChatPage'
// import Test from './Test'
// import TestNew from './TestNew'
import { useChatContext } from './ChatContext'
import Sidebar from './Sidebar'
import ChatPage from './ChatPage'
import MarkdownTest from './MarkdownTest'

const App = () => {
  return (
    // <div><TestNew /></div>
    // <div><Test /></div>
    <div style={{
      display: 'flex'
    }}>
      <Sidebar />
      <ChatPage />
      {/* <MarkdownTest /> */}
    </div>
  )
}

export default App