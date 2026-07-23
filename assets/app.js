const STORAGE_KEY = 'studentPortalApiData';

const seedData = {
  users: [
    {
      id: 'user-student',
      firstName: 'Maya',
      lastName: 'Fernando',
      name: 'Maya Fernando',
      email: 'student@example.com',
      password: 'password123',
      role: 'standard',
      status: 'active',
      gradeLevel: 'grade-8',
      learningStyle: 'visual',
      newsletter: true,
    },
    {
      id: 'user-admin',
      firstName: 'Avery',
      lastName: 'Admin',
      name: 'Avery Admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
      status: 'active',
      gradeLevel: '',
      learningStyle: '',
      newsletter: false,
    },
    {
      id: 'user-noah',
      firstName: 'Noah',
      lastName: 'Lee',
      name: 'Noah Lee',
      email: 'noah.lee@example.com',
      password: 'password123',
      role: 'standard',
      status: 'suspended',
      gradeLevel: 'grade-7',
      learningStyle: 'hands-on',
      newsletter: true,
    },
    {
      id: 'user-sofia',
      firstName: 'Sofia',
      lastName: 'Martin',
      name: 'Sofia Martin',
      email: 'sofia.martin@example.com',
      password: 'password123',
      role: 'standard',
      status: 'active',
      gradeLevel: 'grade-9',
      learningStyle: 'reading',
      newsletter: false,
    },
  ],
  courses: [
    {
      id: 'course-fractions',
      title: 'Mathematics: Fractions',
      subject: 'Mathematics',
      subjectKey: 'maths',
      level: 'Intermediate',
      levelKey: 'intermediate',
      teacher: 'Nalini Silva',
      description: 'Mixed numbers and fraction operations.',
      status: 'published',
      progress: 82,
      featured: true,
    },
    {
      id: 'course-ecosystems',
      title: 'Science: Ecosystems',
      subject: 'Science',
      subjectKey: 'science',
      level: 'Beginner',
      levelKey: 'beginner',
      teacher: 'Sam Carter',
      description: 'Food chains and habitats.',
      status: 'published',
      progress: 64,
      featured: false,
    },
    {
      id: 'course-writing',
      title: 'English: Creative Writing',
      subject: 'English',
      subjectKey: 'english',
      level: 'Advanced',
      levelKey: 'advanced',
      teacher: 'Riley Brown',
      description: 'Drafting, revision, and voice.',
      status: 'published',
      progress: 48,
      featured: false,
    },
    {
      id: 'course-history',
      title: 'History: Ancient Civilizations',
      subject: 'History',
      subjectKey: 'history',
      level: 'Intermediate',
      levelKey: 'intermediate',
      teacher: 'Mina Jay',
      description: 'Source analysis and timelines.',
      status: 'published',
      progress: 71,
      featured: false,
    },
    {
      id: 'course-algebra',
      title: 'Mathematics: Algebra',
      subject: 'Mathematics',
      subjectKey: 'maths',
      level: 'Advanced',
      levelKey: 'advanced',
      teacher: 'Nalini Silva',
      description: 'Equations and word problems.',
      status: 'published',
      progress: 35,
      featured: false,
    },
    {
      id: 'course-energy',
      title: 'Science: Energy Transfer',
      subject: 'Science',
      subjectKey: 'science',
      level: 'Advanced',
      levelKey: 'advanced',
      teacher: 'Sam Carter',
      description: 'Heat, light, and motion.',
      status: 'published',
      progress: 55,
      featured: false,
    },
    {
      id: 'course-motion',
      title: 'Science: Motion',
      subject: 'Science',
      subjectKey: 'science',
      level: 'Beginner',
      levelKey: 'beginner',
      teacher: 'Taylor Green',
      description: 'Forces, movement, and simple machines.',
      status: 'draft',
      progress: 0,
      featured: false,
    },
  ],
  assignments: [
    {
      id: 'assignment-fraction',
      title: 'Fraction worksheet',
      subject: 'Mathematics',
      dueDate: '2026-07-01',
      status: 'pending',
      briefSlug: 'fraction-worksheet',
    },
    {
      id: 'assignment-ecosystem',
      title: 'Ecosystem quiz',
      subject: 'Science',
      dueDate: '2026-07-03',
      status: 'overdue',
      briefSlug: 'ecosystem-quiz',
    },
    {
      id: 'assignment-writing',
      title: 'Creative writing draft',
      subject: 'English',
      dueDate: '2026-07-05',
      status: 'complete',
      briefSlug: 'creative-writing-draft',
    },
    {
      id: 'assignment-history',
      title: 'Civilizations timeline',
      subject: 'History',
      dueDate: '2026-07-08',
      status: 'pending',
      briefSlug: 'civilizations-timeline',
    },
  ],
  reports: [
    {
      id: 'report-maths',
      subject: 'Mathematics',
      subjectKey: 'maths',
      lessons: '8 of 10',
      score: '78%',
      status: 'on-track',
      statusLabel: 'On track',
      detail: 'Mathematics focus area: revise algebra word problems.',
    },
    {
      id: 'report-science',
      subject: 'Science',
      subjectKey: 'science',
      lessons: '7 of 8',
      score: '91%',
      status: 'excellent',
      statusLabel: 'Excellent',
      detail: 'Science focus area: continue extension activities on ecosystems.',
    },
    {
      id: 'report-english',
      subject: 'English',
      subjectKey: 'english',
      lessons: '5 of 9',
      score: '62%',
      status: 'needs-review',
      statusLabel: 'Needs review',
      detail: 'English focus area: submit essay plan before the next writing task.',
    },
    {
      id: 'report-history',
      subject: 'History',
      subjectKey: 'history',
      lessons: '6 of 7',
      score: '84%',
      status: 'on-track',
      statusLabel: 'On track',
      detail: 'History focus area: add more source evidence to timeline notes.',
    },
  ],
  profile: {
    displayName: 'Maya Fernando',
    studentEmail: 'maya.fernando@example.com',
    timezone: 'asia-colombo',
    notification: 'email',
    widgets: ['courses', 'assignments'],
    bio: 'I want to improve my science and writing skills this term.',
  },
  dashboardSummary: {
    activeCourseCount: 4,
    assignmentDueCount: 3,
    averageProgress: '76%',
    alerts: ['Science quiz closes on Friday.', 'English draft feedback is ready.'],
  },
  adminSummary: {
    totalUsers: 128,
    publishedCourseCount: 18,
    openTicketCount: 7,
  },
  supportTickets: [],
  submissions: [],
};

