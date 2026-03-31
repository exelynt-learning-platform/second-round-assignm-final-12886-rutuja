import './Message.css'

function Message({ message }) {
  return (
    <article
      key={message.id}
      className={`message-row ${message.role === 'user' ? 'left' : 'right'}`}
    >
      <div className="bubble">{message.content}</div>
    </article>
  )
}

export default Message