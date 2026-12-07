# Laminate Inventory Management System – AI Agent

An AI-powered web application that automates physical stock data extraction and inventory reconciliation using image processing and Generative AI.

## 🚀 Project Overview

Traditionally, physical stock counting in the Laminate AC Room involves workers manually counting laminate sheets and recording the details on paper. Office staff then read these handwritten records and manually enter the information into Excel.

This process consumes time and can lead to data-entry errors.

This project aims to automate the process by converting images of handwritten stock records into structured JSON data using Generative AI.

## 🎯 Key Features

- **AI-Based Image Processing:** Extracts stock information from uploaded stock-sheet images.
- **Handwritten Data Extraction:** Uses an AI model to interpret handwritten stock records.
- **JSON Data Generation:** Converts extracted information into structured JSON format.
- **Inventory Management:** Stores extracted stock records in a MySQL database.
- **Stock Reconciliation:** Helps compare physical stock records with inventory data.
- **Web-Based Interface:** Provides a user-friendly interface for managing stock information.

## 🛠️ Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap

### Backend
- Node.js
- Express.js
- REST APIs
- Multer

### Database
- MySQL

### Generative AI
- Groq API
- Vision-capable AI model
- Structured JSON output

## 📂 Project Structure

```text
lam_project/
│
├── Backend/
│   ├── routes/
│   ├── controllers/
│   ├── uploads/
│   ├── db.js
│   ├── app.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

*Note: The folder structure above is illustrative. Adjust it to match your actual project.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/dippatra123/laminate_inventory_project_Ai_ajent.git
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=8075
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=your_database
JWT_SECRET=your_secret
GROQ_API_KEY=your_groq_api_key
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a frontend `.env` file if your application requires environment variables.

### 4. Run the Application

Start the backend:

```bash
cd Backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Use the local URL displayed by your frontend development server.

## 🔐 Environment Variables

For security reasons, actual `.env` files are not included in this repository.

Create your own `.env` files using the required environment variable names.

Never publish API keys, database passwords or JWT secrets on GitHub.

## 🔄 Application Workflow

1. Upload a physical stock-sheet image.
2. Backend receives the uploaded image.
3. Image is processed using a vision-capable AI model through Groq.
4. AI extracts the visible stock records.
5. Extracted information is returned in structured JSON format.
6. Data is reviewed and stored in MySQL.
7. Stock information can be used for inventory reconciliation.

## 📌 Project Objective

The primary objective is to reduce manual data entry, improve stock-record accuracy, save operational time and introduce AI-based automation into the physical inventory management process.

## 👨‍💻 Developer

**Debasis Patra**

Full Stack Developer

**Technologies:** React.js | Node.js | Express.js | MySQL | Generative AI

---

*Developed as an AI-driven inventory automation project.*
