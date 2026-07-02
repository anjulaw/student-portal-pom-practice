const showMessage = (id, text, type = 'success') => {
  const message = document.getElementById(id);
  if (!message) return;
  message.textContent = text;
  message.className = `message ${type}`;
  message.hidden = false;
};

const users = {
  'student@example.com': {
    password: 'password123',
    role: 'standard',
    name: 'Maya Fernando',
    dashboard: 'dashboard.html',
  },
  'admin@example.com': {
    password: 'admin123',
    role: 'admin',
    name: 'Avery Admin',
    dashboard: 'admin-dashboard.html',
  },
};

const setCurrentNav = () => {
  const fileName = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const href = link.getAttribute('href');
    if (href === fileName) {
      link.setAttribute('aria-current', 'page');
    }
  });
};

const getBackFallback = () => {
  const fileName = window.location.pathname.split('/').pop() || 'index.html';
  const role = localStorage.getItem('portalRole');

  const fallbackMap = {
    'index.html': 'index.html',
    'register.html': 'index.html',
    'dashboard.html': 'index.html',
    'admin-dashboard.html': 'index.html',
    'admin-courses.html': 'admin-dashboard.html',
    'manage-users.html': 'admin-dashboard.html',
    'courses.html': 'dashboard.html',
    'assignments.html': 'dashboard.html',
    'profile.html': 'dashboard.html',
  };

  if (fileName === 'reports.html' || fileName === 'help.html') {
    return role === 'admin' ? 'admin-dashboard.html' : 'dashboard.html';
  }

  return fallbackMap[fileName] || 'index.html';
};

const hasPracticeSiteReferrer = () => {
  if (!document.referrer) return false;

  try {
    const referrerUrl = new URL(document.referrer);
    return referrerUrl.pathname.includes('/student-portal-pom-practice/');
  } catch {
    return false;
  }
};

const setupBackButton = () => {
  if (document.querySelector('[data-back-button]')) return;

  const container = document.querySelector('main.page, .auth-panel');
  if (!container) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'header-breadcrumb-back-button';
  button.setAttribute('aria-label', 'Go back to previous page');
  button.setAttribute('data-back-button', '');
  button.setAttribute('data-testid', 'header-breadcrumb-back-button');
  button.setAttribute('data-tracking-id', 'HeaderBreadcrumb.Button.back');
  button.innerHTML = `
    <svg focusable="false" aria-hidden="true" viewBox="0 0 24 24" aria-label="A chevron pointing left" class="breadcrumb-back-icon">
      <path fill="currentColor" d="M6.97 10.887a1.135 1.135 0 0 0 0 1.549l6.25 6.563a1.009 1.009 0 0 0 1.475 0 1.135 1.135 0 0 0 0-1.549L9.18 11.66l5.511-5.791a1.135 1.135 0 0 0 0-1.549 1.009 1.009 0 0 0-1.474 0l-6.251 6.564.003.003z"></path>
    </svg>
    <span class="breadcrumb-back-content">
      <p class="breadcrumb-back-label">Back</p>
    </span>
  `;

  button.addEventListener('click', () => {
    if (window.history.length > 1 && hasPracticeSiteReferrer()) {
      window.history.back();
      return;
    }

    window.location.href = getBackFallback();
  });

  container.prepend(button);
};

const setupRoleSession = () => {
  const userName = localStorage.getItem('portalUserName');
  const userRole = localStorage.getItem('portalRole');

  document.querySelectorAll('[data-current-user]').forEach(element => {
    element.textContent = userName || 'Guest user';
  });

  document.querySelectorAll('[data-current-role]').forEach(element => {
    element.textContent = userRole === 'admin' ? 'Admin' : 'Standard';
  });

  document.querySelectorAll('[data-sign-out]').forEach(link => {
    link.addEventListener('click', () => {
      localStorage.removeItem('portalUserName');
      localStorage.removeItem('portalRole');
    });
  });
};

