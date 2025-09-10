import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './HomePage.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThumbsUp, faThumbsDown, faRightFromBracket, faUpload, faSearch, faUser, faUsersCog } from '@fortawesome/free-solid-svg-icons';


function HomePage() {
    
    
    
    const [userProfile, setUserProfile] = useState({ avatar: null }); 
    const [isAdmin, setIsAdmin] = useState(false);
    const token = localStorage.getItem('access_token');
    
   
    

    const handleLogout = () => {
        localStorage.removeItem('access_token');  
        window.location.href = '/login';  
    };

    

    
    
    


    

    const fetchUserProfile = async () => {
        try {
            const response = await axios.get('http://localhost:8000/UserProfile/', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            setUserProfile(response.data); 

            const adminResponse = await axios.get('http://localhost:8000/api/check-admin/', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            setIsAdmin(adminResponse.data.isAdmin);
        } catch (error) {
            console.error('Error fetching user profile:', error);
        }
    };

    useEffect(() => {
        
        fetchUserProfile();
    }, []);


    
    

    return (
        <div className="home-pageH">
            <aside className="sidebar">
                <div className="logo-container">
                    <img src="/logo/Fashionova-logos_white.png" alt="Fashionova" className="sidebar-logo" />
                </div>
                <nav className="sidebar-nav">
                    {userProfile.avatar && (
                        <div className="avatar-container">
                            <img src={`http://localhost:8000${userProfile.avatar}`} alt="User Avatar" className="sidebar-avatar" />
                        </div>
                    )}
                    <button onClick={() => window.location.href = '/UserProfile'} className="profile-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-text"> My profile</span>
                    </button>
                    {isAdmin && (
                        <button onClick={() => window.location.href = '/admin/users'} className="profile-button">
                            <FontAwesomeIcon icon={faUsersCog} /><span className="button-text"> Manage Users</span>
                        </button>
                    )}


                    <button onClick={handleLogout} className="logout-button">
                        <FontAwesomeIcon icon={faRightFromBracket} /><span className="button-text"> Log out</span>
                    </button>
                    
                </nav>
            </aside>
            <main className="main-content">
                
                <section className="buttons-section">
                    <button onClick={() => window.location.href = '/CategoryHats'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Hats</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategoryTrousers'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Trousers</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategoryShoes'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Shoes</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategoryDresses'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Dresses</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategoryHoodies'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Hoodies</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategoryJackets'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Jackets</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategorySocks'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Socks</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategoryTshirts'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Tshirt-s</span>
                    </button>
                    <button onClick={() => window.location.href = '/CategoryShirts'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Shirts</span>
                    </button>

                    <button onClick={() => window.location.href = '/Fashionable'} className="categories-button">
                        <FontAwesomeIcon icon={faUser} /><span className="button-categories-text"> Fashionable</span>
                    </button>
                
                </section>
            </main>
        </div>
    );
}

export default HomePage;
