import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Store from './pages/Store'
import HomePage from './pages/home_page'
import VoiceAgent from './pages/VoiceAgent'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/store" element={<Store />} />
        <Route path='/agent' element={<VoiceAgent />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
