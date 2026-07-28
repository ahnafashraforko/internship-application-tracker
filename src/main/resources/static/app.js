const API_URL = "/api/applications";

const form = document.getElementById("application-form");
const tableBody = document.getElementById("applications-table-body");
const message = document.getElementById("message");
const submitButton = form.querySelector('button[type="submit"]');

let editingId = null;

async function loadApplications() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load applications.");
        }

        const applications = await response.json();

        tableBody.innerHTML = "";

        applications.forEach(application => {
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
    } catch (error) {
        message.textContent = error.message;
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const application = {
        companyName: document.getElementById("companyName").value,
        positionTitle: document.getElementById("positionTitle").value,
        location: document.getElementById("location").value,
        applicationDate:
            document.getElementById("applicationDate").value || null,
        deadline:
            document.getElementById("deadline").value || null,
        status: document.getElementById("status").value,
        jobLink: document.getElementById("jobLink").value,
        notes: document.getElementById("notes").value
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
            throw new Error(
                isEditing
                    ? "Could not update application."
                    : "Could not add application."
            );
        }

        form.reset();
        editingId = null;
        submitButton.textContent = "Add application";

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
        message.textContent = "Editing application.";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } catch (error) {
        message.textContent = error.message;
    }
}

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
        }

        message.textContent = "Application deleted successfully.";

        await loadApplications();
    } catch (error) {
        message.textContent = error.message;
    }
}

loadApplications();