const setupLogin = () => {
  const form = document.querySelector('[data-testid="login-form"]');
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
      showMessage('login-message', 'Email and password are required.', 'error');
      return;
    }

    if (!email.includes('@')) {
      showMessage('login-message', 'Enter a valid email address.', 'error');
      return;
    }

    const user = users[email.toLowerCase()];
    if (!user || user.password !== password) {
      showMessage('login-message', 'Use student@example.com / password123 or admin@example.com / admin123.', 'error');
      return;
    }

    localStorage.setItem('portalUserName', user.name);
    localStorage.setItem('portalRole', user.role);
    showMessage('login-message', `${user.role === 'admin' ? 'Admin' : 'Standard'} login successful. Opening dashboard...`, 'success');
    window.setTimeout(() => {
      window.location.href = user.dashboard;
    }, 350);
  });
};

const setupRegistration = () => {
  const form = document.querySelector('[data-testid="registration-form"]');
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const firstName = document.getElementById('first-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const grade = document.getElementById('grade-level').value;
    const terms = document.getElementById('terms').checked;

    if (!firstName || !email || !password || !grade) {
      showMessage('registration-message', 'Complete all required fields before registering.', 'error');
      return;
    }

    if (password.length < 8) {
      showMessage('registration-message', 'Password must be at least 8 characters.', 'error');
      return;
    }

    if (!terms) {
      showMessage('registration-message', 'You must accept the terms to create an account.', 'error');
      return;
    }

    showMessage('registration-message', `Registration complete for ${firstName}.`, 'success');
    form.reset();
  });
};

const setupCourses = () => {
  const search = document.getElementById('course-search');
  const subject = document.getElementById('subject-filter');
  const level = document.getElementById('level-filter');
  const count = document.getElementById('visible-course-count');
  const cards = Array.from(document.querySelectorAll('[data-testid="course-card"]'));
  if (!cards.length) return;

  const applyFilters = () => {
    const searchTerm = (search?.value || '').toLowerCase();
    const subjectValue = subject?.value || 'all';
    const levelValue = level?.value || 'all';
    let visible = 0;

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const subjectMatch = subjectValue === 'all' || card.dataset.subject === subjectValue;
      const levelMatch = levelValue === 'all' || card.dataset.level === levelValue;
      const searchMatch = !searchTerm || text.includes(searchTerm);
      const shouldShow = subjectMatch && levelMatch && searchMatch;
      card.dataset.hidden = shouldShow ? 'false' : 'true';
      if (shouldShow) visible += 1;
    });

    if (count) count.textContent = `${visible} courses visible`;
  };

  [search, subject, level].forEach(control => {
    control?.addEventListener('input', applyFilters);
    control?.addEventListener('change', applyFilters);
  });

  applyFilters();
};

const setupAdminCourses = () => {
  const form = document.querySelector('[data-testid="admin-course-form"]');
  const tableBody = document.querySelector('[data-testid="admin-course-table-body"]');
  if (!form || !tableBody) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const title = document.getElementById('admin-course-title').value.trim();
    const subject = document.getElementById('admin-course-subject').value;
    const level = document.getElementById('admin-course-level').value;
    const teacher = document.getElementById('admin-course-teacher').value.trim();

    if (!title || !subject || !level || !teacher) {
      showMessage('admin-course-message', 'Complete all course fields before adding a course.', 'error');
      return;
    }

    const row = document.createElement('tr');
    row.setAttribute('data-testid', 'admin-course-row');
    row.innerHTML = `
      <td data-course-title>${title}</td>
      <td>${subject}</td>
      <td>${level}</td>
      <td>${teacher}</td>
      <td><span class="status pending">Draft</span></td>
      <td><button type="button" class="secondary" data-publish-course data-testid="publish-course-button">Publish</button></td>
    `;
    tableBody.prepend(row);
    form.reset();
    showMessage('admin-course-message', `${title} added as a draft course.`, 'success');
  });

  tableBody.addEventListener('click', event => {
    const button = event.target.closest('[data-publish-course]');
    if (!button) return;
    const row = button.closest('tr');
    const status = row.querySelector('.status');
    status.textContent = 'Published';
    status.className = 'status complete';
    showMessage('admin-course-message', `${row.querySelector('[data-course-title]').textContent} published.`, 'success');
  });
};

