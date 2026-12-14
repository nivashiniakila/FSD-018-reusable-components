
// Get HTML elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const serviceList = document.getElementById("serviceList");
const loadingState = document.getElementById("loadingState");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const alertContainer = document.getElementById("alertContainer");
const feedbackForm = document.getElementById("feedbackForm");
const formFeedback = document.getElementById("formFeedback");

let services = [];

// Reusable alert component
function showAlert(message, type = "info") {
  const alert = document.createElement("div");
  alert.className = `alert alert-${type}`;
  alert.textContent = message;

  alertContainer.replaceChildren(alert);
}

// Reusable loading component
function setLoading(isLoading) {
  loadingState.hidden = !isLoading;
  serviceList.hidden = isLoading;
}

// Reusable empty state
function showEmptyState(isEmpty) {
  emptyState.hidden = !isEmpty;
}

// Reusable element creator
function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

// Reusable service card component
function createServiceCard(service) {
  const card = createElement("article", "service-card");

  const title = createElement("h3", "", service.name);
  const category = createElement(
    "p", "", `Category: ${service.category}`
  );
  const description = createElement(
    "p", "", service.description
  );
  const price = createElement(
    "p", "", `Price: ₹${service.price}`
  );
  const rating = createElement(
    "p", "", `Rating: ⭐ ${service.rating}`
  );

  card.append(title, category, description, price, rating);

  return card;
}

// Load category options
function loadCategories() {
  const categories = [
    ...new Set(services.map(service => service.category))
  ].sort();

  categories.forEach(category => {
    const option = createElement("option", "", category);
    option.value = category;
    categoryFilter.appendChild(option);
  });
}

// Filter and sort services
function getFilteredServices() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortValue = sortSelect.value;

  let filtered = services.filter(service => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchText) ||
      service.description.toLowerCase().includes(searchText) ||
      service.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  switch (sortValue) {
    case "name-asc":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "name-desc":
      filtered.sort((a, b) => b.name.localeCompare(a.name));
      break;

    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;

    case "rating-desc":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
  }

  return filtered;
}

// Render service cards
function renderServices() {
  const filteredServices = getFilteredServices();

  serviceList.replaceChildren();

  filteredServices.forEach(service => {
    const card = createServiceCard(service);
    serviceList.appendChild(card);
  });

  resultCount.textContent =
    `Showing ${filteredServices.length} of ${services.length} services`;

  showEmptyState(filteredServices.length === 0);
}

// Reset all filters
function clearFilters() {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortSelect.value = "name-asc";

  renderServices();
  showAlert("All filters cleared successfully!", "info");
}

// Load JSON data
async function loadServices() {
  setLoading(true);

  try {
    const response = await fetch("data/services.json");

    if (!response.ok) {
      throw new Error("Unable to load service data.");
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid service data.");
    }

    services = data;

    loadCategories();
    renderServices();

    showAlert("Services loaded successfully!", "success");

  } catch (error) {
    console.error(error);
    showAlert(error.message, "error");
  } finally {
    setLoading(false);
  }
}

// Form feedback handling
feedbackForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("userName").value.trim();
  const message = document.getElementById("userMessage").value.trim();

  if (!name || !message) {
    formFeedback.replaceChildren(
      createElement("p", "alert alert-error", "Please fill in all fields.")
    );
    return;
  }

  const feedback = createElement(
    "p",
    "alert alert-success",
    `Thank you, ${name}! Your feedback was received.`
  );

  formFeedback.replaceChildren(feedback);
  feedbackForm.reset();
});

// Event listeners
searchInput.addEventListener("input", renderServices);
categoryFilter.addEventListener("change", renderServices);
sortSelect.addEventListener("change", renderServices);

document.getElementById("clearFilters")
  .addEventListener("click", clearFilters);

document.getElementById("emptyClearFilters")
  .addEventListener("click", clearFilters);

// Start application
loadServices();
