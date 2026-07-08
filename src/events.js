import { addTodo, deleteTodo, toggleTodo } from "./todo.js";
import { renderTodos } from "./dom.js";

const submitBtn = document.querySelector(".submit");
const taskInput = document.querySelector(".name");
const notesInput = document.querySelector(".notes");
const content = document.querySelector(".content");

submitBtn.addEventListener("click", () => {
  const name = taskInput.value.trim();
  const notes = notesInput.value.trim();

  if (!name) return;

  addTodo(name, notes);

  renderTodos();

  taskInput.value = "";
  notesInput.value = "";
});

content.addEventListener("click", e => {
  const card = e.target.closest(".todos");

  if (!card) return;

  const id = card.dataset.id;

  if (e.target.classList.contains("delete-btn")) {
    deleteTodo(id);
    renderTodos();
  }

  if (e.target.classList.contains("done-btn")) {
    toggleTodo(id);
    renderTodos();
  }
});