// State management
let currentView = "landing";
let authMode = "signin";
let isAuthenticated = false;
let currentDashboard = "patient";
let currentTab = "input";
let currentDoctorTab = "queue";

// Initialize particles
function createParticles() {
  const container = document.getElementById("particlesContainer");
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.width = Math.random() * 4 + 2 + "px";
    particle.style.height = particle.style.width;
    particle.style.animationDuration = Math.random() * 10 + 10 + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";
    container.appendChild(particle);
  }
}

// Navigation functions
function showLanding() {
  document.getElementById("landingPage").style.display = "block";
  document.getElementById("authPage").classList.remove("active");
  document.getElementById("patientDashboard").classList.remove("active");
  document.getElementById("doctorDashboard").classList.remove("active");
  currentView = "landing";
}

function showAuth() {
  document.getElementById("landingPage").style.display = "none";
  document.getElementById("authPage").classList.add("active");
  currentView = "auth";
}

function showDashboard(type) {
  document.getElementById("landingPage").style.display = "none";
  document.getElementById("authPage").classList.remove("active");

  if (type === "patient") {
    document.getElementById("patientDashboard").classList.add("active");
    document.getElementById("doctorDashboard").classList.remove("active");
  } else {
    document.getElementById("doctorDashboard").classList.add("active");
    document.getElementById("patientDashboard").classList.remove("active");
  }
  currentDashboard = type;
}

function switchDashboard(type) {
  const btns = document.querySelectorAll(".dashboard-nav-btn");
  btns.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");
  showDashboard(type);
}

function logout() {
  isAuthenticated = false;
  showLanding();
}

// Auth functions
function switchAuthMode(mode) {
  authMode = mode;
  const signinTab = document.getElementById("signinTab");
  const signupTab = document.getElementById("signupTab");
  const nameField = document.getElementById("nameField");
  const submitBtn = document.getElementById("submitBtn");
  const nameInput = document.getElementById("nameInput");

  if (mode === "signin") {
    signinTab.classList.add("active");
    signupTab.classList.remove("active");
    nameField.classList.add("hidden");
    submitBtn.textContent = "Sign In";
    nameInput.removeAttribute("required");
  } else {
    signupTab.classList.add("active");
    signinTab.classList.remove("active");
    nameField.classList.remove("hidden");
    submitBtn.textContent = "Create Account";
    nameInput.setAttribute("required", "");
  }
}

function togglePassword() {
  const passwordInput = document.getElementById("passwordInput");
  const eyeIcon = document.getElementById("eyeIcon");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeIcon.innerHTML =
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>';
  } else {
    passwordInput.type = "password";
    eyeIcon.innerHTML =
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>';
  }
}

function handleAuth(event) {
  event.preventDefault();
  isAuthenticated = true;
  showDashboard("patient");
}

// Tab switching
function switchTab(tabName) {
  const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach((tab) => tab.classList.remove("active"));
  contents.forEach((content) => content.classList.remove("active"));

  event.target.classList.add("active");
  document.getElementById(tabName + "Tab").classList.add("active");
  currentTab = tabName;
}

function switchDoctorTab(tabName) {
  const tabs = document.querySelectorAll("#doctorDashboard .tab-btn");
  const contents = document.querySelectorAll("#doctorDashboard .tab-content");

  tabs.forEach((tab) => tab.classList.remove("active"));
  contents.forEach((content) => content.classList.remove("active"));

  event.target.classList.add("active");
  document.getElementById(tabName + "Tab").classList.add("active");
  currentDoctorTab = tabName;
}

// Health metrics form submission
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("healthMetricsForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form values
      const glucose = document.getElementById("glucose").value;
      const bpSystolic = document.getElementById("bpSystolic").value;
      const bpDiastolic = document.getElementById("bpDiastolic").value;
      const heartRate = document.getElementById("heartRate").value;
      const oxygen = document.getElementById("oxygen").value;

      // Update results
      document.getElementById("glucoseResult").textContent = glucose + " mg/dL";
      document.getElementById("bpResult").textContent =
        bpSystolic + "/" + bpDiastolic + " mmHg";
      document.getElementById("hrResult").textContent = heartRate + " bpm";
      document.getElementById("o2Result").textContent = oxygen + "%";

      // Determine status
      const glucoseStatus =
        glucose >= 70 && glucose <= 100
          ? "Normal"
          : glucose > 100
            ? "High"
            : "Low";
      const bpStatus =
        bpSystolic <= 120 && bpDiastolic <= 80 ? "Normal" : "Elevated";
      const hrStatus =
        heartRate >= 60 && heartRate <= 100 ? "Normal" : "Abnormal";
      const o2Status = oxygen >= 95 ? "Normal" : "Low";

      // Update status badges
      updateStatus("glucoseStatus", glucoseStatus);
      updateStatus("bpStatus", bpStatus);
      updateStatus("hrStatus", hrStatus);
      updateStatus("o2Status", o2Status);

      // Switch to results tab
      switchTab("results");

      // Update charts
      updateCharts();
    });
  }
});

