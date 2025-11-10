import "./styles.css";
import { calendarDate } from "./calendar.js";
import { iconTouch } from "./calendar.js";
import { newTodo } from "./newtodo.js";
import { ProjectFactory } from "./project.js";
import { homeArray} from "./data.js";


function runCalendar() {
    calendarDate();
    iconTouch();
}
runCalendar();

function mainTodoList() {
    const project = new ProjectFactory();
    let currentView = "Home";
    
    // If user wants to create new project
    function projectSelector() {
        const actualData = document.querySelector("#todo-list-input");
        const projectsManip = document.querySelector(".sidebar-two");
        projectsManip.addEventListener("click", (e) => {

            // Save the clicked button target
            const userTarget = e.target;
            const projectCreator = document.querySelector("#creator-button");
            const backToHome = document.querySelector("#back-home-button");

            let mainContainer = document.querySelector("#container");
            if (userTarget == projectCreator) {

                project.makeNewProject();

            }
            else if (userTarget == backToHome) {
                currentView = "Home";
                project.homeMain.textContent = "Home";
                mainContainer.innerHTML = "";
                homeArray.forEach(todo => {
                    todo.makeNewTodo();
                });
            }
            else if (userTarget.classList.contains("new-project-class")) {
                const projectName = userTarget.textContent;
                currentView = projectName;
                project.homeMain.textContent = projectName;
                mainContainer.innerHTML = "";

                const projectId = userTarget.dataset.projectId;
                project.currentProjectId = projectId;

                if (!project.buttonArrayObject[projectId]) {
                    project.buttonArrayObject[projectId] = [];
                }
                // Display this project's todos
                project.buttonArrayObject[projectId].forEach(todo => todo.makeNewTodo());
        
            }
        })
    }

    const form = document.querySelector("#new-form-signup");

    
    form.addEventListener("submit", (event) => {
        event.preventDefault(); 
        const form = document.querySelector("#new-form-signup");

        // create a object from your form
        const formData = new FormData(form);

        // get each field by its name attribute 
        const title = formData.get("title");
        const description = formData.get("description");
        const date = formData.get("date");
        const priority = formData.get("priority");

        const todo1 = new newTodo(title, description, date, priority, project);

        if (currentView === "Home") {
            homeArray.push(todo1); 

            // Save a clean version to localStorage
            const plainHome = homeArray.map(t => ({
                title: t.title,
                description: t.description,
                dueDate: t.dueDate,
                priority: t.priority
            }));
            localStorage.setItem("home", JSON.stringify(plainHome));
        }
        else {
            const projectId = project.currentProjectId;
            if (!project.buttonArrayObject[projectId]) {
                project.buttonArrayObject[projectId] = []
                }
            project.buttonArrayObject[projectId].push(todo1);
            project.saveLocalStorage(); 
            }

        todo1.makeNewTodo();
        
        cleanForm();
        
    });

    function cleanForm() {
        document.querySelector("#title-input").value = "";
        document.querySelector("#task-input").value = "";
        document.querySelector("#date-input").value = "";
        document.querySelector("#priority-input").value = "1";
    }

    const userOutputText = document.querySelector(".user-output")



    function displayUserName () {
        const homeArrayData = JSON.parse(localStorage.getItem("home")) || []; // if nothing saved empty array


        project.loadLocalStorage();
        for (const projectId in project.projectNames) {
            const name = project.projectNames[projectId];
            project.createButtonFromSaved(projectId, name);
        }

        project.setupProjectButtons();

        const mainContainer = document.querySelector("#container");
        mainContainer.innerHTML = "";

        if (homeArrayData.length > 0) {
            homeArrayData.forEach(data => {
            const todo = new newTodo(
                data.title,
                data.description,
                data.dueDate,
                data.priority,
                project 
            );
            todo.makeNewTodo();
            homeArray.push(todo); 
        });
        } 
        else {
            console.log("no data found");
        }
    }

    displayUserName();
    projectSelector();
}

mainTodoList();