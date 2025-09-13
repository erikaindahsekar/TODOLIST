document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    // Function to create and add a new task
    function addTask(taskText) {
        // Create list item
        const li = document.createElement('li');

        // Create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        // Use a unique ID for the label to link to
        const taskId = `task-${Date.now()}-${Math.random()}`;
        checkbox.id = taskId;

        // Create label
        const label = document.createElement('label');
        label.htmlFor = taskId;
        label.textContent = taskText;

        // Add event listener for editing on double click
        label.addEventListener('dblclick', () => {
            const input = document.createElement('input');
            input.type = 'text';
            input.value = label.textContent;
            input.className = 'edit-input'; // For styling

            // Replace label with input
            li.replaceChild(input, label);
            input.focus();

            const saveChanges = () => {
                const newText = input.value.trim();
                if (newText) {
                    label.textContent = newText;
                }
                // Replace input with label
                li.replaceChild(label, input);
            };

            // Save on blur (losing focus)
            input.addEventListener('blur', saveChanges);

            // Save on 'Enter' key press
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    saveChanges();
                }
            });
        });

        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '&times;'; // A simple 'x' for delete
        deleteBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this task?')) {
                // Add a fade-out animation before removing the task
                li.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                li.style.opacity = '0';
                li.style.transform = 'translateX(20px)';
                setTimeout(() => li.remove(), 300);
            }
        });

        // Append elements to the list item
        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(deleteBtn);

        // Append list item to the to-do list
        todoList.appendChild(li);
    }

    // Event listener for form submission
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = todoInput.value.trim();

        if (taskText !== '') {
            addTask(taskText);
            todoInput.value = '';
            todoInput.focus();
        }
    });
});