const clone = value => JSON.parse(JSON.stringify(value));

const showMessage = (id, text, type = 'success') => {
  const message = document.getElementById(id);
  if (!message) return;
  message.textContent = text;
  message.className = `message ${type}`;
  message.hidden = false;
};

const normalizeSubjectKey = subject => ({
  Mathematics: 'maths',
  Science: 'science',
  English: 'english',
  History: 'history',
}[subject] || String(subject || '').toLowerCase());

const normalizeLevelKey = level => String(level || '').toLowerCase();

const statusClass = status => {
  if (['active', 'published', 'complete', 'excellent'].includes(status)) return 'complete';
  if (['suspended', 'overdue', 'needs-review'].includes(status)) return 'overdue';
  return 'pending';
};

const statusLabel = value => String(value || '')
  .split('-')
  .map(part => part.charAt(0).toUpperCase() + part.slice(1))
  .join(' ');

const getApiData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const seeded = clone(seedData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  try {
    return { ...clone(seedData), ...JSON.parse(stored) };
  } catch {
    const seeded = clone(seedData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
};

const saveApiData = data => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const nextId = prefix => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const readJsonBody = body => {
  if (!body) return {};
  if (typeof body === 'string') return JSON.parse(body || '{}');
  return body;
};

const apiResponse = data => ({ data, fromMock: true });

const getCurrentSession = () => ({
  userId: localStorage.getItem('portalUserId') || '',
  role: localStorage.getItem('portalRole') || '',
});

const getAuthHeaders = () => {
  const session = getCurrentSession();
  if (!session.userId) return {};

  return {
    Authorization: `Bearer ${session.userId}`,
    'X-Portal-Role': session.role,
  };
};

const getHeaderValue = (headers = {}, name) => {
  if (typeof headers.get === 'function') return headers.get(name);
  const match = Object.entries(headers).find(([key]) => key.toLowerCase() === name.toLowerCase());
  return match?.[1] || '';
};

const requireAdmin = options => {
  const authHeader = getHeaderValue(options.headers, 'Authorization');
  const roleHeader = getHeaderValue(options.headers, 'X-Portal-Role');

  if (!authHeader) throw new Error('Unauthorized.');
  if (roleHeader !== 'admin') throw new Error('Forbidden.');
};

const getVisibleUser = user => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  name: user.name,
  email: user.email,
  role: user.role,
  status: user.status,
  gradeLevel: user.gradeLevel,
  learningStyle: user.learningStyle,
  newsletter: user.newsletter,
});

const filterByQuery = (items, url, handlers) => items.filter(item => (
  Object.entries(handlers).every(([key, matcher]) => {
    const value = url.searchParams.get(key);
    return !value || value === 'all' || matcher(item, value);
  })
));

