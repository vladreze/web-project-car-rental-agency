import { Route, Routes } from 'react-router-dom'
import MainLayout from './components/Layout/MainLayout'
import HomePage from './pages/HomePage'
import CarsPage from './pages/CarsPage'
import CarDetailsPage from './pages/CarDetailsPage'
import GalleryPage from './pages/GalleryPage'
import ContactsPage from './pages/ContactsPage'
import NotFoundPage from './pages/NotFoundPage'


function App() {
  <Routes>
    <Route element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="cars" element={<CarsPage />} />
      <Route path="cars/:carId" element={<CarDetailsPage />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="contacts" element={<ContactsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>

}

export default App
