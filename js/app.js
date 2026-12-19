const API_URL = 'http://localhost:3000/api/todos';

const todoTitle = document.getElementById('todoTitle');
const todoDescription = document.getElementById('todoDescription');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');

// Fetch all Todos
const getAllTodos = async () => {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message);
        }

        displayTodos(result.data);

    } catch (error) {
        console.error('Error fetching todos:', error);
        todoList.textContent = 'Unable to load todos.';
    }
};


// Display Todos in Table
const displayTodos = (todos) => {
    todoList.innerHTML = '';

    if (todos.length === 0) {
        todoList.innerHTML = `
            <tr>
                <td colspan="5">No todos found.</td>
            </tr>
        `;
        return;
    }

    todos.forEach((todo, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${todo.id}</td>
            <td></td>
            <td></td>
            <td></td>
        `;

        row.children[2].textContent = todo.title;
        row.children[3].textContent = todo.description || 'No description';
        row.children[4].textContent = todo.status;

        todoList.appendChild(row);
    });
};

// Add Todo
const addTodo = async () => {
    try {
        const title = todoTitle.value.trim();
        const description = todoDescription.value.trim();

        if (!title) {
            alert('Please enter a todo title');
            return;
        }

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                description
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Failed to create todo');
        }

        todoTitle.value = '';
        todoDescription.value = '';

        await getAllTodos();

    } catch (error) {
        console.error('Error adding todo:', error);
        alert(error.message);
    }
};

// Button Event
addTodoBtn.addEventListener('click', addTodo);

// Load Todos when page opens
getAllTodos();