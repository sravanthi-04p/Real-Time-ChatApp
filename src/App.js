import {useState, useEffect} from 'react'
import {v4 as uuidv4} from 'uuid'
import io from 'socket.io-client'
import ChatInput from './components/ChatInput'
import MessageList from './components/MessageList'
import Sidebar from './components/Sidebar'
import './App.css'

const socket = io('http://localhost:3001')

const userList = ["Alan", "Bob", "Carol", "Dean", "Elin"]

const App = () => {
  const [messages, setMessages] = useState([{
  id: 0,
  username: 'System',
  text: 'Welcome to General Chat. Start a conversation!',
  likes: 0,
  time: '09:00 AM',
}])
  const [typingUser, setTypingUser] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  const getRandomUser = () => {
    return userList[Math.floor(Math.random() * userList.length)]
  }

  useEffect(() => {
    socket.on('receive_message', (data) => {
      setMessages(prev => [...prev, data])
    })

    socket.on('user_typing', (data) => {
      setTypingUser(data.username)
    })

    socket.on('user_stop_typing', () => {
      setTypingUser('')
    })

    return () => {
      socket.off('receive_message')
      socket.off('user_typing')
      socket.off('user_stop_typing')
    }
  }, [])

  const addMessage = (text) => {
    const newMessage = {
      id: uuidv4(),
      username: getRandomUser(),
      text: text,
      likes: 0,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
    }
    socket.emit('send_message', newMessage)
  }

  const handleLike = (id) => {
    setMessages(messages.map(msg => 
      msg.id === id ? {...msg, likes: msg.likes + 1} : msg
    ))
  }

  const handleReact = (id, emoji) => {
    setMessages(messages.map(msg =>
      msg.id === id ? {
        ...msg,
        reactions: {
          ...msg.reactions,
          [emoji]: (msg.reactions?.[emoji] || 0) + 1
        }
      } : msg
    ))
  }

  return (
  <div className={`main-container ${darkMode ? 'dark' : ''}`}>
    <Sidebar />
    <div className="app-container">
      <div className="chat-header">
        <div className="header-left">
          <div className="header-avatar">💬</div>
          <div className="header-info">
            <h1>General Chat</h1>
           <p>
  🟢 5 members online • {messages.length} messages
</p>
          </div>
        </div>
        <div className="header-icons">
          <button>🔍</button>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button>⋮</button>
        </div>
      </div>
      <MessageList messages={messages} onLike={handleLike} onReact={handleReact} />
      {typingUser && (
        <div className="typing-indicator">
          <span>{typingUser} is typing</span>
          <span className="dots"><span>.</span><span>.</span><span>.</span></span>
        </div>
      )}
      <ChatInput onSend={addMessage} socket={socket} />
    </div>
  </div>
)
}

export default App