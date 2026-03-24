import React, { useState } from "react";
import { Card, Form, Button, Row, Col } from "react-bootstrap";

const genres = [
  "Action",
  "Sci-Fi",
  "Drama",
  "Documentary",
  "Thriller",
  "Comedy",
  "Horror",
  "Romance",
  "Animation",
];

const QuickEditForm = ({ onCancel }) => {
  const [formData, setFormData] = useState({
    title: "",
    genre: "Action",
    releaseDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // In a real app, dispatch to API here
    console.log("Saving metadata:", formData);
    alert(`Metadata saved!\n\nTitle: ${formData.title || "(none)"}\nGenre: ${formData.genre}\nRelease Date: ${formData.releaseDate || "(none)"}`);
  };

  return (
    <Card className="ce-form-card">
      <Card.Body>
        <Form onSubmit={handleSave}>
          <Row className="mb-3">
            {/* Content Title */}
            <Col md={6}>
              <Form.Group controlId="formTitle">
                <Form.Label className="ce-form-label">Content Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  placeholder="Enter content title..."
                  value={formData.title}
                  onChange={handleChange}
                  className="ce-form-control"
                />
              </Form.Group>
            </Col>

            {/* Genre */}
            <Col md={6}>
              <Form.Group controlId="formGenre">
                <Form.Label className="ce-form-label">Genre</Form.Label>
                <Form.Select
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  className="ce-form-control"
                >
                  {genres.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          {/* Release Date */}
          <Form.Group className="mb-4" controlId="formReleaseDate">
            <Form.Label className="ce-form-label">Release Date</Form.Label>
            <Form.Control
              type="date"
              name="releaseDate"
              value={formData.releaseDate}
              onChange={handleChange}
              className="ce-form-control"
            />
          </Form.Group>

          {/* Action buttons */}
          <div className="d-flex justify-content-end gap-3">
            <Button
              type="button"
              className="ce-btn-cancel"
              variant="outline-secondary"
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button type="submit" className="ce-btn-save" variant="primary">
              Save Changes
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default QuickEditForm;
