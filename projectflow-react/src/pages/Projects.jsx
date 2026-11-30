
import React, { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  FolderKanban,
  CalendarDays,
  X,
  Search
} from "lucide-react";

const initialForm = {
  name: "",
  description: "",
  deadline: "",
  status: "En cours"
};

export default function Projects({
  projects = [],
  setProjects
}) {
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  function submit(e) {
    e.preventDefault();

    if (!form.name.trim()) return;

    if (editingId !== null) {
      setProjects(old =>
        old.map(project =>
          project.id === editingId
            ? { ...project, ...form, name: form.name.trim() }
            : project
        )
      );
    } else {
      setProjects(old => [
        ...old,
        {
          id: Date.now(),
          ...form,
          name: form.name.trim()
        }
      ]);
    }

    setForm(initialForm);
    setEditingId(null);
  }

  function edit(project) {
    setForm({
      name: project.name || "",
      description: project.description || "",
      deadline: project.deadline || "",
      status: project.status || "En cours"
    });

    setEditingId(project.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function remove(id) {
    if (window.confirm("Voulez-vous vraiment supprimer ce projet ?")) {
      setProjects(old => old.filter(project => project.id !== id));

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

  const filteredProjects = projects.filter(project =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const inProgress = projects.filter(
    project => project.status === "En cours"
  ).length;

  const completed = projects.filter(
    project => project.status === "Terminé"
  ).length;

  return (
    <div className="page-content projects-page">

      <div className="page-heading">
        <div>
          <h1>Gestion des projets</h1>
          <p>Organisez, gérez et suivez tous vos projets.</p>
        </div>

        <div className="projects-heading-icon">
          <FolderKanban size={25} />
        </div>
      </div>

      {/* STATISTIQUES */}
      <div className="project-stats">
        <div className="project-stat-card">
          <div className="project-stat-icon purple-bg">
            <FolderKanban size={22} />
          </div>
          <div>
            <p>Total des projets</p>
            <h2>{projects.length}</h2>
          </div>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon blue-bg">
            <CalendarDays size={22} />
          </div>
          <div>
            <p>Projets en cours</p>
            <h2>{inProgress}</h2>
          </div>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon green-bg">
            <FolderKanban size={22} />
          </div>
          <div>
            <p>Projets terminés</p>
            <h2>{completed}</h2>
          </div>
        </div>
      </div>

      {/* FORMULAIRE */}
      <form className="content-card project-form" onSubmit={submit}>
        <div className="project-form-heading">
          <div>
            <h2>
              {editingId !== null ? "Modifier le projet" : "Nouveau projet"}
            </h2>
            <p>
              {editingId !== null
                ? "Modifiez les informations du projet."
                : "Remplissez les informations pour créer un projet."}
            </p>
          </div>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-icon-btn"
              onClick={cancelEdit}
              aria-label="Annuler la modification"
            >
              <X size={19} />
            </button>
          )}
        </div>

        <div className="project-form-grid">
          <div className="form-field">
            <label>Nom du projet *</label>
            <input
              type="text"
              placeholder="Ex : Application web"
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          </div>

          <div className="form-field">
            <label>Date limite</label>
            <input
              type="date"
              value={form.deadline}
              onChange={e =>
                setForm({ ...form, deadline: e.target.value })
              }
            />
          </div>

          <div className="form-field full-field">
            <label>Description</label>
            <textarea
              placeholder="Décrivez votre projet..."
              rows="3"
              value={form.description}
              onChange={e =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div className="form-field">
            <label>Statut du projet</label>
            <select
              value={form.status}
              onChange={e =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option>En cours</option>
              <option>En attente</option>
              <option>Terminé</option>
            </select>
          </div>
        </div>

        <div className="project-form-actions">
          <button className="primary-btn" type="submit">
            <Plus size={18} />
            {editingId !== null ? "Enregistrer les modifications" : "Ajouter le projet"}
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

      {/* LISTE DES PROJETS */}
      <section className="content-card project-list-section">
        <div className="project-list-heading">
          <div>
            <h2>Mes projets</h2>
            <p>{projects.length} projet(s) enregistré(s)</p>
          </div>

          <div className="project-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <article className="project-card" key={project.id}>
                <div className="project-card-top">
                  <div className="project-card-icon">
                    <FolderKanban size={22} />
                  </div>

                  <span
                    className={`project-status ${
                      project.status === "Terminé"
                        ? "status-completed"
                        : project.status === "En attente"
                        ? "status-pending"
                        : "status-progress"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description || "Aucune description disponible."}
                </p>

                <div className="project-deadline">
                  <CalendarDays size={16} />
                  <span>
                    Échéance : {project.deadline || "Non définie"}
                  </span>
                </div>

                <div className="project-card-actions">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => edit(project)}
                  >
                    <Pencil size={16} />
                    Modifier
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => remove(project.id)}
                  >
                    <Trash2 size={16} />
                    Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="projects-empty">
            <FolderKanban size={42} />
            <h3>
              {projects.length === 0
                ? "Aucun projet pour le moment"
                : "Aucun résultat trouvé"}
            </h3>
            <p>
              {projects.length === 0
                ? "Ajoutez votre premier projet avec le formulaire ci-dessus."
                : "Essayez avec un autre nom de projet."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
