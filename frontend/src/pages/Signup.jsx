import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Signup = () => {
  const { setUser } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    policy: false,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  //mdp de 8 caractères avec 1 majuscule
  const validatePassword = (password) => {
    const regex = /^(?=.*[A-Z]).{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.policy) {
      return alert("Veuillez accepter la politique de confidentialité");
    }

    if (!validatePassword(formData.password)) {
      return alert(
        "Le mot de passe doit contenir au moins 8 caractères et une majuscule."
      );
    }

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) return alert(data.message || "Erreur lors de l'inscription");

      // Log the user in automatically
      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
        credentials: "include",
      });

      const loginData = await loginRes.json();
      if (!loginRes.ok)
        return alert(loginData.message || "Échec de la connexion");

      // Fetch current user info
      const meRes = await fetch("/api/auth/me", { credentials: "include" });
      if (!meRes.ok) throw new Error("Échec de récupération de l'utilisateur");

      const user = await meRes.json();
      setUser(user);

      // Redirect
      navigate("/user");
    } catch (err) {
      console.error(err);
      alert("Une erreur est survenue.");
    }
  };

  return (
    <main className="auth-container">
      <h1>Inscription</h1>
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
        <label htmlFor="motdepasse">
          Mot de passe (8 caractères dont 1 majuscule)
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>
        <label htmlFor="confidentialite">
          <input
            type="checkbox"
            id="confidentialite"
            name="policy"
            checked={formData.policy}
            onChange={handleChange}
          />
          J'accepte la politique de confidentialité
        </label>
        <button type="submit">INSCRIPTION</button>
      </form>
    </main>
  );
};

export default Signup;