const handleMockApi = async (path, options = {}) => {
  const method = (options.method || 'GET').toUpperCase();
  const url = new URL(path, 'https://student-portal.local');
  const data = getApiData();
  const segments = url.pathname.split('/').filter(Boolean);
  const body = readJsonBody(options.body);

  if (method === 'POST' && url.pathname === '/api/auth/login') {
    const email = String(body.email || '').toLowerCase();
    const user = data.users.find(item => item.email.toLowerCase() === email && item.password === body.password);
    if (!user || user.status === 'suspended') throw new Error('Enter a valid email and password.');
    return apiResponse({
      user: getVisibleUser(user),
      dashboard: user.role === 'admin' ? 'admin-dashboard.html' : 'dashboard.html',
    });
  }

  if (url.pathname === '/api/users') {
    if (method === 'GET') {
      const users = filterByQuery(data.users, url, {
        role: (user, value) => user.role === value,
        status: (user, value) => user.status === value,
        search: (user, value) => `${user.name} ${user.email}`.toLowerCase().includes(value.toLowerCase()),
      }).map(getVisibleUser);
      return apiResponse({ users });
    }

    if (method === 'POST') {
      const email = String(body.email || '').trim().toLowerCase();
      if (data.users.some(user => user.email.toLowerCase() === email)) {
        throw new Error('A user with this email already exists.');
      }
      const firstName = String(body.firstName || '').trim();
      const lastName = String(body.lastName || '').trim();
      const user = {
        id: nextId('user'),
        firstName,
        lastName,
        name: [firstName, lastName].filter(Boolean).join(' '),
        email,
        password: body.password,
        role: 'standard',
        status: 'active',
        gradeLevel: body.gradeLevel || '',
        learningStyle: body.learningStyle || '',
        newsletter: Boolean(body.newsletter),
      };
      data.users.push(user);
      data.adminSummary.totalUsers += 1;
      saveApiData(data);
      return apiResponse({ user: getVisibleUser(user) });
    }
  }

  if (segments[0] === 'api' && segments[1] === 'users' && segments[2]) {
    const user = data.users.find(item => item.id === segments[2]);
    if (!user) throw new Error('User not found.');

    if (method === 'PATCH' && segments[3] === 'status') {
      user.status = body.status;
      saveApiData(data);
      return apiResponse({ user: getVisibleUser(user) });
    }

    if (method === 'DELETE' && segments.length === 3) {
      data.users = data.users.filter(item => item.id !== user.id);
      data.adminSummary.totalUsers = Math.max(0, data.adminSummary.totalUsers - 1);
      saveApiData(data);
      return apiResponse({ deleted: true, id: user.id });
    }
  }

  if (url.pathname === '/api/courses' && method === 'GET') {
    const courses = filterByQuery(data.courses, url, {
      subject: (course, value) => course.subjectKey === value,
      level: (course, value) => course.levelKey === value,
      search: (course, value) => course.title.toLowerCase().includes(value.toLowerCase()),
    }).filter(course => course.status === 'published');
    return apiResponse({ courses });
  }

  if (url.pathname === '/api/admin/courses') {
    requireAdmin(options);

    if (method === 'GET') {
      const courses = filterByQuery(data.courses, url, {
        subject: (course, value) => course.subjectKey === value,
        level: (course, value) => course.levelKey === value,
        search: (course, value) => course.title.toLowerCase().includes(value.toLowerCase()),
      });
      return apiResponse({ courses });
    }

    if (method === 'POST') {
      const course = {
        id: nextId('course'),
        title: body.title,
        subject: body.subject,
        subjectKey: normalizeSubjectKey(body.subject),
        level: body.level,
        levelKey: normalizeLevelKey(body.level),
        teacher: body.teacher,
        description: body.description || '',
        status: body.status || 'draft',
        progress: Number(body.progress || 0),
        featured: false,
      };
      data.courses.unshift(course);
      saveApiData(data);
      return apiResponse({ course });
    }
  }

  if (segments[0] === 'api' && segments[1] === 'admin' && segments[2] === 'courses' && segments[3]) {
    requireAdmin(options);

    const course = data.courses.find(item => item.id === segments[3]);
    if (!course) throw new Error('Course not found.');

    if (method === 'PUT' && segments.length === 4) {
      Object.assign(course, {
        title: body.title,
        subject: body.subject,
        subjectKey: normalizeSubjectKey(body.subject),
        level: body.level,
        levelKey: normalizeLevelKey(body.level),
        teacher: body.teacher,
        description: body.description || '',
      });
      saveApiData(data);
      return apiResponse({ course });
    }

    if (method === 'PATCH' && ['publish', 'unpublish'].includes(segments[4])) {
      course.status = segments[4] === 'publish' ? 'published' : 'draft';
      saveApiData(data);
      return apiResponse({ course });
    }

    if (method === 'DELETE' && segments.length === 4) {
      data.courses = data.courses.filter(item => item.id !== course.id);
      saveApiData(data);
      return apiResponse({ deleted: true, id: course.id });
    }
  }

  if (segments[0] === 'api' && segments[1] === 'courses' && segments[2]) {
    const course = data.courses.find(item => item.id === segments[2]);
    if (!course) throw new Error('Course not found.');

    if (method === 'PUT' && segments.length === 3) {
      requireAdmin(options);

      Object.assign(course, {
        title: body.title,
        subject: body.subject,
        subjectKey: normalizeSubjectKey(body.subject),
        level: body.level,
        levelKey: normalizeLevelKey(body.level),
        teacher: body.teacher,
        description: body.description || '',
      });
      saveApiData(data);
      return apiResponse({ course });
    }

    if (method === 'PATCH' && ['publish', 'unpublish'].includes(segments[3])) {
      requireAdmin(options);

      course.status = segments[3] === 'publish' ? 'published' : 'draft';
      saveApiData(data);
      return apiResponse({ course });
    }

    if (method === 'DELETE' && segments.length === 3) {
      requireAdmin(options);

      data.courses = data.courses.filter(item => item.id !== course.id);
      saveApiData(data);
      return apiResponse({ deleted: true, id: course.id });
    }
  }

  if (url.pathname === '/api/assignments' && method === 'GET') {
    return apiResponse({ assignments: data.assignments });
  }

  if (segments[0] === 'api' && segments[1] === 'assignments' && segments[2]) {
    const assignment = data.assignments.find(item => item.id === segments[2]);
    if (!assignment) throw new Error('Assignment not found.');

    if (method === 'PATCH' && segments[3] === 'complete') {
      assignment.status = 'complete';
      saveApiData(data);
      return apiResponse({ assignment });
    }

    if (method === 'POST' && segments[3] === 'submissions') {
      data.submissions.push({
        id: nextId('submission'),
        assignmentId: assignment.id,
        fileName: options.body?.get?.('assignmentFile')?.name || 'uploaded-file',
      });
      saveApiData(data);
      return apiResponse({ submitted: true, assignment });
    }

    if (method === 'GET' && segments[3] === 'brief') {
      return apiResponse({
        fileName: `${assignment.briefSlug}-brief.txt`,
        content: [
          `${assignment.title} brief`,
          `Subject: ${assignment.subject}`,
          `Due date: ${assignment.dueDate}`,
          '',
          'Use this downloaded file to practice Playwright download assertions.',
        ].join('\n'),
      });
    }
  }

  if (url.pathname === '/api/reports' && method === 'GET') {
    const reports = filterByQuery(data.reports, url, {
      subject: (report, value) => report.subjectKey === value,
      status: (report, value) => report.status === value,
    });
    return apiResponse({ reports });
  }

  if (url.pathname === '/api/reports/export' && method === 'GET') {
    const format = url.searchParams.get('format') || 'csv';
    return apiResponse({ format, status: 'started', fileName: `learning-report.${format}` });
  }

  if (url.pathname === '/api/profile/me') {
    if (method === 'GET') return apiResponse({ profile: data.profile });
    if (method === 'PUT') {
      data.profile = { ...data.profile, ...body };
      saveApiData(data);
      return apiResponse({ profile: data.profile });
    }
  }

  if (url.pathname === '/api/support/tickets' && method === 'POST') {
    const ticket = { id: nextId('ticket'), ...body, status: 'open' };
    data.supportTickets.push(ticket);
    data.adminSummary.openTicketCount += 1;
    saveApiData(data);
    return apiResponse({ ticket });
  }

  if (url.pathname === '/api/dashboard/summary' && method === 'GET') {
    return apiResponse({ summary: data.dashboardSummary });
  }

  if (url.pathname === '/api/admin/summary' && method === 'GET') {
    const publishedCourseCount = data.courses.filter(course => course.status === 'published').length;
    return apiResponse({
      summary: {
        ...data.adminSummary,
        totalUsers: data.users.length,
        publishedCourseCount,
      },
    });
  }

  throw new Error(`No mock handler for ${method} ${url.pathname}.`);
};

