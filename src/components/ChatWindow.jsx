import { useEffect, useRef } from 'react'
import Message from './Message'
import LoadingIndicator from './LoadingIndicator'
import './ChatWindow.css'

function ChatWindow({ messages, loading }) {
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <section className="chat-window" aria-live="polite">
      {messages.length === 0 && (
        <div className="empty-state">
          Start the conversation by sending your first message.
        </div>
      )}

      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}

      {loading && <LoadingIndicator />}
      <div ref={messagesEndRef} />
    </section>
  )
}

export default ChatWindow