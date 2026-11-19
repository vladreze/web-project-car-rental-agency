import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Header(){
    const [user, setUser] = useState(null);

    const handleAuth = () => {
        if(user) setUser(null);
        else setUser({ name: 'Alex M.', avatar: 'AM' });
    }


    return(
        <header className="header">
            <div className="header__inner">
                <Link to="/" className="header__logo">VELORE</Link>
                <nav className="header__nav">
                    <div className='header-nav__item'>
                        <NavLink to="/" className="header__link">CARS</NavLink>
                    </div>
                    <div className='header-nav__item'>
                        <NavLink to="/gallery" className="header__link">GALLERY</NavLink>
                    </div>
                    <div className='header-nav__item'>
                        <NavLink to="/contacts" className="header__link">CONTACTS</NavLink>
                    </div>
                </nav>

                <button type='button' className='header__user-btn' onClick={handleAuth}>
                    {user ? (<span>👤 {user.name} (Вийти)</span>) : (<span>👤 Увійти</span>)}
                </button>

        
            </div>
        </header>
    );
}