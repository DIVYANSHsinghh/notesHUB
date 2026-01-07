import '../styles/globals.css'

export const metadata = {
  title: 'notesHUB - Your Notes Management System',
  description: 'Create, view, edit, and delete your notes',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

