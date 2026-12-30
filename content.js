let seconds = 0;
let lastActiveTime = Date.now();

const timer = document.createElement("div");

Object.assign(timer.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#ffd2eb",
    color: "#df7dc2",
    padding: "20px 32px",
    borderRadius: "48px",
    fontFamily: "monospace",
    fontSize: "32px",
    zIndex: "2147483647",
    boxShadow: "0 2px 10px #0003",
    pointerEvents: "auto",
    cursor: "grab",
    userSelect: "none",
    touchAction: "none"
});

timer.textContent = "00:00";
document.body.appendChild(timer);

let dragging = false;
let offsetX = 0;
let offsetY = 0;

timer.addEventListener("pointerdown", (event) => {
    dragging = true;

    const rect = timer.getBoundingClientRect();

    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;

    timer.style.cursor = "grabbing";
    timer.setPointerCapture(event.pointerId);
});

timer.addEventListener("pointermove", (event) => {
    if (!dragging) return;

    timer.style.left = Math.max(0, Math.min(
        event.clientX - offsetX,
        window.innerWidth - timer.offsetWidth
    )) + "px";

    timer.style.top = Math.max(0, Math.min(
        event.clientY - offsetY,
        window.innerHeight - timer.offsetHeight
    )) + "px";

    timer.style.right = "auto";
    timer.style.bottom = "auto";
});

function stopDragging() {
    dragging = false;
    timer.style.cursor = "grab";
}

timer.addEventListener("pointerup", stopDragging);
timer.addEventListener("pointercancel", stopDragging);


setInterval(() => {
    if (document.hidden || !document.hasFocus()) {
        return;
    }

    const now = Date.now();

    if (now - lastActiveTime >= 20 * 60 * 1000) {
        seconds = 0;
    }

    lastActiveTime = now;
    seconds++;

    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(remaining).padStart(2, "0");

    timer.style.color =
        minutes >= 10 ? "#fd00ba" :
        minutes >= 5 ? "#7e527e" :
        "#df7dc2";
}, 1000);





