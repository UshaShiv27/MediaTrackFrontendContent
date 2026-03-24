import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiX } from "react-icons/fi";
import { BsCalendarEvent } from "react-icons/bs";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/contentEditor.css";

const ALL_LANGUAGES = [
  "English", "Spanish", "French", "German", 
  "Italian", "Portuguese", "Japanese", 
  "Korean", "Mandarin", "Hindi"
];

const ScheduleRelease = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    associatedTitle: "",
    assetType: "",
    duration: "",
    startDate: "",
    endDate: "",
  });

  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [subtitleLanguages, setSubtitleLanguages] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddLanguage = () => {
    if (selectedLanguage && !subtitleLanguages.includes(selectedLanguage)) {
      setSubtitleLanguages([...subtitleLanguages, selectedLanguage]);
      setSelectedLanguage(""); // reset dropdown
    }
  };

  const handleRemoveLanguage = (langToRemove) => {
    setSubtitleLanguages(subtitleLanguages.filter(lang => lang !== langToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Scheduling asset:", { ...formData, subtitleLanguages });
    alert(`Asset scheduled successfully for title: ${formData.associatedTitle}`);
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
            <BsCalendarEvent />
          </div>
          <div className="ce-upload-titles">
            <h1>Schedule Release</h1>
            <p>Create and schedule asset availability</p>
          </div>
        </div>

        {/* Main Form Container */}
        <Form onSubmit={handleSubmit}>
          
          {/* Asset Information Card */}
          <Card className="ce-main-form-card mb-4">
            <Card.Body>
              <h2 className="ce-form-section-title">Asset Information</h2>
              
              <Form.Group className="mb-4" controlId="associatedTitle">
                <Form.Label className="ce-form-label">
                  Associated Title<span className="ce-asterisk">*</span>
                </Form.Label>
                <Form.Select 
                  name="associatedTitle"
                  value={formData.associatedTitle}
                  onChange={handleChange}
                  required
                  className="ce-form-control ce-form-control-lg mb-1"
                >
                  <option value="">Select a title</option>
                  <option value="Epic Adventure Season 2">Epic Adventure Season 2</option>
                  <option value="Mystery of the Deep">Mystery of the Deep</option>
                  <option value="Cosmic Journey">Cosmic Journey</option>
                </Form.Select>
                <Form.Text className="text-muted" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  Select the title this asset belongs to
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-4" controlId="assetType">
                <Form.Label className="ce-form-label">
                  Asset Type<span className="ce-asterisk">*</span>
                </Form.Label>
                <Form.Select 
                  name="assetType"
                  value={formData.assetType}
                  onChange={handleChange}
                  required
                  className="ce-form-control ce-form-control-lg"
                >
                  <option value="">Select asset type</option>
                  <option value="Full Feature">Full Feature</option>
                  <option value="Trailer">Trailer</option>
                  <option value="Teaser">Teaser</option>
                  <option value="Bonus Material">Bonus Material</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-4" controlId="duration">
                <Form.Label className="ce-form-label">
                  Duration (minutes)<span className="ce-asterisk">*</span>
                </Form.Label>
                <Form.Control 
                  type="text"
                  name="duration"
                  placeholder="e.g., 42 for 42 minutes"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                  className="ce-form-control ce-form-control-lg"
                />
              </Form.Group>

              <Form.Group className="mb-2" controlId="subtitleLanguages">
                <Form.Label className="ce-form-label">
                  Subtitle Languages<span className="ce-asterisk">*</span>
                </Form.Label>
                <InputGroup>
                  <Form.Select 
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="ce-form-control ce-form-control-lg"
                  >
                    <option value="">Select subtitle language</option>
                    {ALL_LANGUAGES.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </Form.Select>
                  <Button 
                    variant="primary" 
                    onClick={handleAddLanguage}
                    style={{ background: "var(--purple)", borderColor: "var(--purple)", fontWeight: 600, paddingLeft: '20px', paddingRight: '20px' }}
                  >
                    + Add
                  </Button>
                </InputGroup>
              </Form.Group>

              {/* Selected Language Tags Display */}
              {subtitleLanguages.length > 0 && (
                <div className="d-flex flex-wrap gap-2 mt-3">
                  {subtitleLanguages.map(lang => (
                    <span 
                      key={lang} 
                      className="badge rounded-pill d-flex align-items-center gap-1"
                      style={{ 
                        background: "rgba(138,43,226,0.15)", 
                        color: "var(--purple-light)",
                        border: "1px solid var(--purple-border)",
                        padding: "8px 14px",
                        fontSize: "0.85rem",
                        fontWeight: 600
                      }}
                    >
                      {lang}
                      <FiX 
                        style={{ cursor: "pointer", fontSize: "1rem" }} 
                        onClick={() => handleRemoveLanguage(lang)}
                      />
                    </span>
                  ))}
                </div>
              )}

            </Card.Body>
          </Card>

          {/* Availability Schedule Nested Card / Section */}
          <Card className="ce-form-card mb-4" style={{ background: "transparent !important", border: "1px solid rgba(255,255,255,0.05)" }}>
            <Card.Body>
              <h3 className="ce-form-label mb-4" style={{ fontSize: "1.1rem" }}>Availability Schedule</h3>
              
              <Form.Group className="mb-4" controlId="startDate">
                <Form.Label className="ce-form-label">
                  Start Date & Time<span className="ce-asterisk">*</span>
                </Form.Label>
                <Form.Control 
                  type="datetime-local"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                  className="ce-form-control ce-form-control-lg mb-1"
                />
                <Form.Text className="text-muted" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  When this asset becomes available
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-0" controlId="endDate">
                <Form.Label className="ce-form-label">
                  End Date & Time
                </Form.Label>
                <Form.Control 
                  type="datetime-local"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="ce-form-control ce-form-control-lg mb-1"
                />
                <Form.Text className="text-muted" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  Leave empty for indefinite availability
                </Form.Text>
              </Form.Group>
            </Card.Body>
          </Card>

          {/* Footer & Submission */}
          <div className="mt-4 mb-5 d-flex justify-content-between align-items-end">
            <div style={{ color: "var(--purple-muted)", fontSize: "0.85rem", fontWeight: 500 }}>
              <span className="ce-asterisk" style={{ marginLeft: 0, marginRight: "4px", color: "var(--purple)" }}>*</span>
              <span style={{ color: "var(--text-muted)" }}>Required fields</span>
            </div>
            <div className="d-flex gap-3">
              <Button 
                type="button" 
                variant="secondary" 
                className="ce-btn-cancel px-4"
                style={{ background: "#222", borderColor: "transparent", color: "#fff" }}
                onClick={() => navigate("/editor")}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="ce-btn-save px-4"
                style={{ background: "var(--purple)", borderColor: "var(--purple)" }}
              >
                Schedule Asset
              </Button>
            </div>
          </div>

        </Form>
      </Container>
    </div>
  );
};

export default ScheduleRelease;
