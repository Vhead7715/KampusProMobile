# TODO: Add Lecturer Name and Photo Capture to Student Login

## Previous Tasks (Class Name Addition)
- [x] Add "Nama Kelas" input field to the student login form in index.html
- [x] Update handleStudentLogin function in script.js to capture and store the class name in the attendance record
- [x] Update CSV export to include class name

## New Tasks (Lecturer Name and Photo)
- [x] Add "Nama Pensyarah" input field to the student login form in index.html (after Nama Kelas)
- [x] Add photo capture section (button to take photo, preview image) to the student login form in index.html (after Nama Pensyarah)
- [x] Update script.js: Add capturePhoto function to access camera, capture snapshot as base64, show preview
- [x] Update script.js: Add event listener for capture button, global variable for photoBase64, reset on logout
- [x] Update script.js: In handleStudentLogin, capture lecturer name, require photoBase64, add to attendanceRecord
- [x] Update script.js: In downloadCSV, add columns for Nama Pensyarah and Gambar Base64 (truncate base64 for CSV readability)
- [x] Test: Run local server (e.g., python -m http.server), access via localhost, test full login flow, verify record in localStorage, check CSV includes all fields including base64 photo
