// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import PrivateAdminRoute from './components/PrivateAdminRoute'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admindashboard" element={<PrivateAdminRoute />} />
      </Routes>
    </Router>
  )
}

export default App
