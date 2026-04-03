

// Elements
const eventForm = document.getElementById('eventForm');
const confirmationMessage = document.getElementById('confirmationMessage');
const availableFoodGrid = document.getElementById('availableFoodGrid');
const leftoverFoodGrid = document.getElementById('leftoverFoodGrid');
const sendRequestButton = document.getElementById('sendRequestButton');
const ngoGrid = document.getElementById('ngoGrid');
const searchBar = document.getElementById('searchBar');
const donorStatus = document.getElementById('donorStatus');

// Sample data for available food items (customize as needed)
const availableFoodItems = [
    { id: 1, name: 'Bread', image: 'images/bread.png' },
    { id: 2, name: 'Rice', image: 'images/rice.png' },
    { id: 3, name: 'Dal', image: 'images/dal.png' },
    { id: 4, name: 'Vegetables', image: 'images/vegetables.png' },
    { id: 5, name: 'Fruits', image: 'images/fruits.png' },
    { id: 2, name: 'Sambar', image: 'images/sambar.png' },
    { id: 3, name: 'Chicken', image: 'images/chicken.png' },
    { id: 4, name: 'Yogurt', image: 'images/yogurt.png' },
    { id: 5, name: 'Curry', image: 'images/curry.png' },



];

// Leftover food list stored in memory
let leftoverFoodList = [];

// Sample NGOs data (customize with your own images and details)
const ngos = [
    { id: 1, name: 'Helping Hands', location: 'Hyderabad', image: 'images/ngo1.png',about:" " },
    { id: 2, name: 'Care for All', location: 'Bangalore', image: 'images/ngo2.png' ,about:" "},
    { id: 3, name: 'Food for Life', location: 'Hyderabad', image: 'images/ngo3.png',about:" " },
    { id: 4, name: 'Green Earth NGO', location: 'Mumbai', image: 'images/ngo4.png' ,about:" "},
];

// Initialize available food grid
function renderAvailableFood() {
    availableFoodGrid.innerHTML = '';
    availableFoodItems.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('food-card');

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" />
            <h4>${item.name}</h4>
            <input type="number" min="1" placeholder="Quantity" id="qty-${item.id}" />
            <button data-id="${item.id}">Add</button>
        `;

        availableFoodGrid.appendChild(card);

        // Add event listener for add button
        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
            const qtyInput = card.querySelector('input');
            const qty = parseInt(qtyInput.value);
            if (!qty || qty < 1) {
                alert('Please enter a valid quantity');
                return;
            }
            addToLeftover(item, qty);
            qtyInput.value = ''; // Clear input after adding
        });
    });
}

// Add item to leftover list or update quantity
function addToLeftover(item, quantity) {
    const existing = leftoverFoodList.find(food => food.id === item.id);
    if (existing) {
        existing.quantity += quantity;
    } else {
        leftoverFoodList.push({ ...item, quantity });
    }
    renderLeftoverFood();
}

// Render leftover food grid
function renderLeftoverFood() {
    leftoverFoodGrid.innerHTML = '';
    leftoverFoodList.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('food-card');

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" />
            <h4>${item.name}</h4>
            <p>Quantity: ${item.quantity}</p>
            <button data-id="${item.id}">Remove</button>
        `;

        leftoverFoodGrid.appendChild(card);

        // Remove button functionality
        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
            removeFromLeftover(item.id);
        });
    });
}

// Remove item from leftover list
function removeFromLeftover(id) {
    leftoverFoodList = leftoverFoodList.filter(item => item.id !== id);
    renderLeftoverFood();
}



// Handle event form submission
eventForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('eventName').value.trim();
    const date = document.getElementById('eventDate').value;
    const location = document.getElementById('eventLocation').value.trim();
    const description = document.getElementById('eventDescription').value.trim();

    if (!name || !date || !location || !description) {
        alert('Please fill all event details');
        return;
    }

    // Save event details (for now just confirmation message)
    confirmationMessage.textContent = `Event "${name}" saved successfully!`;

    // Clear form fields
    eventForm.reset();
});




eventForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('eventName').value.trim();
    const date = document.getElementById('eventDate').value;
    const location = document.getElementById('eventLocation').value.trim();
    const description = document.getElementById('eventDescription').value.trim();

    if (!name || !date || !location || !description) {
        alert('Please fill all event details');
        return;
    }

    const formData = new FormData();
    formData.append('eventName', name);
    formData.append('eventDate', date);
    formData.append('eventLocation', location);
    formData.append('eventDescription', description);

    fetch('save_event.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            confirmationMessage.textContent = `Event "${name}" saved successfully!`;
            eventForm.reset();
        } else {
            confirmationMessage.textContent = `Error saving event: ${data.message}`;
        }
    })
    .catch(err => {
        confirmationMessage.textContent = 'An error occurred. Please try again.';
        console.error(err);
    });
});






// Render NGO grid based on filter
function renderNGOs(filterText = '') {
    ngoGrid.innerHTML = '';
    const filteredNGOs = ngos.filter(ngo =>
        ngo.location.toLowerCase().includes(filterText.toLowerCase())
    );

    filteredNGOs.forEach(ngo => {
        const card = document.createElement('div');
        card.classList.add('ngo-card');
        card.innerHTML = `
            <img src="${ngo.image}" alt="${ngo.name}" />
            <h4>${ngo.name}</h4>
            <p>${ngo.location}</p>
            <button data-id="${ngo.id}">Send Request</button>
        `;

        ngoGrid.appendChild(card);

        // Send Request button click handler
        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
            sendRequestToNGO(ngo.id);
        });
    });

    if (filteredNGOs.length === 0) {
        ngoGrid.innerHTML = '<p>No NGOs found matching that location.</p>';
    }
}

// Send leftover food request to NGO

function showNGODetails(name) {
  document.getElementById("ngoName").textContent = name;
  document.getElementById("ngoAbout").textContent = "This is a trusted NGO doing impactful work.";
  document.getElementById("ngoFeedback").textContent = "Positive community feedback and success stories.";
  document.getElementById("ngoContact").textContent = "Email: contact@ngo.org";
  document.getElementById("ngoPopup").style.display = "flex";
}







function closePopup() {
  document.getElementById("ngoPopup").style.display = "none";
}

function sendRequestToNGO(ngoId) {
    if (leftoverFoodList.length === 0) {
        alert('Please add leftover food items before sending a request.');
        return;
    }

    const ngo = ngos.find(n => n.id === ngoId);
    
    // Get existing requests from localStorage or empty array
    let requests = JSON.parse(localStorage.getItem('foodRequests')) || [];

    // Add new request with leftover food and NGO info
    requests.push({
        ngoId: ngo.id,
        ngoName: ngo.name,
        foodItems: leftoverFoodList,
        timestamp: new Date().toISOString()
    });

    // Save back to localStorage
    localStorage.setItem('foodRequests', JSON.stringify(requests));

    donorStatus.textContent = `Request sent to ${ngo.name} with ${leftoverFoodList.length} leftover food item(s). Thank you for donating!`;

    // Clear leftover food list after sending request
    leftoverFoodList = [];
    renderLeftoverFood();
}

// Filter NGOs on search bar input
searchBar.addEventListener('input', () => {
    const filterText = searchBar.value.trim();
    renderNGOs(filterText);
});

// Initialize
renderAvailableFood();
renderLeftoverFood();
renderNGOs();


document.getElementById("save-event-btn").addEventListener("click", () => {
  const eventName = document.getElementById("eventName").value.trim();
  const foodQuantity = document.getElementById("eventDate").value.trim();
  const donorLocation = document.getElementById("eventLocation").value.trim();

  if (!eventName || !foodQuantity || !donorLocation) {
    alert("Please fill in all fields before saving.");
    return;
  }

  const donorDetails = {
    eventName,
    foodQuantity,
    donorLocation,
    timestamp: Date.now(),
  };

  localStorage.setItem("donorDetails", JSON.stringify(donorDetails));

  alert("Donor details saved successfully!");
});





function closePopup() {
  document.getElementById("ngoPopup").style.display = "none";
}







fetch('donor.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventName: eventNameValue,
      eventDate: eventDateValue,
      eventLocation: eventLocationValue,
      eventDescription: eventDescriptionValue
    })
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      // Success logic
    } else {
      // Error logic
    }
  });