const apiRequest = async (path, options = {}) => {
  const method = (options.method || 'GET').toUpperCase();
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...getAuthHeaders(),
    ...(options.headers || {}),
  };
  const requestOptions = {
    ...options,
    method,
    headers: isFormData ? headers : {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  if (options.body && !isFormData && typeof options.body !== 'string') {
    requestOptions.body = JSON.stringify(options.body);
  }

  try {
    const response = await fetch(path, requestOptions);
    if (response.status === 404) return handleMockApi(path, requestOptions);
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    if (!response.ok) {
      const error = new Error(data?.message || `Request failed with status ${response.status}.`);
      error.isApiError = true;
      throw error;
    }
    return { data, fromMock: false };
  } catch (error) {
    if (error.name === 'SyntaxError') throw error;
    if (error.isApiError) throw error;
    return handleMockApi(path, requestOptions);
  }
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

  const container = document.querySelector('main.page');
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
      localStorage.removeItem('portalUserId');
      localStorage.removeItem('portalUserName');
      localStorage.removeItem('portalRole');
    });
  });
};

const setupLogin = () => {
  const form = document.querySelector('[data-testid="login-form"]');
  if (!form) return;

  form.addEventListener('submit', async event => {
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

    try {
      const { data } = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      localStorage.setItem('portalUserId', data.user.id);
      localStorage.setItem('portalUserName', data.user.name);
      localStorage.setItem('portalRole', data.user.role);
      showMessage('login-message', `${data.user.role === 'admin' ? 'Admin' : 'Standard'} login successful. Opening dashboard...`, 'success');
      window.setTimeout(() => {
        window.location.href = data.dashboard;
      }, 350);
    } catch (error) {
      showMessage('login-message', error.message || 'Enter a valid email and password.', 'error');
    }
  });
};

const setupRegistration = () => {
  const form = document.querySelector('[data-testid="registration-form"]');
  if (!form) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const firstName = document.getElementById('first-name').value.trim();
    const lastName = document.getElementById('last-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const gradeLevel = document.getElementById('grade-level').value;
    const terms = document.getElementById('terms').checked;
    const learningStyle = form.querySelector('input[name="learningStyle"]:checked')?.value || '';
    const newsletter = document.getElementById('newsletter').checked;

    if (!firstName || !email || !password || !gradeLevel) {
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

    try {
      await apiRequest('/api/users', {
        method: 'POST',
        body: { firstName, lastName, email, password, gradeLevel, learningStyle, newsletter },
      });
      showMessage('registration-message', `Registration complete for ${firstName}. Redirecting to sign in...`, 'success');
      form.reset();
      window.setTimeout(() => {
        window.location.href = 'index.html';
      }, 350);
    } catch (error) {
      showMessage('registration-message', error.message || 'Registration failed.', 'error');
    }
  });
};

