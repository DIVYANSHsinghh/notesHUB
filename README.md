# notesHUB

A full-stack web application for managing notes, built with Next.js and MongoDB.

## Features

- ✅ Create new notes with title and content
- ✅ View all notes in a beautiful grid layout
- ✅ Edit existing notes
- ✅ Delete notes
- ✅ Automatic timestamp tracking
- ✅ Responsive design with Tailwind CSS

## Tech Stack

- **Frontend & Backend**: Next.js 14 (App Router)
- **Database**: MongoDB
- **Styling**: Tailwind CSS
- **Language**: JavaScript

## Project Structure

```
ramyoz/
│
├── frontend/
│   ├── app/
│   │   ├── api/
│   │   │   └── notes/
│   │   │       ├── route.js       // GET, POST
│   │   │       └── [id]/
│   │   │           └── route.js   // PUT, DELETE
│   │   ├── page.js                // UI: Create + View + Edit + Delete notes
│   │   └── layout.js
│   │
│   ├── lib/
│   │   └── mongodb.js             // MongoDB connection
│   │
│   ├── models/
│   │   └── Note.js                // Note schema
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── tailwind.config.js
│   ├── next.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── backend/
│   ├── app/
│   │   └── api/
│   │        └── notes/
│   │             ├── route.js
│   │             └── [id]/
│   │                  └── route.js
│   │
│   ├── lib/
│   │   └── mongodb.js
│   │
│   ├── models/
│   │   └── Note.js
│   │
│   └── package.json
│
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (or local MongoDB instance)

### Step 1: Install Dependencies

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables

Create a `.env.local` file in the `frontend` directory:

```bash
MONGODB_URI=your_mongodb_connection_string_here
```

**To get your MongoDB connection string:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password
6. Replace `<dbname>` with your database name (e.g., `noteshub`)

Example:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/noteshub?retryWrites=true&w=majority
```

### Step 3: Run the Application

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Step 4: Build for Production

To create a production build:

```bash
npm run build
npm start
```

## API Endpoints

The application provides the following API endpoints:

- `GET /api/notes` - Fetch all notes
- `POST /api/notes` - Create a new note
- `PUT /api/notes/[id]` - Update a note
- `DELETE /api/notes/[id]` - Delete a note

## Note Schema

Each note contains:

- `title` (String, required) - Note title (max 200 characters)
- `content` (String, required) - Note content
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Last update timestamp

## License

This project is created for internship submission.

