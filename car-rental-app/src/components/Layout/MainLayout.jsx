import { Outlet } from 'react-router-dom'
import Header from './Header'
import HeroSection from './HeroSection'
import Sidebar from './Sidebar'
import Footer from './Footer'
import Breadcrumbs from '../UI/Breadcrumbs'
import styles from './MainLayout.module.css'

export default function MainLayout(){
    return(
    <div className={styles.layout}>
      <Header />
      <HeroSection />
      <div className={styles.body}>
        <Sidebar />
        <div className={styles.main}>
          <Breadcrumbs />
          <div className={styles.scroll}>
            <Outlet />
            <Footer />
          </div>
        </div>
      </div>
    </div>
    );
}