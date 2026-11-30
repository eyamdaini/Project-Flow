
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  FolderKanban,
  User,
  Mail,
  LockKeyhole,
  ArrowRight,
  ArrowLeft
} from "lucide-react";

export default function Signup({ onBack }) {
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Employé");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    const result = register(name, email, password, role);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setSuccess(result.message);
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="login-page">
      <div className="login-decoration decoration-one"></div>
      <div className="login-decoration decoration-two"></div>

      <div className="login-card signup-card">
        <div className="login-logo">
          <FolderKanban size={30} />
        </div>

        <h1>ProjectFlow</h1>

        <p className="login-subtitle">
          Rejoignez votre espace de travail.
        </p>

        <h2>Créer un compte</h2>

        <p className="login-description">
          Remplissez les informations pour vous inscrire.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Nom complet</label>

          <div className="login-input">
            <User size={18} />
            <input
              type="text"
              placeholder="Votre nom complet"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <label>Adresse email</label>

          <div className="login-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="exemple@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label>Mot de passe</label>

          <div className="login-input">
            <LockKeyhole size={18} />
            <input
              type="password"
              placeholder="Minimum 6 caractères"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <label>Confirmer le mot de passe</label>

          <div className="login-input">
            <LockKeyhole size={18} />
            <input
              type="password"
              placeholder="Confirmez votre mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <label>Type de compte</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Employé">Employé</option>
            <option value="Chef de projet">Chef de projet</option>
            <option value="Administrateur">Administrateur</option>
          </select>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="signup-success">{success}</p>}

          {success ? (
            <button
              className="login-button"
              type="button"
              onClick={onBack}
            >
              Aller à la connexion
              <ArrowRight size={18} />
            </button>
          ) : (
            <button className="login-button" type="submit">
              Créer mon compte
              <ArrowRight size={18} />
            </button>
          )}
        </form>

        <button
          type="button"
          className="back-login-button"
          onClick={onBack}
        >
          <ArrowLeft size={16} />
          Retour à la connexion
        </button>

        <p className="login-footer">
          ProjectFlow © 2026 — Gestion de projets
        </p>
      </div>
    </div>
  );
}
