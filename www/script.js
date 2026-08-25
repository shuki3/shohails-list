const input = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");
const allFilter = document.getElementById("allFilter");
const activeFilter = document.getElementById("activeFilter");
const completedFilter = document.getElementById("completedFilter");
const searchInput = document.getElementById("searchInput");
const themeButton = document.getElementById("themeButton");
const profileButton = document.getElementById("profileButton");
const profilePage = document.getElementById("profilePage");
const closeProfile = document.getElementById("closeProfile");
const profileName = document.getElementById("profileName");
const profileMovie = document.getElementById("profileMovie");
const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const completionMessage =document.getElementById("completionMessage");
const reminderModal = document.getElementById("reminderModal");
const reminderTaskName = document.getElementById("reminderTaskName");
const reminderDate = document.getElementById("reminderDate");
const reminderTime = document.getElementById("reminderTime");
const cancelReminder = document.getElementById("cancelReminder");
const saveReminder = document.getElementById("saveReminder");
const deleteReminder = document.getElementById("deleteReminder");

let selectedTask = null;

let totalXP = Number(localStorage.getItem("totalXP")) || 0;
let missions = Number(localStorage.getItem("missions")) || 0;

let level = Math.floor(totalXP / 100) + 1;
let xp = totalXP % 100;

const xpAmount = document.getElementById("xpAmount");
const xpFill = document.getElementById("xpFill");
const userLevel = document.getElementById("userLevel");
const missionCount = document.getElementById("missionCount");

let currentFilter = "all";

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false,
    reminderId: null,
    reminderTime: null
    });

    input.value = "";

    saveTasks();
    displayTasks();
}

function updateFilterButtons() {

    allFilter.classList.remove("active");
    activeFilter.classList.remove("active");
    completedFilter.classList.remove("active");

    if (currentFilter === "all") {
        allFilter.classList.add("active");
    }

    if (currentFilter === "active") {
        activeFilter.classList.add("active");
    }

    if (currentFilter === "completed") {
        completedFilter.classList.add("active");
    }
}

function updateDashboard() {

    xpAmount.textContent = xp + " XP";

    userLevel.textContent =
        String(level).padStart(2, "0");

    missionCount.textContent = missions;

    xpFill.style.width = xp + "%";
}

function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<li class="empty-message">No tasks yet 🎉</li>';
    }

    const searchText = searchInput.value.toLowerCase();

    tasks.forEach(function(task, index) {

    if (currentFilter === "active" && task.completed) {
        return;
    }

    if (currentFilter === "completed" && !task.completed) {
        return;
    }

    if (!task.text.toLowerCase().includes(searchText)) {
    return;
    }

        const li = document.createElement("li");

        li.classList.add("task-item");

        li.innerHTML = `
    <span class="${task.completed ? "completed" : ""}">
        ${task.text}
    </span>

    <div class="task-actions">

        <button class="reminder" title="Set reminder">
            ⏰
        </button>

        <button class="delete">
            Delete
        </button>

    </div>

    ${
        task.reminderTime
            ? `
                <small class="task-reminder-time">
                    ⏰ ${new Date(task.reminderTime).toLocaleString([], {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit"
                    })}
                </small>
              `
            : ""
    }
`;

        const taskTextElement = li.querySelector("span");
        const reminderButton = li.querySelector(".reminder");

reminderButton.addEventListener("click", function(event) {

    event.stopPropagation();

    selectedTask = task;

    reminderTaskName.textContent = task.text;

    if (task.reminderTime) {

    document.querySelector(
        ".reminder-modal-content h2"
    ).textContent = "Edit Reminder";

    saveReminder.textContent = "Update Reminder";

    deleteReminder.style.display = "block";

} else {

    document.querySelector(
        ".reminder-modal-content h2"
    ).textContent = "Set Reminder";

    saveReminder.textContent = "Set Reminder";

    deleteReminder.style.display = "none";

}

    const now = new Date();

    const dateValue =
        now.toISOString().split("T")[0];

    reminderDate.value =
        task.reminderTime
            ? task.reminderTime.split("T")[0]
            : dateValue;

    reminderTime.value =
        task.reminderTime
            ? new Date(task.reminderTime)
                .toTimeString()
                .slice(0, 5)
            : now.toTimeString()
                .slice(0, 5);

    reminderModal.classList.add("show");

});

        taskTextElement.addEventListener("click", function() {

    task.completed = !task.completed;

    const previousLevel = level;

if (task.completed) {

    totalXP += 25;
    missions++;

} else {

    totalXP -= 25;
    missions--;

    totalXP = Math.max(totalXP, 0);
    missions = Math.max(missions, 0);
}


// Recalculate level and current XP

level = Math.floor(totalXP / 100) + 1;
xp = totalXP % 100;

if (level > previousLevel) {

    const levelUpPopup =
        document.getElementById("levelUpPopup");

    const newLevel =
        document.getElementById("newLevel");

    newLevel.textContent =
        String(level).padStart(2, "0");

    levelUpPopup.classList.add("show");

    setTimeout(function() {
        levelUpPopup.classList.remove("show");
    }, 2000);
}

// Save XP data

localStorage.setItem("totalXP", totalXP);
localStorage.setItem("missions", missions);

    saveTasks();
    displayTasks();
    updateDashboard();
    });

        const deleteButton = li.querySelector(".delete");

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
        });

        taskList.appendChild(li);
    });

    const completedCount = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const activeCount = tasks.length - completedCount;

    let progress = 0;

    if (progress === 100) {
    completionMessage.textContent = "🔥 YOU'RE LOCKED IN";
    completionMessage.classList.add("finished");
} else if (progress > 0) {
    completionMessage.textContent =
        "Keep going. You're doing great. 🔥";
    completionMessage.classList.remove("finished");
} else {
    completionMessage.textContent =
        "Ready when you are. Let's cook. 👨‍🍳";
    completionMessage.classList.remove("finished");
}

