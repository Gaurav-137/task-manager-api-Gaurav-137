const http = require('http');

const baseURL = 'http://localhost:3000';

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => {
                body += chunk;
            });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    data: body ? JSON.parse(body) : null
                });
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function testEndpoints() {
    console.log('Testing Task Manager API with Filtering, Sorting & Priority Features...\n');

    try {
        // Test GET /tasks
        console.log('1. Testing GET /tasks');
        const allTasks = await makeRequest('GET', '/tasks');
        console.log(`Status: ${allTasks.statusCode}`);
        console.log(`Tasks count: ${allTasks.data.length}\n`);

        // Test GET /tasks/:id
        console.log('2. Testing GET /tasks/1');
        const singleTask = await makeRequest('GET', '/tasks/1');
        console.log(`Status: ${singleTask.statusCode}`);
        console.log(`Task: ${JSON.stringify(singleTask.data, null, 2)}\n`);

        // Test POST /tasks with priority
        console.log('3. Testing POST /tasks with priority');
        const newTask = {
            title: 'Test Task',
            description: 'This is a test task',
            completed: false,
            priority: 'high'
        };
        const createdTask = await makeRequest('POST', '/tasks', newTask);
        console.log(`Status: ${createdTask.statusCode}`);
        console.log(`Created task: ${JSON.stringify(createdTask.data, null, 2)}\n`);

        // Test PUT /tasks/:id with priority
        console.log('4. Testing PUT /tasks/' + createdTask.data.id);
        const updateData = {
            title: 'Updated Test Task',
            completed: true,
            priority: 'low'
        };
        const updatedTask = await makeRequest('PUT', `/tasks/${createdTask.data.id}`, updateData);
        console.log(`Status: ${updatedTask.statusCode}`);
        console.log(`Updated task: ${JSON.stringify(updatedTask.data, null, 2)}\n`);

        // Test filtering and priority features
        console.log('5. Testing filtering and priority features');
        
        // Test filtering by completed status
        const completedTasks = await makeRequest('GET', '/tasks?completed=true');
        console.log(`Completed tasks count: ${completedTasks.data.length}`);
        
        const incompleteTasks = await makeRequest('GET', '/tasks?completed=false');
        console.log(`Incomplete tasks count: ${incompleteTasks.data.length}`);
        
        // Test priority filtering
        const highPriorityTasks = await makeRequest('GET', '/tasks/priority/high');
        console.log(`High priority tasks count: ${highPriorityTasks.data.length}`);
        
        const mediumPriorityTasks = await makeRequest('GET', '/tasks/priority/medium');
        console.log(`Medium priority tasks count: ${mediumPriorityTasks.data.length}\n`);
        
        // Test DELETE /tasks/:id
        console.log('6. Testing DELETE /tasks/' + createdTask.data.id);
        const deletedTask = await makeRequest('DELETE', `/tasks/${createdTask.data.id}`);
        console.log(`Status: ${deletedTask.statusCode}`);
        console.log(`Deleted task: ${JSON.stringify(deletedTask.data, null, 2)}\n`);

        // Test validation and error cases
        console.log('7. Testing validation and error cases');
        
        // Invalid ID tests
        const invalidId = await makeRequest('GET', '/tasks/abc');
        console.log(`GET /tasks/abc Status: ${invalidId.statusCode} - ${invalidId.data?.error}`);
        
        // Non-existent task
        const notFound = await makeRequest('GET', '/tasks/999');
        console.log(`GET /tasks/999 Status: ${notFound.statusCode} - ${notFound.data?.error}`);
        
        // Missing title
        const missingTitle = await makeRequest('POST', '/tasks', { description: 'Missing title' });
        console.log(`POST missing title Status: ${missingTitle.statusCode} - ${missingTitle.data?.error}`);
        
        // Missing description
        const missingDesc = await makeRequest('POST', '/tasks', { title: 'Missing description' });
        console.log(`POST missing description Status: ${missingDesc.statusCode} - ${missingDesc.data?.error}`);
        
        // Empty title
        const emptyTitle = await makeRequest('POST', '/tasks', { title: '', description: 'Empty title' });
        console.log(`POST empty title Status: ${emptyTitle.statusCode} - ${emptyTitle.data?.error}`);
        
        // Invalid completed type
        const invalidCompleted = await makeRequest('POST', '/tasks', { 
            title: 'Valid title', 
            description: 'Valid description', 
            completed: 'true' 
        });
        console.log(`POST invalid completed type Status: ${invalidCompleted.statusCode} - ${invalidCompleted.data?.error}`);
        
        // Invalid title type
        const invalidTitleType = await makeRequest('POST', '/tasks', { 
            title: 123, 
            description: 'Valid description' 
        });
        console.log(`POST invalid title type Status: ${invalidTitleType.statusCode} - ${invalidTitleType.data?.error}`);
        
        // PUT with empty title
        const putEmptyTitle = await makeRequest('PUT', '/tasks/1', { title: '' });
        console.log(`PUT empty title Status: ${putEmptyTitle.statusCode} - ${putEmptyTitle.data?.error}`);
        
        // PUT with invalid completed type
        const putInvalidCompleted = await makeRequest('PUT', '/tasks/1', { completed: 'false' });
        console.log(`PUT invalid completed type Status: ${putInvalidCompleted.statusCode} - ${putInvalidCompleted.data?.error}`);
        
        // Invalid priority in POST
        const invalidPriority = await makeRequest('POST', '/tasks', { 
            title: 'Valid title', 
            description: 'Valid description', 
            priority: 'urgent' 
        });
        console.log(`POST invalid priority Status: ${invalidPriority.statusCode} - ${invalidPriority.data?.error}`);
        
        // Invalid priority level in GET
        const invalidPriorityLevel = await makeRequest('GET', '/tasks/priority/urgent');
        console.log(`GET invalid priority level Status: ${invalidPriorityLevel.statusCode} - ${invalidPriorityLevel.data?.error}`);

        console.log('\nAll validation tests completed!');

    } catch (error) {
        console.error('Test failed:', error.message);
    }
}

// Run tests
testEndpoints();