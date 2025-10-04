# Task Manager API

A simple REST API for managing tasks built with Node.js and Express. This project was created as part of the backend engineering launchpad assignment.

## What it does

This API lets you create, read, update, and delete tasks. Each task has a title, description, completion status, and priority level. You can also filter tasks by completion status and priority.

## Getting started

### Prerequisites
- Node.js (version 18 or higher)
- npm

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node app.js
   ```

The server will start on port 3000. You should see "Server is listening on 3000" in your terminal.

## API Endpoints

### Get all tasks
```
GET /tasks
```
Returns all tasks, sorted by creation date (newest first).

**Query parameters:**
- `completed` (optional) - Filter by completion status (`true` or `false`)

**Examples:**
- `GET /tasks` - Get all tasks
- `GET /tasks?completed=true` - Get only completed tasks
- `GET /tasks?completed=false` - Get only incomplete tasks

### Get a specific task
```
GET /tasks/:id
```
Returns a single task by its ID.

**Example:** `GET /tasks/1`

### Create a new task
```
POST /tasks
```
Creates a new task.

**Request body:**
```json
{
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "priority": "medium"
}
```

**Required fields:** `title`, `description`
**Optional fields:** `completed` (default: false), `priority` (default: "medium")
**Valid priorities:** "low", "medium", "high"

### Update a task
```
PUT /tasks/:id
```
Updates an existing task. You can update any combination of fields.

**Request body example:**
```json
{
  "title": "Updated title",
  "completed": true,
  "priority": "high"
}
```

### Delete a task
```
DELETE /tasks/:id
```
Deletes a task by its ID.

### Get tasks by priority
```
GET /tasks/priority/:level
```
Returns all tasks with the specified priority level.

**Valid priority levels:** "low", "medium", "high"

**Examples:**
- `GET /tasks/priority/high`
- `GET /tasks/priority/medium`
- `GET /tasks/priority/low`

## Task Structure

Each task has the following structure:
```json
{
  "id": 1,
  "title": "Set up environment",
  "description": "Install Node.js, npm, and git",
  "completed": true,
  "priority": "medium",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

## Testing the API

### Option 1: Using the test script
Run the automated test script:
```bash
node test-endpoints.js
```

### Option 2: Using curl commands
Here are some essential curl commands to test the API:

```bash
# Get all tasks
curl -X GET http://localhost:3000/tasks

# Get a specific task
curl -X GET http://localhost:3000/tasks/1

# Create a new task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Task",
    "description": "This is a new task",
    "completed": false,
    "priority": "high"
  }'

# Update a task
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Task",
    "completed": true,
    "priority": "medium"
  }'

# Delete a task
curl -X DELETE http://localhost:3000/tasks/1

# Get tasks by completion status
curl -X GET "http://localhost:3000/tasks?completed=true"

# Get tasks by priority
curl -X GET http://localhost:3000/tasks/priority/high"
```

### Option 3: Using Postman
Import the following endpoints into Postman:

**Base URL:** `http://localhost:3000`

1. **GET** `/tasks` - Get all tasks
2. **GET** `/tasks/1` - Get task with ID 1
3. **POST** `/tasks` - Create new task
4. **PUT** `/tasks/1` - Update task with ID 1
5. **DELETE** `/tasks/1` - Delete task with ID 1
6. **GET** `/tasks?completed=true` - Get completed tasks
7. **GET** `/tasks/priority/high` - Get high priority tasks

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created (for new tasks)
- `400` - Bad Request (validation errors)
- `404` - Not Found (task doesn't exist)

Error responses include a descriptive message:
```json
{
  "error": "Task not found"
}
```

## Validation Rules

- **Title:** Required, must be a non-empty string
- **Description:** Required, must be a non-empty string
- **Completed:** Must be a boolean value (true/false)
- **Priority:** Must be one of: "low", "medium", "high"
- **Task ID:** Must be a positive number

## Sample Data

The API starts with sample tasks loaded from `task.json`. These include various development setup tasks with different completion statuses and priorities.

## Notes

- Tasks are stored in memory, so data will be lost when the server restarts
- The API automatically assigns creation timestamps to new tasks
- Existing tasks from `task.json` get default priority and timestamp values
- All string inputs are trimmed to remove extra whitespace

## Common Issues

**Server won't start:** Make sure you're using Node.js version 18 or higher.

**404 errors:** Check that the task ID exists and is a valid number.

**Validation errors:** Make sure required fields (title, description) are included and not empty.

**Priority errors:** Use only "low", "medium", or "high" for priority values.