import { getStore } from '@netlify/blobs';

const STORE_NAME = 'student-portal-api';
const DATA_KEY = 'studentPortalApiData';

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

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Portal-Role',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
};

const clone = value => JSON.parse(JSON.stringify(value));

const normalizeSubjectKey = subject => ({
  Mathematics: 'maths',
  Science: 'science',
  English: 'english',
  History: 'history',
}[subject] || String(subject || '').toLowerCase());

const normalizeLevelKey = level => String(level || '').toLowerCase();

const nextId = prefix => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const jsonResponse = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    ...corsHeaders,
    'Content-Type': 'application/json',
  },
});

const errorResponse = (message, status = 400) => jsonResponse({ message }, status);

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

const parseBody = async request => {
  if (request.method === 'GET' || request.method === 'HEAD') return {};

  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const text = await request.text();
    return text ? JSON.parse(text) : {};
  }

  if (contentType.includes('multipart/form-data')) {
    return request.formData();
  }

  const text = await request.text();
  return text ? JSON.parse(text) : {};
};

const getApiPath = url => {
  if (url.pathname.startsWith('/api/')) return url.pathname;
  return `/api/${url.pathname.replace(/^\/\.netlify\/functions\/api\/?/, '')}`.replace(/\/$/, '');
};

const loadData = async () => {
  const store = getStore({ name: STORE_NAME, consistency: 'strong' });
  const stored = await store.get(DATA_KEY, { consistency: 'strong' });

  if (!stored) {
    const seeded = clone(seedData);
    await store.set(DATA_KEY, JSON.stringify(seeded));
    return { store, data: seeded };
  }

  try {
    return { store, data: { ...clone(seedData), ...JSON.parse(stored) } };
  } catch {
    const seeded = clone(seedData);
    await store.set(DATA_KEY, JSON.stringify(seeded));
    return { store, data: seeded };
  }
};

const saveData = async (store, data) => {
  await store.set(DATA_KEY, JSON.stringify(data));
};

const requireAdmin = request => {
  const authHeader = request.headers.get('authorization') || '';
  const roleHeader = request.headers.get('x-portal-role') || '';

  if (!authHeader) {
    const error = new Error('Unauthorized.');
    error.status = 401;
    throw error;
  }

  if (authHeader !== 'Bearer user-admin' || roleHeader !== 'admin') {
    const error = new Error('Forbidden.');
    error.status = 403;
    throw error;
  }
};

