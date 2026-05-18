function addTask() {

    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const taskList = document.getElementById("taskList");

    // Create list item
    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.innerText = taskText;

    // Buttons div
    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("buttons");

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";
    completeBtn.classList.add("complete-btn");

    completeBtn.onclick = function () {
        span.classList.toggle("completed");
    };

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("edit-btn");

    editBtn.onclick = function () {

        const updatedTask = prompt("Edit task:", span.innerText);

        if (updatedTask !== null && updatedTask.trim() !== "") {
            span.innerText = updatedTask;
        }
    };

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = function () {
        li.remove();
    };

    // Append buttons
    buttonDiv.appendChild(completeBtn);
    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);

    // Append text and buttons to li
    li.appendChild(span);
    li.appendChild(buttonDiv);

    // Add li to task list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}