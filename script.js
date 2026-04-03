// ==============================
// 1. Récupération des éléments HTML
// ==============================
const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Filtres (tu dois ajouter ces boutons en HTML)
const filterAll = document.getElementById("filterAll");
const filterDone = document.getElementById("filterDone");
const filterTodo = document.getElementById("filterTodo");

// Etat du filtre actuel
let currentFilter = "all";


// ==============================
// 2. Charger depuis localStorage
// ==============================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ==============================
// 3. Sauvegarder
// ==============================
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ==============================
// 4. Affichage des tâches
// ==============================
function renderTasks() {
  list.innerHTML = "";

  let filteredTasks = tasks;

  // ==============================
  // FILTRAGE
  // ==============================
  if (currentFilter === "done") {
    filteredTasks = tasks.filter(task => task.done);
  } else if (currentFilter === "todo") {
    filteredTasks = tasks.filter(task => !task.done);
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    // ==============================
    // CHECKBOX (terminé ou pas)
    // ==============================
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    // ==============================
    // TEXTE
    // ==============================
    const span = document.createElement("span");
    span.textContent = task.text;

    // Si terminé → barré
    if (task.done) {
      span.style.textDecoration = "line-through";
    }

    // ==============================
    // BOUTON MODIFIER
    // ==============================
    const editBtn = document.createElement("button");
    editBtn.textContent = "Modifier";

    editBtn.addEventListener("click", () => {
      const newText = prompt("Modifier la tâche :", task.text);

      if (newText !== null && newText !== "") {
        task.text = newText;
        saveTasks();
        renderTasks();
      }
    });

    // ==============================
    // BOUTON SUPPRIMER
    // ==============================
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Supprimer";

    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    // ==============================
    // Ajouter au <li>
    // ==============================
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });
}


// ==============================
// 5. Ajouter une tâche
// ==============================
button.addEventListener("click", () => {
  const taskText = input.value;

  if (taskText === "") {
    alert("Entre une tâche !");
    return;
  }

  tasks.push({
    text: taskText,
    done: false
  });

  saveTasks();
  renderTasks();
  input.value = "";
});


// ==============================
// 6. Gestion des filtres
// ==============================
filterAll.addEventListener("click", () => {
  currentFilter = "all";
  renderTasks();
});

filterDone.addEventListener("click", () => {
  currentFilter = "done";
  renderTasks();
});

filterTodo.addEventListener("click", () => {
  currentFilter = "todo";
  renderTasks();
});


// ==============================
// 7. Chargement initial
// ==============================
renderTasks();