import { newTodo } from "./newtodo.js";

class ProjectFactory {
    constructor() {
        this.buttonCount = "";
        this.projectContainer = document.createElement("div");
        this.secretArray = [1, 2, 3, 4, 5];
        this.secretArrayTwo = [1, 2, 3, 4, 5];
        this.btnArray = [];
        this.homeMain = document.querySelector("#home-title");
        this.currentProjectIndex = 0;
        this.actualData = document.querySelector("#todo-list-input");
        this.buttonArrayObject = {};
        this.projectNames = {};
    }

    makeNewProject() {
        if (this.buttonCount == 1) return;

        this.buttonCount = 1;

        const bigProject = document.querySelector(".big-project");
        const projectContainer = document.createElement("div");
        projectContainer.id = "project-container";
        bigProject.append(projectContainer);

        const projectName = document.createElement("input");
        projectName.id = "projectText";
        projectName.type = "text";
        projectName.name = "name";
        projectName.value = "";
        projectContainer.append(projectName);

        const submit = document.createElement("button");
        submit.textContent = "submit";
        submit.id = "submit";
        projectContainer.append(submit);

        const cancel = document.createElement("button");
        cancel.textContent = "cancel";
        cancel.id = "cancel";
        projectContainer.append(cancel);

        const handlerBtn = document.querySelector("#submit");
        handlerBtn.onclick = () => this.handleSubmit();

        const cancelBtn = document.querySelector("#cancel");
        cancelBtn.onclick = () => this.cancelSubmit();
    }

    handleSubmit() {
        const projectText = document.querySelector("#projectText");
        if (!projectText || projectText.value === "") return;

        this.createButton();
        this.setupProjectButtons();
        
    }

    createButton() {
        this.buttonCount = 0;
        const newProject = document.querySelector("#the-new-project");
        const projectContainer = document.querySelector("#project-container");
        const projectsDiv = document.createElement("div");
        projectsDiv.id = "projects-div";
        const projectId = crypto.randomUUID();

        const projectText = document.querySelector("#projectText");
        this.projectNames[projectId] = projectText.value;
        this.buttonArrayObject[projectId] = [];
        this.saveLocalStorage();

        const newProjectButton = document.createElement("button");
        newProjectButton.id = "new-project-id" + this.counter();
        newProjectButton.classList.add("new-project-class");
        newProjectButton.textContent = projectText.value;
        newProjectButton.dataset.projectId = projectId;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.classList.add("delete-btn");

        newProject.append(projectsDiv);
        projectsDiv.append(newProjectButton, deleteBtn);
        projectContainer.remove(); 
        this.saveProjectToLocalStorage(projectText.value);

        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            projectsDiv.remove();
            delete this.buttonArrayObject[projectId];
            delete this.projectNames[projectId];
            this.saveLocalStorage();

            const btnNum = parseInt(newProjectButton.id.replace("new-project-id", ""));
            this.secretArray.unshift(btnNum);
            this.secretArrayTwo.unshift(btnNum);

            const homeMain = document.querySelector("#home-title");
            const mainContainer = document.querySelector("#container");

            if (homeMain.textContent === newProjectButton.textContent) {
                homeMain.textContent = "Home";
                mainContainer.innerHTML = "";
            }
        });
    }

    setupProjectButtons() {
        const allProjects = document.querySelectorAll(".new-project-class");
        allProjects.forEach((btn) => {
            if (this.btnArray.includes(btn)) return;
            this.btnArray.push(btn);

            btn.addEventListener("click", () => {
                for (let i = 1; i <= 5; i++) {
                    const newProject = document.querySelector(`#new-project-id${i}`);
                    if (btn === newProject) {
                        if (this.homeMain.textContent == btn.textContent) return;

                        this.homeMain.textContent = btn.textContent;
                        this.currentProjectId = btn.dataset.projectId;
                        break;
                    }
                }
            });
        });
    }

    cancelSubmit() {
        this.buttonCount = 0;
        document.querySelector(".big-project").innerHTML = "";
    }

    counter() {
        return this.secretArray.shift();
    }

    keyCounter() {
        return this.secretArrayTwo.shift();
    }

    createButtonFromSaved(projectId, projectName) {
        const newProjectButton = document.createElement("button");
        newProjectButton.classList.add("new-project-class");
        newProjectButton.textContent = projectName;
        newProjectButton.dataset.projectId = projectId;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.classList.add("delete-btn");

        const projectsDiv = document.createElement("div");
        projectsDiv.id = "projects-div";
        projectsDiv.append(newProjectButton, deleteBtn);

        const newProjectDiv = document.querySelector("#the-new-project");
        newProjectDiv.appendChild(projectsDiv);

        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            projectsDiv.remove();
            delete this.buttonArrayObject[projectId];
            delete this.projectNames[projectId];
            this.saveLocalStorage();
        });
    }

    saveProjectToLocalStorage(projectName) {
        let projects = JSON.parse(localStorage.getItem("projects")) || [];
        if (!projects.includes(projectName)) {
            projects.push(projectName);
            localStorage.setItem("projects", JSON.stringify(projects));
        }
    }

    saveLocalStorage() {
        const plainButtonArray = {};

        for (const projectId in this.buttonArrayObject) {
            plainButtonArray[projectId] = this.buttonArrayObject[projectId].map(todo => ({
                title: todo.title,
                description: todo.description,
                dueDate: todo.dueDate,
                priority: todo.priority
            }));
        }

        localStorage.setItem("buttonArrayObject", JSON.stringify(plainButtonArray));
        localStorage.setItem("projectNames", JSON.stringify(this.projectNames));
    }


    loadLocalStorage() {
        const savedData = JSON.parse(localStorage.getItem("buttonArrayObject")) || {};
        const savedNames = JSON.parse(localStorage.getItem("projectNames")) || {};
        this.projectNames = savedNames;

        this.buttonArrayObject = {};
        for (const projectId in savedData) {
            this.buttonArrayObject[projectId] = savedData[projectId].map(data => new newTodo(
                data.title,
                data.description,
                data.dueDate,
                data.priority,
                this 
            ));
        }
    }
}

export { ProjectFactory };
