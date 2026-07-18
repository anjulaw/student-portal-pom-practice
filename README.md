# Student Portal POM Practice Website

This is a static website for students who are learning to build Playwright Page Object Model frameworks. It uses plain HTML, CSS, and JavaScript, so it can still be opened directly in a browser without installing dependencies.

The site also includes mockable practice API calls for common UI workflows. Netlify deployments expose those endpoints remotely at `/api/...` through a Netlify Function with Netlify Blobs persistence, while direct local file usage falls back to browser localStorage. See [API.md](API.md) for endpoint contracts, example payloads, and Playwright interception examples.

## How to Run

Open `index.html` in a browser:

```text
student-portal-pom-practice/index.html
```

You can also use Playwright with a file URL, for example:

```ts
await page.goto('file:///absolute/path/to/student-portal-pom-practice/index.html');
```

## Practice Credentials

- Standard user: `student@example.com` / `password123`
- Admin user: `admin@example.com` / `admin123`

## Pages

- `index.html`: login page with validation and dashboard navigation.
- `register.html`: registration form with required fields, radio buttons, checkboxes, dropdowns, and success messages.
- `dashboard.html`: standard user dashboard with learning summary cards, alerts, links, iframe lesson preview, and dashboard navigation.
- `admin-dashboard.html`: admin dashboard with admin summary cards and links to management pages.
- `admin-courses.html`: admin course form, course table, draft state, and publish action.
- `manage-users.html`: admin user directory with role/status/search filters and activate/suspend actions.
- `courses.html`: searchable and filterable course cards.
- `assignments.html`: assignment table, repeated row actions, status changes, modal dialog, file upload, and file download.
- `reports.html`: reporting summary cards, filters, table rows, export buttons, and expandable details.
- `profile.html`: profile form with text fields, select, file upload, radio buttons, checkboxes, textarea, reset, and save.
- `help.html`: tabs, accordion questions, quick links, and contact support form.

## Suggested Page Objects

- `LoginPage`
- `RegistrationPage`
- `DashboardPage`
- `AdminDashboardPage`
- `AdminCoursesPage`
- `ManageUsersPage`
- `CoursesPage`
- `AssignmentsPage`
- `ReportsPage`
- `ProfilePage`
- `HelpPage`

## Practice Scenarios

- Login with empty fields and assert the validation message.
- Login as a standard user with `student@example.com` / `password123`, then assert standard dashboard navigation.
- Login as an admin user with `admin@example.com` / `admin123`, then assert admin dashboard navigation.
- Register a student and assert the success message.
- Navigate between all pages using the top navigation links.
- Interact with the lesson preview iframe and assert that notes can be saved inside the frame.
- Add a draft course as an admin and assert it appears at the top of the course table.
- Publish a draft course as an admin and assert the status changes to Published.
- Filter users by role/status/search text and assert the visible user count.
- Suspend and activate a user account and assert the status message.
- Search courses by name and filter courses by subject and level.
- Locate a specific course card by heading text and click its button.
- Find an assignment table row by assignment name and mark it complete.
- Open and close the assignment modal.
- Download an assignment brief and assert the downloaded filename.
- Upload an assignment file and assert the selected filename and submission message.
- Filter reports by subject and status, then assert the visible row count message.
- Expand a report detail panel and assert its text.
- Save profile settings and assert the confirmation message.
- Use help tabs, FAQ accordions, quick links, and the support form.

## Locator Types Included

- `getByRole`
- `getByLabel`
- `getByPlaceholder`
- `getByText`
- `getByTestId`
- CSS IDs and classes
- Repeated elements for `nth()` and `filter()`
- Table row and descendant locators
- File upload and download events
- Iframe locators with nested controls
- Modal, tab, accordion, and dynamic message assertions

No completed Playwright tests or POM solution files are included, so students can design their own framework structure.
