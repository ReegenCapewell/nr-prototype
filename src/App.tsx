import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Team from './pages/Team'
import Volumes from './pages/Volumes'
import Reviews from './pages/Reviews'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="team" element={<Team />} />
        <Route path="volumes" element={<Volumes />} />
        <Route path="reviews" element={<Reviews />} />
      </Route>
    </Routes>
  )
}
