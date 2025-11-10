import { homeArray, projectArray} from "./data.js";
import { format, parseISO } from "date-fns"

class newTodo {
    constructor(title, description, dueDate, priority, projectInstance) {
        this.home = document.querySelector("#home-main");
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = projectInstance;

        this.formattedDate = format(parseISO(this.dueDate), "MM/dd/yyyy")
        this.secretArray = [1, 2, 3, 4, 5];
        this.container = document.createElement("div"); 
        this.buttonDiv = document.createElement("div");
        this.buttonDiv.id = "change-todo-buttons"
        this.editButton = document.createElement("button");
        this.editButton.id = "edit-todo-button";
        this.editButton.textContent = "Edit";
        this.deleteButton = document.createElement("button");
        this.deleteButton.id = "delete-todo-button"
        this.deleteButton.textContent = "Delete";
        this.deleteButton.onclick = () => this.deleteTodo();
    }

    makeNewTodo() {
        const title = document.createElement("h1");
        title.textContent = `TO-DO: ${this.title}`;

        const desc = document.createElement("p");
        desc.textContent = `Description: ${this.description}`;

        const date = document.createElement("p");
        date.textContent = `Due: ${this.formattedDate}`
        const priority = document.createElement("p");
        priority.textContent = `Priority: ${this.priority}`;

        // adding colors according to priority 
        this.container.classList.remove("priority-1", "priority-2", "priority-3");
        this.container.classList.add(`priority-${this.priority}`);

        this.container.innerHTML = ""; 
        this.container.append(title, desc, date, priority, this.buttonDiv);
        this.buttonDiv.append(this.editButton, this.deleteButton);
        document.querySelector("#container").appendChild(this.container);
        const editButton = document.querySelector("#edit-todo-button");
        editButton.onclick = () => this.editTodo();
    }

    deleteTodo() {

        // Remove this todo's DOM content
        this.container.remove();
    
        const currentTitle = document.querySelector("#home-title").textContent
    
        if (currentTitle === "Home") {
            const homeIndex = homeArray.indexOf(this);
            if (homeIndex !== -1) {
                homeArray.splice(homeIndex, 1);
                const plainHome = homeArray.map(t => ({
                    title: t.title,
                    description: t.description,
                    dueDate: t.dueDate,
                    priority: t.priority
                }));
                localStorage.setItem("home", JSON.stringify(plainHome));
            }
        }
        else {
            const projectId = this.project.currentProjectId;
            const thisProjectArray = this.project.buttonArrayObject[projectId];
            if (thisProjectArray) {
                const projectIndex = thisProjectArray.indexOf(this);
                if (projectIndex !== -1) {
                    thisProjectArray.splice(projectIndex, 1);
                    this.project.saveLocalStorage();
                }
                console.log(`Deleted from project ${currentTitle}:`, thisProjectArray);
            }
        }
    }

    editTodo() {
        const newProjectName = prompt("Enter the project name to move this todo to:");
        if (!newProjectName) return; 
        let targetProjectId = null;
        for (const id in this.project.buttonArrayObject) {
            const btn = document.querySelector(`[data-project-id="${id}"]`);
            if (btn && btn.textContent === newProjectName) {
                targetProjectId = id;
                break;
            }
        }

        if (!targetProjectId) {
            alert("Project not found!");
            return;
        }

        const currentTitle = document.querySelector("#home-title").textContent;
        if (currentTitle === "Home") {
            const homeIndex = homeArray.findIndex(todo =>
            todo.title === this.title &&
            todo.description === this.description &&
            todo.dueDate === this.dueDate &&
            todo.priority === this.priority
            );

            if (homeIndex !== -1) {
                homeArray.splice(homeIndex, 1);
                const plainHome = homeArray.map(t => ({
                    title: t.title,
                    description: t.description,
                    dueDate: t.dueDate,
                    priority: t.priority
                }));
                localStorage.setItem("home", JSON.stringify(plainHome));
            } 
            else {
                console.log("Todo not found");
            }
        }
        else {
            let sourceProjectId = null;
            for (const id in this.project.buttonArrayObject) {
                if (this.project.buttonArrayObject[id].includes(this)) {
                    sourceProjectId = id;
                    break;
                }
            }
            if (sourceProjectId) {
                const arr = this.project.buttonArrayObject[sourceProjectId];
                const idx = arr.indexOf(this);
                if (idx !== -1) arr.splice(idx, 1);

                const saved = arr.map(t => ({
                    title: t.title,
                    description: t.description,
                    dueDate: t.dueDate,
                    priority: t.priority
                }));
                localStorage.setItem(`project-${sourceProjectId}`, JSON.stringify(saved));
            } 
            else {
                console.log("Source project not found");
            }
        }

        this.container.remove();
        this.project.buttonArrayObject[targetProjectId].push(this);
        this.project.saveLocalStorage();

        const homeTitle = document.querySelector("#home-title");
        if (homeTitle.textContent === newProjectName) {
            document.querySelector("#container").innerHTML = "";
            this.project.buttonArrayObject[targetProjectId].forEach(todo => todo.makeNewTodo());
        }

        alert(`Todo moved to project "${newProjectName}"`);
    }
}

export { newTodo }
