import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Fashionable.css'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRightFromBracket, faSearch } from '@fortawesome/free-solid-svg-icons';

function Fashionable() {
    const [images, setImages] = useState([]);
    const [filteredImages, setFilteredImages] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const token = localStorage.getItem('access_token');

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const response = await axios.get('http://localhost:8000/fashionable/', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            setImages(response.data);
            setFilteredImages(response.data);
        } catch (error) {
            console.error('Error fetching fashionable images:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const filtered = searchTerm
            ? images.filter(img => img.title.toLowerCase().includes(searchTerm.toLowerCase()))
            : images;
        setFilteredImages(filtered);
    };

    return (
        <div className="fashionable-page">
            <aside className="sidebar">
                <div className="logo-container">
                    <img src="/logo/Fashionova-logos_white.png" alt="Fashionova" className="sidebar-logo" />
                </div>
                <nav className="sidebar-nav">
                    <button onClick={() => window.location.href = '/home'} className="ToHome-button">
                        <FontAwesomeIcon icon={faRightFromBracket} /><span className="button-text"> Go to home page</span>
                    </button>
                </nav>
            </aside>
            <main className="main-content">
                <section className="upload-section">
                    <div className="search-bar-container">
                        <form onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="Search clothes ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button type="submit"><FontAwesomeIcon icon={faSearch} /> Search</button>
                        </form>
                    </div>
                </section>
                <section className="gallery-section">
                    <div className="image-gallery">
                        {filteredImages.map((img) => (
                            <div key={img.id} className="image-item">
                                <img src={img.image} alt={img.title} className="gallery-image" />
                                <div className="image-info">
                                    <h3>{img.title}</h3>
                                    <p>{img.description}</p>
                                    <div className="opinion-summary">
                                        Positive: {img.positive_count ?? 0} | Negative: {img.negative_count ?? 0}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Fashionable;

