import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Timeline } from './pages/Timeline'
import { Progress } from './pages/Progress'
import { Tiers } from './pages/Tiers'
import { Tips } from './pages/Tips'
import { Share } from './pages/Share'
import { Register } from './pages/Register'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="progress" element={<Progress />} />
        <Route path="tiers" element={<Tiers />} />
        <Route path="tips" element={<Tips />} />
        <Route path="share" element={<Share />} />
        <Route path="register" element={<Register />} />
      </Route>
    </Routes>
  )
}
