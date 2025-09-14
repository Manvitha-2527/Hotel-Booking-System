// For simplicity, using same bookedRooms array as booking page
// In real app, use localStorage or backend to store per user
let bookedRooms = JSON.parse(localStorage.getItem("bookedRooms")) || [];

function displayBookedRooms() {
  const list = document.getElementById("bookedRoomsList");
  list.innerHTML = "";

  if (bookedRooms.length === 0) {
    list.innerHTML = "<li>No rooms booked yet.</li>";
    return;
  }

  bookedRooms.forEach((room, index) => {
    const li = document.createElement("li");
    li.textContent = `Room ${room}`;

    // Optional cancel button
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.style.marginLeft = "10px";
    cancelBtn.onclick = () => cancelBooking(index);

    li.appendChild(cancelBtn);
    list.appendChild(li);
  });
}

function cancelBooking(index) {
  bookedRooms.splice(index, 1);
  localStorage.setItem("bookedRooms", JSON.stringify(bookedRooms));
  displayBookedRooms();
}

function goBack() {
  window.location.href = "dashboard.html";
}

// Display booked rooms on page load
displayBookedRooms();
let bookedRooms = JSON.parse(localStorage.getItem("bookedRooms")) || [];

function displayBookedRooms() {
    const list = document.getElementById("bookedRoomsList");
    list.innerHTML = "";

    if (bookedRooms.length === 0) {
        list.innerHTML = "<li>No rooms booked yet.</li>";
        return;
    }

    bookedRooms.forEach((room, index) => {
        const li = document.createElement("li");
        li.textContent = `Room ${room}`;

        // Optional cancel button
        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        cancelBtn.style.marginLeft = "10px";
        cancelBtn.onclick = () => cancelBooking(index);

        li.appendChild(cancelBtn);
        list.appendChild(li);
    });
}

function cancelBooking(index) {
    bookedRooms.splice(index, 1);
    localStorage.setItem("bookedRooms", JSON.stringify(bookedRooms));
    displayBookedRooms();
}

function goBack() {
    window.location.href = "dashboard.html";
}

displayBookedRooms(); // call on page load
