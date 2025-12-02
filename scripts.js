

let taskInput, addTaskBtn, todoList, outputDiv;
let totalTasks = 0;
let completedTasks = 0;

document.addEventListener("DOMContentLoaded", () => {
  // Get elements
  taskInput = document.getElementById("task-input");
  addTaskBtn = document.getElementById("add-task-btn");
  todoList = document.getElementById("todo-list");
  outputDiv = document.getElementById("output");

  addTaskBtn.onclick = addTask; // Add button handler

  runDemos();        // Run demos A–C
  updateTaskStats(); // Init stats
});


function runDemos() {
  console.log("=== Demos: A–C ===");

  
  const p = document.createElement("p");
  p.textContent = "Created with document.createElement().";
  p.id = "demo-paragraph";
  outputDiv.appendChild(p);


  const box = document.createElement("div"); 
  box.textContent = "Styling Demo Box";
  box.style.border = "1px solid #ccc";
  box.classList.add("pending");
  outputDiv.appendChild(box);

  box.style.backgroundColor = "#eef2ff";
  box.classList.add("todo-item");
  box.classList.remove("pending");
  box.classList.toggle("done");
  box.classList.toggle("done");

  
  const container = document.createElement("div");
  container.textContent = "Append/Prepend/Insert Demo:";
  outputDiv.appendChild(container);

  const child1 = document.createElement("div");
  child1.textContent = "Child 1 (appendChild)";
  container.appendChild(child1);

  const child0 = document.createElement("div");
  child0.textContent = "Child 0 (prepend)";
  container.prepend(child0);

  const middle = document.createElement("div");
  middle.textContent = "Middle (insertBefore)";
  container.insertBefore(middle, child1);

  container.removeChild(child1); // Remove element
}


function addTask() {
  const text = taskInput.value.trim(); // Get input

  if (text === "") {
    alert("Please enter a task."); // Empty check
    return;
  }

  const li = document.createElement("li"); // Create task item
  li.textContent = text;
  li.classList.add("todo-item", "pending");
  li.addEventListener("click", () => toggleTaskState(li)); // Toggle on click

  todoList.appendChild(li); // Add to list
  totalTasks++;             // Count update
  updateTaskStats();        // Refresh stats

  taskInput.value = "";     // Clear input
}


function toggleTaskState(li) {
  const isDone = li.classList.contains("done"); // Check state

  if (isDone) {
    li.classList.remove("done");
    li.classList.add("pending");
    completedTasks--;
  } else {
    li.classList.remove("pending");
    li.classList.add("done");
    completedTasks++;
  }

  updateTaskStats(); // Update numbers
}

function updateTaskStats() {
  const text = `Task Stats -> Total: ${totalTasks}, Completed: ${completedTasks}`;

  let stats = document.getElementById("task-stats");
  if (!stats) {
    stats = document.createElement("p"); // Create stats element
    stats.id = "task-stats";
    outputDiv.appendChild(stats);
  }

  stats.textContent = text; // Show stats
}
