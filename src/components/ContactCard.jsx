import { useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { DeleteModal } from "./DeleteModal";

const BASE_URL = "https://playground.4geeks.com/contact";

export const ContactCard = ({ contact, isLast }) => {
  const { store, dispatch } = useGlobalReducer();
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const resp = await fetch(
        `${BASE_URL}/agendas/${store.agenda_slug}/contacts/${contact.id}`,
        { method: "DELETE" }
      );
      if (!resp.ok) throw new Error("Failed to delete contact");
      dispatch({ type: "delete_contact", payload: contact.id });
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(false);
      setShowModal(false);
    }
  };

  return (
    <>
      <div
        className="d-flex align-items-center px-4 py-3 bg-white"
        style={{
          borderBottom: isLast ? "none" : "1px solid #dee2e6",
        }}
      >
        {/* Avatar — large circular photo matching reference */}
        <img
          src={`https://randomuser.me/api/portraits/men/${(contact.id % 70) + 1}.jpg`}
          alt={contact.name}
          className="rounded-circle flex-shrink-0"
          style={{
            width: "130px",
            height: "130px",
            objectFit: "cover",
            marginRight: "28px",
          }}
        />

        {/* Contact info */}
        <div className="flex-grow-1">
          <div className="fw-bold mb-2" style={{ fontSize: "1.4rem", color: "#333" }}>
            {contact.name}
          </div>
          <div style={{ fontSize: "0.95rem", color: "#6c757d", lineHeight: "2" }}>
            {contact.address && (
              <div>
                <i className="fa-solid fa-location-dot me-2" />
                {contact.address}
              </div>
            )}
            {contact.phone && (
              <div>
                <i className="fa-solid fa-phone me-2" />
                {contact.phone}
              </div>
            )}
            {contact.email && (
              <div>
                <i className="fa-solid fa-envelope me-2" />
                {contact.email}
              </div>
            )}
          </div>
        </div>

        {/* Pencil + Trash — plain dark icons, far right, matching reference */}
        <div className="d-flex gap-4 flex-shrink-0 ms-4 align-items-center">
          <Link
            to={`/edit-contact/${contact.id}`}
            style={{ color: "#333", fontSize: "1rem" }}
            title="Edit"
          >
            <i className="fa-solid fa-pencil" />
          </Link>
          <button
            className="btn btn-link p-0"
            style={{ color: "#333", fontSize: "1rem" }}
            title="Delete"
            onClick={() => setShowModal(true)}
            disabled={deleting}
          >
            {deleting ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              <i className="fa-solid fa-trash" />
            )}
          </button>
        </div>
      </div>

      {showModal && (
        <DeleteModal
          contact={contact}
          onConfirm={handleDelete}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  );
};

ContactCard.propTypes = {
  contact: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
    address: PropTypes.string,
  }).isRequired,
  isLast: PropTypes.bool,
};
