// src/pages/BugReportPage.jsx
import { Container } from '@mui/material'
import BugReportForm from '../components/BugReportForm'
import BugReportList from '../components/BugReportList'

export default function BugReportPage() {
  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <BugReportForm />

      <BugReportList />
    </Container>
  )
}
