import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiSearch, FiEdit2, FiTrash2, FiEye, FiTag } from "react-icons/fi";
import { BsFilm, BsCalendar3 } from "react-icons/bs";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/contentEditor.css";
import { uploadsData } from "../../data/uploadsData";

const ContentLibrary = () => {
  const navigate = useNavigate();

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");

  // Filtering Logic
  const filteredData = uploadsData.filter((item) => {
    // Search matching (case-insensitive) title or description
    const searchMatch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
      
    // Status matching
    const statusMatch =
      statusFilter === "All Statuses" || statusFilter === "All" || item.status === statusFilter;
      
    // Category matching
    const categoryMatch =
      categoryFilter === "All Categories" || categoryFilter === "All" || item.category === categoryFilter;

    return searchMatch && statusMatch && categoryMatch;
  });

  return (
    <div className="ce-layout" style={{ display: "block", background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "0" }}>
      
      {/* ── Topbar ── */}
      <header className="ce-topbar" style={{ position: "relative" }}>
        <span className="ce-topbar-brand">Content Editor</span>
        <div className="ce-topbar-logo">
          <div className="logo-icon">▶</div>
          <span><strong>Media</strong><span>Track</span></span>
        </div>
      </header>

      <Container className="py-5" style={{ maxWidth: "1200px" }}>
        
        {/* Navigation */}
        <Link to="/editor" className="ce-back-link">
          <FiArrowLeft /> Back to Dashboard
        </Link>
        
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="ce-upload-header" style={{ marginBottom: 0 }}>
            <div className="ce-upload-icon-box">
              <BsFilm />
            </div>
            <div className="ce-upload-titles">
              <h1>Content Library</h1>
              <p>{filteredData.length} titles available</p>
            </div>
          </div>
          
          <Button 
            className="ce-btn-save d-flex align-items-center gap-2"
            onClick={() => navigate("/editor/upload")}
          >
            + Add New Content
          </Button>
        </div>

        {/* Search and Filter Bar */}
        <Card className="mb-4" style={{ background: "#0D1117", border: "1px solid var(--border-subtle)", borderRadius: "12px" }}>
          <Card.Body className="p-3">
            <Row className="g-3">
              <Col md={6}>
                <div className="position-relative">
                  <FiSearch className="position-absolute" style={{ top: "14px", left: "14px", color: "var(--text-muted)" }} />
                  <Form.Control 
                    type="text" 
                    placeholder="Search by title or description..." 
                    className="ce-form-control"
                    style={{ paddingLeft: "40px", background: "rgba(255,255,255,0.03)" }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </Col>
              
              <Col md={3}>
                <Form.Select 
                  className="ce-form-control"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="Status">Status</option>
                  <option value="Available">Available</option>
                  <option value="Coming Soon">Coming Soon</option>
                  <option value="Expired">Expired</option>
                </Form.Select>
              </Col>
              
              <Col md={3}>
                <Form.Select 
                  className="ce-form-control"
                  style={{ background: "rgba(255,255,255,0.03)", appearance: "none" }}
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="Category">Category</option>
                  <option value="Movies">Movies</option>
                  <option value="TV Shows">TV Shows</option>
                  <option value="Documentaries">Documentaries</option>
                  <option value="Originals">Originals</option>
                </Form.Select>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Media Content Grid */}
        <Row className="g-4">
          {filteredData.map((item) => (
            <Col lg={4} md={6} key={item.id}>
              <Card className="h-100 ce-media-card" style={{ display: "flex", flexDirection: "column", background: "#0D1117" }}>
                
                {/* Thumbnail Header */}
                <div className="ce-thumbnail-wrap" style={{ height: "180px", position: "relative" }}>
                  <img src={item.thumbnail} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span 
                    className="position-absolute" 
                    style={{ 
                      top: "10px", right: "10px", 
                      background: "rgba(138,43,226,0.3)", 
                      color: "var(--purple-light)",
                      border: "1px solid var(--purple)",
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      backdropFilter: "blur(4px)"
                    }}
                  >
                    {item.publishedStatus || "Draft"}
                  </span>
                </div>

                {/* Body Details */}
                <Card.Body className="d-flex flex-column p-4" style={{ flexGrow: 1 }}>
                  <h5 style={{ color: "white", fontWeight: 700, marginBottom: "8px", fontSize: "1.15rem" }}>{item.title}</h5>
                  
                  <p style={{ 
                    color: "var(--text-secondary)", 
                    fontSize: "0.85rem", 
                    display: "-webkit-box", 
                    WebkitLineClamp: 2, 
                    WebkitBoxOrient: "vertical", 
                    overflow: "hidden", 
                    lineHeight: 1.4,
                    minHeight: "2.8em",
                    marginBottom: "16px"
                  }}>
                    {item.description}
                  </p>

                  <div className="d-flex align-items-center gap-3 mb-3" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    <span className="d-flex align-items-center gap-1"><FiTag /> {item.category}</span>
                    <span className="fw-bold text-white">{item.rating}</span>
                    <span className="d-flex align-items-center gap-1"><BsCalendar3 /> {item.releaseDate}</span>
                  </div>

                  <div className="mb-4">
                    <span style={{ color: "var(--purple-light)", fontWeight: 600, fontSize: "0.85rem" }}>
                      {item.assetCount} {item.assetCount === 1 ? "asset" : "assets"}
                    </span>
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-auto d-flex gap-2">
                    <Button 
                      className="d-flex align-items-center justify-content-center gap-2 flex-grow-1" 
                      style={{ background: "rgba(138,43,226,0.15)", border: "none", color: "var(--purple-light)", fontWeight: 600, padding: "8px" }}
                    >
                      <FiEye /> View
                    </Button>
                    <Button 
                      className="d-flex align-items-center justify-content-center gap-2 flex-grow-1"
                      variant="outline-secondary"
                      style={{ border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "var(--text-primary)", fontWeight: 600, padding: "8px" }}
                    >
                      <FiEdit2 /> Edit
                    </Button>
                    <Button 
                      className="d-flex align-items-center justify-content-center"
                      style={{ background: "rgba(255,255,255,0.05)", border: "none", color: "var(--text-secondary)", padding: "8px 12px" }}
                    >
                      <FiTrash2 />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </div>
  );
};

export default ContentLibrary;
