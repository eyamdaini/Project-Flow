
import React, { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/login";
import Dashboard from "./pages/Dashbord";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Employees from "./pages/Employees";

import Sidebar from "./compenents/Sidebar";
import Navbar from "./compenents/Navbar";

import "./App.css";

// Lire les données enregistrées dans le navigateur
function readData(key, initialValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  } catch (error) {
    console.error("Erreur de lecture :", error);
    return initialValue;
  }
}

function Workspace() {
  const { user, logout } = useAuth();

  const [activePage, setActivePage] = useState("dashboard");

  // Gestion des projets
  const [projects, setProjects] = useState(() =>
    readData("projectflow_projects", [])
  );

  // Gestion des tâches
  const [tasks, setTasks] = useState(() =>
    readData("projectflow_tasks", [])
  );

  // Gestion des employés
  const [employees, setEmployees] = useState(() =>
    readData("projectflow_employees", [])
  );

  // Sauvegarder les projets
  useEffect(() => {
    localStorage.setItem(
      "projectflow_projects",
      JSON.stringify(projects)
    );
  }, [projects]);

  // Sauvegarder les tâches
  useEffect(() => {
    localStorage.setItem(
      "projectflow_tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Sauvegarder les employés
  useEffect(() => {
    localStorage.setItem(
      "projectflow_employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  // Afficher la page de connexion
  if (!user) {
    return <Login />;
  }

  const role = user.role || "Employé";

  // Navigation entre les pages
  function renderPage() {
    switch (activePage) {
      case "projects":
        return (
          <Projects
            projects={projects}
            setProjects={setProjects}
          />
        );

      case "tasks":
        return (
          <Tasks
            tasks={tasks}
            setTasks={setTasks}
            employees={employees}
            projects={projects}
          />
        );

      case "employees":
        if (role === "Administrateur") {
          return (
            <Employees
              employees={employees}
              setEmployees={setEmployees}
            />
          );
        }

        return (
          <Dashboard
            projects={projects}
            tasks={tasks}
            employees={employees}
          />
        );

      case "dashboard":
      default:
        return (
          <Dashboard
            projects={projects}
            tasks={tasks}
            employees={employees}
          />
        );
    }
  }

  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        logout={logout}
      />

      <main className="main-area">

        <Navbar user={user} />

        {renderPage()}

      </main>
    </div>
  );
}

// Application principale
export default function App() {
  return (
    <AuthProvider>
      <Workspace />
    </AuthProvider>
  );
}
