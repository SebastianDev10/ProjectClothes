import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CategoryTrousers.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRightFromBracket, faUpload, faSearch } from '@fortawesome/free-solid-svg-icons';

const POSITIVE = ['cool', 'elegant', 'extravagant', 'old school'];
const NEGATIVE = ['tacky', 'outdated', 'boring', 'messy'];

function CategoryTrousers() {
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [imageTitle, setImageTitle] = useState('');
  const [imageDescription, setImageDescription] = useState('');
  const [fileName, setFileName] = useState('Nie wybrano pliku');
  const [isAdmin, setIsAdmin] = useState(false);
  const [openOpinion, setOpenOpinion] = useState({});
  const token = localStorage.getItem('access_token');

  useEffect(() => {
    fetchUserRole();
    fetchImages();
  }, []);

  const fetchUserRole = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/check-admin/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIsAdmin(response.data.isAdmin);
    } catch (error) {
      console.error('Error checking user role:', error);
    }
  };

  const fetchImages = async () => {
    try {
      const response = await axios.get('http://localhost:8000/CategoryTrousers/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setImages(response.data);
      setFilteredImages(response.data);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  const toggleOpinion = (id) => {
    setOpenOpinion((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sendOpinion = async (imageID, keyword) => {
    try {
      const res = await axios.post(
        `http://localhost:8000/opinion/trousers/${imageID}/`,
        { keyword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const patch = (img) =>
        img.id === imageID
          ? {
              ...img,
              user_keyword: res.data.user_keyword,
              positive_count: res.data.positive_count,
              negative_count: res.data.negative_count,
            }
          : img;

      setImages((imgs) => imgs.map(patch));
      setFilteredImages((imgs) => imgs.map(patch));
    } catch (err) {
      console.error('Error setting opinion:', err);
    }
  };

  const handleDeleteImage = async (imageID) => {
    try {
      await axios.delete(`http://localhost:8000/delete_image/${imageID}/trousers/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setImages((prev) => prev.filter((image) => image.id !== imageID));
      setFilteredImages((prev) => prev.filter((image) => image.id !== imageID));
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFileName(file ? file.name : 'Nie wybrano pliku');
  };

  const uploadImage = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('image', event.target.elements.image.files[0]);
    formData.append('title', imageTitle);
    formData.append('description', imageDescription);

    try {
      await axios.post('http://localhost:8000/CategoryTrousers/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });
      fetchImages();
      setImageTitle('');
      setImageDescription('');
      setFileName('Nie wybrano pliku');
      event.target.elements.image.value = null;
    } catch (error) {
      console.error('Error uploading image:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const filtered = searchTerm
      ? images.filter((img) => (img.title || '').toLowerCase().includes(searchTerm.toLowerCase()))
      : images;
    setFilteredImages(filtered);
  };

  const handleSave = async (id, title, description) => {
    try {
      const { data } = await axios.put(
        `http://localhost:8000/update_image/${id}/trousers/`,
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const patch = (img) => (img.id === id ? { ...img, title: data.title, description: data.description } : img);
      setImages((prev) => prev.map(patch));
      setFilteredImages((prev) => prev.map(patch));
    } catch (error) {
      console.error('Error updating image:', error);
    }
  };

  return (
    <div className="home-pageLs">
      <aside className="sidebar">
        <div className="logo-container">
          <img src="/logo/Fashionova-logos_white.png" alt="Fashionova" className="sidebar-logo" />
        </div>
        <nav className="sidebar-nav">
          <button onClick={() => (window.location.href = '/home')} className="ToHome-button">
            <FontAwesomeIcon icon={faRightFromBracket} />
            <span className="button-text"> Go to home page</span>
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
              <button type="submit">
                <FontAwesomeIcon icon={faSearch} /> Search
              </button>
            </form>
          </div>

          <form onSubmit={uploadImage} className="upload-form">
            <div className="form-group">
              <label htmlFor="image-upload" className="file-upload">
                Select a file
                <input type="file" id="image-upload" name="image" onChange={handleFileChange} required hidden />
              </label>
              <span id="file-chosen">{fileName}</span>
            </div>

            <div className="form-group">
              <input
                type="text"
                name="title"
                placeholder="Title"
                value={imageTitle}
                onChange={(e) => setImageTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <textarea
                name="description"
                placeholder="Description"
                value={imageDescription}
                onChange={(e) => setImageDescription(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="upload-button">
              <FontAwesomeIcon icon={faUpload} /> Upload Image
            </button>
          </form>
        </section>

        <section className="gallery-section">
          <div className="image-gallery">
            {filteredImages.map((img) => (
              <div key={img.id} className={`image-item ${isAdmin ? 'admin' : ''}`}>
                <img src={img.image} alt={img.title} className="gallery-image" />
                <div className="image-info">
                  {isAdmin ? (
                    <>
                      <input
                        type="text"
                        value={img.title}
                        onChange={(e) =>
                          setFilteredImages((prev) =>
                            prev.map((i) => (i.id === img.id ? { ...i, title: e.target.value } : i))
                          )
                        }
                      />
                      <textarea
                        value={img.description}
                        onChange={(e) =>
                          setFilteredImages((prev) =>
                            prev.map((i) => (i.id === img.id ? { ...i, description: e.target.value } : i))
                          )
                        }
                      />
                      <button onClick={() => handleSave(img.id, img.title, img.description)} className="save-button">
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="image-title">{img.title ?? ''}</div>
                      <div className="image-desc">{img.description ?? ''}</div>
                    </>
                  )}

                  <div className="image-actions">
                    <button onClick={() => toggleOpinion(img.id)} className="opinion-button">
                      Opinions
                    </button>
                    <div className="opinion-summary">
                      Positive: {img.positive_count ?? 0} | Negative: {img.negative_count ?? 0}
                    </div>
                    {isAdmin && (
                      <button onClick={() => handleDeleteImage(img.id)} className="delete-button">
                        Delete
                      </button>
                    )}
                  </div>

                  {openOpinion[img.id] && (
                    <div className="keyword-panel">
                      <div className="keywords-row">
                        {POSITIVE.map((k) => (
                          <button
                            key={k}
                            className={`keyword-chip positive ${img.user_keyword === k ? 'selected' : ''}`}
                            onClick={() => sendOpinion(img.id, k)}
                          >
                            {k}
                          </button>
                        ))}
                      </div>
                      <div className="keywords-row">
                        {NEGATIVE.map((k) => (
                          <button
                            key={k}
                            className={`keyword-chip negative ${img.user_keyword === k ? 'selected' : ''}`}
                            onClick={() => sendOpinion(img.id, k)}
                          >
                            {k}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default CategoryTrousers;
