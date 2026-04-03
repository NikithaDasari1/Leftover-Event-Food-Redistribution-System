// Sample volunteers data

function displayDonationRequests() {
  const request = JSON.parse(localStorage.getItem("donationRequestForReceiver"));

  const container = document.getElementById("donationRequests");
  container.innerHTML = "";

  if (request) {
    const card = document.createElement("div");
    card.className = "request-card";

    const ngoName = document.createElement("h3");
    ngoName.textContent = `From NGO: ${request.ngoName}`;

    const foodTitle = document.createElement("p");
    foodTitle.textContent = "Donated Items:";

    const ul = document.createElement("ul");
    request.foodList.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - ${item.quantity}`;
      ul.appendChild(li);
    });

    card.appendChild(ngoName);
    card.appendChild(foodTitle);
    card.appendChild(ul);

    container.appendChild(card);
  } else {
    container.innerHTML = " ";
  }
}

displayDonationRequests();

const volunteers = [
  { id: 1, name: "Alice", location: "Hyderabad", img: "vol1.jpg" },
  { id: 2, name: "Bob", location: "Hanamakonda", img: "vol2.jpg" },
  { id: 3, name: "Charlie", location: "Banglore", img: "vol3.jpg" },
  { id: 4, name: "Diana", location: "Hyderabad", img: "vol4.jpg" },
];

const volunteerSearchBar = document.getElementById('volunteerSearchBar');
const volunteerList = document.getElementById('volunteerList');
const sendRequestBtn = document.getElementById('sendRequestToVolunteers');

let filteredVolunteers = [];
// Retrieve donor data stored from donor page
let donorData = JSON.parse(localStorage.getItem('donorData')) || null;

function displayVolunteers(volunteersToShow) {
  volunteerList.innerHTML = '';
  volunteersToShow.forEach(vol => {
    const card = document.createElement('div');
    card.classList.add('volunteer-card');
    card.innerHTML = `
      <img src="images/${vol.img}" alt="${vol.name}" />
      <h3>${vol.name}</h3>
      <p>${vol.location}</p>
    `;
    card.addEventListener('click', () => {
      alert(`Volunteer Details:\nName: ${vol.name}\nLocation: ${vol.location}`);
    });
    volunteerList.appendChild(card);
  });
  sendRequestBtn.disabled = volunteersToShow.length === 0;
}

volunteerSearchBar.addEventListener('input', () => {
  const query = volunteerSearchBar.value.trim().toLowerCase();
  if (!query) {
    volunteerList.innerHTML = '';
    sendRequestBtn.disabled = true;
    return;
  }
  filteredVolunteers = volunteers.filter(v => v.location.toLowerCase().includes(query));
  displayVolunteers(filteredVolunteers);
});



  


const acceptSection = document.getElementById('acceptSection');
const acceptRequestBtn = document.getElementById('acceptRequestBtn');
const sendToVolunteerBtn = document.getElementById('sendToVolunteerBtn');
const receiverLocationInput = document.getElementById('receiverLocation');
const statusMsg = document.getElementById('statusMsg');
const donorRequestDetails = document.getElementById('donationRequests'); // or your existing container for donor info

function loadDonorRequest() {
  const donorRequest = localStorage.getItem('donorRequest');
  if (donorRequest) {
    const request = JSON.parse(donorRequest);
    donorRequestDetails.innerHTML = `
      <p><strong>Donor Name:</strong> ${request.donorName}</p>
      <p><strong>Food Details:</strong> ${request.foodDetails}</p>
      <p><strong>Status:</strong> ${request.status}</p>
    `;
    acceptSection.style.display = request.status === 'sentToReceiver' ? 'block' : 'none';
  } else {
    donorRequestDetails.textContent = '';
    acceptSection.style.display = 'none';
  }
}

acceptRequestBtn.addEventListener('click', () => {
  let donorRequest = JSON.parse(localStorage.getItem('donorRequest'));
  donorRequest.status = 'acceptedByReceiver';
  localStorage.setItem('donorRequest', JSON.stringify(donorRequest));
  localStorage.setItem('receiverAccepted', 'true');
  statusMsg.textContent = 'You accepted the donor request. Now send request to volunteer.';
  loadDonorRequest();
});

sendToVolunteerBtn.addEventListener('click', () => {
  const location = receiverLocationInput.value.trim();
  if (!location) return alert('Please enter your location.');

  const donorRequest = JSON.parse(localStorage.getItem('donorRequest'));
  const volunteerRequest = {
    donorName: donorRequest.donorName,
    foodDetails: donorRequest.foodDetails,
    receiverLocation: location,
    status: 'sentToVolunteer'
  };
  localStorage.setItem('volunteerRequest', JSON.stringify(volunteerRequest));
  localStorage.removeItem('volunteerAccepted');
  statusMsg.textContent = 'Request sent to volunteer. Waiting for acceptance...';
});

// Polling for volunteer acceptance
setInterval(() => {
  if(localStorage.getItem('volunteerAccepted') === 'true') {
    statusMsg.textContent = 'Volunteer accepted the request and is on the way!';
  }
}, 2000);

loadDonorRequest();


// Poll notifications every few seconds
setInterval(() => {
  // Check if volunteer accepted the request
  const volunteerAccepted = JSON.parse(localStorage.getItem('volunteerRequest'));
  if (volunteerAccepted && volunteerAccepted.status === 'acceptedByVolunteer') {
    alert(`Volunteer is on the way to your location: ${volunteerAccepted.receiverLocation}!`);
    // Remove to prevent multiple alerts
    localStorage.removeItem('volunteerRequest');
  }

  // Check if delivery is completed
  const deliveryCompleted = JSON.parse(localStorage.getItem('deliveryCompletedNotification'));
  if (deliveryCompleted) {
    alert(`Delivery completed at your location: ${deliveryCompleted.receiverLocation}!`);
    localStorage.removeItem('deliveryCompletedNotification');
  }
}, 3000);


// Function to load and show incoming requests
function displayRequests() {
    const requestsContainer = document.getElementById('requestsContainer'); // container div in your receiver page
    const requests = JSON.parse(localStorage.getItem('foodRequests')) || [];

    if (requests.length === 0) {
        requestsContainer.innerHTML = '<p>No donation requests yet.</p>';
        return;
    }

    requestsContainer.innerHTML = ''; // clear old content

    requests.forEach((req, index) => {
        const div = document.createElement('div');
        div.classList.add('request-card');
        div.innerHTML = `
            <h3>Request for NGO: ${req.ngoName}</h3>
            <p><small>Sent on: ${new Date(req.timestamp).toLocaleString()}</small></p>
            <ul>
                ${req.foodItems.map(item => `<li>${item.name} - Quantity: ${item.quantity}</li>`).join('')}
            </ul>
            <button data-index="${index}">Accept Request</button>
        `;
        requestsContainer.appendChild(div);

        // Add accept request handler
        div.querySelector('button').addEventListener('click', () => {
            acceptRequest(index);
        });
    });
}

// Function to accept a request and remove it from localStorage
function acceptRequest(index) {
    let requests = JSON.parse(localStorage.getItem('foodRequests')) || [];
    const acceptedRequest = requests.splice(index, 1)[0];
    localStorage.setItem('foodRequests', JSON.stringify(requests));
    alert(`You accepted the donation request for ${acceptedRequest.ngoName}. Thank you!`);
    displayRequests(); // refresh the list
}

// Run display on page load
window.addEventListener('DOMContentLoaded', displayRequests);


// document.querySelectorAll(".send-request-button").forEach(button => {
document.querySelectorAll("sendRequestToVolunteers").forEach(button => {
  button.addEventListener("click", () => {
    const donorDetails = JSON.parse(localStorage.getItem("donorDetails"));

    if (!donorDetails) {
      alert("No donor details found. Please save donor info on the Donor Page first.");
      return;
    }

    const preview = document.getElementById("donor-details-preview");
    preview.innerHTML = `
      <p><strong>Event Name:</strong> ${donorDetails.eventName}</p>
      <p><strong>Food Quantity:</strong> ${donorDetails.foodQuantity}</p>
      <p><strong>Location:</strong> ${donorDetails.donorLocation}</p>
    `;

    // Show modal
    document.getElementById("sendRequestModal").classList.remove("hidden");
  });
});

// Close modal
document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("sendRequestModal").classList.add("hidden");
});

// Confirm Send Request
document.getElementById("confirmSendRequest").addEventListener("click", () => {
  const donorDetails = localStorage.getItem("donorDetails");

  if (donorDetails) {
    localStorage.setItem("volunteerRequest", donorDetails);
    alert("Request sent to Volunteer Page!");
    document.getElementById("sendRequestModal").classList.add("hidden");
  }
});


















function displayDonorDetails() {
  const donorDetailsDisplay = document.getElementById('donorDetailsDisplay');
  const donorData = JSON.parse(localStorage.getItem('donorData'));

  if (!donorData) {
    donorDetailsDisplay.innerHTML = "<p>No donor details found.</p>";
    return;
  }

  donorDetailsDisplay.innerHTML = `
    <h2>Donor Details</h2>
    <p><strong>Name:</strong> ${donorData.donorName}</p>
    <p><strong>Food Details:</strong> ${donorData.foodDetails}</p>
    <p><strong>Contact:</strong> ${donorData.contact}</p>
  `;
}

// Call this function when page loads
window.onload = displayDonorDetails;













// receiver.js
window.addEventListener("DOMContentLoaded", () => {
  const donorDetailsContainer = document.getElementById("donorDetailsContainer");

  const donorDetails = JSON.parse(localStorage.getItem("donorDetails"));

  if (donorDetails) {
    donorDetailsContainer.innerHTML = `
      <p><strong>Event Name:</strong> ${donorDetails.eventName}</p>
      <p><strong>Location:</strong> ${donorDetails.location}</p>
      <p><strong>Contact Number:</strong> ${donorDetails.contact}</p>
      <p><strong>Food Items:</strong></p>
      <ul>
        ${donorDetails.foodList.map(item => `
          <li>${item.name} - Quantity: ${item.quantity}</li>
        `).join('')}
      </ul>
    `;
  } else {
    donorDetailsContainer.innerHTML = `<p>No donor details found.</p>`;
  }
});






// document.getElementById("sendVolunteerRequestBtn").addEventListener("click", () => {
//   const location = document.getElementById("eventLocation").value.trim();
//   const contact = document.getElementById("donorContact").value.trim();

//   if (location === "" || contact === "") {
//     alert("Please enter both location and contact number.");
//     return;
//   }

//   const requestData = {
//     location,
//     contact
//   };

//   localStorage.setItem("volunteerRequest", JSON.stringify(requestData));

//   alert("Request sent to volunteer successfully!");
// });



document.getElementById("sendRequestToVolunteers").addEventListener("click", () => {
  const eventLocation = document.getElementById("eventLocation").value;
  const donorContact = document.getElementById("donorContact").value;

  if (eventLocation && donorContact) {
    const requestData = {
      eventLocation,
      donorContact
    };

    localStorage.setItem("volunteerRequest", JSON.stringify(requestData));
    alert("Request sent to Volunteer!");
  } else {
    alert("Please fill in all fields before sending the request.");
  }
});
