# Student Portal Practice API

This project exposes practice API endpoints for Playwright Page Object Model exercises.

On Netlify, requests to `/api/...` are routed by `netlify.toml` to the `api` Netlify Function and persisted with Netlify Blobs. The current deployed base URL is:

```text
https://practice-lms-test-automation.netlify.app
```

Example remote endpoint:

```text
https://practice-lms-test-automation.netlify.app/api/courses
```

The direct function URL also works, but tests should prefer the cleaner `/api/...` route:

```text
https://practice-lms-test-automation.netlify.app/.netlify/functions/api/courses
```

When the site is opened directly from the filesystem or no backend handles the request, `assets/app.js` falls back to the browser localStorage mock API under `studentPortalApiData`.

## Common Behavior

- All successful API responses are JSON.
- Error responses use this shape:

```json
{
  "message": "A readable error message."
}
```

- CORS is enabled for remote test clients:
  - `Access-Control-Allow-Origin: *`
  - `Access-Control-Allow-Headers: Content-Type, Authorization, X-Portal-Role`
  - `Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS`
- `OPTIONS` preflight requests return `204`.
- Unknown endpoints return `404`.
- Remote Netlify data is shared and persistent because it is stored in Netlify Blobs.
- Local fallback data is browser-specific and can be reset with:

```js
localStorage.removeItem('studentPortalApiData');
location.reload();
```

## Authentication

### `POST /api/auth/login`

Logs in a standard or admin user.

Practice credentials:

- Standard user: `student@example.com` / `password123`
- Admin user: `admin@example.com` / `admin123`

Request:

```json
{
  "email": "student@example.com",
  "password": "password123"
}
```

Success response:

```json
{
  "user": {
    "id": "user-student",
    "firstName": "Maya",
    "lastName": "Fernando",
    "name": "Maya Fernando",
    "email": "student@example.com",
    "role": "standard",
    "status": "active",
    "gradeLevel": "grade-8",
    "learningStyle": "visual",
    "newsletter": true
  },
  "dashboard": "dashboard.html"
}
```

Invalid credentials or suspended users return `401`.

Used by: `index.html`, `data-testid="login-form"`.

## Admin Headers

Course admin operations require both headers:

```http
Authorization: Bearer user-admin
X-Portal-Role: admin
```

Missing `Authorization` returns `401`. A non-admin token or role returns `403`.

Example:

```ts
const response = await fetch('/api/admin/courses', {
  headers: {
    Authorization: 'Bearer user-admin',
    'X-Portal-Role': 'admin',
  },
});
```

## Users

### `POST /api/users`

Creates a standard student user. Created users are persisted remotely on Netlify and can log in afterward.

Request:

```json
{
  "firstName": "Asha",
  "lastName": "Perera",
  "email": "asha.perera@example.com",
  "password": "password123",
  "gradeLevel": "grade-8",
  "learningStyle": "visual",
  "newsletter": true
}
```

Success response:

```json
{
  "user": {
    "id": "user-123",
    "firstName": "Asha",
    "lastName": "Perera",
    "name": "Asha Perera",
    "email": "asha.perera@example.com",
    "role": "standard",
    "status": "active",
    "gradeLevel": "grade-8",
    "learningStyle": "visual",
    "newsletter": true
  }
}
```

Duplicate email returns `409`.

Used by: `register.html`, `data-testid="registration-form"`.

### `GET /api/users?role=&status=&search=`

Returns users for the Manage Users table. Use `all` or omit a query value to avoid filtering.

Supported filters:

- `role`: `all`, `standard`, `admin`
- `status`: `all`, `active`, `suspended`
- `search`: case-insensitive match against name or email

Success response:

```json
{
  "users": [
    {
      "id": "user-student",
      "firstName": "Maya",
      "lastName": "Fernando",
      "name": "Maya Fernando",
      "email": "student@example.com",
      "role": "standard",
      "status": "active",
      "gradeLevel": "grade-8",
      "learningStyle": "visual",
      "newsletter": true
    }
  ]
}
```

Used by: `manage-users.html`, `data-testid="users-table"`.

### `PATCH /api/users/{id}/status`

Suspends or activates a user.

Request:

```json
{
  "status": "suspended"
}
```

Success response:

```json
{
  "user": {
    "id": "user-student",
    "name": "Maya Fernando",
    "status": "suspended"
  }
}
```

Unknown users return `404`.

Used by: `data-testid="toggle-user-status-button"`.

### `DELETE /api/users/{id}`

Deletes a user row.

Success response:

```json
{
  "deleted": true,
  "id": "user-student"
}
```

Unknown users return `404`.

Used by: `data-testid="delete-user-button"`.

