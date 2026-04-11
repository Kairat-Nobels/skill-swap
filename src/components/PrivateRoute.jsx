import { Navigate, useLocation } from 'react-router-dom'
import { getToken, getCurrentUser } from '../api/mokky'

function PrivateRoute({ children, adminOnly = false }) {
  const location = useLocation()

  const token = getToken()
  const user = getCurrentUser()

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return children
}

export default PrivateRoute
