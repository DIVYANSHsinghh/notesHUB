# 📝 notesHUB

A modern full-stack notes management web application built with Next.js, MongoDB, and Tailwind CSS. Create, view, edit, and delete notes with a beautiful responsive UI featuring animated backgrounds and glitch text effects.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-blue)

## ✨ Features

- ✅ **Create Notes** - Add new notes with title and content
- ✅ **View Notes** - Display all notes in a beautiful grid layout
- ✅ **Edit Notes** - Update existing notes with ease
- ✅ **Delete Notes** - Remove notes with confirmation
- ✅ **Automatic Timestamps** - Track creation time for each note
- ✅ **Animated Video Background** - Full-screen looping video backgrounds with blur effect
- ✅ **Glitch Text Effect** - Eye-catching animated logo with CSS glitch animation
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Glass Morphism UI** - Modern transparent cards with backdrop blur

## 🛠️ Tech Stack

- **Frontend & Backend**: Next.js 14 (App Router)
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS
- **Language**: JavaScript (React)
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
ramyoz/
│
├── frontend/
│   ├── app/
│   │   ├── api/
│   │   │   └── notes/
│   │   │       ├── route.js       // GET, POST endpoints
│   │   │       └── [id]/
│   │   │           └── route.js   // PUT, DELETE endpoints
│   │   ├── page.js                // Main UI component
│   │   └── layout.js              // Root layout
│   │
│   ├── lib/
│   │   └── mongodb.js             // MongoDB connection utility
│   │
│   ├── models/
│   │   └── Note.js                // Note schema/model
│   │
│   ├── styles/
│   │   └── globals.css            // Global styles + animations
│   │
│   ├── tailwind.config.js
│   ├── next.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── backend/                        // Additional backend structure
└── README.md
```

## 🚀 Installation Guide

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier works perfectly)
- npm or yarn package manager

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/notesHUB.git
   cd notesHUB
   ```

2. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env.local` file in the `frontend` directory:
   ```bash
   MONGODB_URI=your_mongodb_connection_string_here
   ```

   **How to get your MongoDB connection string:**
   1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   2. Create a free cluster
   3. Click "Connect" → "Connect your application"
   4. Copy the connection string
   5. Replace `<password>` with your database password
   6. Replace `<dbname>` with `noteshub` (or your preferred database name)

   **Example:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/noteshub?retryWrites=true&w=majority
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Note Schema

Each note contains the following fields:

```javascript
{
  title: String,        // Required, max 200 characters
  content: String,      // Required
  createdAt: Date,      // Automatically set
  updatedAt: Date       // Automatically updated
}
```

## 🌐 Deployment Guide

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Set **Root Directory** to `frontend`
5. Add environment variable:
   - Name: `MONGODB_URI`
   - Value: Your MongoDB connection string
6. Click **Deploy**

---

⭐ If you found this project helpful, please give it a star!

