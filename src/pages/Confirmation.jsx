import { Link } from 'react-router-dom'

function Confirmation() {
  return (
    <div>
      <h1>Registration Successful!</h1>

      <p>Thank you for registering for the event.</p>

      <Link to="/events">Back to Events</Link>
    </div>
  )
}

export default Confirmation