const defaultConfig = {
  system_title: "Sistem Kehadiran Pelajar",
  welcome_message: "Selamat datang ke sistem kehadiran",
  primary_color: "#667eea",
  secondary_color: "#764ba2",
  background_color: "#ffffff",
  text_color: "#1e293b",
  success_color: "#10b981"
};

let currentStudentId = null;
let currentView = 'login';
let allAttendanceRecords = [];
let photoBase64 = null;

// Mock data handler since SDKs are not available
const dataHandler = {
  onDataChanged(data) {
    allAttendanceRecords = data;

    if (currentView === 'student' && currentStudentId) {
      updateStudentDashboard();
    } else if (currentView === 'admin') {
      updateAdminDashboard();
    }
  }
};

// Initialize with local storage
function init() {
  // Load existing data from localStorage
  const storedData = localStorage.getItem('attendanceRecords');
  if (storedData) {
    allAttendanceRecords = JSON.parse(storedData);
  }

  // Mock SDK initialization
  console.log("Data SDK initialized");

  // Add event listener for photo capture
  const captureBtn = document.getElementById('capturePhotoBtn');
  if (captureBtn) {
    captureBtn.addEventListener('click', capturePhoto);
  }

  // For demo purposes, we'll use localStorage instead of SDK
  // In a real implementation, you'd initialize the actual SDKs here
}

function switchLoginTab(tab) {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(t => t.classList.remove('active'));

  if (tab === 'student') {
    tabs[0].classList.add('active');
    document.getElementById('studentLogin').classList.remove('hidden');
    document.getElementById('adminLogin').classList.add('hidden');
  } else {
    tabs[1].classList.add('active');
    document.getElementById('studentLogin').classList.add('hidden');
    document.getElementById('adminLogin').classList.remove('hidden');
  }
}

async function handleStudentLogin(event) {
  event.preventDefault();

  const loginBtn = document.getElementById('loginBtn');
  loginBtn.disabled = true;
  loginBtn.textContent = 'Merekod kehadiran...';

  const name = document.getElementById('studentName').value.trim();
  const id = document.getElementById('studentId').value.trim();
  const className = document.getElementById('studentClass').value.trim();
  const lecturerName = document.getElementById('studentLecturer').value.trim();

  if (!photoBase64) {
    alert('Sila ambil gambar bukti kehadiran terlebih dahulu.');
    loginBtn.disabled = false;
    loginBtn.textContent = 'Log Masuk & Rekod Kehadiran';
    return;
  }

  const now = new Date();
  const attendanceRecord = {
    student_id: id,
    student_name: name,
    student_class: className,
    student_lecturer: lecturerName,
    photo_base64: photoBase64,
    login_time: now.toISOString(),
    date: now.toLocaleDateString('ms-MY')
  };

  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Add to records
  allAttendanceRecords.push(attendanceRecord);
  localStorage.setItem('attendanceRecords', JSON.stringify(allAttendanceRecords));

  // Notify data handler
  dataHandler.onDataChanged(allAttendanceRecords);

  currentStudentId = id;
  currentView = 'student';
  showStudentDashboard(name, id);

  // Reset photo after successful login
  photoBase64 = null;
  document.getElementById('photoPreview').classList.add('hidden');
  document.getElementById('capturePhotoBtn').textContent = 'Ambil Gambar';

  loginBtn.disabled = false;
  loginBtn.textContent = 'Log Masuk & Rekod Kehadiran';
}

function handleAdminLogin(event) {
  event.preventDefault();

  const password = document.getElementById('adminPassword').value;

  if (password === 'admin123') {
    currentView = 'admin';
    showAdminDashboard();
  } else {
    const errorMsg = document.createElement('p');
    errorMsg.style.color = '#ef4444';
    errorMsg.style.textAlign = 'center';
    errorMsg.style.marginTop = '12px';
    errorMsg.textContent = 'Kata laluan tidak sah';

    const existingError = document.querySelector('#adminLoginForm + p.error');
    if (existingError) existingError.remove();

    errorMsg.className = 'error';
    document.getElementById('adminLoginForm').after(errorMsg);

    setTimeout(() => errorMsg.remove(), 3000);
  }
}

function showStudentDashboard(name, id) {
  document.getElementById('loginPanel').classList.add('hidden');
  document.getElementById('studentDashboard').classList.remove('hidden');
  document.getElementById('studentWelcome').textContent = `Selamat datang, ${name} (${id})`;
  updateStudentDashboard();
}

