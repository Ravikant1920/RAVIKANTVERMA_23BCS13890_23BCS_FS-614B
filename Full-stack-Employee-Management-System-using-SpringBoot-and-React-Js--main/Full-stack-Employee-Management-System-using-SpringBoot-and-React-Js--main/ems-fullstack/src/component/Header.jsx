import React from 'react';
import { Link } from 'react-router-dom';
import '../style/header.css';

function Header() {
    return (
        <nav className='navbar'>
            <div className="container">
                <Link className="brand" to="/">
                    <span className="brand-staff">Staff</span>
                    <span className="brand-track">Track</span>
                </Link>
                <span className="tagline">Manage Your Team with Ease</span>
            </div>
        </nav>
    );
}

export default Header;
