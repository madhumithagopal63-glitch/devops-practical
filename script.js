const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const serviceBody = document.getElementById("service-body");
const filter = document.getElementById("status-filter");
const emptyState = document.getElementById("empty-state");

function renderServices(selectedStatus = "All") {

  serviceBody.innerHTML = "";

  const filtered =
    selectedStatus === "All"
      ? services
      : services.filter(service => service.status === selectedStatus);

  if (filtered.length === 0) {
    emptyState.textContent = "No services match this status.";
    return;
  }

  emptyState.textContent = "";

  filtered.forEach(service => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${service.name}</td>
      <td>
        <span class="badge ${service.status.toLowerCase()}">
          ${service.status}
        </span>
      </td>
      <td>${service.update}</td>
    `;

    serviceBody.appendChild(row);
  });
}

renderServices();

filter.addEventListener("change", e => {
  renderServices(e.target.value);
});

const form = document.getElementById("incident-form");

form.addEventListener("submit", function (e) {

  e.preventDefault();

  const service = document.getElementById("service").value;
  const summary = document.getElementById("summary").value.trim();

  const serviceError = document.getElementById("service-error");
  const summaryError = document.getElementById("summary-error");
  const message = document.getElementById("message");

  serviceError.textContent = "";
  summaryError.textContent = "";
  message.textContent = "";

  let valid = true;

  if (!service) {
    serviceError.textContent = "Please select a service.";
    valid = false;
  }

  if (summary.length < 10 || summary.length > 120) {
    summaryError.textContent =
      "Incident summary must be between 10 and 120 characters.";
    valid = false;
  }

  if (!valid) return;

  message.textContent =
    `Demo report accepted for ${service}`;
});