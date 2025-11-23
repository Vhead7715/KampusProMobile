# Student Attendance System

A web-based student attendance tracking system built with HTML, CSS, and JavaScript. This system allows students to log their attendance and provides an admin panel for monitoring attendance records.

## Features

### Student Features
- Student login with name and ID
- Automatic attendance recording with timestamp
- View personal attendance history
- Real-time status updates

### Admin Features
- Secure admin login (default password: admin123)
- View overall attendance statistics
- Monitor individual student attendance
- Download attendance data as CSV
- Real-time dashboard updates

## Technologies Used

- HTML5
- CSS3 (with responsive design)
- JavaScript (ES6+)
- Local Storage for data persistence

## Project Structure

```
student-attendance-system/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## How to Use

1. **Student Login:**
   - Click on "Log Masuk Pelajar"
   - Enter your name and student ID
   - Click "Log Masuk & Rekod Kehadiran" to record attendance

2. **Admin Access:**
   - Click on "Panel Admin"
   - Enter password: `admin123`
   - Access the admin dashboard

3. **Viewing Data:**
   - Students can see their attendance history
   - Admins can view all student statistics and download CSV reports

## Data Storage

The system uses browser's Local Storage to persist attendance data. Data is stored locally on the user's device.

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Responsive design works on mobile and desktop

## Security Note

This is a demonstration system. In a production environment, you would want to:
- Use a proper backend database
- Implement secure authentication
- Add data validation and sanitization
- Use HTTPS for data transmission

## Future Enhancements

- Database integration
- User registration system
- Email notifications
- Advanced reporting features
- Mobile app version

## License

This project is open source and available under the MIT License.
