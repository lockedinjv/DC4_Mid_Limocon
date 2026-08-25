import { useParams, Link } from 'react-router-dom'

function EventDetails() {
  const { id } = useParams()

  const events = [
    {
      id: 1,
      name: 'Web Development Night',
      date: 'September 5, 2026',
      location: 'Computer Laboratory'
    },
    {
      id: 2,
      name: 'Tech Career Talk',
      date: 'September 12, 2026',
      location: 'AVR Room'
    },
    {
      id: 3,
      name: 'Gaming Tournament',
      date: 'September 20, 2026',
      location: 'Student Lounge'
    }
  ]

  const event = events.find((item) => item.id === Number(id))

  if (!event) {
    return <h1>Event not found</h1>
  }

  return (
    <div>
      <h1>{event.name}</h1>
      <p>Date: {event.date}</p>
      <p>Location: {event.location}</p>

      <Link to="/register">Register</Link>
    </div>
  )
}

export default EventDetails