## Courses

### `GET /api/courses?subject=&level=&search=`

Returns published courses for the public course catalog.

Auth: public.

Supported filters:

- `subject`: `all`, `maths`, `science`, `english`, `history`
- `level`: `all`, `beginner`, `intermediate`, `advanced`
- `search`: case-insensitive match against course title

Success response:

```json
{
  "courses": [
    {
      "id": "course-fractions",
      "title": "Mathematics: Fractions",
      "subject": "Mathematics",
      "subjectKey": "maths",
      "level": "Intermediate",
      "levelKey": "intermediate",
      "teacher": "Nalini Silva",
      "description": "Mixed numbers and fraction operations.",
      "status": "published",
      "progress": 82,
      "featured": true
    }
  ]
}
```

Used by: `courses.html`.

### `GET /api/admin/courses?subject=&level=&search=`

Returns all courses for the admin catalog, including draft courses.

Auth: requires admin headers.

Supported filters:

- `subject`: `all`, `maths`, `science`, `english`, `history`
- `level`: `all`, `beginner`, `intermediate`, `advanced`
- `search`: case-insensitive match against course title

Success response:

```json
{
  "courses": [
    {
      "id": "course-motion",
      "title": "Science: Motion",
      "subject": "Science",
      "subjectKey": "science",
      "level": "Beginner",
      "levelKey": "beginner",
      "teacher": "Taylor Green",
      "description": "Forces, movement, and simple machines.",
      "status": "draft",
      "progress": 0,
      "featured": false
    }
  ]
}
```

Used by: `admin-courses.html`.

### `POST /api/admin/courses`

Creates a course, normally as a draft. It appears on the public Courses page after publishing.

Auth: requires admin headers.

Request:

```json
{
  "title": "Science: Motion",
  "subject": "Science",
  "level": "Beginner",
  "teacher": "Teacher name",
  "description": "Short course summary",
  "status": "draft"
}
```

Success response:

```json
{
  "course": {
    "id": "course-123",
    "title": "Science: Motion",
    "subject": "Science",
    "subjectKey": "science",
    "level": "Beginner",
    "levelKey": "beginner",
    "teacher": "Teacher name",
    "description": "Short course summary",
    "status": "draft",
    "progress": 0,
    "featured": false
  }
}
```

Used by: `data-testid="admin-course-form"`.

### `PUT /api/admin/courses/{id}`

Replaces course details.

Auth: requires admin headers.

Request:

```json
{
  "title": "Science: Motion",
  "subject": "Science",
  "level": "Intermediate",
  "teacher": "Teacher name",
  "description": "Updated summary"
}
```

Success response:

```json
{
  "course": {
    "id": "course-123",
    "title": "Science: Motion",
    "subject": "Science",
    "subjectKey": "science",
    "level": "Intermediate",
    "levelKey": "intermediate",
    "teacher": "Teacher name",
    "description": "Updated summary",
    "status": "draft"
  }
}
```

Unknown courses return `404`.

### `PATCH /api/admin/courses/{id}/publish`

Publishes a draft course.

Auth: requires admin headers.

Success response:

```json
{
  "course": {
    "id": "course-123",
    "status": "published"
  }
}
```

Used by: `data-testid="publish-course-button"`.

### `PATCH /api/admin/courses/{id}/unpublish`

Moves a published course back to draft.

Auth: requires admin headers.

Success response:

```json
{
  "course": {
    "id": "course-123",
    "status": "draft"
  }
}
```

Used by: `data-testid="publish-course-button"` when the button text is `Unpublish`.

### `DELETE /api/admin/courses/{id}`

Deletes a course.

Auth: requires admin headers.

Success response:

```json
{
  "deleted": true,
  "id": "course-123"
}
```

Used by: `data-testid="delete-course-button"`.

## Assignments

### `GET /api/assignments`

Returns assignment rows and upload dropdown options.

Success response:

```json
{
  "assignments": [
    {
      "id": "assignment-fraction",
      "title": "Fraction worksheet",
      "subject": "Mathematics",
      "dueDate": "2026-07-01",
      "status": "pending",
      "briefSlug": "fraction-worksheet"
    }
  ]
}
```

### `PATCH /api/assignments/{id}/complete`

Marks an assignment complete.

Success response:

```json
{
  "assignment": {
    "id": "assignment-fraction",
    "title": "Fraction worksheet",
    "subject": "Mathematics",
    "dueDate": "2026-07-01",
    "status": "complete",
    "briefSlug": "fraction-worksheet"
  }
}
```

Unknown assignments return `404`.

### `POST /api/assignments/{id}/submissions`

Uploads an assignment file with `FormData`.

