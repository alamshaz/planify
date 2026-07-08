function Todo(name, notes) {
  this.id = crypto.randomUUID();
  this.name = name;
  this.notes = notes;
  this.completed = false;
}

const todos = [];

function addTodo(name, notes) {
  const todo = new Todo(name, notes);
  todos.push(todo);
}

function deleteTodo(id) {
  const index = todos.findIndex(todo => todo.id === id);

  if (index !== -1) {
    todos.splice(index, 1);
  }
}

function toggleTodo(id) {
  const todo = todos.find(todo => todo.id === id);

  if (todo) {
    todo.completed = !todo.completed;
  }
}

export { todos, addTodo, deleteTodo, toggleTodo };