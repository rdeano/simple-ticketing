// components/BugReportForm.jsx
import { useState, useEffect } from 'react'
import {
  Paper, Stack, TextField, Button, Typography, Box
} from '@mui/material'
import { supabase } from '../supabaseClient'

export default function BugReportForm({ onSubmitted }) {
  const [form, setForm] = useState({
    title: '', steps: '', expected: '', actual: '', device: '', file: null
  })
  const [previewUrl, setPreviewUrl] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    return () => previewUrl && URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const handleChange = (e) => {
    const { name, value, files } = e.target
    if (name === 'file' && files.length > 0) {
      const file = files[0]
      setForm(prev => ({ ...prev, file }))
      setPreviewUrl(URL.createObjectURL(file))
    } else {
      setForm(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    let screenshot_url = null
    try {
      if (form.file) {
        const fileName = `${Date.now()}_${form.file.name}`
        const { error: uploadError } = await supabase.storage.from('screenshots').upload(fileName, form.file)
        if (uploadError) throw new Error('Screenshot upload failed.')

        const { data } = supabase.storage.from('screenshots').getPublicUrl(fileName)
        screenshot_url = data.publicUrl
      }

      const { error } = await supabase.from('bug_reports').insert({
        title: form.title,
        steps: form.steps,
        expected: form.expected,
        actual: form.actual,
        device_info: form.device,
        screenshot_url
      })

      if (error) throw new Error('Submission failed.')

      alert('✅ Bug report submitted.')
      setForm({ title: '', steps: '', expected: '', actual: '', device: '', file: null })
      setPreviewUrl(null)
      onSubmitted?.()
    } catch (err) {
      alert(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>🐞 Report a Bug</Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField name="title" label="Bug Title" required value={form.title} onChange={handleChange} fullWidth />
          <TextField name="steps" label="Steps to Reproduce" multiline rows={3} required value={form.steps} onChange={handleChange} fullWidth />
          <TextField name="expected" label="Expected Behavior" multiline rows={2} required value={form.expected} onChange={handleChange} fullWidth />
          <TextField name="actual" label="Actual Behavior" multiline rows={2} required value={form.actual} onChange={handleChange} fullWidth />
          <TextField name="device" label="Device / Browser Info" value={form.device} onChange={handleChange} fullWidth />

          <Button variant="outlined" component="label">
            Upload Screenshot
            <input hidden name="file" type="file" accept="image/*" onChange={handleChange} />
          </Button>

          {previewUrl && (
            <Box component="img" src={previewUrl} alt="Preview" sx={{ maxHeight: 200, borderRadius: 1 }} />
          )}

          <Button type="submit" variant="contained" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Bug Report'}
          </Button>
        </Stack>
      </Box>
    </Paper>
  )
}
