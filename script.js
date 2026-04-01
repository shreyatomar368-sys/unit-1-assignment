function addTask() {
  let taskInput = document.getElementById("taskInput");
  let priority = document.getElementById("priority").value;
  let taskList = document.getElementById("taskList");

  let taskValue = taskInput.value.trim();

  if (taskValue === "") {
    alert("Please enter task");
    return;
  }

  let li = document.createElement("li");

  // Priority class
  li.classList.add(priority.toLowerCase());

  // Task text
  let text = document.createElement("span");
  text.innerText = taskValue + " (" + priority + ")";

  // Favourite button
  let favBtn = document.createElement("button");
  favBtn.innerText = "⭐";
  favBtn.onclick = function () {
    li.style.backgroundColor = "yellow";
  };

  // Delete button
  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.onclick = function () {
    taskList.removeChild(li);
  };

  li.appendChild(text);
  li.appendChild(favBtn);
  li.appendChild(delBtn);

  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
}