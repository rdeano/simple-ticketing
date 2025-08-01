import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import {
  Card, CardContent, Typography,
  Stack, Box, Divider, Chip
} from '@mui/material'

export default function TicketList({ reload }) {
  const [tickets, setTickets] = useState([])

  const loadTickets = async () => {
    const { data } = await supabase
      .from('tickets')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) setTickets(data)
  }

  useEffect(() => {
    loadTickets()
  }, [reload])

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'warning'
      case 'in progress':
        return 'info'
      case 'resolved':
        return 'success'
      case 'rejected':
        return 'error'
      default:
        return 'default'
    }
  }

  return (
    <Stack spacing={2}>
      {tickets.map((ticket) => (
        <Card key={ticket.id} variant="outlined">
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="h6">
                🎮 Player ID: {ticket.player_id}
              </Typography>
              {ticket.status && (
                <Chip
                  label={ticket.status}
                  color={getStatusColor(ticket.status)}
                  variant="outlined"
                  size="small"
                />
              )}
            </Stack>

            <Typography variant="body2" gutterBottom>
              <strong>Server:</strong> {ticket.server}
            </Typography>

            <Typography variant="body2" gutterBottom>
              <strong>Purchase Time:</strong>{' '}
              {new Date(ticket.purchase_datetime).toLocaleString()}
            </Typography>

            <Typography variant="body2" gutterBottom>
              <strong>Issue:</strong> {ticket.issue}
            </Typography>

            {ticket.proof_url && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" gutterBottom>
                  <strong>Proof of Purchase:</strong>
                </Typography>
                <Box
                  component="img"
                  src={ticket.proof_url}
                  alt="Proof"
                  sx={{
                    maxWidth: '100%',
                    maxHeight: 300,
                    borderRadius: 1,
                    border: '1px solid #ccc',
                  }}
                />
              </Box>
            )}

            <Divider sx={{ mt: 2 }} />
            <Typography variant="caption" sx={{ mt: 2, display: 'block' }}>
              Submitted: {new Date(ticket.created_at).toLocaleString()}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  )
}
