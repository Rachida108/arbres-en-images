import { useState } from "react";
import ConfirmModal from "../components/ConfirmModal";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [modal, setModal] = useState({ open: false, msg: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setModal({ open: true, msg: data.message || "Message envoyé !" });
      setFormData({ name: "", email: "", message: "" }); // reset du formulaire
    } catch {
      setModal({ open: true, msg: "Erreur lors de l'envoi." });
    }
  };

  return (
    <main className="contact-container">
      <h1>Contact</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="nom">
          Nom
          <input
            type="text"
            id="nom"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label htmlFor="email">
          Email
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label htmlFor="message">
          Message
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">ENVOYER</button>
      </form>

      <ConfirmModal
        isOpen={modal.open}
        title="Message"
        message={modal.msg}
        confirmText="" // on masque le bouton "Confirmer"
        onConfirm={() => {}}
        cancelText="Fermer"
        onCancel={() => setModal({ open: false, msg: "" })}
      />
    </main>
  );
};

export default Contact;
