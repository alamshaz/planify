import { todos } from "./todo.js";

const content = document.querySelector(".content");

function renderTodos() {
  content.innerHTML = "";

  todos.forEach(todo => {
    const card = document.createElement("div");
    card.className = "todos glass";
    card.dataset.id = todo.id;

    card.innerHTML = `
        <div>
            <h2 style="${todo.completed ? "text-decoration:line-through;" : ""}">
                ${todo.name}
            </h2>

            <p style="${todo.completed ? "text-decoration:line-through;" : ""}" class="notes-text">
                ${todo.notes}
            </p>
        </div>

        <div class="button-cont">
            <button class="glass done-btn">
                ${todo.completed ? "Undo" : "Done"}
            </button>

            <button class="glass delete-btn">
                Delete
            </button>
        </div>
    `;

    content.append(card);
  });
}

export { renderTodos };