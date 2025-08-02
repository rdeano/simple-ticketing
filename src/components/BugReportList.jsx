// components/BugReportList.jsx
import { useEffect, useState } from 'react'
import {
  Paper, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  Box, Dialog, DialogContent, IconButton
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { supabase } from '../supabaseClient'

export default function BugReportList() {
  const [reports, setReports] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)

  const loadReports = async () => {
    const { data, error } = await supabase
      .from('bug_reports')
      .select('*')
      .order('created_at', { ascending: false })
    if (!error) setReports(data)
  }

  useEffect(() => {
    loadReports()
  }, [])

  return (
    <>
      <Paper elevation={3} sx={{ p: 4,mt:2 }}>
        <Typography variant="h5" gutterBottom>📝 Submitted Bug Reports</Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Steps</TableCell>
                <TableCell>Expected</TableCell>
                <TableCell>Actual</TableCell>
                <TableCell>Device Info</TableCell>
                <TableCell>Screenshot</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports.map((bug) => (
                <TableRow key={bug.id}>
                  <TableCell>{bug.title}</TableCell>
                  <TableCell>{bug.steps}</TableCell>
                  <TableCell>{bug.expected}</TableCell>
                  <TableCell>{bug.actual}</TableCell>
                  <TableCell>{bug.device_info}</TableCell>
                  <TableCell>
                    {bug.screenshot_url ? (
                      <Box
                        component="img"
                        src={bug.screenshot_url}
                        alt="Screenshot"
                        sx={{
                          width: 80,
                          height: 80,
                          objectFit: 'cover',
                          borderRadius: 1,
                          cursor: 'pointer',
                          border: '1px solid #ccc'
                        }}
                        onClick={() => setSelectedImage(bug.screenshot_url)}
                      />
                    ) : '—'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Dialog for Image Preview */}
      <Dialog
        open={!!selectedImage}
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
            alt="Preview"
            sx={{ width: '100%', borderRadius: 2 }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
