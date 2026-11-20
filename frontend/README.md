# Velzon Dashboard Clone

A responsive admin dashboard built with **React** and **Django REST Framework**, inspired by the Velzon dashboard design.

This project recreates a modern admin dashboard with dynamic statistics, charts, customer and order information, and a Django-powered backend API.

## Features

- Responsive dashboard layout for desktop and mobile devices.
- Sidebar navigation with mobile toggle and overlay.
- Navbar with search, notifications and profile dropdowns.
- Dashboard statistics:
  - Total Customers
  - Total Orders
  - Total Revenue
  - Monthly Revenue Growth
- Revenue chart showing monthly paid revenue.
- Sales chart showing product sales quantities.
- Recent Orders table displaying the latest five orders.
- Dynamic dashboard data fetched from Django REST APIs.
- Django Admin integration for managing products, customers and orders.
- Changes made to order statuses are reflected in dashboard statistics and charts.

## Tech Stack

### Frontend
- React 19
- Vite
- JavaScript
- CSS
- Recharts
- Lucide React

### Backend
- Python
- Django
- Django REST Framework
- SQLite
- Django Jazzmin

## Project Structure

```text
Velzon Clone/
│
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   ├── dashboard/
│   │   ├── migrations/
│   │   ├── admin.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── manage.py
│   ├── requirements.txt
│   └── db.sqlite3
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    │
    ├── package.json
    └── vite.config.js
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Python 3.12
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/SrishtiSharma89/velzon-dashboard-clone.git
cd velzon-dashboard-clone
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Create an admin account:

```bash
python manage.py createsuperuser
```

Start the Django development server:

```bash
python manage.py runserver
```

The backend will run at:

`http://127.0.0.1:8000/`

Django Admin:

`http://127.0.0.1:8000/admin/`

### 3. Set Up the Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173/`

## API Endpoints

The Django backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats/` | Retrieves dashboard statistics |
| GET | `/api/dashboard/products/` | Retrieves product information |
| GET | `/api/dashboard/customers/` | Retrieves customer information |
| GET | `/api/dashboard/orders/` | Retrieves order information |

## Dashboard Data

The dashboard retrieves its information from the Django backend.

- Statistics are calculated using customer and order records.
- Revenue is calculated from paid orders.
- Revenue charts display monthly totals.
- Sales charts display product quantities from paid orders.
- Recent Orders displays the latest five orders.

## Screenshots

Screenshots of the dashboard can be added here.

## Future Improvements

- Add more dashboard modules.
- Implement additional filtering and search functionality.
- Improve data visualization.
- Add further authentication and permission features.

## Author

**Srishti Sharma**

- GitHub: [SrishtiSharma89](https://github.com/SrishtiSharma89)
- LinkedIn: [Srishti Sharma](https://www.linkedin.com/in/srishti-sharma-a41171306/)

---

*This project is a learning and development project inspired by the Velzon dashboard design.*