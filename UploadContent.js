import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FiUpload, FiArrowLeft } from "react-icons/fi";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/contentEditor.css";

const GENRES = [
  "Action", "Adventure", "Comedy", 
  "Drama", "Fantasy", "Horror", 
  "Mystery", "Romance", "Sci-Fi", 
  "Thriller", "Documentary", "Animation"
];

const UploadContent = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: "",
    synopsis: "",
    category: "",
    rating: "",
    releaseDate: "",
    status: "Draft",
    selectedGenres: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleGenre = (genre) => {
    setFormData((prev) => {
      const isSelected = prev.selectedGenres.includes(genre);
      return {
        ...prev,
        selectedGenres: isSelected
          ? prev.selectedGenres.filter((g) => g !== genre)
          : [...prev.selectedGenres, genre]
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting new title to MediaTrack backend:", formData);
    alert(`Form submitted!\nTitle: ${formData.title}\nStatus: ${formData.status}`);
    navigate("/editor");
  };

  return (
    <div className="ce-layout" style={{ display: "block", background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "0" }}>
      
      {/* ── Topbar (Simplified for standalone page) ── */}
      <header className="ce-topbar" style={{ position: "relative" }}>
        <span className="ce-topbar-brand">Content Editor</span>
        <div className="ce-topbar-logo">
          <div className="logo-icon">▶</div>
          <span><strong>Media</strong><span>Track</span></span>
        </div>
      </header>

      <Container className="py-5" style={{ maxWidth: "960px" }}>
        
        {/* Navigation & Header */}
        <Link to="/editor" className="ce-back-link">
          <FiArrowLeft /> Back to Dashboard
        </Link>
        
        <div className="ce-upload-header">
          <div className="ce-upload-icon-box">
            <FiUpload />
          </div>
          <div className="ce-upload-titles">
            <h1>Upload Content</h1>
            <p>Create a new title entry</p>
          </div>
        </div>

        {/* Form Container */}
        <Card className="ce-main-form-card">
          <Card.Body>
            <h2 className="ce-form-section-title">Title Information</h2>
            
            <Form onSubmit={handleSubmit}>
              
              {/* Field 1: Title Name */}
              <Form.Group className="mb-4" controlId="title">
                <Form.Label className="ce-form-label">
                  Title Name<span className="ce-asterisk">*</span>
                </Form.Label>
                <Form.Control 
                  type="text"
                  name="title"
                  placeholder="Enter content title (e.g., Epic Adventure Season 2)"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="ce-form-control ce-form-control-lg"
                />
              </Form.Group>

              {/* Field 2: Synopsis */}
              <Form.Group className="mb-4" controlId="synopsis">
                <Form.Label className="ce-form-label">
                  Synopsis<span className="ce-asterisk">*</span>
                </Form.Label>
                <Form.Control 
                  as="textarea"
                  rows={5}
                  name="synopsis"
                  placeholder="Enter a detailed synopsis or description of the content..."
                  value={formData.synopsis}
                  onChange={handleChange}
                  required
                  className="ce-form-control"
                />
              </Form.Group>

              <Row className="mb-4">
                {/* Field 3: Category */}
                <Col md={6} className="mb-4 mb-md-0">
                  <Form.Group controlId="category">
                    <Form.Label className="ce-form-label">
                      Category<span className="ce-asterisk">*</span>
                    </Form.Label>
                    <Form.Select 
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                      className="ce-form-control ce-form-control-lg"
                    >
                      <option value="">Select category</option>
                      <option value="Movie">Movie</option>
                      <option value="Series">Series</option>
                      <option value="Documentary">Documentary</option>
                      <option value="Live Event">Live Event</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                {/* Field 4: Content Rating */}
                <Col md={6}>
                  <Form.Group controlId="rating">
                    <Form.Label className="ce-form-label">
                      Content Rating
                    </Form.Label>
                    <Form.Select 
                      name="rating"
                      value={formData.rating}
                      onChange={handleChange}
                      className="ce-form-control ce-form-control-lg"
                    >
                      <option value="">Select rating</option>
                      <option value="G">G - General Audiences</option>
                      <option value="PG">PG - Parental Guidance</option>
                      <option value="PG-13">PG-13 - Parents Strongly Cautioned</option>
                      <option value="R">R - Restricted</option>
                      <option value="NC-17">NC-17 - Adults Only</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              {/* Field 5: Genres (Grid) */}
              <Form.Group className="mb-4">
                <Form.Label className="ce-form-label">
                  Genres<span className="ce-asterisk">*</span>
                </Form.Label>
                <Row className="mt-2">
                  {GENRES.map((genre) => (
                    <Col md={4} key={genre}>
                      <button
                        type="button"
                        className={`ce-genre-chip btn ${
                          formData.selectedGenres.includes(genre) ? "active" : ""
                        }`}
                        onClick={() => toggleGenre(genre)}
                      >
                        {genre}
                      </button>
                    </Col>
                  ))}
                </Row>
              </Form.Group>

              <Row className="mb-4">
                {/* Field 6: Release Date */}
                <Col md={6} className="mb-4 mb-md-0">
                  <Form.Group controlId="releaseDate">
                    <Form.Label className="ce-form-label">
                      Release Date<span className="ce-asterisk">*</span>
                    </Form.Label>
                    <Form.Control 
                      type="date"
                      name="releaseDate"
                      value={formData.releaseDate}
                      onChange={handleChange}
                      required
                      className="ce-form-control ce-form-control-lg"
                    />
                  </Form.Group>
                </Col>
                
                {/* Field 7: Availability Status */}
                <Col md={6}>
                  <Form.Group controlId="status">
                    <Form.Label className="ce-form-label">
                      Availability Status<span className="ce-asterisk">*</span>
                    </Form.Label>
                    <Form.Select 
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      required
                      className="ce-form-control ce-form-control-lg"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                      <option value="Archived">Archived</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              {/* Footer & Submission */}
              <div className="mt-5 d-flex justify-content-between align-items-end">
                <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  <span className="ce-asterisk" style={{ marginLeft: 0, marginRight: "4px" }}>*</span>
                  Required fields
                </div>
                <div className="d-flex gap-3">
                  <Button 
                    type="button" 
                    variant="outline-secondary" 
                    className="ce-btn-cancel px-4"
                    onClick={() => navigate("/editor")}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="ce-btn-save px-4"
                  >
                    Create Title
                  </Button>
                </div>
              </div>

            </Form>
          </Card.Body>
        </Card>

      </Container>
    </div>
  );
};

export default UploadContent;