const renderCourseCard = course => {
  const article = document.createElement('article');
  article.className = `card course-card${course.featured ? ' featured-course' : ''}`;
  article.draggable = true;
  article.dataset.draggableCourse = '';
  article.dataset.testid = 'course-card';
  article.dataset.courseId = course.id;
  article.dataset.subject = course.subjectKey;
  article.dataset.level = course.levelKey;
  article.innerHTML = `
    <h2>${course.title}</h2>
    <p class="muted">Subject: ${course.subject}</p>
    <span class="status ${statusClass(course.levelKey)}">${course.level}</span>
    <div class="progress-track" aria-label="${course.title} progress"><div class="progress-bar" style="width: ${course.progress || 0}%"></div></div>
    <button type="button" data-testid="open-course-button">Open course</button>
  `;
  return article;
};

const addCourseDragHandlers = (cards, dragMessage) => {
  let draggedCard = null;
  let dragMessageTimer = null;

  cards.forEach(card => {
    card.addEventListener('dragstart', event => {
      draggedCard = card;
      card.classList.add('dragging');
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', card.querySelector('h2').textContent);
      }
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      cards.forEach(item => item.classList.remove('drag-over'));
      draggedCard = null;
    });

    card.addEventListener('dragover', event => {
      if (!draggedCard || draggedCard === card) return;
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = 'move';
      }
      card.classList.add('drag-over');
    });

    card.addEventListener('dragleave', () => {
      card.classList.remove('drag-over');
    });

    card.addEventListener('drop', event => {
      event.preventDefault();
      card.classList.remove('drag-over');
      if (!draggedCard || draggedCard === card) return;

      const orderedCards = Array.from(card.parentElement.querySelectorAll('[data-testid="course-card"]'));
      const draggedIndex = orderedCards.indexOf(draggedCard);
      const targetIndex = orderedCards.indexOf(card);
      const draggedTitle = draggedCard.querySelector('h2').textContent;
      const targetTitle = card.querySelector('h2').textContent;

      if (draggedIndex < targetIndex) {
        card.after(draggedCard);
      } else {
        card.before(draggedCard);
      }

      if (dragMessage) {
        dragMessage.textContent = `${draggedTitle} moved next to ${targetTitle}.`;
        dragMessage.hidden = false;
        window.clearTimeout(dragMessageTimer);
        dragMessageTimer = window.setTimeout(() => {
          dragMessage.hidden = true;
        }, 5000);
      }
    });
  });
};

const setupCourses = () => {
  const list = document.querySelector('[data-testid="course-list"]');
  if (!list) return;

  const search = document.getElementById('course-search');
  const subject = document.getElementById('subject-filter');
  const level = document.getElementById('level-filter');
  const count = document.getElementById('visible-course-count');
  const dragMessage = document.getElementById('course-drag-message');

  const loadCourses = async () => {
    const query = new URLSearchParams({
      search: search?.value || '',
      subject: subject?.value || 'all',
      level: level?.value || 'all',
    });
    const { data } = await apiRequest(`/api/courses?${query}`);
    list.innerHTML = '';
    data.courses.forEach(course => list.append(renderCourseCard(course)));
    if (count) count.textContent = `${data.courses.length} courses visible`;
    addCourseDragHandlers(Array.from(list.querySelectorAll('[data-testid="course-card"]')), dragMessage);
  };

  [search, subject, level].forEach(control => {
    control?.addEventListener('input', loadCourses);
    control?.addEventListener('change', loadCourses);
  });

  loadCourses();
};

const renderAdminCourseRow = course => {
  const row = document.createElement('tr');
  row.dataset.testid = 'admin-course-row';
  row.dataset.courseId = course.id;
  const isPublished = course.status === 'published';
  row.innerHTML = `
    <td data-course-title>${course.title}</td>
    <td>${course.subject}</td>
    <td>${course.level}</td>
    <td>${course.teacher}</td>
    <td><span class="status ${isPublished ? 'complete' : 'pending'}">${isPublished ? 'Published' : 'Draft'}</span></td>
    <td>
      <div class="table-actions">
        <button type="button" class="secondary" data-publish-course data-testid="publish-course-button">${isPublished ? 'Unpublish' : 'Publish'}</button>
        <button type="button" class="danger" data-delete-course data-testid="delete-course-button">Delete</button>
      </div>
    </td>
  `;
  return row;
};

