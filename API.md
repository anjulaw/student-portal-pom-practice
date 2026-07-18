# Student Portal Practice API

This project is still a mostly static HTML/CSS/JavaScript site. On Netlify, the API calls are served by a Netlify Function at `/api/...` and persisted with Netlify Blobs. When opened directly from the filesystem or without a backend, `assets/app.js` keeps using a localStorage-backed mock API fallback.

The browser tries each real `fetch('/api/...')` call first. If no backend or Playwright route handles the request, the local mock API handles it and persists state in `localStorage` under `studentPortalApiData`.

When a Playwright route fulfills a request, that mocked response is used for the current UI update. For multi-step tests, either let the local mock fallback handle the calls or mock the follow-up calls as well, such as login after user creation or course listing after course creation.

Error responses should use this shape when mocked in tests:

```json
{
  "message": "A readable error message."
}
```

Course admin operations require the login session headers that the app adds automatically after admin login:

```http
Authorization: Bearer user-admin
X-Portal-Role: admin
```

Auth error examples:

```json
{
  "message": "Unauthorized."
}
```

```json
{
  "message": "Forbidden."
}
```

## Playwright Interception Pattern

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
      },
    }),
  });
});
```

## Auth

### `POST /api/auth/login`

Logs a user in.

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
    "name": "Maya Fernando",
    "email": "student@example.com",
    "role": "standard",
    "status": "active"
  },
  "dashboard": "dashboard.html"
}
```

Used by: `index.html`, `data-testid="login-form"`.

## Users

### `POST /api/users`

Creates a standard student user. Locally created users can log in afterward.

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
    "name": "Asha Perera",
    "email": "asha.perera@example.com",
    "role": "standard",
    "status": "active"
  }
}
```

Used by: `register.html`, `data-testid="registration-form"`.

### `GET /api/users?role=&status=&search=`

Returns users for the Manage Users table. Use `all` or omit a query value to avoid filtering.

Success response:

```json
{
  "users": [
    {
      "id": "user-student",
      "name": "Maya Fernando",
      "email": "student@example.com",
      "role": "standard",
      "status": "active"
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

Used by: `data-testid="delete-user-button"`.

## Courses

### `GET /api/courses?subject=&level=&search=&includeDrafts=`

Returns published courses by default. Add `includeDrafts=true` for the admin catalog.

Auth: public unless `includeDrafts=true`, which requires admin auth.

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
      "status": "published",
      "progress": 82
    }
  ]
}
```

Used by: `courses.html`, `admin-courses.html`.

### `POST /api/courses`

Creates a draft course. It appears in the public Courses page after it is published.

Auth: requires admin auth.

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
    "level": "Beginner",
    "teacher": "Teacher name",
    "status": "draft"
  }
}
```

Used by: `data-testid="admin-course-form"`.

### `PUT /api/courses/{id}`

Replaces course details.

Auth: requires admin auth.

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
    "status": "draft"
  }
}
```

### `PATCH /api/courses/{id}/publish`

Publishes a draft course.

Auth: requires admin auth.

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

### `PATCH /api/courses/{id}/unpublish`

Moves a published course back to draft.

Auth: requires admin auth.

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

### `DELETE /api/courses/{id}`

Deletes a course.

Auth: requires admin auth.

Success response:

```json
{
  "deleted": true,
  "id": "course-123"
}
```

Used by: `data-testid="delete-course-button"`.

Course auth header assertion example:

```ts
await page.route('**/api/courses', async route => {
  const request = route.request();
  expect(request.headers().authorization).toBe('Bearer user-admin');
  expect(request.headers()['x-portal-role']).toBe('admin');

  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      course: {
        id: 'course-new',
        title: 'Science: Motion',
        subject: 'Science',
        level: 'Beginner',
        teacher: 'Teacher name',
        status: 'draft'
      }
    })
  });
});
```

## Assignments

### `GET /api/assignments`

Returns assignment rows and upload dropdown options.

### `PATCH /api/assignments/{id}/complete`

Marks an assignment complete.

Success response:

```json
{
  "assignment": {
    "id": "assignment-fraction",
    "title": "Fraction worksheet",
    "status": "complete"
  }
}
```

### `POST /api/assignments/{id}/submissions`

Uploads an assignment file with `FormData`.

Request fields:

- `assignmentFile`: selected file

Success response:

```json
{
  "submitted": true
}
```

### `GET /api/assignments/{id}/brief`

Returns downloadable brief content.

Success response:

```json
{
  "fileName": "fraction-worksheet-brief.txt",
  "content": "Fraction worksheet brief..."
}
```

## Reports

### `GET /api/reports?subject=&status=&from=`

Returns report rows.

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

## Dashboards

### `GET /api/dashboard/summary`

Loads standard dashboard summary metrics.

### `GET /api/admin/summary`

Loads admin dashboard summary metrics.

## Resetting Local Mock Data

To reset locally persisted API data during manual testing:

```js
localStorage.removeItem('studentPortalApiData');
location.reload();
```