function updateStatus(elementId, status) {
  const element = document.getElementById(elementId);
  element.textContent = status;
  element.className = "result-status";

  if (status === "Normal") {
    element.classList.add("status-normal");
  } else if (status === "Elevated" || status === "High") {
    element.classList.add("status-warning");
  } else {
    element.classList.add("status-danger");
  }
}

// File upload handling
function handleFileSelect(event) {
  const file = event.target.files[0];
  if (file) {
    document.getElementById("fileName").textContent = "📄 " + file.name;

    // Simulate OCR extraction
    setTimeout(() => {
      document.getElementById("extractedData").classList.remove("hidden");
      document.getElementById("extractedContent").innerHTML = `
                        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                            <div><strong>Patient Name:</strong> John Doe</div>
                            <div><strong>Date:</strong> Feb 15, 2026</div>
                            <div><strong>Glucose:</strong> 92 mg/dL</div>
                            <div><strong>BP:</strong> 118/76 mmHg</div>
                            <div><strong>Cholesterol:</strong> 185 mg/dL</div>
                            <div><strong>HDL:</strong> 55 mg/dL</div>
                        </div>
                        <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(255, 155, 123, 0.2);">
                            <strong>Notes:</strong> All values within normal range. Continue current lifestyle.
                        </div>
                    `;
    }, 1500);
  }
}

function processReport() {
  alert(
    "🧠 AI is processing your report... Results will be displayed in the Results tab!",
  );
  switchTab("results");
}

// Initialize charts
function updateCharts() {
  // Glucose Chart
  const glucoseCtx = document.getElementById("glucoseChart");
  if (glucoseCtx) {
    new Chart(glucoseCtx, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Glucose (mg/dL)",
            data: [92, 88, 95, 90, 93, 89, 91],
            borderColor: "rgba(255, 155, 123, 1)",
            backgroundColor: "rgba(255, 155, 123, 0.1)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: { color: "rgba(255, 255, 255, 0.8)" },
          },
        },
        scales: {
          y: {
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
          x: {
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
        },
      },
    });
  }

  // Heart Rate Chart
  const hrCtx = document.getElementById("heartRateChart");
  if (hrCtx) {
    new Chart(hrCtx, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Heart Rate (bpm)",
            data: [72, 68, 75, 70, 73, 69, 71],
            backgroundColor: "rgba(255, 107, 157, 0.6)",
            borderColor: "rgba(255, 107, 157, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: { color: "rgba(255, 255, 255, 0.8)" },
          },
        },
        scales: {
          y: {
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
          x: {
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
        },
      },
    });
  }

  // History Chart
  const historyCtx = document.getElementById("historyChart");
  if (historyCtx) {
    new Chart(historyCtx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Glucose",
            data: [95, 92, 88, 90, 93, 91],
            borderColor: "rgba(255, 155, 123, 1)",
            tension: 0.4,
          },
          {
            label: "BP Systolic",
            data: [125, 120, 118, 122, 119, 118],
            borderColor: "rgba(255, 107, 157, 1)",
            tension: 0.4,
          },
          {
            label: "Heart Rate",
            data: [75, 72, 70, 73, 71, 72],
            borderColor: "rgba(139, 92, 246, 1)",
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: { color: "rgba(255, 255, 255, 0.8)" },
          },
        },
        scales: {
          y: {
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
          x: {
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
        },
      },
    });
  }

  // Doctor Analytics Chart
  const doctorAnalyticsCtx = document.getElementById("doctorAnalyticsChart");
  if (doctorAnalyticsCtx) {
    new Chart(doctorAnalyticsCtx, {
      type: "line",
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        datasets: [
          {
            label: "Patients Assessed",
            data: [145, 162, 178, 194],
            borderColor: "rgba(255, 155, 123, 1)",
            backgroundColor: "rgba(255, 155, 123, 0.1)",
            yAxisID: "y",
            tension: 0.4,
            fill: true,
          },
          {
            label: "Success Rate (%)",
            data: [89, 91, 93, 94],
            borderColor: "rgba(16, 185, 129, 1)",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            yAxisID: "y1",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: { color: "rgba(255, 255, 255, 0.8)" },
          },
        },
        scales: {
          y: {
            type: "linear",
            position: "left",
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
          y1: {
            type: "linear",
            position: "right",
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { display: false },
          },
          x: {
            ticks: { color: "rgba(255, 255, 255, 0.6)" },
            grid: { color: "rgba(255, 155, 123, 0.1)" },
          },
        },
      },
    });
  }
}

// Initialize
window.addEventListener("DOMContentLoaded", () => {
  createParticles();
  updateCharts();
});
