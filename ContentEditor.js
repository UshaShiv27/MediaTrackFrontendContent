import React, { useState, useRef } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FiUpload,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiChevronRight,
  FiStar,
} from "react-icons/fi";
import { BsCalendar3, BsFilm } from "react-icons/bs";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/contentEditor.css";

import Sidebar from "../../components/Sidebar";
import QuickEditForm from "../../components/QuickEditForm";
import { uploadsData, uploadStats, qcStats } from "../../data/uploadsData";

/* ---------------------------------------------------------- */
/*  Helper: status badge                                        */
/* ---------------------------------------------------------- */
const StatusBadge = ({ status }) => {
  const map = {
    Available:    { cls: "ce-badge-available", icon: <FiCheckCircle size={10} />, label: "AVAILABLE" },
    "Coming Soon":{ cls: "ce-badge-coming",    icon: <FiClock size={10} />,       label: "COMING SOON" },
    Expired:      { cls: "ce-badge-expired",   icon: <FiXCircle size={10} />,     label: "EXPIRED" },
  };
  const b = map[status] || map["Available"];
  return (
    <span className={`ce-status-badge ${b.cls}`}>
      {b.icon} {b.label}
    </span>
  );
};

/* ---------------------------------------------------------- */
/*  ContentEditor page                                          */
/* ---------------------------------------------------------- */
const ContentEditor = () => {
  const [activeSection, setActiveSection] = useState("action-cards");

  // Section refs for smooth scroll
  const sectionRefs = {
    "action-cards": useRef(null),
    "qc-overview": useRef(null),
    "recent-uploads": useRef(null),
    "quick-edit": useRef(null),
  };

  const handleNavClick = (id) => {
    setActiveSection(id);
    const el = sectionRefs[id]?.current;
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="ce-layout">
      {/* ── Topbar ── */}
      <header className="ce-topbar">
        <span className="ce-topbar-brand">Content Editor</span>
        <div className="ce-topbar-logo">
          <div className="logo-icon">▶</div>
          <span><strong>Media</strong><span>Track</span></span>
        </div>
      </header>

      {/* ── Sidebar ── */}
      <Sidebar activeSection={activeSection} onNavClick={handleNavClick} />

      {/* ── Main ── */}
      <main className="ce-main">
        <Container fluid className="p-0">

          {/* ===================== ACTION CARDS ===================== */}
          <section id="action-cards" ref={sectionRefs["action-cards"]} className="ce-section">
            <Row className="g-3">
              {/* Upload Content */}
              <Col lg={4} md={6}>
                <Link to="/editor/upload" style={{ textDecoration: 'none' }}>
                  <Card className="ce-action-card h-100">
                    <Card.Body className="p-4">
                      <div className="card-icon"><FiUpload /></div>
                      <div className="card-title-text">Upload Content</div>
                      <div className="card-desc">Add new media files to your library</div>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>

              {/* Schedule Release */}
              <Col lg={4} md={6}>
                <Link to="/editor/schedule" style={{ textDecoration: 'none' }}>
                  <Card className="ce-action-card h-100">
                    <Card.Body className="p-4">
                      <div className="card-icon"><BsCalendar3 /></div>
                      <div className="card-title-text">Schedule Release</div>
                      <div className="card-desc">Plan content deployment timeline</div>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>

              {/* Manage Library */}
              <Col lg={4} md={6}>
                <Link to="/editor/library" style={{ textDecoration: 'none' }}>
                  <Card className="ce-action-card h-100">
                    <Card.Body className="p-4">
                      <div className="card-icon"><BsFilm /></div>
                      <div className="card-title-text">Manage Library</div>
                      <div className="card-desc">Browse your media catalog</div>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>
            </Row>
          </section>

          {/* ===================== QC STATUS ===================== */}
          <section id="qc-overview" ref={sectionRefs["qc-overview"]} className="ce-section">
            {/* header */}
            <div className="ce-section-header ce-mb-20">
              <div className="ce-section-title">
                <FiCheckCircle className="title-icon" />
                QC Status Overview
              </div>
            </div>

            <Row className="g-3">
              {/* Passed */}
              <Col lg={4} md={6}>
                <Card className="ce-qc-card passed h-100">
                  <Card.Body className="p-4">
                    <div className="qc-icon"><FiCheckCircle /></div>
                    <div className="ce-qc-number">{qcStats.passed}</div>
                    <div className="ce-qc-label">Passed</div>
                  </Card.Body>
                </Card>
              </Col>

              {/* Pending */}
              <Col lg={4} md={6}>
                <Card className="ce-qc-card pending h-100">
                  <Card.Body className="p-4">
                    <div className="qc-icon"><FiClock /></div>
                    <div className="ce-qc-number">{qcStats.pending}</div>
                    <div className="ce-qc-label">Pending</div>
                  </Card.Body>
                </Card>
              </Col>

              {/* Failed */}
              <Col lg={4} md={6}>
                <Card className="ce-qc-card failed h-100">
                  <Card.Body className="p-4">
                    <div className="qc-icon"><FiXCircle /></div>
                    <div className="ce-qc-number">{qcStats.failed}</div>
                    <div className="ce-qc-label">Failed</div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </section>

          {/* ===================== RECENT UPLOADS ===================== */}
          <section id="recent-uploads" ref={sectionRefs["recent-uploads"]} className="ce-section">
            {/* header */}
            <div className="ce-section-header ce-mb-20">
              <div className="ce-section-title">
                <FiUpload className="title-icon" />
                Recent Uploads
              </div>
              <a href="#recent-uploads" className="view-all-link">
                View All <FiChevronRight size={14} />
              </a>
            </div>

            {/* Filter chips */}
            <div className="d-flex flex-wrap gap-2 mb-4">
              <button className="ce-filter-chip chip-available btn">
                <FiCheckCircle size={11} /> Available: {uploadStats.available}
              </button>
              <button className="ce-filter-chip chip-coming btn">
                <FiClock size={11} /> Coming Soon: {uploadStats.comingSoon}
              </button>
              <button className="ce-filter-chip chip-expired btn">
                <FiXCircle size={11} /> Expired: {uploadStats.expired}
              </button>
            </div>

            {/* Media grid */}
            <Row className="g-3">
              {uploadsData.map((item) => (
                <Col key={item.id} lg={6} xl={4}>
                  <Card className="ce-media-card h-100">
                    {/* Thumbnail */}
                    <div className="ce-thumbnail-wrap">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="card-img-top"
                      />
                      <span className="ce-duration-badge">{item.duration}</span>
                    </div>

                    <Card.Body>
                      <div className="ce-media-title">{item.title}</div>
                      <StatusBadge status={item.status} />
                      <div className="ce-media-meta">
                        <FiUpload size={10} /> Size: {item.size}
                      </div>
                      <div className="ce-media-meta">
                        <FiClock size={10} /> Uploaded: {item.uploadedAt}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </section>

          {/* ===================== QUICK EDIT FORM ===================== */}
          <section id="quick-edit" ref={sectionRefs["quick-edit"]} className="ce-section">
            {/* header */}
            <div className="ce-section-header ce-mb-20">
              <div className="ce-section-title">
                <FiStar className="title-icon" />
                Quick Metadata Edit
              </div>
            </div>

            <QuickEditForm onCancel={() => handleNavClick("action-cards")} />
          </section>

        </Container>
      </main>
    </div>
  );
};

export default ContentEditor;
