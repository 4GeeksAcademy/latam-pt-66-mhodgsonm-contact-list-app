import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
    Navigate,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Contacts } from "./views/Contacts";
import { AddContact } from "./views/AddContact";

export const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>

        {/* Redirect root to /contacts */}
        <Route index element={<Navigate to="/contacts" replace />} />

        {/* Contact list */}
        <Route path="/contacts" element={<Contacts />} />

        {/* Add new contact */}
        <Route path="/add-contact" element={<AddContact />} />

        {/* Edit existing contact */}
        <Route path="/edit-contact/:id" element={<AddContact />} />

      </Route>
    )
);