const setupManageUsers = () => {
  const table = document.querySelector('[data-testid="users-table"]');
  const roleFilter = document.getElementById('user-role-filter');
  const statusFilter = document.getElementById('user-status-filter');
  const search = document.getElementById('user-search');
  const count = document.getElementById('visible-user-count');
  if (!table) return;

  const applyFilters = () => {
    const rows = Array.from(table.querySelectorAll('[data-testid="user-row"]'));
    const searchTerm = search.value.trim().toLowerCase();
    let visible = 0;

    rows.forEach(row => {
      const roleMatch = roleFilter.value === 'all' || row.dataset.role === roleFilter.value;
      const statusMatch = statusFilter.value === 'all' || row.dataset.status === statusFilter.value;
      const searchMatch = !searchTerm || row.textContent.toLowerCase().includes(searchTerm);
      const shouldShow = roleMatch && statusMatch && searchMatch;
      row.dataset.hidden = shouldShow ? 'false' : 'true';
      if (shouldShow) visible += 1;
    });

    count.textContent = `${visible} users visible`;
  };

  roleFilter.addEventListener('change', applyFilters);
  statusFilter.addEventListener('change', applyFilters);
  search.addEventListener('input', applyFilters);

  table.addEventListener('click', event => {
    const button = event.target.closest('[data-toggle-user-status]');
    if (!button) return;

    const row = button.closest('tr');
    const status = row.querySelector('[data-user-status]');
    const isActive = row.dataset.status === 'active';
    row.dataset.status = isActive ? 'suspended' : 'active';
    status.textContent = isActive ? 'Suspended' : 'Active';
    status.className = isActive ? 'status overdue' : 'status complete';
    button.textContent = isActive ? 'Activate' : 'Suspend';
    button.className = isActive ? 'secondary' : 'danger';
    showMessage('user-action-message', `${row.querySelector('[data-user-name]').textContent} is now ${row.dataset.status}.`, 'success');
    applyFilters();
  });

  applyFilters();
};

