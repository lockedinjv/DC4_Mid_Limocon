import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [event, setEvent] = useState('')

  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (name === '') {
      setError('Please enter your name.')
      return
    }

    if (email === '') {
      setError('Please enter your email.')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email.')
      return
    }

    if (event === '') {
      setError('Please select an event.')
      return
    }

    setError('')

    navigate('/confirmation')
  }

  return (
    <div>
         <hr size="10" color="lightgray"></hr>
      <h1>Register for an Event</h1>
 <hr size="10" color="lightgray"></hr>
      <form onSubmit={handleSubmit}>

        <label><b>Name:</b></label>
        <br />

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <label><b>Email:</b></label>
        <br />

        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <label><b>Event:</b></label>
        <br />

       <select value={event} onChange={(e) => setEvent(e.target.value)}>
       <option value="">Select an event</option>
       <option value="Web Development Night">Web Development Night</option>
       <option value="Tech Career Talk">Tech Career Talk</option>
       <option value="Gaming Tournament">Gaming Tournament</option>
</select>
        <br /><br />

        {error && <p>{error}</p>}

        <button type="submit">Register</button>

      </form>
    </div>
  )
}

export default Register