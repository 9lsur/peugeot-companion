const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    showToast(`${button.dataset.view} selected`);
  });
});

document.querySelectorAll(".mobile-nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mobile-nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll(".control-button").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
    const action = button.dataset.action;
    const active = button.classList.contains("active");
    showToast(`${action[0].toUpperCase() + action.slice(1)} ${active ? "activated" : "deactivated"}`);
  });
});

const chargingButton = document.querySelector("#chargingButton");
chargingButton.addEventListener("click", () => {
  const stopped = chargingButton.classList.toggle("stopped");
  chargingButton.textContent = stopped ? "Resume charging" : "Stop charging";
  document.querySelector(".plug-status").textContent = stopped ? "Paused" : "Plugged in";
  showToast(stopped ? "Charging paused" : "Charging resumed");
});

document.querySelector(".status-pill").addEventListener("click", () => {
  showToast("Vehicle is connected");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Offline installation remains optional in unsupported environments.
    });
  });
}
