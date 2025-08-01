// components/PrivateAdminRoute.jsx
import { useEffect, useState } from 'react'
import AdminDashboard from '../pages/AdminDashboard'

export default function PrivateAdminRoute() {
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    const username = window.prompt('Enter admin username:')
    const password = window.prompt('Enter admin password:')

    // Simple static check
    if (username === 'admin' && password === 'lordnine123$%^') {
      setAuthorized(true)
    } else {
      alert('Access Denied')
      window.location.replace = '/'
    }
  }, [])

  return authorized ? <AdminDashboard /> : null
}
