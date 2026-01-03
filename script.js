// Selecting our elements
const ring = document.getElementById("ring");
const statusText = document.getElementById("status-text");
const subText = document.getElementById("sub-text");
const panicBtn = document.getElementById("panicBtn");

// Function to simulate a "Threat Detected" state
function triggerThreat() {
  ring.style.borderColor = "#ff3333";
  ring.style.boxShadow = "0 0 30px #ff3333";
  statusText.innerText = "BREACH";
  statusText.style.color = "#ff3333";
  subText.innerText = "DEEPFAKE DETECTED - TAKEDOWN INITIATED";

  // Haptic feedback (if on a real mobile device)
  if (navigator.vibrate) {
    navigator.vibrate([200, 100, 200]);
  }
}

// Function to simulate "Aegis Mode" (The Panic Response)
function activateAegis() {
  ring.style.borderColor = "#33ccff";
  ring.style.boxShadow = "0 0 50px #33ccff";
  statusText.innerText = "AEGIS ACTIVE";
  statusText.style.color = "#33ccff";
  subText.innerText = "GPS ENCRYPTED / COMMS LOCKED";
}

// Event Listeners
// Simulate a threat discovery after 4 seconds
setTimeout(() => {
  triggerThreat();
}, 4000);

// Let the user "fight back" by holding the panic button
panicBtn.addEventListener("mousedown", activateAegis);
panicBtn.addEventListener("touchstart", activateAegis);
