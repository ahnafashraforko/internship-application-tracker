# Internship Application Tracker

A full-stack web application for tracking internship and job applications.

The application allows users to save application details, update progress, search and filter applications, and monitor important statistics such as interviews, offers, and rejections.


## Screenshot

![Internship Application Tracker](internship-tracker.png)

## Features

- Add internship and job applications
- View all saved applications
- Edit existing applications
- Delete applications
- Track application status
- Search by company or position
- Filter by application status
- Dashboard showing:
  - Total applications
  - Interviews
  - Offers
  - Rejections
- Application date and deadline selection
- Frontend and backend validation
- Clear validation error messages
- Persistent H2 database storage
- Responsive user interface
- Hover, click, and transition effects
- Automated controller tests

## Technologies Used

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Jakarta Validation
- H2 Database
- Maven

### Frontend

- HTML
- CSS
- JavaScript

### Testing and Version Control

- JUnit
- MockMvc
- Mockito
- Git
- GitHub

## Application Statuses

The tracker supports the following statuses:

- Planning to apply
- Applied
- Online assessment
- Interview
- Offer
- Rejected
- Withdrawn

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/{id}` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/{id}` | Update an application |
| DELETE | `/api/applications/{id}` | Delete an application |

## Running the Project Locally

### Requirements

Make sure the following are installed:

- Java 21 or later
- Git

### Steps

Clone the repository:

```bash
git clone https://github.com/ahnafashraforko/internship-application-tracker.git