let currentUser = null;
let chart = null;

// --- LOGIN ---
function login() {
  const username = document.getElementById("username").value;
  if (!username) return alert("Enter a username!");

  currentUser = username;
  localStorage.setItem("currentUser", username);

  if (!localStorage.getItem(username)) {
    localStorage.setItem(username, JSON.stringify({ workouts: [], meals: [], progress: [] }));
  }

  loadDashboard();
}

function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("auth").classList.remove("hidden");
}

// --- LOAD DASHBOARD ---
function loadDashboard() {
  document.getElementById("auth").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
  document.getElementById("user").innerText = currentUser;

  loadWorkouts();
  loadMeals();
  loadProgress();
}

// --- WORKOUTS ---
function addWorkout() {
  const workout = document.getElementById("workout").value;
  if (!workout) return;

  let data = JSON.parse(localStorage.getItem(currentUser));
  data.workouts.push(workout);
  localStorage.setItem(currentUser, JSON.stringify(data));

  document.getElementById("workout").value = "";
  loadWorkouts();
}

function loadWorkouts() {
  let data = JSON.parse(localStorage.getItem(currentUser));
  let list = document.getElementById("workoutList");
  list.innerHTML = "";
  data.workouts.forEach(w => {
    let li = document.createElement("li");
    li.innerText = w;
    list.appendChild(li);
  });
}

// --- MEALS ---
function addMeal() {
  const meal = document.getElementById("meal").value;
  if (!meal) return;

  let data = JSON.parse(localStorage.getItem(currentUser));
  data.meals.push(meal);
  localStorage.setItem(currentUser, JSON.stringify(data));

  document.getElementById("meal").value = "";
  loadMeals();
}

function loadMeals() {
  let data = JSON.parse(localStorage.getItem(currentUser));
  let list = document.getElementById("mealList");
  list.innerHTML = "";
  data.meals.forEach(m => {
    let li = document.createElement("li");
    li.innerText = m;
    list.appendChild(li);
  });
}

// --- PROGRESS ---
function addProgress() {
  const weight = document.getElementById("weight").value;
  if (!weight) return;

  let data = JSON.parse(localStorage.getItem(currentUser));
  data.progress.push({ date: new Date().toLocaleDateString(), weight: weight });
  localStorage.setItem(currentUser, JSON.stringify(data));

  document.getElementById("weight").value = "";
  loadProgress();
}

function loadProgress() {
  let data = JSON.parse(localStorage.getItem(currentUser));
  let list = document.getElementById("progressList");
  list.innerHTML = "";

  let labels = [];
  let weights = [];

  data.progress.forEach(p => {
    labels.push(p.date);
    weights.push(p.weight);
    let li = document.createElement("li");
    li.innerText = `${p.date}: ${p.weight} kg`;
    list.appendChild(li);
  });

  renderChart(labels, weights);
}

// --- CHART ---
function renderChart(labels, weights) {
  const ctx = document.getElementById("progressChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Weight (kg)",
        data: weights,
        borderColor: "#27ae60",
        backgroundColor: "rgba(39, 174, 96, 0.2)",
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
      scales: {
        y: { beginAtZero: false }
      }
    }
  });
}

// --- AUTO LOGIN ---
window.onload = () => {
  let savedUser = localStorage.getItem("currentUser");
  if (savedUser) {
    currentUser = savedUser;
    loadDashboard();
  }
};
