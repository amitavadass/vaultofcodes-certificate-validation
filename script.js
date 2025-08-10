// script.js
function verifyStudent() {
  const idInput = document.getElementById('identifier');
  const id = idInput.value.trim();
  const resultBox = document.getElementById('result');
  
  if (!id) {
    showToast('⚠️ Please enter a valid Email or ID', 'error');
    return;
  }

  showSpinner(true);
  
  // Simulate API call
  setTimeout(() => {
    const student = {
      name: "John Doe",
      email: "john@example.com",
      mobile: "9876543210",
      domain: "Web Development",
      college: "Dummy University",
      start: "01 June 2024",
      duration: "1 Month",
      photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      assignments: [true, false, true, true, false, true],
      certificate: "#"
    };

    const html = `
      <div class="card">
        <img src="${student.photo}" alt="${student.name}">
        <div class="card-content">
          <h3>${student.name}</h3>
          <p><i class="fas fa-envelope"></i> ${student.email}</p>
          <p><i class="fas fa-phone"></i> ${student.mobile}</p>
          <p><i class="fas fa-code"></i> ${student.domain}</p>
          <p><i class="fas fa-graduation-cap"></i> ${student.college}</p>
          <p><i class="fas fa-calendar-day"></i> ${student.start}</p>
          <p><i class="fas fa-clock"></i> ${student.duration}</p>
          
          <h4>Assignment Status</h4>
          <div class="assignment-status">
            ${student.assignments.map((done, i) => 
              `<span class="${done ? 'status-completed' : 'status-pending'}">
                A${i + 1}: ${done ? '✅' : '❌'}
              </span>`
            ).join('')}
          </div>
          
          <p><strong>Status:</strong> Completed</p>
          <a href="${student.certificate}" target="_blank">
            <i class="fas fa-certificate"></i> View Certificate
          </a>
        </div>
      </div>
    `;

    resultBox.innerHTML = html;
    showSpinner(false);
    showToast('✅ Certificate verified successfully!', 'success');
  }, 1500);
}

function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    ${msg}
  `;
  toast.className = `toast show ${type}`;
  
  setTimeout(() => {
    toast.className = 'toast';
  }, 3500);
}

function showSpinner(show) {
  const spinner = document.querySelector('.spinner');
  spinner.style.display = show ? 'block' : 'none';
  
  if (show) {
    document.getElementById('result').innerHTML = '';
  }
}