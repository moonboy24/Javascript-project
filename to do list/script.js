const noteInput = document.getElementById(`noteInput`);
const addNote = document.getElementById(`addNote`);
const taskList = document.getElementById(`taskList`);

addNote.addEventListener("click", (event) => {
  const response = document.createElement(`li`);
  response.classList.add("responseH1");
  response.textContent = noteInput.value;
  taskList.append(response);

  const deleteTask = document.createElement("button");
  deleteTask.textContent = "Delete";
  taskList.append(deleteTask);
  deleteTask.addEventListener("click" , event => {
    response.remove();
    deleteTask.remove();
    editBtn.remove();
  })

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  taskList.append(editBtn);
  editBtn.addEventListener("click" , event => {
    const newText = prompt("Edit Task", response.firstChild.textContent);
    response.firstChild.textContent = newText;
  })

  noteInput.value = "";
});
