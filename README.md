# 🩺 Healthcare Appointment Booking Interface

A responsive and modern React.js web application that allows users to view doctors, filter by specialization, check their availability, and book an appointment — all on the frontend using dummy JSON data.

---

## 🚀 Features

- 🖼️ Beautiful **Homepage Hero Section**
- 🧑‍⚕️ List of doctors with **profile, specialization, and availability**
- 🔍 **Search and Filter** by doctor name or specialization
- 📄 Doctor **profile page** with booking form
- 📅 **Book Appointment** with a simple form (name, email, datetime)
- 🎉 **Success popup modal** after booking
- 🌙 **Dark Mode toggle** using React Context API
- ⏳ **Loading spinner** while fetching data
- ❌ **"No doctors found"** message when no results match
- 📱 Fully **responsive design** for mobile/tablet/desktop

---

## 📸 Screenshots

![Home-page](image.png)

---

## 🧱 Tech Stack

| Technology      | Usage                        |
|----------------|-------------------------------|
| React.js        | Frontend app with routing     |
| JavaScript      | Component logic and state     |
| CSS3            | Custom styling and layout     |
| React Router DOM| Routing between pages         |
| React Context   | Dark mode state management    |

---

## 📁 Folder Structure

/public
├── doctors.json # Mock data
└── images/ # Doctor profile images

/src
├── components/ # Reusable UI components
│ ├── Navbar.js
│ ├── Footer.js
│ ├── DoctorCard.js
│ └── AppointmentForm.js
├── pages/
│ ├── Home.js
│ └── Profile.js
├── context/
│ └── ThemeContext.js # Dark mode toggle
├── App.js
├── App.css
└── index.js


---

## 📦 How to Run the Project

1. **Clone the repo**
```bash
git clone git clone https://github.com/your-username/healthcare-booking.git
cd healthcare-booking

npm install

npm start

http://localhost:3000

⚙️ Challenges Faced

Handling UI states like loading, empty search results

Responsive layout on small screens

Managing multiple UI enhancements together

👨‍💻 Author
Sriram
Final Year – Electrical and Electronics Engineering
📍 Trichy, Tamil Nadu
🛠️ MERN Stack | React.js | Node.js
cd healthcare-booking

npm install

npm start

http://localhost:3000

⚙️ Challenges Faced

Handling UI states like loading, empty search results

Responsive layout on small screens

Managing multiple UI enhancements together

👨‍💻 Author
Sriram
Final Year – Electrical and Electronics Engineering
📍 Trichy, Tamil Nadu
🛠️ MERN Stack | React.js | Node.js
