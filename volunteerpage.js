// Sample data structure for donations
let donations = [
    {
        id: 1,
        donorName: 'John Doe',
        foodType: 'Cooked Meals',
        quantity: '20 portions',
        pickupAddress: '123 Main St, City',
        deliveryAddress: '456 Park Ave, City',
        status: 'pending',
        timestamp: '2024-01-20 14:30'
    }
    // More donations will be added here
];

// Sample data for active deliveries
let activeDeliveries = [];

// Sample data for delivery history
let deliveryHistory = [];

// Initialize the dashboard
function initializeDashboard() {
    displayAvailableDonations();
    displayActiveDeliveries();
    displayDeliveryHistory();
}

// Display available donations
function displayAvailableDonations() {
    const donationList = document.getElementById('donationList');
    donationList.innerHTML = '';

    donations.filter(donation => donation.status === 'pending')
        .forEach(donation => {
            const card = createDonationCard(donation);
            donationList.appendChild(card);
        });
}

// Create a donation card element
function createDonationCard(donation) {
    const card = document.createElement('div');
    card.className = 'donation-card';
    card.innerHTML = `
        <h3>Food Donation #${donation.id}</h3>
        <div class="donation-details">
            <p><strong>Donor:</strong> ${donation.donorName}</p>
            <p><strong>Food Type:</strong> ${donation.foodType}</p>
            <p><strong>Quantity:</strong> ${donation.quantity}</p>
            <p><strong>Pickup:</strong> ${donation.pickupAddress}</p>
            <p><strong>Delivery:</strong> ${donation.deliveryAddress}</p>
            <p><strong>Posted:</strong> ${donation.timestamp}</p>
        </div>
        <div class="action-buttons">
            <button class="btn btn-accept" onclick="acceptDelivery(${donation.id})">Accept Delivery</button>
            <button class="btn btn-details" onclick="viewDetails(${donation.id})">View Details</button>
        </div>
    `;
    return card;
}

// Accept a delivery
function acceptDelivery(donationId) {
    const donation = donations.find(d => d.id === donationId);
    if (donation) {
        donation.status = 'in-progress';
        activeDeliveries.push(donation);
        donations = donations.filter(d => d.id !== donationId);
        
        // Update the dashboard
        displayAvailableDonations();
        displayActiveDeliveries();
    }
}

// Display active deliveries
function displayActiveDeliveries() {
    const activeDeliveriesContainer = document.getElementById('activeDeliveries');
    activeDeliveriesContainer.innerHTML = '';

    activeDeliveries.forEach(delivery => {
        const card = document.createElement('div');
        card.className = 'donation-card';
        card.innerHTML = `
            <h3>Active Delivery #${delivery.id}</h3>
            <div class="donation-details">
                <p><strong>Status:</strong> <span class="status-badge status-in-progress">In Progress</span></p>
                <p><strong>Pickup:</strong> ${delivery.pickupAddress}</p>
                <p><strong>Delivery:</strong> ${delivery.deliveryAddress}</p>
            </div>
            <div class="action-buttons">
                <button class="btn btn-accept" onclick="completeDelivery(${delivery.id})">Mark as Completed</button>
            </div>
        `;
        activeDeliveriesContainer.appendChild(card);
    });
}

// Complete a delivery
function completeDelivery(deliveryId) {
    const delivery = activeDeliveries.find(d => d.id === deliveryId);
    if (delivery) {
        delivery.status = 'completed';
        delivery.completedDate = new Date().toISOString();
        deliveryHistory.push(delivery);
        activeDeliveries = activeDeliveries.filter(d => d.id !== deliveryId);

        // Update the dashboard
        displayActiveDeliveries();
        displayDeliveryHistory();
    }
}

// Display delivery history
function displayDeliveryHistory() {
    const historyContainer = document.getElementById('deliveryHistory');
    historyContainer.innerHTML = '';

    deliveryHistory.forEach(delivery => {
        const card = document.createElement('div');
        card.className = 'donation-card';
        card.innerHTML = `
            <h3>Delivery #${delivery.id}</h3>
            <div class="donation-details">
                <p><strong>Status:</strong> <span class="status-badge status-completed">Completed</span></p>
                <p><strong>Completed:</strong> ${new Date(delivery.completedDate).toLocaleString()}</p>
                <p><strong>Donor:</strong> ${delivery.donorName}</p>
                <p><strong>Food Type:</strong> ${delivery.foodType}</p>
            </div>
        `;
        historyContainer.appendChild(card);
    });
}

// View detailed information about a donation
function viewDetails(donationId) {
    const donation = donations.find(d => d.id === donationId);
    if (donation) {
        // Implement detailed view functionality
        alert(`Detailed view for donation #${donationId} will be implemented here`);
    }
}

// Initialize the dashboard when the page loads
window.onload = initializeDashboard;