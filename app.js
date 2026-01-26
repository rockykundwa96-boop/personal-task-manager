function addTask() {
    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("tasklist");

    if (input.value === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = input.value;

    // Click to remove task
    li.onclick = function () {
        taskList.removeChild(li);
    };

    taskList.appendChild(li);
    input.value = "";
}
