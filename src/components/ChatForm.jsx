import './ChatForm.css'

function ChatForm({ input, setInput, onSubmit, loading }) {
  return (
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
  )
}

export default ChatForm