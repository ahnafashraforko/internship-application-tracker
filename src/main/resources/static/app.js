const API_URL = "/api/applications";

const form = document.getElementById("application-form");
const tableBody = document.getElementById("applications-table-body");
const message = document.getElementById("message");
const submitButton = form.querySelector('button[type="submit"]');
const cancelEditButton =
    document.getElementById("cancel-edit-button");

const searchInput = document.getElementById("search-input");
const statusFilter = document.getElementById("status-filter");

const totalCount = document.getElementById("total-count");
const interviewCount = document.getElementById("interview-count");
const offerCount = document.getElementById("offer-count");
const rejectedCount = document.getElementById("rejected-count");

let editingId = null;
let allApplications = [];

async function loadApplications() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load applications.");
        }

        allApplications = await response.json();

        updateDashboard();
        displayApplications();
    } catch (error) {
        message.textContent = error.message;
    }
}

function displayApplications() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;

    const filteredApplications = allApplications.filter(application => {
        const companyName = application.companyName.toLowerCase();
        const positionTitle = application.positionTitle.toLowerCase();

        const matchesSearch =
            companyName.includes(searchText) ||
            positionTitle.includes(searchText);

        const matchesStatus =
            selectedStatus === "ALL" ||
            application.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    tableBody.innerHTML = "";

    if (filteredApplications.length === 0) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td colspan="6">
                No applications found.
            </td>
        `;

        tableBody.appendChild(row);
        return;
    }

    filteredApplications.forEach(application => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${application.companyName}</td>
            <td>${application.positionTitle}</td>
            <td>${application.location || "-"}</td>
            <td>${application.status}</td>
            <td>${application.deadline || "-"}</td>
            <td>
                <button onclick="startEdit(${application.id})">
                    Edit
                </button>

                <button onclick="deleteApplication(${application.id})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function updateDashboard() {
    totalCount.textContent = allApplications.length;

    interviewCount.textContent = allApplications.filter(
        application => application.status === "INTERVIEW"
    ).length;

    offerCount.textContent = allApplications.filter(
        application => application.status === "OFFER"
    ).length;

    rejectedCount.textContent = allApplications.filter(
        application => application.status === "REJECTED"
    ).length;
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const companyName =
        document.getElementById("companyName").value.trim();

    const positionTitle =
        document.getElementById("positionTitle").value.trim();

    if (companyName === "" && positionTitle === "") {
        message.textContent =
            "Company name and position title are required.";
        return;
    }

    if (companyName === "") {
        message.textContent = "Company name is required.";
        return;
    }

    if (positionTitle === "") {
        message.textContent = "Position title is required.";
        return;
    }

    const application = {
        companyName: companyName,
        positionTitle: positionTitle,
        location: document.getElementById("location").value.trim(),
        applicationDate:
            document.getElementById("applicationDate").value || null,
        deadline:
            document.getElementById("deadline").value || null,
        status: document.getElementById("status").value,
        jobLink: document.getElementById("jobLink").value.trim(),
        notes: document.getElementById("notes").value.trim()
    };

    const isEditing = editingId !== null;

    const requestUrl = isEditing
        ? `${API_URL}/${editingId}`
        : API_URL;

    const requestMethod = isEditing
        ? "PUT"
        : "POST";

    try {
        const response = await fetch(requestUrl, {
            method: requestMethod,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(application)
        });

        if (!response.ok) {
            let errorMessage = isEditing
                ? "Could not update application."
                : "Could not add application.";

            try {
                const errorData = await response.json();

                const backendMessages =
                    Object.values(errorData).join(" ");

                if (backendMessages) {
                    errorMessage = backendMessages;
                }
            } catch {
                // Use the default error message.
            }

            throw new Error(errorMessage);
        }

        form.reset();
        editingId = null;
        submitButton.textContent = "Add application";
        cancelEditButton.hidden = true;

        message.textContent = isEditing
            ? "Application updated successfully."
            : "Application added successfully.";

        await loadApplications();
    } catch (error) {
        message.textContent = error.message;
    }
});

async function startEdit(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Could not load application for editing.");
        }

        const application = await response.json();

        editingId = id;

        document.getElementById("companyName").value =
            application.companyName;

        document.getElementById("positionTitle").value =
            application.positionTitle;

        document.getElementById("location").value =
            application.location || "";

        document.getElementById("applicationDate").value =
            application.applicationDate || "";

        document.getElementById("deadline").value =
            application.deadline || "";

        document.getElementById("status").value =
            application.status;

        document.getElementById("jobLink").value =
            application.jobLink || "";

        document.getElementById("notes").value =
            application.notes || "";

        submitButton.textContent = "Update application";
        cancelEditButton.hidden = false;
        message.textContent = "Editing application.";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } catch (error) {
        message.textContent = error.message;
    }
}

cancelEditButton.addEventListener("click", () => {
    editingId = null;
    form.reset();
    submitButton.textContent = "Add application";
    cancelEditButton.hidden = true;
    message.textContent = "Editing cancelled.";
});

async function deleteApplication(id) {
    const confirmed = confirm("Delete this application?");

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete application.");
        }

        if (editingId === id) {
            editingId = null;
            form.reset();
            submitButton.textContent = "Add application";
            cancelEditButton.hidden = true;
        }

        message.textContent = "Application deleted successfully.";

        await loadApplications();
    } catch (error) {
        message.textContent = error.message;
    }
}

searchInput.addEventListener("input", displayApplications);
statusFilter.addEventListener("change", displayApplications);

loadApplications();