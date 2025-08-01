import { useState } from 'react'
import { Container, Typography } from '@mui/material'
import TicketForm from '../components/TicketForm'
import TicketList from '../components/TicketList'

export default function Home() {
  const [reload, setReload] = useState(false)

  const handleTicketCreated = () => {
    setReload(prev => !prev) // trigger reload
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        LORDNINE SEA - Submit a Ticket
      </Typography>
      <TicketForm onCreated={handleTicketCreated} />

      <Typography variant="h5" gutterBottom sx={{ mt: 5 }}>
        Recent Tickets
      </Typography>
      <TicketList reload={reload} />
    </Container>
  )
}
