# Task Manager API - cURL Test Commands

## Prerequisites
Start the server first:
```bash
node app.js
```

## Test Commands

### 1. GET /tasks - Retrieve all tasks
```bash
curl -X GET http://localhost:3000/tasks
```

### 2. GET /tasks/:id - Retrieve a specific task
```bash
curl -X GET http://localhost:3000/tasks/1
```

### 3. POST /tasks - Create a new task
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Task",
    "description": "This is a new task created via API",
    "completed": false,
    "priority": "high"
  }'
```

### 4. PUT /tasks/:id - Update an existing task
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Task Title",
    "description": "Updated description",
    "completed": true,
    "priority": "low"
  }'
```

### 5. DELETE /tasks/:id - Delete a task
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

## Extended Features

### 6. GET /tasks with filtering - Filter by completion status
```bash
# Get completed tasks only
curl -X GET "http://localhost:3000/tasks?completed=true"

# Get incomplete tasks only
curl -X GET "http://localhost:3000/tasks?completed=false"
```

### 7. GET /tasks/priority/:level - Get tasks by priority
```bash
# Get high priority tasks
curl -X GET http://localhost:3000/tasks/priority/high

# Get medium priority tasks
curl -X GET http://localhost:3000/tasks/priority/medium

# Get low priority tasks
curl -X GET http://localhost:3000/tasks/priority/low
```

### 8. Create tasks with different priorities
```bash
# High priority task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Urgent Bug Fix",
    "description": "Fix critical production bug",
    "priority": "high"
  }'

# Low priority task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Code Cleanup",
    "description": "Refactor old code",
    "priority": "low"
  }'
```

## Validation & Error Testing

### 1. Invalid Task ID Tests

#### Invalid ID format (non-numeric)
```bash
curl -X GET http://localhost:3000/tasks/abc
```

#### Invalid ID (negative number)
```bash
curl -X GET http://localhost:3000/tasks/-1
```

#### Non-existent task
```bash
curl -X GET http://localhost:3000/tasks/999
```

### 2. POST Validation Tests

#### Missing title
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Missing title"
  }'
```

#### Missing description
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Missing description"
  }'
```

#### Empty title
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "",
    "description": "Empty title test"
  }'
```

#### Empty description
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Empty description test",
    "description": ""
  }'
```

#### Invalid completed type (string instead of boolean)
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid title",
    "description": "Valid description",
    "completed": "true"
  }'
```

#### Invalid priority value
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid title",
    "description": "Valid description",
    "priority": "urgent"
  }'
```

#### Invalid title type (number instead of string)
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": 123,
    "description": "Valid description"
  }'
```

### 3. PUT Validation Tests

#### Update non-existent task
```bash
curl -X PUT http://localhost:3000/tasks/999 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "This will fail"
  }'
```

#### Invalid ID in PUT
```bash
curl -X PUT http://localhost:3000/tasks/abc \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Invalid ID"
  }'
```

#### Empty title in PUT
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": ""
  }'
```

#### Invalid completed type in PUT
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": "false"
  }'
```

#### Invalid priority in PUT
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "priority": "critical"
  }'
```

#### Invalid priority level in GET
```bash
curl -X GET http://localhost:3000/tasks/priority/urgent
```

### 4. DELETE Validation Tests

#### Delete non-existent task
```bash
curl -X DELETE http://localhost:3000/tasks/999
```

#### Invalid ID in DELETE
```bash
curl -X DELETE http://localhost:3000/tasks/abc
```

### 5. Valid Test Cases

#### Valid POST with all fields
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid Task",
    "description": "This is a valid task",
    "completed": true,
    "priority": "high"
  }'
```

#### Valid PUT with partial update
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "priority": "medium"
  }'
```