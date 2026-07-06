import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {

    e.preventDefault()
    console.log('Form Data:', { name, email, message })
    setSubmitted(true)

   
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="static-page">
      <h1>Contact Us</h1>
      <p>Koi sawal hai? Neeche form fill karo, hum jaldi reply karenge.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="4"
          required
        ></textarea>

        <button type="submit" className="btn-primary">Send Message</button>
      </form>

      {submitted && (
        <p className="success-text">✅ Thanks! Aapka message mil gaya hai.</p>
      )}
    </div>
  )
}

export default Contact
