# SmartStudent: JavaScript-Based Student Management System

## Project Overview
SmartStudent is a web-based student management system built with Next.js, React, and PostgreSQL. It provides a secure admin interface for managing student records, including login authentication, CRUD (Create, Read, Update, Delete) operations, and advanced search and filter functionalities. The system supports viewing student statistics, such as total students, marks distribution, and department-wise analytics, and ensures secure access with email and password-based authentication.

### Features
- **Admin Authentication**: Secure login and signup with email and password, with error handling for invalid credentials.
- **CRUD Operations**:
  - Create: Add new student records with validation (name, roll number, department, email, phone, marks).
  - Read: View all students or individual student details by ID.
  - Update: Edit existing student records with validation.
  - Delete: Remove student records securely.
- **Search and Filter**: Search students by name, roll number, or email, and filter by department and marks range.
- **Statistics Dashboard**: Displays total students, highest/lowest/average marks, and department-wise statistics.
- **Responsive UI**: Built with React and Tailwind CSS for a modern, user-friendly interface.
- **Mobile Support**: Uses Expo Router for mobile compatibility.

## Technologies Used
- **Frontend**: Next.js, React, Tailwind CSS, Lucide React (icons)
- **Backend**: Next.js API Routes, PostgreSQL
- **Database**: PostgreSQL with `sql` utility for queries
- **Authentication**: NextAuth.js for session management
- **State Management**: React Query (@tanstack/react-query) for data fetching and caching
- **Mobile Framework**: Expo Router for mobile routing
- **Dependencies**:
  - `@tanstack/react-query`
  - `expo-router`
  - `react-native-gesture-handler`
  - `lucide-react`
  - Custom `useAuth` and `useUser` hooks for authentication
- **Tools**: Node.js, npm, Git, GitHub, PostgreSQL client (e.g., pgAdmin or DBeaver)

## Setup Instructions

### Prerequisites
- **Node.js**: Version 18 or higher
- **PostgreSQL**: Version 13 or higher
- **Git**: For version control
- **IDE**: VS Code or any preferred editor
- **PostgreSQL Client**: pgAdmin, DBeaver, or similar for database management

### Installation
1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd SmartStudent
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Set Up PostgreSQL Database**:
   - Create a PostgreSQL database named `smartstudent`.
   - Run the SQL schema from `database.sql` to create the `students` table:
     ```bash
     psql -U <username> -d smartstudent -f database.sql
     ```
   - Configure database connection in your environment file (`.env.local`):
     ```env
     DATABASE_URL=postgresql://<username>:<password>@localhost:5432/smartstudent
     ```

4. **Configure Authentication**:
   - Set up NextAuth.js by adding credentials provider configuration in `auth.js` (ensure it’s compatible with your auth setup).
   - Add environment variables in `.env.local`:
     ```env
     NEXTAUTH_URL=http://localhost:3000
     NEXTAUTH_SECRET=<your-secret-key>
     ```

5. **Run the Application**:
   - Start the development server:
     ```bash
     npm run dev
     ```
   - Access the application at `http://localhost:3000`.

6. **Mobile Setup (Optional)**:
   - Install Expo CLI:
     ```bash
     npm install -g expo-cli
     ```
   - Run the mobile app:
     ```bash
     npx expo start
     ```
   - Scan the QR code with the Expo Go app or use an emulator.

### Database Schema
The `database.sql` file defines the `students` table with the following structure:
- `id`: Auto-incrementing primary key
- `name`: Student name (VARCHAR, required)
- `roll_no`: Unique roll number (VARCHAR, unique)
- `department`: Department name (VARCHAR, required)
- `email`: Unique email address (VARCHAR, unique)
- `phone`: Phone number (VARCHAR, required)
- `marks`: Student marks (INTEGER, 0-100)
- `created_at`: Timestamp of record creation
- `updated_at`: Timestamp of last update

## Usage
1. **Sign Up/Login**:
   - Navigate to `/account/signup` to create an admin account.
   - Log in at `/account/signin` using your credentials.
2. **Dashboard**:
   - Access the dashboard at `/dashboard` to view student records and statistics.
   - Use the search bar to find students by name, roll number, or email.
   - Apply filters for department and marks range.
3. **Manage Students**:
   - Add a new student using the "Add Student" button.
   - Edit or delete existing students via action buttons in the student list.
4. **View Statistics**:
   - The dashboard displays total students, highest/lowest/average marks, and department-wise stats.
5. **Logout**:
   - Click the "Sign Out" button to log out and return to the sign-in page.

## Project Structure
- `app index.jsx`: Application entry point, redirects to dashboard.
- `app api stud routes.js`: API routes for listing and creating students.
- `app api stud id routes.js`: API routes for individual student CRUD operations (GET, PUT, DELETE).
- `app api stud static routes.js`: API route for fetching student statistics.
- `database.sql`: PostgreSQL schema for the students table.
- `app dashb page.jsx`: Main dashboard UI with student management and statistics.
- `app acc signin page.jsx`: Sign-in page for admin authentication.
- `app acc signup page.jsx`: Sign-up page for creating admin accounts.
- `app acc logout page.jsx`: Logout page for ending sessions.
- `app layout.jsx`: Web layout with React Query provider.
- `app _layout.jsx`: Mobile layout with Expo Router and React Query.
- `app page.jsx`: Authentication redirect page.

## Submission Details
- **Repository**: Push the project to a GitHub repository.
- **Screenshots**: Include screenshots of the dashboard, student list, add/edit modal, and statistics section.
- **SQL File**: Include `database.sql` in the repository.
- **README**: This file (`README.md`) provides project details and setup instructions.
- **Submission**: Share the GitHub repository link with your instructor or upload as per assignment guidelines.

## Troubleshooting
- **Database Connection Issues**: Ensure PostgreSQL is running and the `DATABASE_URL` is correct.
- **Authentication Errors**: Verify `NEXTAUTH_SECRET` and credentials provider setup in `auth.js`.
- **API Errors**: Check console logs for detailed error messages and ensure the database schema is applied.
- **Mobile Issues**: Ensure Expo CLI is installed and the device/emulator is compatible with Expo Go.

## Future Enhancements
- Add role-based access control (e.g., admin vs. viewer roles).
- Implement pagination for large student lists.
- Add export functionality for student data (CSV/PDF).
- Enhance statistics with visual charts using Chart.js.
- Support OAuth providers for authentication.