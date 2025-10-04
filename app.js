const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Error handling middleware for JSON parsing
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON format' });
    }
    next();
});

// Load initial tasks from task.json
let tasks = [];
try {
    const taskData = JSON.parse(fs.readFileSync(path.join(__dirname, 'task.json'), 'utf8'));
    tasks = (taskData.tasks || []).map(task => ({
        ...task,
        priority: task.priority || 'medium',
        createdAt: task.createdAt || new Date().toISOString()
    }));
} catch (error) {
    console.log('No task.json found, starting with empty tasks');
}

// GET /tasks - Retrieve all tasks with filtering and sorting
app.get('/tasks', (req, res) => {
    let filteredTasks = [...tasks];
    
    // Filter by completion status
    if (req.query.completed !== undefined) {
        const completed = req.query.completed === 'true';
        filteredTasks = filteredTasks.filter(task => task.completed === completed);
    }
    
    // Sort by creation date (newest first by default)
    filteredTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json(filteredTasks);
});

// GET /tasks/:id - Retrieve a specific task by ID
app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid task ID. ID must be a positive number' });
    }
    
    const task = tasks.find(t => t.id === id);
    
    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
});

// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
    const { title, description, completed = false, priority = 'medium' } = req.body;
    
    // Validate title
    if (!title || typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
    }
    
    // Validate description
    if (!description || typeof description !== 'string' || description.trim() === '') {
        return res.status(400).json({ error: 'Description is required and must be a non-empty string' });
    }
    
    // Validate completed status
    if (completed !== undefined && typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'Completed status must be a boolean value' });
    }
    
    // Validate priority
    const validPriorities = ['low', 'medium', 'high'];
    if (priority && !validPriorities.includes(priority)) {
        return res.status(400).json({ error: 'Priority must be one of: low, medium, high' });
    }
    
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        title: title.trim(),
        description: description.trim(),
        completed,
        priority,
        createdAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT /tasks/:id - Update an existing task
app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid task ID. ID must be a positive number' });
    }
    
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }
    
    const { title, description, completed, priority } = req.body;
    
    // Validate title if provided
    if (title !== undefined) {
        if (typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({ error: 'Title must be a non-empty string' });
        }
        tasks[taskIndex].title = title.trim();
    }
    
    // Validate description if provided
    if (description !== undefined) {
        if (typeof description !== 'string' || description.trim() === '') {
            return res.status(400).json({ error: 'Description must be a non-empty string' });
        }
        tasks[taskIndex].description = description.trim();
    }
    
    // Validate completed status if provided
    if (completed !== undefined) {
        if (typeof completed !== 'boolean') {
            return res.status(400).json({ error: 'Completed status must be a boolean value' });
        }
        tasks[taskIndex].completed = completed;
    }
    
    // Validate priority if provided
    if (priority !== undefined) {
        const validPriorities = ['low', 'medium', 'high'];
        if (!validPriorities.includes(priority)) {
            return res.status(400).json({ error: 'Priority must be one of: low, medium, high' });
        }
        tasks[taskIndex].priority = priority;
    }
    
    res.json(tasks[taskIndex]);
});

// GET /tasks/priority/:level - Retrieve tasks by priority level
app.get('/tasks/priority/:level', (req, res) => {
    const level = req.params.level.toLowerCase();
    const validPriorities = ['low', 'medium', 'high'];
    
    if (!validPriorities.includes(level)) {
        return res.status(400).json({ error: 'Priority level must be one of: low, medium, high' });
    }
    
    const priorityTasks = tasks.filter(task => task.priority === level);
    // Sort by creation date (newest first)
    priorityTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json(priorityTasks);
});

// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid task ID. ID must be a positive number' });
    }
    
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }
    
    const deletedTask = tasks.splice(taskIndex, 1)[0];
    res.json(deletedTask);
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});

module.exports = app;