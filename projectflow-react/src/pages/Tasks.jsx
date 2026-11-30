
import React, { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  CalendarDays,
  Search,
  X
} from "lucide-react";

const initialForm = {
  title: "",
  description: "",
  project: "",
  assignee: "",
  priority: "Moyenne",
  status: "À faire",
  deadline: ""
};

export default function Tasks({
  tasks = [],
  setTasks,
  employees = [],
  projects = []
}) {
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tous");

  function submit(e) {
    e.preventDefault();

    if (!form.title.trim()) return;

    if (editingId !== null) {
      setTasks(old =>
        old.map(task =>
          task.id === editingId
            ? { ...task, ...form, title: form.title.trim() }
            : task
        )
      );
    } else {
      setTasks(old => [
        ...old,
        {
          id: Date.now(),
          ...form,
          title: form.title.trim()
        }
      ]);
    }

    setForm(initialForm);
    setEditingId(null);
  }

  function edit(task) {
    setForm({
      title: task.title || "",
      description: task.description || "",
      project: task.project || "",
      assignee: task.assignee || "",
      priority: task.priority || "Moyenne",
      status: task.status || "À faire",
      deadline: task.deadline || ""
    });

    setEditingId(task.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function remove(id) {
    if (window.confirm("Voulez-vous vraiment supprimer cette tâche ?")) {
      setTasks(old => old.filter(task => task.id !== id));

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

  const todoCount = tasks.filter(
    task => task.status === "À faire"
  ).length;

  const progressCount = tasks.filter(
    task => task.status === "En cours"
  ).length;

  const completedCount = tasks.filter(
    task => task.status === "Terminée"
  ).length;

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      `${task.title} ${task.description} ${task.project} ${task.assignee}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "Tous" || task.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="page-content tasks-page">

      {/* EN-TÊTE */}
      <div className="page-heading">
        <div>
          <h1>Gestion des tâches</h1>
          <p>Planifiez, attribuez et suivez toutes vos tâches.</p>
        </div>

        <div className="tasks-heading-icon">
          <ClipboardList size={25} />
        </div>
      </div>

      {/* STATISTIQUES */}
      <div className="task-stats-grid">

        <div className="task-stat-card">
          <div className="task-stat-icon task-purple">
            <ClipboardList size={22} />
          </div>
          <div>
            <p>Total des tâches</p>
            <h2>{tasks.length}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon task-orange">
            <Clock size={22} />
          </div>
          <div>
            <p>À faire</p>
            <h2>{todoCount}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon task-blue">
            <AlertCircle size={22} />
          </div>
          <div>
            <p>En cours</p>
            <h2>{progressCount}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon task-green">
            <CheckCircle size={22} />
          </div>
          <div>
            <p>Terminées</p>
            <h2>{completedCount}</h2>
          </div>
        </div>

      </div>

      {/* FORMULAIRE */}
      <form className="content-card task-form" onSubmit={submit}>

        <div className="task-form-heading">
          <div>
            <h2>
              {editingId !== null ? "Modifier la tâche" : "Nouvelle tâche"}
            </h2>
            <p>
              Remplissez les informations nécessaires pour gérer votre tâche.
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

        <div className="task-form-grid">

          <div className="form-field">
            <label>Titre de la tâche *</label>
            <input
              type="text"
              placeholder="Ex : Créer la page d'accueil"
              value={form.title}
              onChange={e =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />
          </div>

          <div className="form-field">
            <label>Projet associé</label>
            <select
              value={form.project}
              onChange={e =>
                setForm({ ...form, project: e.target.value })
              }
            >
              <option value="">Choisir un projet</option>
              {projects.map(project => (
                <option key={project.id} value={project.name}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field full-field">
            <label>Description</label>
            <textarea
              rows="3"
              placeholder="Décrivez la tâche..."
              value={form.description}
              onChange={e =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div className="form-field">
            <label>Responsable</label>
            <select
              value={form.assignee}
              onChange={e =>
                setForm({ ...form, assignee: e.target.value })
              }
            >
              <option value="">Non attribué</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.name}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label>Priorité</label>
            <select
              value={form.priority}
              onChange={e =>
                setForm({ ...form, priority: e.target.value })
              }
            >
              <option>Basse</option>
              <option>Moyenne</option>
              <option>Haute</option>
            </select>
          </div>

          <div className="form-field">
            <label>Statut</label>
            <select
              value={form.status}
              onChange={e =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option>À faire</option>
              <option>En cours</option>
              <option>Terminée</option>
            </select>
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

        </div>

        <div className="task-form-actions">
          <button className="primary-btn" type="submit">
            <Plus size={18} />
            {editingId !== null ? "Enregistrer les modifications" : "Ajouter la tâche"}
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

      {/* LISTE DES TÂCHES */}
      <section className="content-card task-list-section">

        <div className="task-list-heading">
          <div>
            <h2>Mes tâches</h2>
            <p>{filteredTasks.length} tâche(s) affichée(s)</p>
          </div>

          <div className="task-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Rechercher une tâche..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* FILTRES */}
        <div className="task-filters">
          {["Tous", "À faire", "En cours", "Terminée"].map(status => (
            <button
              type="button"
              key={status}
              className={`task-filter-btn ${
                filterStatus === status ? "selected" : ""
              }`}
              onClick={() => setFilterStatus(status)}
            >
              {status}
            </button>
          ))}
        </div>

        {/* CARTES */}
        {filteredTasks.length > 0 ? (
          <div className="tasks-grid">

            {filteredTasks.map(task => (
              <article className="task-card" key={task.id}>

                <div className="task-card-top">
                  <div className="task-card-icon">
                    <ClipboardList size={21} />
                  </div>

                  <span
                    className={`task-status ${
                      task.status === "Terminée"
                        ? "task-status-done"
                        : task.status === "En cours"
                        ? "task-status-progress"
                        : "task-status-todo"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>

                <h3>{task.title}</h3>

                <p className="task-description">
                  {task.description || "Aucune description disponible."}
                </p>

                <div className="task-details">
                  <p>
                    <strong>Projet :</strong> {task.project || "Non défini"}
                  </p>
                  <p>
                    <strong>Responsable :</strong> {task.assignee || "Non attribué"}
                  </p>
                </div>

                <div className="task-card-bottom">
                  <span
                    className={`task-priority ${
                      task.priority === "Haute"
                        ? "priority-high"
                        : task.priority === "Basse"
                        ? "priority-low"
                        : "priority-medium"
                    }`}
                  >
                    Priorité : {task.priority}
                  </span>

                  <span className="task-date">
                    <CalendarDays size={14} />
                    {task.deadline || "Sans échéance"}
                  </span>
                </div>

                <div className="task-card-actions">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => edit(task)}
                  >
                    <Pencil size={16} />
                    Modifier
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => remove(task.id)}
                  >
                    <Trash2 size={16} />
                    Supprimer
                  </button>
                </div>

              </article>
            ))}

          </div>
        ) : (
          <div className="tasks-empty">
            <ClipboardList size={42} />
            <h3>
              {tasks.length === 0
                ? "Aucune tâche enregistrée"
                : "Aucune tâche trouvée"}
            </h3>
            <p>
              {tasks.length === 0
                ? "Ajoutez votre première tâche avec le formulaire ci-dessus."
                : "Modifiez votre recherche ou votre filtre."}
            </p>
          </div>
        )}

      </section>
    </div>
  );
}