const setupAssignments = () => {
  const modal = document.getElementById('assignment-modal');
  const title = document.getElementById('modal-assignment-title');
  const subject = document.getElementById('modal-assignment-subject');
  const due = document.getElementById('modal-assignment-due');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const uploadForm = document.querySelector('[data-testid="assignment-upload-form"]');
  const uploadAssignment = document.getElementById('upload-assignment');
  const assignmentFile = document.getElementById('assignment-file');

  document.querySelectorAll('[data-view-assignment]').forEach(button => {
    button.addEventListener('click', () => {
      const row = button.closest('tr');
      title.textContent = row.querySelector('[data-assignment-title]').textContent;
      subject.textContent = row.dataset.subject;
      due.textContent = row.querySelector('[data-due-date]').textContent;
      modal.hidden = false;
    });
  });

  document.querySelectorAll('[data-mark-complete]').forEach(button => {
    button.addEventListener('click', () => {
      const row = button.closest('tr');
      const badge = row.querySelector('[data-status-badge]');
      badge.textContent = 'Complete';
      badge.className = 'status complete';
      showMessage('assignment-message', `${row.querySelector('[data-assignment-title]').textContent} marked complete.`, 'success');
    });
  });

  document.querySelectorAll('[data-download-assignment]').forEach(button => {
    button.addEventListener('click', () => {
      const row = button.closest('tr');
      const assignmentTitle = row.querySelector('[data-assignment-title]').textContent;
      const subjectName = row.dataset.subject;
      const fileSlug = button.dataset.downloadAssignment;
      const briefText = [
        `${assignmentTitle} brief`,
        `Subject: ${subjectName}`,
        `Due date: ${row.querySelector('[data-due-date]').textContent}`,
        '',
        'Use this downloaded file to practice Playwright download assertions.',
      ].join('\n');
      const blob = new Blob([briefText], { type: 'text/plain' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${fileSlug}-brief.txt`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(link.href);
      showMessage('assignment-message', `${assignmentTitle} brief downloaded.`, 'success');
    });
  });

  assignmentFile?.addEventListener('change', () => {
    const selectedFile = assignmentFile.files[0];
    if (!selectedFile) {
      showMessage('selected-file-name', 'No file selected.', 'warning');
      return;
    }

    showMessage('selected-file-name', `Selected file: ${selectedFile.name}`, 'warning');
  });

  uploadForm?.addEventListener('submit', event => {
    event.preventDefault();
    const selectedAssignment = uploadAssignment.value;
    const selectedFile = assignmentFile.files[0];

    if (!selectedAssignment) {
      showMessage('upload-message', 'Choose an assignment before uploading a file.', 'error');
      return;
    }

    if (!selectedFile) {
      showMessage('upload-message', 'Choose a file before submitting.', 'error');
      return;
    }

    showMessage('upload-message', `${selectedFile.name} submitted for ${selectedAssignment}.`, 'success');
    uploadForm.reset();
    showMessage('selected-file-name', 'No file selected.', 'warning');
  });

  closeButtons.forEach(button => {
    button.addEventListener('click', () => {
      modal.hidden = true;
    });
  });
};

const setupReports = () => {
  const subject = document.getElementById('report-subject-filter');
  const status = document.getElementById('report-status-filter');
  const rows = Array.from(document.querySelectorAll('[data-testid="report-row"]'));
  const summary = document.getElementById('report-summary-message');
  if (!rows.length) return;

  const applyFilters = () => {
    const subjectValue = subject.value;
    const statusValue = status.value;
    let visible = 0;

    rows.forEach(row => {
      const subjectMatch = subjectValue === 'all' || row.dataset.subject === subjectValue;
      const statusMatch = statusValue === 'all' || row.dataset.status === statusValue;
      const shouldShow = subjectMatch && statusMatch;
      row.dataset.hidden = shouldShow ? 'false' : 'true';
      if (shouldShow) visible += 1;
    });

    summary.textContent = `${visible} report rows match the selected filters.`;
  };

  subject.addEventListener('change', applyFilters);
  status.addEventListener('change', applyFilters);

  document.querySelectorAll('[data-export-report]').forEach(button => {
    button.addEventListener('click', () => {
      showMessage('report-action-message', `${button.dataset.exportReport.toUpperCase()} export started.`, 'success');
    });
  });

  document.querySelectorAll('[data-toggle-report]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  applyFilters();
};

const setupProfile = () => {
  const form = document.querySelector('[data-testid="profile-form"]');
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const displayName = document.getElementById('display-name').value.trim();
    if (!displayName) {
      showMessage('profile-message', 'Display name is required.', 'error');
      return;
    }
    showMessage('profile-message', 'Profile settings saved.', 'success');
  });
};

const setupHelp = () => {
  document.querySelectorAll('[data-accordion-button]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  document.querySelectorAll('[role="tab"]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[role="tab"]').forEach(item => item.setAttribute('aria-selected', 'false'));
      document.querySelectorAll('[role="tabpanel"]').forEach(panel => panel.hidden = true);
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(tab.getAttribute('aria-controls')).hidden = false;
    });
  });

  const contactForm = document.querySelector('[data-testid="contact-form"]');
  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    showMessage('contact-message', 'Support request submitted.', 'success');
    contactForm.reset();
  });
};

document.addEventListener('DOMContentLoaded', () => {
  setCurrentNav();
  setupBackButton();
  setupRoleSession();
  setupLogin();
  setupRegistration();
  setupCourses();
  setupAdminCourses();
  setupManageUsers();
  setupAssignments();
  setupReports();
  setupProfile();
  setupHelp();
});
