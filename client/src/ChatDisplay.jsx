// import Markdown from 'react-markdown'

import { useChatContext } from "./ChatContext"

// const ChatDisplay = ({ body, text, think, chat }) => {
//     return (
//         <div style={{
//             display: "flex",
//             flexDirection: "column",
//             gap: "10px",
//             padding: "10px",
//             height: "calc(100vh - 100px)",
//             overflowY: "scroll"
//         }}>
//             <div style={{
//                 display: 'flex',
//                 flexDirection: "column",
//                 gap: "10px"
//             }}>
//                 {chat.map(item => <>
//                     {item.user && <div style={{
//                         display: "flex",
//                         gap: "10px",
//                         alignItems: "center"
//                     }}>
//                         <span style={{
//                             fontSize: "20px",
//                             fontWeight: "bold"
//                         }}>User</span>
//                         <p>{item?.user}</p>
//                     </div>}
//                     {item.AI && <div style={{
//                         display: "flex",
//                         gap: "30px",
//                         alignItems: "center"
//                     }}>
//                         <span style={{
//                             fontSize: "20px",
//                             fontWeight: "bold"
//                         }}>AI</span>
//                         <div style={{
//                             display: "flex",
//                             flexDirection: 'column',
//                             gap: "10px"
//                         }}>
//                             <div><Markdown>{item?.AI}</Markdown></div>
//                         </div>
//                     </div>}
//                 </>)}
//             </div>
//             <div style={{
//                 display: "flex",
//                 gap: "10px",
//                 alignItems: "center"
//             }}>
//                 <span style={{
//                     fontSize: "20px",
//                     fontWeight: "bold"
//                 }}>User</span>
//                 <p>{text ? text : "..."}</p>
//             </div>
//             <div style={{
//                 display: "flex",
//                 gap: "30px",
//                 alignItems: "center"
//             }}>
//                 <span style={{
//                     fontSize: "20px",
//                     fontWeight: "bold"
//                 }}>AI</span>
//                 <div style={{
//                     display: "flex",
//                     flexDirection: 'column',
//                     gap: "10px"
//                 }}>
//                     {think && <div>
//                         {!body && <h2>Thinking...</h2>}
//                         <div style={{ fontSize: '14px', fontWeight: "300" }}><Markdown>{think}</Markdown></div>
//                     </div>}
//                     <div><Markdown>{body ? body : "..."}</Markdown></div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default ChatDisplay

import Markdown from 'react-markdown'

const ChatDisplay = () => {
    const {think, answer, chat, user} = useChatContext()
      return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "10px",
            height: "calc(100vh - 100px)",
            width: 'calc(100vw - 200px)',
            overflowY: "scroll"
        }}>
            <div style={{
                display: 'flex',
                flexDirection: "column",
                gap: "10px"
            }}>
                {chat.map(item => <>
                    {item.user && <div style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "center"
                    }}>
                        <span style={{
                            fontSize: "20px",
                            fontWeight: "bold"
                        }}>User</span>
                        <p style={{lineHeight: "30px"}}>{item?.user}</p>
                    </div>}
                    {item.AI && <div style={{
                        display: "flex",
                        gap: "30px",
                        alignItems: "center"
                    }}>
                        <span style={{
                            fontSize: "20px",
                            fontWeight: "bold"
                        }}>AI</span>
                        <div style={{
                            display: "flex",
                            flexDirection: 'column',
                            gap: "10px"
                        }}>
                            <div style={{lineHeight: "30px"}}><Markdown>{item?.AI}</Markdown></div>
                        </div>
                    </div>}
                </>)}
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
                <p>{user ? user : "..."}</p>
            </div>
            <div style={{
                display: "flex",
                gap: "30px",
                alignItems: "center"
            }}>
                <span style={{
                    fontSize: "20px",
                    fontWeight: "bold"
                }}>AI</span>
                <div style={{
                    display: "flex",
                    flexDirection: 'column',
                    gap: "10px"
                }}>
                    {think && <div>
                        {!answer && <h2>Thinking...</h2>}
                        <div style={{ fontSize: '14px', fontWeight: "300", lineHeight: '25px' }}><Markdown>{think}</Markdown></div>
                    </div>}
                    <div style={{
                        lineHeight: '25px'
                    }}><Markdown>{answer ? answer : "..."}</Markdown></div>
                </div>
            </div>
        </div>
    )
}


export default ChatDisplay