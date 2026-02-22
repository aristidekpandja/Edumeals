import React, { useState } from 'react'
import '../../styles/global.css'

const ModifierPlat = () => {
  const [formData, setFormData] = useState({
    nom: 'Couscous Royal',
    description: 'Couscous traditionnel avec viande et légumes',
    prix: '8000',
    categorie: 'plat',
    image: null,
    imagePreview: '/public/IMG/food.png'
  })

  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: file,
          imagePreview: reader.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.nom) newErrors.nom = 'Le nom est obligatoire'
    if (!formData.description) newErrors.description = 'La description est obligatoire'
    if (!formData.prix) newErrors.prix = 'Le prix est obligatoire'
    if (parseFloat(formData.prix) <= 0) newErrors.prix = 'Le prix doit être supérieur à 0'
    if (!formData.categorie) newErrors.categorie = 'La catégorie est obligatoire'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      setSuccessMessage('Plat modifié avec succès!')
      setTimeout(() => setSuccessMessage(''), 3000)
    }
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <img src="/public/IMG/menu-book.png" alt="Plats" width="20" />
            <span>Gestion Plats</span>
          </div>
          <div className="nav-item">
            <img src="/public/IMG/food.png" alt="Menu" width="20" />
            <span>Menu du Jour</span>
          </div>
          <div className="nav-item">
            <img src="/public/IMG/money.png" alt="Prix" width="20" />
            <span>Fixer Prix</span>
          </div>
          <div className="nav-item">
            <img src="/public/IMG/stats.png" alt="Créneaux" width="20" />
            <span>Gérer Créneaux</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <h1>Modifier un Plat</h1>
          </div>
          <div className="header-right">
            <div className="user-profile">
              <span>Gestionnaire</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="page-content">
          {successMessage && (
            <div className="alert alert-success">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-container">
            {/* Nom */}
            <div className="form-group">
              <label htmlFor="nom">Nom du Plat *</label>
              <input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                className={errors.nom ? 'input-error' : ''}
              />
              {errors.nom && <span className="error-message">{errors.nom}</span>}
            </div>

            {/* Description */}
            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className={errors.description ? 'input-error' : ''}
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            {/* Ligne Prix et Catégorie */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="prix">Prix (FCFA) *</label>
                <input
                  type="number"
                  id="prix"
                  name="prix"
                  value={formData.prix}
                  onChange={handleChange}
                  step="1"
                  min="0"
                  className={errors.prix ? 'input-error' : ''}
                />
                {errors.prix && <span className="error-message">{errors.prix}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="categorie">Catégorie *</label>
                <select
                  id="categorie"
                  name="categorie"
                  value={formData.categorie}
                  onChange={handleChange}
                  className={errors.categorie ? 'input-error' : ''}
                >
                  <option value="">Sélectionner une catégorie</option>
                  <option value="entree">Entrée</option>
                  <option value="plat">Plat Principal</option>
                  <option value="dessert">Dessert</option>
                  <option value="boisson">Boisson</option>
                </select>
                {errors.categorie && <span className="error-message">{errors.categorie}</span>}
              </div>
            </div>

            {/* Upload Image */}
            <div className="form-group">
              <label htmlFor="image">Modifier l'Image</label>
              <div className="file-input-wrapper">
                <input
                  type="file"
                  id="image"
                  name="image"
                  onChange={handleImageChange}
                  accept="image/*"
                />
                <span className="file-label">Choisir une nouvelle image</span>
              </div>
            </div>

            {/* Image Preview */}
            {formData.imagePreview && (
              <div className="image-preview">
                <p>Image actuelle:</p>
                <img src={formData.imagePreview} alt="Aperçu" width="150" />
              </div>
            )}

            {/* Boutons */}
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Sauvegarder
              </button>
              <button type="button" className="btn btn-secondary">
                Annuler
              </button>
            </div>
          </form>
        </div>
      </main>

      <style jsx>{`
        .app-container {
          display: flex;
          min-height: 100vh;
          width: 100%;
        }

        .sidebar {
          width: 250px;
          background: #ffffff;
          padding: 20px;
          overflow-y: auto;
          position: fixed;
          height: 100vh;
          left: 0;
          top: 0;
          z-index: 1000;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }

        .sidebar-header h2 {
          color: #e67e22;
          margin-bottom: 30px;
          font-size: 24px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 15px;
          color: #1a1a1a;
          cursor: pointer;
          border-radius: 8px;
          transition: 0.3s;
        }

        .nav-item:hover,
        .nav-item.active {
          background-color: #e67e22;
        }

        .main-content {
          margin-left: 250px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #ffffff;
          padding: 20px 30px;
          border-bottom: 2px solid #ecf0f1;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .header-left h1 {
          color: #1a1a1a;
          font-size: 28px;
        }

        .page-content {
          flex: 1;
          padding: 30px;
          background-color: #f5f5f5;
        }

        .alert {
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 20px;
          font-weight: 500;
        }

        .alert-success {
          background-color: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .form-container {
          background-color: #ffffff;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          max-width: 600px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #1a1a1a;
          font-size: 14px;
        }

        input[type="text"],
        input[type="number"],
        input[type="email"],
        textarea,
        select {
          width: 100%;
          padding: 12px;
          border: 1px solid #ecf0f1;
          border-radius: 8px;
          font-size: 14px;
          font-family: inherit;
          transition: 0.3s;
        }

        input[type="text"]:focus,
        input[type="number"]:focus,
        input[type="email"]:focus,
        textarea:focus,
        select:focus {
          outline: none;
          border-color: #e67e22;
          box-shadow: 0 0 0 3px rgba(230, 126, 34, 0.1);
        }

        input.input-error,
        textarea.input-error,
        select.input-error {
          border-color: #e74c3c;
        }

        .error-message {
          color: #e74c3c;
          font-size: 12px;
          margin-top: 5px;
          display: block;
        }

        .file-input-wrapper {
          position: relative;
          display: inline-block;
          width: 100%;
        }

        input[type="file"] {
          display: none;
        }

        .file-label {
          display: block;
          padding: 12px;
          background-color: #f5f5f5;
          border: 2px dashed #e67e22;
          border-radius: 8px;
          text-align: center;
          cursor: pointer;
          color: #e67e22;
          font-weight: 600;
          transition: 0.3s;
        }

        .file-input-wrapper:hover .file-label {
          background-color: #f0f0f0;
        }

        .image-preview {
          margin-top: 20px;
          padding: 15px;
          background-color: #f9f9f9;
          border-radius: 8px;
          text-align: center;
        }

        .image-preview img {
          border-radius: 6px;
          margin-top: 10px;
        }

        .form-actions {
          display: flex;
          gap: 15px;
          margin-top: 30px;
        }

        .btn {
          padding: 12px 30px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: 0.3s;
        }

        .btn-primary {
          background-color: #e67e22;
          color: #ffffff;
          flex: 1;
        }

        .btn-primary:hover {
          background-color: #d35400;
        }

        .btn-secondary {
          background-color: #95a5a6;
          color: #ffffff;
          flex: 1;
        }

        .btn-secondary:hover {
          background-color: #7f8c8d;
        }

        @media (max-width: 768px) {
          .sidebar {
            width: 200px;
          }

          .main-content {
            margin-left: 200px;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .form-container {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  )
}

export default ModifierPlat
