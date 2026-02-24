import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { ContactCard } from "../components/ContactCard";

const BASE_URL = "https://playground.4geeks.com/contact";

const DEFAULT_CONTACTS = [
  { name: "Glenn Dennis",   address: "3999 Hurry Street", phone: "+1 108-292-6536", email: "glenn.dennis@example.com" },
  { name: "Xavier Hashim",  address: "3727 Bassel Street", phone: "+1 223-241-3076", email: "xavier.hashim@example.com" },
  { name: "Ryan William",   address: "3538 Pursglove Court", phone: "+1 354-377-4403", email: "ryan.william@example.com" },
  { name: "Tyler Faith",    address: "4156 My Drive", phone: "+1 498-601-7598", email: "tyler.faith@example.com" },
];

export const Contacts = () => {
  const { store, dispatch } = useGlobalReducer();

  const loadContacts = async () => {
    dispatch({ type: "set_loading", payload: true });
    try {
      // Create agenda if it doesn't exist
      let resp = await fetch(`${BASE_URL}/agendas/${store.agenda_slug}/contacts`);
      if (resp.status === 404) {
        await fetch(`${BASE_URL}/agendas/${store.agenda_slug}`, { method: "POST" });
        resp = await fetch(`${BASE_URL}/agendas/${store.agenda_slug}/contacts`);
      }
      if (!resp.ok) throw new Error("Failed to load contacts");

      const data = await resp.json();
      const contacts = data.contacts ?? data;

      if (contacts.length === 0) {
        // First time: seed with DEFAULT_CONTACTS
        await Promise.all(
          DEFAULT_CONTACTS.map((contact) =>
            fetch(`${BASE_URL}/agendas/${store.agenda_slug}/contacts`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(contact),
            })
          )
        );
        const seededResp = await fetch(`${BASE_URL}/agendas/${store.agenda_slug}/contacts`);
        const seededData = await seededResp.json();
        dispatch({ type: "load_contacts", payload: seededData.contacts ?? seededData });
      } else {
        // Subsequent loads: keep all existing contacts (including newly added ones)
        dispatch({ type: "load_contacts", payload: contacts });
      }
    } catch (err) {
      dispatch({ type: "set_error", payload: err.message });
      dispatch({ type: "set_loading", payload: false });
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  if (store.loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-secondary" role="status" />
      </div>
    );
  }

  return (
    <div style={{ padding: "16px 24px 80px" }}>
      {store.error && (
        <div className="alert alert-danger">{store.error}</div>
      )}

      <div className="border rounded bg-white">
        {store.contacts.map((contact, index) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            isLast={index === store.contacts.length - 1}
          />
        ))}
      </div>

      {/* Floating button — always visible while scrolling */}
      <Link
        to="/add-contact"
        className="btn btn-success px-4 py-2"
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 1000,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        Add new contact
      </Link>
    </div>
  );
};
