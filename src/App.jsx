import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Layout from './pages/Layout/Layout'
import HomePage from './pages/HomePage/HomePage'
// import SkillsPage from './pages/SkillsPage/SkillsPage'
// import LoginPage from './pages/LoginPage/LoginPage'
// import RegisterPage from './pages/RegisterPage/RegisterPage'
// import UserPage from './pages/UserPage/UserPage'
// import ProfilePage from './pages/ProfilePage/ProfilePage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

import PrivateRoute from './components/PrivateRoute'
import AdminLayout from './pages/AdminLayout/AdminLayout'
// import AdminUsersPage from './pages/AdminUsersPage/AdminUsersPage'
// import AdminCategoriesPage from './pages/AdminCategoriesPage/AdminCategoriesPage'
// import AdminReviewsPage from './pages/AdminReviewsPage/AdminReviewsPage'

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<HomePage />} />
                        {/* <Route path="skills" element={<SkillsPage />} /> */}
                        {/* <Route path="login" element={<LoginPage />} /> */}
                        {/* <Route path="register" element={<RegisterPage />} /> */}
                        {/* <Route path="users/:id" element={<UserPage />} /> */}
                        {/* <Route
                            path="profile"
                            element={
                                <PrivateRoute>
                                    <ProfilePage />
                                </PrivateRoute>
                            }
                        /> */}
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>

                    <Route
                        path="/admin"
                        element={
                            <PrivateRoute>
                                <AdminLayout />
                            </PrivateRoute>
                        }
                    >
                        {/* <Route index element={<AdminUsersPage />} /> */}
                        {/* <Route path="users" element={<AdminUsersPage />} /> */}
                        {/* <Route path="categories" element={<AdminCategoriesPage />} /> */}
                        {/* <Route path="reviews" element={<AdminReviewsPage />} /> */}
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
