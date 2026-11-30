
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  FolderKanban,
  LockKeyhole,
  Mail,
  ArrowRight,
  UserPlus
} from "lucide-react";
import Signup from "./Signup";

export default function Login() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showSignup, setShowSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    const success = login(email, password);

    if (!success) {
      setError("Email ou mot de passe incorrect.");
    }
  };

  if (showSignup) {
    return <Signup onBack={() => setShowSignup(false)} />;
  }

  return (
    <div className="login-page">
      <div className="login-decoration decoration-one"></div>
      <div className="login-decoration decoration-two"></div>

      <div className="login-card">
        <div className="login-logo">
          <FolderKanban size={30} />
        </div>

        <h1>ProjectFlow</h1>

        <p className="login-subtitle">
          Gérez vos projets et vos tâches simplement.
        </p>

        <h2>Bienvenue !</h2>

        <p className="login-description">
          Connectez-vous à votre espace de travail.
        </p>

        <form onSubmit={handleSubmit}>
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
              placeholder="Votre mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button className="login-button" type="submit">
            Se connecter
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="signup-link">
          <span>Vous n'avez pas encore de compte ?</span>

          <button
            type="button"
            onClick={() => setShowSignup(true)}
          >
            <UserPlus size={16} />
            Créer un compte
          </button>
        </div>

        <p className="login-footer">
          ProjectFlow © 2026 — Gestion de projets
        </p>
      </div>
    </div>
  );
}
