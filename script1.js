// Get logged-in username
const username = localStorage.getItem("username") || "Guest";

// Load booked rooms for this user
let bookedRooms = JSON.parse(localStorage.getItem(`bookedRooms_${username}`)) || [];
let selectedRooms = []; // Rooms selected before confirmation

function showRooms() {
    const floor = document.getElementById("floor").value;
    const roomsDiv = document.getElementById("rooms");
    roomsDiv.innerHTML = "";

    if (!floor) return;

    for (let i = 1; i <= 10; i++) {
        const roomNumber = `${floor}-${i}`;
        const button = document.createElement("button");
        button.textContent = i;

        if (bookedRooms.includes(roomNumber)) {
            button.className = "booked";
            button.disabled = true;
        } else {
            button.className = selectedRooms.includes(roomNumber) ? "selected" : "available";
            button.onclick = () => selectRoom(roomNumber, button);
        }

        roomsDiv.appendChild(button);
    }

    updateSelectedRooms();
}

function selectRoom(roomNumber, button) {
    if (selectedRooms.includes(roomNumber)) {
        // Deselect
        selectedRooms = selectedRooms.filter(r => r !== roomNumber);
        button.className = "available";
    } else {
        // Select
        selectedRooms.push(roomNumber);
        button.className = "selected";
    }
    updateSelectedRooms();
}

function updateSelectedRooms() {
    const list = document.getElementById("selectedRoomsList");
    list.innerHTML = "";

    if (selectedRooms.length === 0) {
        list.innerHTML = "<li>No rooms selected</li>";
        return;
    }

    selectedRooms.forEach(room => {
        const li = document.createElement("li");
        li.textContent = `Room ${room}`;
        list.appendChild(li);
    });
}

function confirmBooking() {
    if (selectedRooms.length === 0) {
        alert("Please select at least one room to book!");
        return;
    }

    // Add selected rooms to booked rooms
    bookedRooms = bookedRooms.concat(selectedRooms);

    // Save in localStorage per user
    localStorage.setItem(`bookedRooms_${username}`, JSON.stringify(bookedRooms));

    selectedRooms = [];
    showRooms();
    alert("Booking Confirmed!");
}

function goBack() {
    window.location.href = "dashboard.html";
}

// Initialize on page load
window.onload = () => {
    bookedRooms = JSON.parse(localStorage.getItem(`bookedRooms_${username}`)) || [];
    showRooms();
};