const setupAdminCourses = () => {
  const form = document.querySelector('[data-testid="admin-course-form"]');
  const tableBody = document.querySelector('[data-testid="admin-course-table-body"]');
  if (!form || !tableBody) return;

  const loadCourses = async () => {
    try {
      const { data } = await apiRequest('/api/admin/courses');
      tableBody.innerHTML = '';
      data.courses.forEach(course => tableBody.append(renderAdminCourseRow(course)));
    } catch (error) {
      tableBody.innerHTML = '';
      showMessage('admin-course-message', error.message || 'Course catalog could not be loaded.', 'error');
    }
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const title = document.getElementById('admin-course-title').value.trim();
    const subject = document.getElementById('admin-course-subject').value;
    const level = document.getElementById('admin-course-level').value;
    const teacher = document.getElementById('admin-course-teacher').value.trim();
    const description = document.getElementById('admin-course-description').value.trim();

    if (!title || !subject || !level || !teacher) {
      showMessage('admin-course-message', 'Complete all course fields before adding a course.', 'error');
      return;
    }

    try {
      const { data } = await apiRequest('/api/admin/courses', {
        method: 'POST',
        body: { title, subject, level, teacher, description, status: 'draft' },
      });
      tableBody.prepend(renderAdminCourseRow(data.course));
      form.reset();
      showMessage('admin-course-message', `${title} added as a draft course.`, 'success');
    } catch (error) {
      showMessage('admin-course-message', error.message || 'Course could not be added.', 'error');
    }
  });

  tableBody.addEventListener('click', async event => {
    const publishButton = event.target.closest('[data-publish-course]');
    const deleteButton = event.target.closest('[data-delete-course]');
    const button = publishButton || deleteButton;
    if (!button) return;

    const row = button.closest('tr');
    const courseId = row.dataset.courseId;
    const title = row.querySelector('[data-course-title]').textContent;

    try {
      if (deleteButton) {
        await apiRequest(`/api/admin/courses/${courseId}`, { method: 'DELETE' });
        row.remove();
        showMessage('admin-course-message', `${title} deleted.`, 'success');
        return;
      }

      const isPublishing = publishButton.textContent === 'Publish';
      const action = isPublishing ? 'publish' : 'unpublish';
      const { data } = await apiRequest(`/api/admin/courses/${courseId}/${action}`, { method: 'PATCH' });
      row.replaceWith(renderAdminCourseRow(data.course));
      showMessage('admin-course-message', `${title} ${isPublishing ? 'published' : 'unpublished'}.`, 'success');
    } catch (error) {
      showMessage('admin-course-message', error.message || 'Course action failed.', 'error');
    }
  });

  loadCourses();
};

const renderUserRow = user => {
  const row = document.createElement('tr');
  row.dataset.testid = 'user-row';
  row.dataset.userId = user.id;
  row.dataset.role = user.role;
  row.dataset.status = user.status;
  const isActive = user.status === 'active';
  row.innerHTML = `
    <td data-user-name>${user.name}</td>
    <td>${user.email}</td>
    <td>${statusLabel(user.role)}</td>
    <td><span class="status ${isActive ? 'complete' : 'overdue'}" data-user-status>${statusLabel(user.status)}</span></td>
    <td>
      <div class="table-actions">
        <button type="button" class="${isActive ? 'danger' : 'secondary'}" data-toggle-user-status data-testid="toggle-user-status-button">${isActive ? 'Suspend' : 'Activate'}</button>
        <button type="button" class="danger" data-delete-user data-testid="delete-user-button">Delete</button>
      </div>
    </td>
  `;
  return row;
};

const setupManageUsers = () => {
  const table = document.querySelector('[data-testid="users-table"]');
  const roleFilter = document.getElementById('user-role-filter');
  const statusFilter = document.getElementById('user-status-filter');
  const search = document.getElementById('user-search');
  const count = document.getElementById('visible-user-count');
  const tableBody = table?.querySelector('tbody');
  if (!table || !tableBody) return;

  const loadUsers = async () => {
    const query = new URLSearchParams({
      role: roleFilter.value,
      status: statusFilter.value,
      search: search.value.trim(),
    });
    const { data } = await apiRequest(`/api/users?${query}`);
    tableBody.innerHTML = '';
    data.users.forEach(user => tableBody.append(renderUserRow(user)));
    count.textContent = `${data.users.length} users visible`;
  };

  roleFilter.addEventListener('change', loadUsers);
  statusFilter.addEventListener('change', loadUsers);
  search.addEventListener('input', loadUsers);

  table.addEventListener('click', async event => {
    const toggleButton = event.target.closest('[data-toggle-user-status]');
    const deleteButton = event.target.closest('[data-delete-user]');
    const button = toggleButton || deleteButton;
    if (!button) return;

    const row = button.closest('tr');
    const userId = row.dataset.userId;
    const name = row.querySelector('[data-user-name]').textContent;

    try {
      if (deleteButton) {
        await apiRequest(`/api/users/${userId}`, { method: 'DELETE' });
        row.remove();
        showMessage('user-action-message', `${name} deleted.`, 'success');
        await loadUsers();
        return;
      }

      const nextStatus = row.dataset.status === 'active' ? 'suspended' : 'active';
      await apiRequest(`/api/users/${userId}/status`, {
        method: 'PATCH',
        body: { status: nextStatus },
      });
      showMessage('user-action-message', `${name} is now ${nextStatus}.`, 'success');
      await loadUsers();
    } catch (error) {
      showMessage('user-action-message', error.message || 'User action failed.', 'error');
    }
  });

  loadUsers();
};

const renderAssignmentRow = assignment => {
  const row = document.createElement('tr');
  row.dataset.assignmentId = assignment.id;
  row.dataset.subject = assignment.subject;
  row.dataset.testid = 'assignment-row';
  row.innerHTML = `
    <td data-assignment-title>${assignment.title}</td>
    <td>${assignment.subject}</td>
    <td data-due-date>${assignment.dueDate}</td>
    <td><span class="status ${statusClass(assignment.status)}" data-status-badge>${statusLabel(assignment.status)}</span></td>
    <td>
      <div class="table-actions">
        <button type="button" data-view-assignment data-testid="view-assignment-button">View</button>
        <button type="button" class="secondary" data-download-assignment="${assignment.briefSlug}" data-testid="download-assignment-button">Download brief</button>
        <button type="button" class="secondary" data-mark-complete data-testid="mark-complete-button">Complete</button>
      </div>
    </td>
  `;
  return row;
};