function updateStudentDashboard() {
  const studentRecords = allAttendanceRecords.filter(r => r.student_id === currentStudentId);

  if (studentRecords.length > 0) {
    const todayRecords = studentRecords.filter(r => r.date === new Date().toLocaleDateString('ms-MY'));

    if (todayRecords.length > 0) {
      const latestToday = todayRecords[todayRecords.length - 1];
      const loginTime = new Date(latestToday.login_time);
      document.getElementById('loginTime').textContent = loginTime.toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' });
      document.getElementById('todayStatus').textContent = '✓';
    }
  }

  const listContainer = document.getElementById('studentAttendanceList');

  if (studentRecords.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <p>Tiada rekod kehadiran lagi</p>
      </div>
    `;
    return;
  }

  const sortedRecords = [...studentRecords].sort((a, b) => new Date(b.login_time) - new Date(a.login_time));

  listContainer.innerHTML = '<h3 style="color: #334155; margin-bottom: 16px;">Sejarah Kehadiran</h3>';

  sortedRecords.forEach(record => {
    const loginTime = new Date(record.login_time);
    const itemDiv = document.createElement('div');
    itemDiv.className = 'attendance-item';
    itemDiv.innerHTML = `
      <div class="attendance-info">
        <h4>${record.date}</h4>
        <p>Log masuk: ${loginTime.toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' })}</p>
      </div>
      <span class="status-badge status-hadir">Hadir</span>
    `;
    listContainer.appendChild(itemDiv);
  });
}

function showAdminDashboard() {
  document.getElementById('loginPanel').classList.add('hidden');
  document.getElementById('adminDashboard').classList.remove('hidden');
  updateAdminDashboard();
}

function updateAdminDashboard() {
  const uniqueStudents = {};
  const uniqueDates = new Set();

  allAttendanceRecords.forEach(record => {
    if (!uniqueStudents[record.student_id]) {
      uniqueStudents[record.student_id] = {
        id: record.student_id,
        name: record.student_name,
        attendanceDates: new Set()
      };
    }
    uniqueStudents[record.student_id].attendanceDates.add(record.date);
    uniqueDates.add(record.date);
  });

  const totalDays = uniqueDates.size || 1;
  const totalStudents = Object.keys(uniqueStudents).length;

  const statsContainer = document.getElementById('adminStats');
  statsContainer.innerHTML = `
    <div class="stat-card">
      <h3>Jumlah Pelajar</h3>
      <p class="stat-value">${totalStudents}</p>
    </div>
    <div class="stat-card">
      <h3>Jumlah Hari</h3>
      <p class="stat-value">${totalDays}</p>
    </div>
    <div class="stat-card">
      <h3>Jumlah Rekod</h3>
      <p class="stat-value">${allAttendanceRecords.length}</p>
    </div>
  `;

  const tbody = document.getElementById('adminTableBody');

  if (totalStudents === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align: center; padding: 40px; color: #64748b;">
          <div style="font-size: 48px; margin-bottom: 16px;">📊</div>
          Tiada data kehadiran
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = '';

  Object.values(uniqueStudents).forEach(student => {
    const attendanceCount = student.attendanceDates.size;
    const percentage = ((attendanceCount / totalDays) * 100).toFixed(1);

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${attendanceCount} / ${totalDays} hari</td>
      <td>${percentage}%</td>
    `;
    tbody.appendChild(row);
  });
}

function downloadCSV() {
  if (allAttendanceRecords.length === 0) {
    alert('Tiada data untuk dimuat turun');
    return;
  }

  let csv = 'ID Pelajar,Nama,Kelas,Nama Pensyarah,Tarikh,Masa Log Masuk,Gambar Base64\n';

  allAttendanceRecords.forEach(record => {
    const loginTime = new Date(record.login_time);
    const time = loginTime.toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' });
    const photoData = record.photo_base64 ? record.photo_base64.substring(0, 100) + '...' : '';
    csv += `${record.student_id},"${record.student_name}","${record.student_class}","${record.student_lecturer || ''}",${record.date},${time},"${photoData}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `kehadiran_${new Date().toLocaleDateString('ms-MY').replace(/\//g, '-')}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function logout() {
  currentStudentId = null;
  currentView = 'login';

  document.getElementById('studentDashboard').classList.add('hidden');
  document.getElementById('adminDashboard').classList.add('hidden');
  document.getElementById('loginPanel').classList.remove('hidden');

  document.getElementById('studentLoginForm').reset();
  document.getElementById('adminLoginForm').reset();
}

async function capturePhoto() {
  if (photoBase64) {
    // Recapture
    photoBase64 = null;
    document.getElementById('photoPreview').classList.add('hidden');
    document.getElementById('capturePhotoBtn').textContent = 'Ambil Gambar';
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const video = document.createElement('video');
    video.srcObject = stream;
    video.play();

    video.onloadedmetadata = () => {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      photoBase64 = canvas.toDataURL('image/png');

      // Show preview
      const preview = document.getElementById('photoPreview');
      preview.src = photoBase64;
      preview.classList.remove('hidden');
      document.getElementById('capturePhotoBtn').textContent = 'Ambil Gambar Lagi';

      // Stop stream
      stream.getTracks().forEach(track => track.stop());
      video.remove();
    };
  } catch (err) {
    alert('Tidak dapat mengakses kamera: ' + err.message + '. Pastikan anda menjalankan aplikasi melalui pelayan lokal (contoh: python -m http.server).');
  }
}

// Initialize the application
init();
