import { Route, Routes } from 'react-router-dom'
import MainLayout from './components/Layout/MainLayout'
import CarDetailsPage from './pages/CarDetailsPage'
import CarsPage from './pages/CarsPage'
import NotFoundPage from './pages/NotFoundPage'
function App() {
  return (
    <Routes>
    <Route element={<MainLayout />}>
      <Route index element={<CarsPage />} />
      <Route path="cars/:carId" element={<CarDetailsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
    </Routes>
  )
}

export default App
