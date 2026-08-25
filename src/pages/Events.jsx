import { Link } from 'react-router-dom'

function Events() {
  const events = [
    { id: 1, name: 'Web Development Night' },
    { id: 2, name: 'Tech Career Talk' },
    { id: 3, name: 'Gaming Tournament' }
  ]

  return (
    <div>
        <hr size="10" color="lightgray"></hr>
      <h1>Upcoming Events</h1>
<hr size="10" color="lightgray"></hr>
      {events.map((event) => (
        <div key={event.id}>
          <h3>{event.name}</h3>
          
          <Link to={`/events/${event.id}`}>
            View Details
            <hr />
          </Link>
        </div>
      ))}
    </div>
  )
}

export default Events