import { useState, useEffect } from 'react'
import {
  TextField, Button, Stack, Paper,
  Typography, Box
} from '@mui/material'
import { supabase } from '../supabaseClient'

export default function TicketForm({ onCreated }) {
  const [playerId, setPlayerId] = useState('')
  const [server, setServer] = useState('')
  const [purchaseDate, setPurchaseDate] = useState('')
  const [issue, setIssue] = useState('')
  const [proofFile, setProofFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)

  useEffect(() => {
    // Cleanup URL object when file changes or component unmounts
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setProofFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

const handleSubmit = async (e) => {
  e.preventDefault()

  let proofUrl = null

  if (proofFile) {
    const fileExt = proofFile.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`

    const { error: uploadError } = await supabase.storage
      .from('proofs')
      .upload(fileName, proofFile)

    if (uploadError) {
      alert('Upload failed: ' + uploadError.message)
      return
    }

    // ✅ FIXED: Get public URL correctly
    const { data } = supabase.storage.from('proofs').getPublicUrl(fileName)
    proofUrl = data.publicUrl
  }

  const { error } = await supabase.from('tickets').insert([{
    player_id: playerId,
    server,
    purchase_datetime: purchaseDate,
    issue,
    proof_url: proofUrl, // ✅ Now this won't be null
    status: 'open' // optional default
  }])

  if (error) {
    alert('Submission failed: ' + error.message)
  } else {
    onCreated()
    setPlayerId('')
    setServer('')
    setPurchaseDate('')
    setIssue('')
    setProofFile(null)
    setPreviewUrl(null)
  }
}

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h6" gutterBottom>Submit a Purchase Issue</Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField label="Player ID" value={playerId} onChange={(e) => setPlayerId(e.target.value)} required />
          <TextField label="Server" value={server} onChange={(e) => setServer(e.target.value)} required />
          <TextField
            label="Purchase Date & Time"
            type="datetime-local"
            value={purchaseDate}
            onChange={(e) => setPurchaseDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            required
          />
          <TextField
            label="Issue Description"
            multiline
            rows={4}
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            required
          />

          <Button variant="contained" component="label">
            Upload Proof of Purchase
            <input type="file" hidden accept="image/*" onChange={handleFileChange} />
          </Button>

          {previewUrl && (
            <Box>
              <Typography variant="body2" sx={{ mt: 1 }}>Preview:</Typography>
              <Box
                component="img"
                src={previewUrl}
                alt="Preview"
                sx={{ maxWidth: 200, maxHeight: 200, mt: 1, borderRadius: 1, border: '1px solid #ccc' }}
              />
            </Box>
          )}

          <Button type="submit" variant="contained" color="primary">
            Submit Ticket
          </Button>
        </Stack>
      </form>
    </Paper>
  )
}
