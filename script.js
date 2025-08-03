function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();

  if (task === "") return;

  const listItem = document.createElement("li");
  listItem.textContent = task;

  document.getElementById("taskList").appendChild(listItem);
  taskInput.value = "";

  listItem.addEventListener("click", function () {
    this.remove();
  });
}