if (tasks.length > 0) {
    progress = Math.round(
        (completedCount / tasks.length) * 100
    );
}

progressPercent.textContent = progress + "%";
progressFill.style.width = progress + "%";

    totalTasks.textContent = tasks.length;
    activeTasks.textContent = activeCount;
    completedTasks.textContent = completedCount;

    taskCount.textContent =
        tasks.length + " tasks • " +
        completedCount + " completed";
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    saveTasks();
    displayTasks();
});

addButton.addEventListener("click", addTask);

displayTasks();

allFilter.addEventListener("click", function() {
    currentFilter = "all";

    updateFilterButtons();
    displayTasks();
});

activeFilter.addEventListener("click", function() {
    currentFilter = "active";

    updateFilterButtons();
    displayTasks();
});

completedFilter.addEventListener("click", function() {
    currentFilter = "completed";

    updateFilterButtons();
    displayTasks();
});

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

searchInput.addEventListener("input", function() {
    displayTasks();
});

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }

});

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️ Light Mode";
}

// SPLASH SCREEN

setTimeout(function() {
    const splashScreen = document.getElementById("splashScreen");

    if (splashScreen) {
        splashScreen.classList.add("hide");
    }
}, 1500);

updateFilterButtons();
displayTasks();
updateDashboard();

// FIRST-TIME ONBOARDING

const onboardingScreen =
    document.getElementById("onboardingScreen");

const nameInput =
    document.getElementById("nameInput");

const movieInput =
    document.getElementById("movieInput");

const startAppButton =
    document.getElementById("startAppButton");

const savedName =
    localStorage.getItem("userName");

if (!savedName) {

    setTimeout(function() {

        onboardingScreen.classList.add("show");

    }, 1600);

}

startAppButton.addEventListener("click", function() {

    const name =
        nameInput.value.trim();

    const movie =
        movieInput.value.trim();

    if (name === "" || movie === "") {

        alert("Tell us your name and favourite movie! 😭");

        return;
    }

    localStorage.setItem("userName", name);
    localStorage.setItem("favoriteMovie", movie);

    onboardingScreen.classList.remove("show");

});

cancelReminder.addEventListener("click", function() {

    selectedTask = null;

    reminderModal.classList.remove("show");

});

deleteReminder.addEventListener("click", async function() {

    if (!selectedTask) {
        return;
    }

    if (selectedTask.reminderId) {

        await window.Capacitor.Plugins.LocalNotifications.cancel({
            notifications: [
                {
                    id: selectedTask.reminderId
                }
            ]
        });

    }

    selectedTask.reminderId = null;
    selectedTask.reminderTime = null;

    saveTasks();

    reminderModal.classList.remove("show");

    selectedTask = null;

    displayTasks();

});

saveReminder.addEventListener("click", async function() {

    if (!selectedTask) {
        return;
    }

    if (!reminderDate.value || !reminderTime.value) {
        alert("Please select a date and time.");
        return;
    }

    const reminderDateTime = new Date(
        `${reminderDate.value}T${reminderTime.value}:00`
    );

    if (reminderDateTime <= new Date()) {
        alert("Please choose a future time.");
        return;
    }

    if (selectedTask.reminderId) {

    await window.Capacitor.Plugins.LocalNotifications.cancel({
        notifications: [
            {
                id: selectedTask.reminderId
            }
        ]
    });

}

    const notificationId =
        selectedTask.id % 2147483647;

    await window.Capacitor.Plugins.LocalNotifications.schedule({
        notifications: [
            {
                id: notificationId,

                title: "Shohail's List 🔥",

                body:
                    `⏰ Time to work on: ${selectedTask.text}`,

                schedule: {
                    at: reminderDateTime
                }
            }
        ]
    });

    selectedTask.reminderId = notificationId;

    selectedTask.reminderTime =
        reminderDateTime.toISOString();

    saveTasks();

    reminderModal.classList.remove("show");

    selectedTask = null;

    displayTasks();

});

// PROFILE

profileButton.addEventListener("click", function() {

    const savedName =
        localStorage.getItem("userName") || "—";

    const savedMovie =
        localStorage.getItem("favoriteMovie") || "—";

    profileName.textContent = savedName;

    profileMovie.textContent = savedMovie;

    profilePage.classList.add("show");

});


closeProfile.addEventListener("click", function() {

    profilePage.classList.remove("show");

});