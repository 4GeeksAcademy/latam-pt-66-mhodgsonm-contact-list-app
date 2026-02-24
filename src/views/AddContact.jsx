import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

const BASE_URL = "https://playground.4geeks.com/contact";

const emptyForm = { name: "", email: "", phone: "", address: "" };

export const AddContact = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();

  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Pre-populate form when editing
  useEffect(() => {
    if (isEditing) {
      const existing = store.contacts.find((c) => c.id === Number(id));
      if (existing) {
        setForm({
          name: existing.name ?? "",
          email: existing.email ?? "",
          phone: existing.phone ?? "",
          address: existing.address ?? "",
        });
      }
    }
  }, [id, store.contacts]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Full name is required.");
      return;
    }
    setSaving(true);
    setError(null);

    try {
      const url = isEditing
        ? `${BASE_URL}/agendas/${store.agenda_slug}/contacts/${id}`
        : `${BASE_URL}/agendas/${store.agenda_slug}/contacts`;

      const resp = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.detail ?? "Failed to save contact");
      }

      const saved = await resp.json();
      dispatch({ type: isEditing ? "update_contact" : "add_contact", payload: saved });
      navigate("/contacts");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center fw-bold mb-4">
        {isEditing ? "Edit contact" : "Add a new contact"}
      </h2>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="form-control"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="form-control"
            placeholder="Enter phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="address" className="form-label">
            Address
          </label>
          <input
            id="address"
            name="address"
            type="text"
            className="form-control"
            placeholder="Enter address"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={saving}
        >
          {saving ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" />
              Saving…
            </>
          ) : (
            "save"
          )}
        </button>

        <div className="text-center mt-3">
          <Link to="/contacts" className="text-muted text-decoration-none small">
            or get back to contacts
          </Link>
        </div>
      </form>
    </div>
  );
};
