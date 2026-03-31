import { useState } from 'react'
import { addUserMessage, clearError, sendMessage } from './store/chatSlice'
import { useAppDispatch, useAppSelector } from './store/hooks'
import Header from './components/Header'
import ChatWindow from './components/ChatWindow'
import ErrorBanner from './components/ErrorBanner'
import ChatForm from './components/ChatForm'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const dispatch = useAppDispatch()
  const { messages, loading, error } = useAppSelector((state) => state.chat)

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
      <Header />

      <ChatWindow messages={messages} loading={loading} />

      {error && (
        <ErrorBanner error={error} onClearError={() => dispatch(clearError())} />
      )}

      <ChatForm input={input} setInput={setInput} onSubmit={onSubmit} loading={loading} />
    </main>
  )
}

export default App

