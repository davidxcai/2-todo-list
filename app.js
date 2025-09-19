// click button, grab value from input
// add new list to todo list
// clear input

var addTodoButton = document.getElementById("AddTodo");
var todoList = document.getElementById("TodoList");

addTodoButton.addEventListener("click", function () {
  var input = document.getElementById("Input");

  var newTodo = document.createElement("li");
  newTodo.classList.add("todo");
  newTodo.innerText = input.value;

  todoList.appendChild(newTodo);
  input.value = "";
});
