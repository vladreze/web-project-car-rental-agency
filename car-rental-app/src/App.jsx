import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './components/Layout/MainLayout'
import CarDetailsPage from './pages/CarDetailsPage'
import CarsPage from './pages/CarsPage'
import ContactsPage from './pages/ContactsPage'
import GalleryPage from './pages/GalleryPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Navigate to="/cars" replace />} />
        <Route path="cars" element={<CarsPage />} />
        <Route path="cars/:carId" element={<CarDetailsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
