import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar.jsx'
import LandingPage from './pages/LandingPage.jsx'
import CoursesPage from './pages/CoursesPage.jsx'
import CompetitionsPage from './pages/CompetitionsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ProblemsPage from './pages/ProblemsPage.jsx'
import ProblemPage from './pages/ProblemPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/competitions" element={<CompetitionsPage />} />
        <Route path="/problems" element={<ProblemsPage />} />
        <Route path="/problems/:problemId" element={<ProblemPage />} />
        <Route path="/users/:userId/profile" element={<ProfilePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<LoginPage />} />
      </Routes>
    </>
  )
}

export default App
