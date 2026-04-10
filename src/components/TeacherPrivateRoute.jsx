import { Navigate } from "react-router-dom";

function TeacherPrivateRoute({ children }) {
  const role = localStorage.getItem('authRole');

  return role === 'teacher' ? children : <Navigate to="/" />;
}

export default TeacherPrivateRoute;