import React from 'react'

const ChatDisplay = () => {
  return (
    <div>
        <div style={{
            display: "flex",
            gap: "10px", 
            alignItems: "center"
        }}>
            <span style={{
                fontSize: "20px",
                fontWeight: "bold"
            }}>AI</span>
            <p>AI text</p>
        </div>
        <div style={{
            display: "flex",
            gap: "10px",
            alignItems: "center"
        }}>
            <span style={{
                fontSize: "20px",
                fontWeight: "bold"
            }}>User</span>
            <p>User text</p>
        </div>
    </div>
  )
}

export default ChatDisplay