const handleApi = async request => {
  const method = request.method.toUpperCase();
  const originalUrl = new URL(request.url);
  const apiPath = getApiPath(originalUrl);
  const url = new URL(apiPath + originalUrl.search, originalUrl.origin);
  const segments = url.pathname.split('/').filter(Boolean);
  const { store, data } = await loadData();
  const body = await parseBody(request);

  if (method === 'POST' && url.pathname === '/api/auth/login') {
    const email = String(body.email || '').toLowerCase();
    const user = data.users.find(item => item.email.toLowerCase() === email && item.password === body.password);
    if (!user || user.status === 'suspended') return errorResponse('Enter a valid email and password.', 401);
    return jsonResponse({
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
      return jsonResponse({ users });
    }

    if (method === 'POST') {
      const email = String(body.email || '').trim().toLowerCase();
      if (data.users.some(user => user.email.toLowerCase() === email)) {
        return errorResponse('A user with this email already exists.', 409);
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
      await saveData(store, data);
      return jsonResponse({ user: getVisibleUser(user) });
    }
  }

  if (segments[0] === 'api' && segments[1] === 'users' && segments[2]) {
    const user = data.users.find(item => item.id === segments[2]);
    if (!user) return errorResponse('User not found.', 404);

    if (method === 'PATCH' && segments[3] === 'status') {
      user.status = body.status;
      await saveData(store, data);
      return jsonResponse({ user: getVisibleUser(user) });
    }

    if (method === 'DELETE' && segments.length === 3) {
      data.users = data.users.filter(item => item.id !== user.id);
      data.adminSummary.totalUsers = Math.max(0, data.adminSummary.totalUsers - 1);
      await saveData(store, data);
      return jsonResponse({ deleted: true, id: user.id });
    }
  }

  if (url.pathname === '/api/courses' && method === 'GET') {
    const courses = filterByQuery(data.courses, url, {
      subject: (course, value) => course.subjectKey === value,
      level: (course, value) => course.levelKey === value,
      search: (course, value) => course.title.toLowerCase().includes(value.toLowerCase()),
    }).filter(course => course.status === 'published');
    return jsonResponse({ courses });
  }

  if (url.pathname === '/api/admin/courses') {
    requireAdmin(request);

    if (method === 'GET') {
      const courses = filterByQuery(data.courses, url, {
        subject: (course, value) => course.subjectKey === value,
        level: (course, value) => course.levelKey === value,
        search: (course, value) => course.title.toLowerCase().includes(value.toLowerCase()),
      });
      return jsonResponse({ courses });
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
      await saveData(store, data);
      return jsonResponse({ course });
    }
  }

  if (segments[0] === 'api' && segments[1] === 'admin' && segments[2] === 'courses' && segments[3]) {
    requireAdmin(request);

    const course = data.courses.find(item => item.id === segments[3]);
    if (!course) return errorResponse('Course not found.', 404);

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
      await saveData(store, data);
      return jsonResponse({ course });
    }

    if (method === 'PATCH' && ['publish', 'unpublish'].includes(segments[4])) {
      course.status = segments[4] === 'publish' ? 'published' : 'draft';
      await saveData(store, data);
      return jsonResponse({ course });
    }

    if (method === 'DELETE' && segments.length === 4) {
      data.courses = data.courses.filter(item => item.id !== course.id);
      await saveData(store, data);
      return jsonResponse({ deleted: true, id: course.id });
    }
  }

  if (segments[0] === 'api' && segments[1] === 'courses' && segments[2]) {
    const course = data.courses.find(item => item.id === segments[2]);
    if (!course) return errorResponse('Course not found.', 404);

    if (method === 'PUT' && segments.length === 3) {
      requireAdmin(request);

      Object.assign(course, {
        title: body.title,
        subject: body.subject,
        subjectKey: normalizeSubjectKey(body.subject),
        level: body.level,
        levelKey: normalizeLevelKey(body.level),
        teacher: body.teacher,
        description: body.description || '',
      });
      await saveData(store, data);
      return jsonResponse({ course });
    }

    if (method === 'PATCH' && ['publish', 'unpublish'].includes(segments[3])) {
      requireAdmin(request);

      course.status = segments[3] === 'publish' ? 'published' : 'draft';
      await saveData(store, data);
      return jsonResponse({ course });
    }

    if (method === 'DELETE' && segments.length === 3) {
      requireAdmin(request);

      data.courses = data.courses.filter(item => item.id !== course.id);
      await saveData(store, data);
      return jsonResponse({ deleted: true, id: course.id });
    }
  }

  if (url.pathname === '/api/assignments' && method === 'GET') {
    return jsonResponse({ assignments: data.assignments });
  }

  if (segments[0] === 'api' && segments[1] === 'assignments' && segments[2]) {
    const assignment = data.assignments.find(item => item.id === segments[2]);
    if (!assignment) return errorResponse('Assignment not found.', 404);

    if (method === 'PATCH' && segments[3] === 'complete') {
      assignment.status = 'complete';
      await saveData(store, data);
      return jsonResponse({ assignment });
    }

    if (method === 'POST' && segments[3] === 'submissions') {
      data.submissions.push({
        id: nextId('submission'),
        assignmentId: assignment.id,
        fileName: body.get?.('assignmentFile')?.name || 'uploaded-file',
      });
      await saveData(store, data);
      return jsonResponse({ submitted: true, assignment });
    }

    if (method === 'GET' && segments[3] === 'brief') {
      return jsonResponse({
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
    return jsonResponse({ reports });
  }

  if (url.pathname === '/api/reports/export' && method === 'GET') {
    const format = url.searchParams.get('format') || 'csv';
    return jsonResponse({ format, status: 'started', fileName: `learning-report.${format}` });
  }

  if (url.pathname === '/api/profile/me') {
    if (method === 'GET') return jsonResponse({ profile: data.profile });
    if (method === 'PUT') {
      data.profile = { ...data.profile, ...body };
      await saveData(store, data);
      return jsonResponse({ profile: data.profile });
    }
  }

  if (url.pathname === '/api/support/tickets' && method === 'POST') {
    const ticket = { id: nextId('ticket'), ...body, status: 'open' };
    data.supportTickets.push(ticket);
    data.adminSummary.openTicketCount += 1;
    await saveData(store, data);
    return jsonResponse({ ticket });
  }

  if (url.pathname === '/api/dashboard/summary' && method === 'GET') {
    return jsonResponse({ summary: data.dashboardSummary });
  }

  if (url.pathname === '/api/admin/summary' && method === 'GET') {
    const publishedCourseCount = data.courses.filter(course => course.status === 'published').length;
    return jsonResponse({
      summary: {
        ...data.adminSummary,
        totalUsers: data.users.length,
        publishedCourseCount,
      },
    });
  }

  return errorResponse(`No API handler for ${method} ${url.pathname}.`, 404);
};

export default async request => {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  try {
    return await handleApi(request);
  } catch (error) {
    return errorResponse(error.message || 'API request failed.', error.status || 500);
  }
};
