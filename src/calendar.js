import { format } from 'date-fns'

let prevNextIcon = document.querySelectorAll(".icons span");

let date = new Date();
let monthOfDate = format(date, "M");
let monthOfDateInt = parseInt(monthOfDate);
let currMonth = date.getMonth();
let currYear = date.getFullYear();

const months = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];

function calendarDate() {

    let daysTag = document.querySelector(".days");

    const currentDate = document.querySelector(".current-date");

    currentDate.innerText = `${months[currMonth]} ${currYear}`;


    let firstDayOfMonth = new Date(currYear, currMonth, 1).getDay();
    let lastDateOfMonth = new Date(currYear, currMonth + 1, 0).getDate();
    let lastDayOfMonth = new Date(currYear, currMonth, lastDateOfMonth).getDay();
    let lastDateOfLastMonth = new Date(currYear, currMonth, 0).getDate();
    let liTag = ""; 


    for (let i = firstDayOfMonth; i > 0; i--) {
        liTag += `<li class="inactive">${lastDateOfLastMonth - i + 1}</li>`; 
    }

    for (let i = 1; i <= lastDateOfMonth; i++) {
        let isToday;
        if (
            i === date.getDate() && currMonth === new Date().getMonth() &&
            currYear === new Date().getFullYear()
        ) {
            isToday = "active";
        } 
        else {
            isToday = "";
        }   
        liTag += `<li class="${isToday}">${i}</li>`;

    }

    for (let i = lastDayOfMonth; i < 6; i++) {
        liTag += `<li class="inactive">${i - lastDayOfMonth + 1}</li>`; 
    }

    daysTag.innerHTML = liTag;
}

function iconTouch() {
    prevNextIcon.forEach(icon => {
        icon.addEventListener("click", () => {
            if (icon.id === "prev") {
                currMonth = currMonth - 1
            }
            else {
                currMonth = currMonth  + 1;
            }

            if (currMonth < 0 || currMonth > 11) {
                date = new Date(currYear, currMonth, new Date().getDate());
                currYear = date.getFullYear(); 
                currMonth = date.getMonth(); 
            } 
            else {
                date = new Date(); 
            }
            calendarDate(); 
        })
    });
}

export { calendarDate, iconTouch };