Request fields:

- `assignmentFile`: selected file

Success response:

```json
{
  "submitted": true,
  "assignment": {
    "id": "assignment-fraction",
    "title": "Fraction worksheet",
    "status": "pending"
  }
}
```

Unknown assignments return `404`.

### `GET /api/assignments/{id}/brief`

Returns downloadable brief content.

Success response:

```json
{
  "fileName": "fraction-worksheet-brief.txt",
  "content": "Fraction worksheet brief\nSubject: Mathematics\nDue date: 2026-07-01\n\nUse this downloaded file to practice Playwright download assertions."
}
```

Unknown assignments return `404`.

## Reports

### `GET /api/reports?subject=&status=&from=`

Returns report rows.

Supported filters:

- `subject`: `all`, `maths`, `science`, `english`, `history`
- `status`: `all`, `on-track`, `excellent`, `needs-review`
- `from`: accepted by the UI request but not currently used for filtering

Success response:

```json
{
  "reports": [
    {
      "id": "report-maths",
      "subject": "Mathematics",
      "subjectKey": "maths",
      "lessons": "8 of 10",
      "score": "78%",
      "status": "on-track",
      "statusLabel": "On track",
      "detail": "Mathematics focus area: revise algebra word problems."
    }
  ]
}
```

### `GET /api/reports/export?format=csv|pdf`

Starts an export action.

Success response:

```json
{
  "format": "csv",
  "status": "started",
  "fileName": "learning-report.csv"
}
```

## Profile

### `GET /api/profile/me`

Loads profile form data.

Success response:

```json
{
  "profile": {
    "displayName": "Maya Fernando",
    "studentEmail": "maya.fernando@example.com",
    "timezone": "asia-colombo",
    "notification": "email",
    "widgets": ["courses", "assignments"],
    "bio": "I want to improve my science and writing skills this term."
  }
}
```

### `PUT /api/profile/me`

Saves profile form data.

Request:

```json
{
  "displayName": "Maya Fernando",
  "studentEmail": "maya.fernando@example.com",
  "timezone": "asia-colombo",
  "notification": "email",
  "widgets": ["courses", "assignments"],
  "bio": "I want to improve my science and writing skills this term."
}
```

Success response:

```json
{
  "profile": {
    "displayName": "Maya Fernando",
    "studentEmail": "maya.fernando@example.com",
    "timezone": "asia-colombo",
    "notification": "email",
    "widgets": ["courses", "assignments"],
    "bio": "I want to improve my science and writing skills this term."
  }
}
```

## Support

### `POST /api/support/tickets`

Creates a support ticket from the Help page.

Request:

```json
{
  "topic": "Account support",
  "email": "student@example.com",
  "message": "I need help resetting my password."
}
```

Success response:

```json
{
  "ticket": {
    "id": "ticket-123",
    "topic": "Account support",
    "email": "student@example.com",
    "message": "I need help resetting my password.",
    "status": "open"
  }
}
```

## Dashboards

### `GET /api/dashboard/summary`

Loads standard dashboard summary metrics.

Success response:

```json
{
  "summary": {
    "activeCourseCount": 4,
    "assignmentDueCount": 3,
    "averageProgress": "76%",
    "alerts": [
      "Science quiz closes on Friday.",
      "English draft feedback is ready."
    ]
  }
}
```

### `GET /api/admin/summary`

Loads admin dashboard summary metrics. The published course count and total user count are calculated from persisted data.

Success response:

```json
{
  "summary": {
    "totalUsers": 4,
    "publishedCourseCount": 6,
    "openTicketCount": 7
  }
}
```

## Playwright Examples

Intercept a request:

```ts
await page.route('**/api/users', async route => {
  const request = route.request();
  expect(request.method()).toBe('POST');
  expect(await request.postDataJSON()).toMatchObject({
    email: 'new.student@example.com',
  });

  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      user: {
        id: 'user-new',
        firstName: 'New',
        lastName: 'Student',
        name: 'New Student',
        email: 'new.student@example.com',
        role: 'standard',
        status: 'active',
        gradeLevel: 'grade-8',
        learningStyle: 'visual',
        newsletter: true,
      },
    }),
  });
});
```

Call the remote API directly:

```ts
const response = await request.get(
  'https://practice-lms-test-automation.netlify.app/api/courses'
);
expect(response.ok()).toBeTruthy();
```

Assert admin headers:

```ts
await page.route('**/api/admin/courses', async route => {
  const request = route.request();
  expect(request.headers().authorization).toBe('Bearer user-admin');
  expect(request.headers()['x-portal-role']).toBe('admin');
  await route.continue();
});
```
