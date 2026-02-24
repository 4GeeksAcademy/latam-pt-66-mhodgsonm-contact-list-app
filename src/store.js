const DEFAULT_CONTACTS = [
  { name: "Glenn Dennis",  address: "3999 Hurry Street",      phone: "+1 108-292-6536", email: "glenn.dennis@example.com" },
  { name: "Xavier Hashim", address: "3727 Bassel Street",     phone: "+1 223-241-3076", email: "xavier.hashim@example.com" },
  { name: "Ryan William",  address: "3538 Pursglove Court",   phone: "+1 354-377-4403", email: "ryan.william@example.com" },
  { name: "Tyler Faith",   address: "4156 My Drive",          phone: "+1 498-601-7598", email: "tyler.faith@example.com" },
];

export const initialStore = () => ({
  contacts: DEFAULT_CONTACTS,
  agenda_slug: "mhodgsonm",
  loading: false,
  error: null,
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_loading":
      return { ...store, loading: action.payload };

    case "set_error":
      return { ...store, error: action.payload };

    case "load_contacts":
      return { ...store, contacts: action.payload, loading: false, error: null };

    case "add_contact":
      return { ...store, contacts: [...store.contacts, action.payload] };

    case "update_contact":
      return {
        ...store,
        contacts: store.contacts.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };

    case "delete_contact":
      return {
        ...store,
        contacts: store.contacts.filter((c) => c.id !== action.payload),
      };

    default:
      throw Error("Unknown action: " + action.type);
  }
}
