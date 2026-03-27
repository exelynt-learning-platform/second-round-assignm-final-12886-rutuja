import { useEffect, useRef, useState } from 'react'
import { addUserMessage, clearError, sendMessage } from './store/chatSlice'
import { useAppDispatch, useAppSelector } from './store/hooks'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const dispatch = useAppDispatch()
  const { messages, loading, error } = useAppSelector((state) => state.chat)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const onSubmit = async (event) => {
    event.preventDefault()
    const content = input.trim()
    if (!content || loading) return

    dispatch(addUserMessage(content))
    setInput('')
    await dispatch(sendMessage(content))
  }

  return (
    <main className="chat-app">
      <header className="chat-header">
        <h1>AI Chatbox</h1>
        <p>OpenAI chat completions</p>
      </header>

      <section className="chat-window" aria-live="polite">
        {messages.length === 0 && (
          <div className="empty-state">
            Start the conversation by sending your first message.
          </div>
        )}

        {messages.map((message) => (
          <article
            key={message.id}
            className={`message-row ${message.role === 'user' ? 'left' : 'right'}`}
          >
            <div className="bubble">{message.content}</div>
          </article>
        ))}

        {loading && (
          <div className="loading-row">
            <span className="spinner" aria-hidden="true" />
            <span>Thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </section>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => dispatch(clearError())}>
            Dismiss
          </button>
        </div>
      )}

      <form className="chat-form" onSubmit={onSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          aria-label="Message"
          maxLength={2000}
        />
        <button type="submit" disabled={loading || input.trim().length === 0}>
          Send
        </button>
      </form>
    </main>
  )
}

export default App

