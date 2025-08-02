// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import PrivateAdminRoute from './components/PrivateAdminRoute'
import BugReportPage from './pages/BugReport'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admindashboard" element={<PrivateAdminRoute />} />
        <Route path="/report-bug" element={<BugReportPage />} />
      </Routes>
    </Router>
  )
}

export default App
