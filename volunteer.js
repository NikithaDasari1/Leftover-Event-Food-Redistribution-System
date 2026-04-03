const volunteerRequestDetails = document.getElementById('volunteerRequestDetails');
const acceptVolunteerBtn = document.getElementById('acceptVolunteerBtn');
const activeDeliveries = document.getElementById('activeDeliveries');
const deliveryHistory = document.getElementById('deliveryHistory');

// Fetch requests and history from localStorage
function getVolunteerRequest() {
  const req = localStorage.getItem('volunteerRequest');
  return req ? JSON.parse(req) : null;
}

function getActiveDeliveries() {
  const active = localStorage.getItem('activeDeliveries');
  return active ? JSON.parse(active) : [];
}

function getDeliveryHistory() {
  const history = localStorage.getItem('deliveryHistory');
  return history ? JSON.parse(history) : [];
}

// Save active deliveries and history
function saveActiveDeliveries(arr) {
  localStorage.setItem('activeDeliveries', JSON.stringify(arr));
}

function saveDeliveryHistory(arr) {
  localStorage.setItem('deliveryHistory', JSON.stringify(arr));
}

// Render current volunteer request with accept button
function renderVolunteerRequest() {
  const request = getVolunteerRequest();
  if (!request) {
    volunteerRequestDetails.textContent = 'No volunteer requests at the moment.';
    acceptVolunteerBtn.style.display = 'none';
    return;
  }
  // Show request details only if status is sentToVolunteer
  if (request.status === 'sentToVolunteer') {
    volunteerRequestDetails.innerHTML = `
      <p><strong>Donor Name:</strong> ${request.donorName}</p>
      <p><strong>Food Details:</strong> ${request.foodDetails}</p>
      <p><strong>Receiver Location:</strong> ${request.receiverLocation}</p>
      <p><strong>Status:</strong> ${request.status}</p>
    `;
    acceptVolunteerBtn.style.display = 'inline-block';
  } else {
    volunteerRequestDetails.textContent = 'No new volunteer requests.';
    acceptVolunteerBtn.style.display = 'none';
  }
}

// Render active deliveries list
function renderActiveDeliveries() {
  const deliveries = getActiveDeliveries();
  activeDeliveries.innerHTML = '';

  if (deliveries.length === 0) {
    activeDeliveries.innerHTML = '<p>No active deliveries.</p>';
    return;
  }

  deliveries.forEach((delivery, index) => {
    const div = document.createElement('div');
    div.classList.add('delivery-item');
    div.innerHTML = `
      <p><strong>Donor:</strong> ${delivery.donorName}</p>
      <p><strong>Food:</strong> ${delivery.foodDetails}</p>
      <p><strong>Receiver Location:</strong> ${delivery.receiverLocation}</p>
      <button data-index="${index}">Mark as Completed</button>
    `;
    activeDeliveries.appendChild(div);
  });

  // Add event listeners to buttons
  activeDeliveries.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-index');
      completeDelivery(parseInt(idx));
    });
  });
}

// Render delivery history list
function renderDeliveryHistory() {
  const history = getDeliveryHistory();
  deliveryHistory.innerHTML = '';

  if (history.length === 0) {
    deliveryHistory.innerHTML = '<p>No deliveries completed yet.</p>';
    return;
  }

  history.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('delivery-item');
    div.innerHTML = `
      <p><strong>Donor:</strong> ${item.donorName}</p>
      <p><strong>Food:</strong> ${item.foodDetails}</p>
      <p><strong>Receiver Location:</strong> ${item.receiverLocation}</p>
      <p><em>Completed on: ${new Date(item.completedAt).toLocaleString()}</em></p>
    `;
    deliveryHistory.appendChild(div);
  });
}

// Mark delivery as completed
function completeDelivery(index) {
  let deliveries = getActiveDeliveries();
  let history = getDeliveryHistory();

  const completedDelivery = deliveries.splice(index, 1)[0];
  completedDelivery.completedAt = Date.now();

  history.push(completedDelivery);

  saveActiveDeliveries(deliveries);
  saveDeliveryHistory(history);

  alert('Delivery marked as completed!');

  renderActiveDeliveries();
  renderDeliveryHistory();

  // Optionally notify donor and receiver by setting flags in localStorage
  localStorage.setItem('deliveryCompletedNotification', JSON.stringify(completedDelivery));
}

// Accept volunteer request button handler
acceptVolunteerBtn.addEventListener('click', () => {
  let request = getVolunteerRequest();
  if (!request) return;

  // Update request status
  request.status = 'acceptedByVolunteer';

  // Save updated request back to localStorage
  localStorage.setItem('volunteerRequest', JSON.stringify(request));

  // Add to active deliveries
  let active = getActiveDeliveries();
  active.push(request);
  saveActiveDeliveries(active);

  // Clear current volunteer request (simulate that it's taken)
  localStorage.removeItem('volunteerRequest');

  alert('Volunteer request accepted. Delivery added to active deliveries.');

  renderVolunteerRequest();
  renderActiveDeliveries();
});


// Initial renders
renderVolunteerRequest();
renderActiveDeliveries();
renderDeliveryHistory();

const request = JSON.parse(localStorage.getItem("volunteerRequest"));
if (request) {
  // Display the data as needed
  console.log("Received Request:", request);
}