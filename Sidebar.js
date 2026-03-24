import React from "react";
import { Button, ListGroup } from "react-bootstrap";
import {
  FiCheckCircle,
  FiUpload,
  FiStar,
} from "react-icons/fi";
import { BsFilm } from "react-icons/bs";
import { uploadStats } from "../data/uploadsData";

const navItems = [
  {
    id: "action-cards",
    icon: <FiUpload />,
    label: "Quick Actions",
    sub: "3 items",
  },
  {
    id: "qc-overview",
    icon: <FiCheckCircle />,
    label: "QC Status Overview",
    sub: "187 items",
  },
  {
    id: "recent-uploads",
    icon: <FiUpload />,
    label: "Recent Uploads",
    sub: "5 items",
  },
  {
    id: "quick-edit",
    icon: <BsFilm />,
    label: "Quick Metadata Edit",
    sub: null,
    isQuickEdit: true,
  },
];

const statItems = [
  {
    label: "Available",
    count: uploadStats.available,
    dotClass: "ce-dot-purple",
    badgeClass: "ce-stat-badge-purple",
  },
  {
    label: "Coming Soon",
    count: uploadStats.comingSoon,
    dotClass: "ce-dot-amber",
    badgeClass: "ce-stat-badge-amber",
  },
  {
    label: "Expired",
    count: uploadStats.expired,
    dotClass: "ce-dot-red",
    badgeClass: "ce-stat-badge-red",
  },
];

const Sidebar = ({ activeSection, onNavClick }) => {
  return (
    <aside className="ce-sidebar">
      {/* ---- Jump to section label ---- */}
      <p className="ce-sidebar-section-label">Jump to any section</p>

      {/* ---- Nav links ---- */}
      <nav className="d-flex flex-column gap-1">
        {navItems.map((item) =>
          item.isQuickEdit ? (
            <Button
              key={item.id}
              className={`ce-quick-edit-btn ${activeSection === item.id ? "active" : ""}`}
              onClick={() => onNavClick(item.id)}
            >
              <FiStar size={14} />
              Quick Metadata Edit
            </Button>
          ) : (
            <div
              key={item.id}
              className={`ce-nav-link ${activeSection === item.id ? "active" : ""}`}
              onClick={() => onNavClick(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">
                <strong>{item.label}</strong>
                {item.sub && <small>{item.sub}</small>}
              </span>
            </div>
          )
        )}
      </nav>

      {/* ---- Upload Stats ---- */}
      <p className="ce-upload-stats-label">Upload Stats</p>
      <ListGroup variant="flush">
        {statItems.map((s) => (
          <ListGroup.Item
            key={s.label}
            className="ce-stat-item bg-transparent border-0 p-0"
          >
            <span className="ce-stat-left">
              <span className={`ce-dot ${s.dotClass}`} />
              {s.label}
            </span>
            <span className={`ce-stat-badge ${s.badgeClass}`}>{s.count}</span>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </aside>
  );
};

export default Sidebar;
