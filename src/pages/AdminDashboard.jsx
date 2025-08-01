import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography,
  Box, Dialog, DialogContent, IconButton, Select,
  MenuItem, FormControl
} from '@mui/material'
import VisibilityIcon from '@mui/icons-material/Visibility'
import CloseIcon from '@mui/icons-material/Close'
import { Button } from '@mui/material'

export default function AdminDashboard() {
  const [tickets, setTickets] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)
  const [statusChanges, setStatusChanges] = useState({})

  const loadTickets = async () => {
    const { data } = await supabase
      .from('tickets')
      .select('*')
      .order('created_at', { ascending: false })

    // Fix proof_url to full public URL
    const fixedData = data.map((ticket) => {
      if (ticket.proof_url && !ticket.proof_url.startsWith('http')) {
        const { publicUrl } = supabase.storage
          .from('proofs')
          .getPublicUrl(ticket.proof_url)
        return { ...ticket, proof_url: publicUrl }
      }
      return ticket
    })

    setTickets(fixedData)
  }

  useEffect(() => {
    loadTickets()
  }, [])



  const handleStatusChange = async (id, newStatus) => {
    const { error } = await supabase
      .from('tickets')
      .update({ status: newStatus })
      .eq('id', id)

    if (!error) {
      setTickets(prev =>
        prev.map(ticket =>
          ticket.id === id ? { ...ticket, status: newStatus } : ticket
        )
      )
    }
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Player ID</TableCell>
              <TableCell>Server</TableCell>
              <TableCell>Purchase Date</TableCell>
              <TableCell>Issue</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Proof</TableCell>
              <TableCell>Submitted At</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell>{ticket.player_id}</TableCell>
                <TableCell>{ticket.server}</TableCell>
                <TableCell>
                  {ticket.purchase_datetime
                    ? new Date(ticket.purchase_datetime).toLocaleString()
                    : 'N/A'}
                </TableCell>
                <TableCell>{ticket.issue}</TableCell>
                <TableCell>
  <Box sx={{ display: 'flex', gap: 1 }}>
    <FormControl size="small" fullWidth>
      <Select
        value={statusChanges[ticket.id] ?? ticket.status ?? 'open'}
        onChange={(e) =>
          setStatusChanges(prev => ({
            ...prev,
            [ticket.id]: e.target.value
          }))
        }
        displayEmpty
      >
        <MenuItem value="open">Open</MenuItem>
        <MenuItem value="in progress">In Progress</MenuItem>
        <MenuItem value="resolved">Resolved</MenuItem>
        <MenuItem value="rejected">Rejected</MenuItem>
      </Select>
    </FormControl>

    <Button
      variant="outlined"
      size="small"
      onClick={() => handleStatusChange(ticket.id, statusChanges[ticket.id])}
      disabled={statusChanges[ticket.id] === ticket.status || !statusChanges[ticket.id]}
    >
      Update
    </Button>
  </Box>
</TableCell>

                <TableCell>
                  {ticket.proof_url ? (
                    <IconButton onClick={() => setSelectedImage(ticket.proof_url)}>
                      <VisibilityIcon />
                    </IconButton>
                  ) : 'No proof'}
                </TableCell>
                <TableCell>{new Date(ticket.created_at).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Image Preview Modal */}
      <Dialog
        open={Boolean(selectedImage)}
        onClose={() => setSelectedImage(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogContent sx={{ position: 'relative' }}>
          <IconButton
            onClick={() => setSelectedImage(null)}
            sx={{ position: 'absolute', top: 8, right: 8 }}
          >
            <CloseIcon />
          </IconButton>
          <Box
            component="img"
            src={selectedImage}
            alt="Proof"
            sx={{ width: '100%', borderRadius: 2 }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  )
}