const downloadTextFile = (fileName, content) => {
  const blob = new Blob([content], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
};

const setupAssignments = () => {
  const tableBody = document.querySelector('[data-testid="assignments-table"] tbody');
  const modal = document.getElementById('assignment-modal');
  const title = document.getElementById('modal-assignment-title');
  const subject = document.getElementById('modal-assignment-subject');
  const due = document.getElementById('modal-assignment-due');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const uploadForm = document.querySelector('[data-testid="assignment-upload-form"]');
  const uploadAssignment = document.getElementById('upload-assignment');
  const assignmentFile = document.getElementById('assignment-file');
  if (!tableBody) return;

  const loadAssignments = async () => {
    const { data } = await apiRequest('/api/assignments');
    tableBody.innerHTML = '';
    uploadAssignment.innerHTML = '<option value="">Choose assignment</option>';
    data.assignments.forEach(assignment => {
      tableBody.append(renderAssignmentRow(assignment));
      const option = document.createElement('option');
      option.value = assignment.id;
      option.textContent = assignment.title;
      uploadAssignment.append(option);
    });
  };

  tableBody.addEventListener('click', async event => {
    const row = event.target.closest('[data-testid="assignment-row"]');
    if (!row) return;

    if (event.target.closest('[data-view-assignment]')) {
      title.textContent = row.querySelector('[data-assignment-title]').textContent;
      subject.textContent = row.dataset.subject;
      due.textContent = row.querySelector('[data-due-date]').textContent;
      modal.hidden = false;
      return;
    }

    if (event.target.closest('[data-mark-complete]')) {
      try {
        const { data } = await apiRequest(`/api/assignments/${row.dataset.assignmentId}/complete`, { method: 'PATCH' });
        row.replaceWith(renderAssignmentRow(data.assignment));
        showMessage('assignment-message', `${data.assignment.title} marked complete.`, 'success');
      } catch (error) {
        showMessage('assignment-message', error.message || 'Assignment update failed.', 'error');
      }
      return;
    }

    if (event.target.closest('[data-download-assignment]')) {
      try {
        const { data } = await apiRequest(`/api/assignments/${row.dataset.assignmentId}/brief`);
        downloadTextFile(data.fileName, data.content);
        showMessage('assignment-message', `${row.querySelector('[data-assignment-title]').textContent} brief downloaded.`, 'success');
      } catch (error) {
        showMessage('assignment-message', error.message || 'Download failed.', 'error');
      }
    }
  });

  assignmentFile?.addEventListener('change', () => {
    const selectedFile = assignmentFile.files[0];
    showMessage('selected-file-name', selectedFile ? `Selected file: ${selectedFile.name}` : 'No file selected.', 'warning');
  });

  uploadForm?.addEventListener('submit', async event => {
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

    try {
      const formData = new FormData();
      formData.append('assignmentFile', selectedFile);
      await apiRequest(`/api/assignments/${selectedAssignment}/submissions`, {
        method: 'POST',
        body: formData,
      });
      showMessage('upload-message', `${selectedFile.name} submitted.`, 'success');
      uploadForm.reset();
      showMessage('selected-file-name', 'No file selected.', 'warning');
    } catch (error) {
      showMessage('upload-message', error.message || 'Upload failed.', 'error');
    }
  });

  closeButtons.forEach(button => {
    button.addEventListener('click', () => {
      modal.hidden = true;
    });
  });

  loadAssignments();
};

const renderReportRow = report => {
  const row = document.createElement('tr');
  row.dataset.testid = 'report-row';
  row.dataset.subject = report.subjectKey;
  row.dataset.status = report.status;
  row.innerHTML = `
    <td>${report.subject}</td>
    <td>${report.lessons}</td>
    <td>${report.score}</td>
    <td><span class="status ${statusClass(report.status)}">${report.statusLabel}</span></td>
    <td><button type="button" data-toggle-report aria-expanded="false" aria-controls="${report.id}-detail" data-testid="toggle-report-detail">Expand</button></td>
  `;
  return row;
};

const setupReports = () => {
  const subject = document.getElementById('report-subject-filter');
  const status = document.getElementById('report-status-filter');
  const from = document.getElementById('report-date-from');
  const tableBody = document.querySelector('[data-testid="reports-table"] tbody');
  const summary = document.getElementById('report-summary-message');
  const detailSection = document.querySelector('[aria-label="Expanded report details"]');
  if (!tableBody) return;

  const loadReports = async () => {
    const query = new URLSearchParams({
      subject: subject.value,
      status: status.value,
      from: from.value,
    });
    const { data } = await apiRequest(`/api/reports?${query}`);
    tableBody.innerHTML = '';
    detailSection.querySelectorAll('[data-testid="report-detail-panel"]').forEach(panel => panel.remove());
    data.reports.forEach(report => {
      tableBody.append(renderReportRow(report));
      const detail = document.createElement('p');
      detail.id = `${report.id}-detail`;
      detail.dataset.testid = 'report-detail-panel';
      detail.hidden = true;
      detail.textContent = report.detail;
      detailSection.append(detail);
    });
    summary.textContent = `${data.reports.length} report rows match the selected filters.`;
  };

  subject.addEventListener('change', loadReports);
  status.addEventListener('change', loadReports);
  from.addEventListener('change', loadReports);

  document.querySelectorAll('[data-export-report]').forEach(button => {
    button.addEventListener('click', async () => {
      try {
        const { data } = await apiRequest(`/api/reports/export?format=${button.dataset.exportReport}`);
        showMessage('report-action-message', `${data.format.toUpperCase()} export started.`, 'success');
      } catch (error) {
        showMessage('report-action-message', error.message || 'Export failed.', 'error');
      }
    });
  });

  tableBody.addEventListener('click', event => {
    const button = event.target.closest('[data-toggle-report]');
    if (!button) return;
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    panel.hidden = expanded;
  });

  loadReports();
};

const setupProfile = () => {
  const form = document.querySelector('[data-testid="profile-form"]');
  if (!form) return;

  const loadProfile = async () => {
    const { data } = await apiRequest('/api/profile/me');
    document.getElementById('display-name').value = data.profile.displayName;
    document.getElementById('student-email').value = data.profile.studentEmail;
    document.getElementById('timezone').value = data.profile.timezone;
    form.querySelector(`input[name="notification"][value="${data.profile.notification}"]`).checked = true;
    form.querySelectorAll('input[name="widgets"]').forEach(input => {
      input.checked = data.profile.widgets.includes(input.value);
    });
    document.getElementById('student-bio').value = data.profile.bio;
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const displayName = document.getElementById('display-name').value.trim();
    if (!displayName) {
      showMessage('profile-message', 'Display name is required.', 'error');
      return;
    }

    const widgets = Array.from(form.querySelectorAll('input[name="widgets"]:checked')).map(input => input.value);
    const profile = {
      displayName,
      studentEmail: document.getElementById('student-email').value.trim(),
      timezone: document.getElementById('timezone').value,
      notification: form.querySelector('input[name="notification"]:checked')?.value || 'none',
      widgets,
      bio: document.getElementById('student-bio').value.trim(),
    };

    try {
      await apiRequest('/api/profile/me', { method: 'PUT', body: profile });
      localStorage.setItem('portalUserName', displayName);
      showMessage('profile-message', 'Profile settings saved.', 'success');
    } catch (error) {
      showMessage('profile-message', error.message || 'Profile could not be saved.', 'error');
    }
  });

  loadProfile();
};

