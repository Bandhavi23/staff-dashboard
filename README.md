# Staff Dashboard - Civic Issue Reporting System

A comprehensive React.js application for staff members to manage civic issues like water, road, electricity, and sanitation problems.

## Features

- **Multi-language Support**: English, Telugu, and Hindi
- **Authentication System**: Staff login and signup with detailed profile information
- **Dashboard**: View issued works and completed works
- **Work Management**: Accept assigned tasks and mark them as completed
- **Image Upload**: Upload before/after images for issue resolution
- **Profile Management**: View staff details, experience, and completed work count

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)
- **Git** (optional, for version control)

### Installing Node.js and npm

1. **Download Node.js**: Go to [https://nodejs.org/](https://nodejs.org/)
2. **Download the LTS version** for Windows
3. **Run the installer** and follow the installation wizard
4. **Verify installation**: Open Command Prompt or PowerShell and run:
   ```
   node --version
   npm --version
   ```

## Installation Steps

### Step 1: Navigate to Project Directory
Open Command Prompt or PowerShell and navigate to the project directory:
```bash
cd "c:\Users\chitt\OneDrive\Desktop\staff dashboard\staff-dashboard"
```

### Step 2: Install Dependencies
Install all required packages:
```bash
npm install
```

If you encounter any issues, try:
```bash
npm install --force
```

### Step 3: Install Additional Dependencies (if needed)
The project uses `react-router-dom` for navigation. If it's not installed, run:
```bash
npm install react-router-dom
```

## Running the Application

### Step 1: Start the Development Server
In the project directory, run:
```bash
npm start
```

### Step 2: Open in Browser
The application will automatically open in your default browser at:
```
http://localhost:3000
```

If it doesn't open automatically, manually navigate to the above URL.

## How to Use the Application

### 1. Language Selection
- When you first open the app, select your preferred language (English, Telugu, or Hindi)
- Click on the language button to proceed

### 2. Staff Registration (First Time Users)
- If you're a new staff member, click "Signup"
- Enter the following details:
  - Staff ID (unique identifier)
  - Staff Name
  - Password
  - Confirm Password
- Click "Signup" to create your account

### 3. Staff Login
- Enter your Staff ID and Password
- Fill in additional details:
  - Staff Name
  - Years of Experience
  - Contact Number
  - Department (Water/Road/Electricity/Sanitation)
  - Staff Shift (Morning/Night)
- Click "Login" to access the dashboard

### 4. Dashboard Navigation
- **Issued Works**: View tasks assigned by officers
- **Completed Works**: View your completed tasks
- **Profile**: Click the profile button to view your details

### 5. Managing Work Tasks
- **Accept Work**: Click "Accept Work" on pending tasks
- **Complete Work**: For in-progress tasks, click "Mark as Completed"
- **Upload Images**: When completing work, upload before/after images
- **Add Description**: Provide details about how the issue was resolved

## Project Structure

```
staff-dashboard/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Auth.css
│   │   ├── CompletedWorks.js
│   │   ├── Dashboard.css
│   │   ├── Dashboard.js
│   │   ├── IssuedWorks.js
│   │   ├── LanguageSelector.css
│   │   ├── LanguageSelector.js
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   └── Works.css
│   ├── contexts/
│   │   └── LanguageContext.js
│   ├── App.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Troubleshooting

### Common Issues and Solutions

1. **Port 3000 is already in use**
   ```bash
   npm start -- --port 3001
   ```

2. **Module not found errors**
   ```bash
   npm install
   npm start
   ```

3. **Permission errors on Windows**
   - Run Command Prompt as Administrator
   - Or use PowerShell with execution policy:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

4. **Node.js version issues**
   - Ensure you have Node.js version 14 or higher
   - Update Node.js if needed

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Data Storage
- User data is stored in browser's localStorage
- No external database required for development
- Data persists between browser sessions

## Building for Production

To create a production build:
```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Ensure all dependencies are installed correctly
3. Verify Node.js and npm versions
4. Try clearing browser cache and localStorage

## Technologies Used

- **React.js 19.1.1**: Frontend framework
- **React Router DOM**: Navigation and routing
- **CSS3**: Styling and animations
- **HTML5**: Structure and semantics
- **JavaScript ES6+**: Programming logic
- **LocalStorage**: Data persistence

---

**Note**: This is a development version. For production deployment, additional security measures and backend integration may be required.

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
