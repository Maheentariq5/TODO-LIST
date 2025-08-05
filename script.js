document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("text-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");
    
    const todosContainer = document.querySelector(".todos-container");
    const progressBar = document.getElementById("progress");
    const progressNumbers = document.getElementById("numbers");
    const toggleEmptyState = () => {
        
        todosContainer.style.width = taskList.children.length > 0 ? "100%" : "50%";
    };

    const updateProgress = (checkCompletion = true) =>{
        const totalTasks = taskList.children.length;
        const completedTasks = taskList.querySelectorAll(".checkbox:checked").length;
        progressBar.style.width = totalTasks ? `${(completedTasks / totalTasks) * 100}%` : "0%";
        progressNumbers.textContent = `${completedTasks} / ${totalTasks}`;
    };

    const saveTaskToLocalStorage = () =>{
        const tasks = Array.from(taskList.querySelectorAll("li")).map(li => ({
            text: li.querySelector("span").textContent,
            completed: li.querySelector(".checkbox").checked
        }));
        localStorage.setItem("tasks", JSON.stringify(tasks));
    };

    const loadTasksFromLocalStorage = () =>{
        const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        savedTasks.forEach(({text, completed }) => addTask(text, completed, false));
        toggleEmptyState();
        updateProgress();
    
    };

    const addTask = (text,completed = false, checkCompletion = true) => {
        
        const taskText = text || taskInput.value.trim();
        if(!taskText){
            alert("Please enter a text before adding!");
            return;
        }
        const li = document.createElement("li");
        li.innerHTML = `   
         <input type="checkbox" class ="checkbox"${completed ? "checked" : "" } />
        <span>${taskText}</span>
        <div class="task-buttons">
        <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
        `;

        const checkbox = li.querySelector(".checkbox");
        const editBtn = li.querySelector(".edit-btn");

        checkbox.addEventListener("change", () => {
            const isChecked =checkbox.checked;
            li.classList.toggle("completed", isChecked);
            editBtn.disabled = isChecked;
            editBtn.style.opacity = isChecked ? "0.5" : "1";
            editBtn.style.pointerEvents = isChecked ? "none" : "auto";
            updateProgress();
            saveTaskToLocalStorage();
        });

              
        editBtn.addEventListener("click", () =>{
            if(!checkbox.checked){
                taskInput.value = li.querySelector("span").textContent;
                li.remove();
                toggleEmptyState();
                updateProgress(false);
                saveTaskToLocalStorage();
            }
        });

        li.querySelector(".delete-btn").addEventListener("click", () =>{
            li.remove();
            toggleEmptyState();
            updateProgress();
            saveTaskToLocalStorage();
        } );
        if(completed){
            li.classList.add("completed");
            editBtn.disabled = true;
            editBtn.style.opacity = "0.5";
            editBtn.style.pointerEvents = "none";
        }

        taskList.appendChild(li);
        taskInput.value = "";
        toggleEmptyState();
        updateProgress(checkCompletion);
        saveTaskToLocalStorage();
    };

    addTaskBtn.addEventListener("click", (e) => {
            e.preventDefault();
           addTask() ;
        }
    );
    loadTasksFromLocalStorage();
} );