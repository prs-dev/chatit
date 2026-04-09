import React from 'react'

const ChatDisplay = ({body, text}) => {
  return (
    <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        padding: "10px"
    }}>
        <div style={{
            display: "flex",
            gap: "10px",
            alignItems: "center"
        }}>
            <span style={{
                fontSize: "20px",
                fontWeight: "bold"
            }}>User</span>
            <p>{text ? text : "no user text available"}</p>
        </div>
        <div style={{
            display: "flex",
            gap: "10px", 
            alignItems: "center"
        }}>
            <span style={{
                fontSize: "20px",
                fontWeight: "bold"
            }}>AI</span>
            <p>{body ? body : "no response available"}</p>
        </div>
    </div>
  )
}

export default ChatDisplay