const setupDashboard = () => {
  const editProfileLink = document.querySelector('[data-hover-profile]');
  const hoverMessage = document.getElementById('profile-hover-message');

  if (editProfileLink && hoverMessage) {
    editProfileLink.addEventListener('mouseenter', () => {
      hoverMessage.hidden = false;
    });

    editProfileLink.addEventListener('mouseleave', () => {
      hoverMessage.hidden = true;
    });
  }

  document.querySelectorAll('[data-testid="summary-card"]').forEach(card => {
    const cardHoverMessage = card.querySelector('[data-card-hover-message]');
    if (!cardHoverMessage) return;

    card.addEventListener('mouseenter', () => {
      cardHoverMessage.hidden = false;
    });

    card.addEventListener('mouseleave', () => {
      cardHoverMessage.hidden = true;
    });
  });

  const activeCourseCount = document.querySelector('[data-testid="active-course-count"]');
  const assignmentDueCount = document.querySelector('[data-testid="assignment-due-count"]');
  const averageProgress = document.querySelector('[data-testid="average-progress"]');
  if (activeCourseCount && assignmentDueCount && averageProgress) {
    apiRequest('/api/dashboard/summary').then(({ data }) => {
      activeCourseCount.textContent = data.summary.activeCourseCount;
      assignmentDueCount.textContent = data.summary.assignmentDueCount;
      averageProgress.textContent = data.summary.averageProgress;
    });
  }
};

const setupAdminDashboard = () => {
  const totalUsers = document.querySelector('[data-testid="total-users"]');
  const publishedCourseCount = document.querySelector('[data-testid="published-course-count"]');
  const openTicketCount = document.querySelector('[data-testid="open-ticket-count"]');
  if (!totalUsers || !publishedCourseCount || !openTicketCount) return;

  apiRequest('/api/admin/summary').then(({ data }) => {
    totalUsers.textContent = data.summary.totalUsers;
    publishedCourseCount.textContent = data.summary.publishedCourseCount;
    openTicketCount.textContent = data.summary.openTicketCount;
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
  contactForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const payload = {
      topic: document.getElementById('support-topic').value,
      email: document.getElementById('support-email').value.trim(),
      message: document.getElementById('support-message').value.trim(),
    };

    try {
      await apiRequest('/api/support/tickets', { method: 'POST', body: payload });
      showMessage('contact-message', 'Support request submitted.', 'success');
      contactForm.reset();
    } catch (error) {
      showMessage('contact-message', error.message || 'Support request failed.', 'error');
    }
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
  setupDashboard();
  setupAdminDashboard();
  setupProfile();
  setupHelp();
});
