
import React, { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Users,
  Search,
  Mail,
  ShieldCheck,
  Briefcase,
  X
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  role: "Employé"
};

export default function Employees({
  employees = [],
  setEmployees
}) {
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  function submit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim()) return;

    if (editingId !== null) {
      setEmployees(old =>
        old.map(emp =>
          emp.id === editingId
            ? {
                ...emp,
                ...form,
                name: form.name.trim(),
                email: form.email.trim()
              }
            : emp
        )
      );
    } else {
      setEmployees(old => [
        ...old,
        {
          id: Date.now(),
          ...form,
          name: form.name.trim(),
          email: form.email.trim()
        }
      ]);
    }

    setForm(initialForm);
    setEditingId(null);
  }

  function edit(emp) {
    setForm({
      name: emp.name || "",
      email: emp.email || "",
      role: emp.role || "Employé"
    });

    setEditingId(emp.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function remove(id) {
    if (window.confirm("Voulez-vous vraiment supprimer cet employé ?")) {
      setEmployees(old => old.filter(emp => emp.id !== id));

      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(initialForm);
  }

  const administrators = employees.filter(
    emp => emp.role === "Administrateur"
  ).length;

  const managers = employees.filter(
    emp => emp.role === "Chef de projet"
  ).length;

  const filteredEmployees = employees.filter(emp =>
    `${emp.name} ${emp.email} ${emp.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page-content employees-page">

      {/* EN-TÊTE */}
      <div className="page-heading">
        <div>
          <h1>Gestion des employés</h1>
          <p>Gérez les membres de votre équipe et leurs rôles.</p>
        </div>

        <div className="employees-heading-icon">
          <Users size={25} />
        </div>
      </div>

      {/* STATISTIQUES */}
      <div className="employee-stats">

        <div className="employee-stat-card">
          <div className="employee-stat-icon employee-purple">
            <Users size={22} />
          </div>
          <div>
            <p>Total des employés</p>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon employee-pink">
            <Briefcase size={22} />
          </div>
          <div>
            <p>Chefs de projet</p>
            <h2>{managers}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon employee-blue">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p>Administrateurs</p>
            <h2>{administrators}</h2>
          </div>
        </div>

      </div>

      {/* FORMULAIRE */}
      <form className="content-card employee-form" onSubmit={submit}>

        <div className="employee-form-heading">
          <div>
            <h2>
              {editingId !== null
                ? "Modifier un employé"
                : "Ajouter un employé"}
            </h2>
            <p>
              Remplissez les informations du membre de votre équipe.
            </p>
          </div>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-icon-btn"
              onClick={cancelEdit}
              aria-label="Annuler"
            >
              <X size={19} />
            </button>
          )}
        </div>

        <div className="employee-form-grid">

          <div className="form-field">
            <label>Nom complet *</label>
            <input
              type="text"
              placeholder="Ex : Ahmed Ben Ali"
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          </div>

          <div className="form-field">
            <label>Adresse e-mail *</label>
            <input
              type="email"
              placeholder="exemple@email.com"
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />
          </div>

          <div className="form-field">
            <label>Rôle</label>
            <select
              value={form.role}
              onChange={e =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option>Employé</option>
              <option>Chef de projet</option>
              <option>Administrateur</option>
            </select>
          </div>

        </div>

        <div className="employee-form-actions">
          <button className="primary-btn" type="submit">
            <Plus size={18} />
            {editingId !== null
              ? "Enregistrer les modifications"
              : "Ajouter l'employé"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="secondary-btn"
              onClick={cancelEdit}
            >
              Annuler
            </button>
          )}
        </div>

      </form>

      {/* LISTE DES EMPLOYÉS */}
      <section className="content-card employee-list-section">

        <div className="employee-list-heading">
          <div>
            <h2>Notre équipe</h2>
            <p>{filteredEmployees.length} membre(s) affiché(s)</p>
          </div>

          <div className="employee-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Rechercher un employé..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredEmployees.length > 0 ? (

          <div className="employees-grid">

            {filteredEmployees.map(emp => (
              <article className="employee-card" key={emp.id}>

                <div className="employee-card-top">
                  <div className="employee-avatar">
                    {(emp.name || "U")
                      .trim()
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <span
                    className={`employee-role ${
                      emp.role === "Administrateur"
                        ? "role-admin"
                        : emp.role === "Chef de projet"
                        ? "role-manager"
                        : "role-employee"
                    }`}
                  >
                    {emp.role}
                  </span>
                </div>

                <h3>{emp.name}</h3>

                <div className="employee-email">
                  <Mail size={15} />
                  <span>{emp.email}</span>
                </div>

                <div className="employee-card-actions">

                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => edit(emp)}
                  >
                    <Pencil size={16} />
                    Modifier
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => remove(emp.id)}
                  >
                    <Trash2 size={16} />
                    Supprimer
                  </button>

                </div>

              </article>
            ))}

          </div>

        ) : (

          <div className="employees-empty">
            <Users size={42} />

            <h3>
              {employees.length === 0
                ? "Aucun employé enregistré"
                : "Aucun résultat trouvé"}
            </h3>

            <p>
              {employees.length === 0
                ? "Ajoutez votre premier membre avec le formulaire ci-dessus."
                : "Essayez avec un autre nom ou une autre adresse e-mail."}
            </p>
          </div>

        )}

      </section>

    </div>
  );
}
