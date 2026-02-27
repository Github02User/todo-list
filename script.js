let todoItems = [];
const todoInput = document.querySelector('.todo-input'); // Corrected class name
const completedTodosDiv = document.querySelector('.completed-todos');
const uncompletedToDosDiv = document.querySelector('.uncompleted-todos');

// get todo list on first boot 
window.onload = () => {
    let storageTodoItems = localStorage.getItem('todoItems');
    if (storageTodoItems != null) {
        todoItems = JSON.parse(storageTodoItems);
    }
    render();
}

// get the content typed into the input
todoInput.onkeydown = (e) => {
    let value = e.target.value.replace(/^\s+/, "");
    if (value && e.keyCode == 13) {
        addToDo(value);
        todoInput.value = '';
        todoInput.focus();
    }
}

// add todo 
function addToDo(text) {
    todoItems.push({
        id: Date.now(),
        text,
        completed: false
    });

    saveAndRender();
}

// remove ToDo
function removeToDo(id) {
    todoItems = todoItems.filter(todo => todo.id !== Number(id));
    saveAndRender();
}

// mark as completed
function markAsCompleted(id) {
    todoItems = todoItems.map(todo => {
        if (todo.id === Number(id)) {
            todo.completed = true;
        }
        return todo;
    });
    saveAndRender();
}

// mark as uncompleted
function markAsUncompleted(id) {
    todoItems = todoItems.map(todo => {
        if (todo.id === Number(id)) {
            todo.completed = false;
        }
        return todo;
    });
    saveAndRender();
}

// save in localstorage
function save() {
    localStorage.setItem('todoItems', JSON.stringify(todoItems));
}

// render
function render() {
    let uncompletedToDos = todoItems.filter(item => !item.completed);
    let completedTodos = todoItems.filter(item => item.completed);

    completedTodosDiv.innerHTML = '';
    uncompletedToDosDiv.innerHTML = '';

    if (uncompletedToDos.length > 0) {
        uncompletedToDos.forEach(todo => {
            uncompletedToDosDiv.append(createToDoElement(todo));
        });
    } else {
        uncompletedToDosDiv.innerHTML = `<div class='empty'>no uncompleted tasks left</div>`;
    }

    if (completedTodos.length > 0) {
        completedTodosDiv.innerHTML = `<div class='completed-titles'>Completed (${completedTodos.length}/${todoItems.length})</div>`;
        completedTodos.forEach(todo => {
            completedTodosDiv.append(createToDoElement(todo));
        });
    }
}

// save and render
function saveAndRender() {
    save();
    render();
}

// create todo list item
function createToDoElement(todo) {
    // create todo list container
    const todoDiv = document.createElement('div');
    todoDiv.setAttribute('data-id', todo.id);
    todoDiv.className = 'todo-item';

    // create todo item text
    const todoTextSpan = document.createElement('span');
    todoTextSpan.innerHTML = todo.text;

    // checkbox for list
    const todoInputCheckbox = document.createElement('input');
    todoInputCheckbox.type = 'checkbox';
    todoInputCheckbox.checked = todo.completed;
    todoInputCheckbox.onclick = (e) => {
        let id = e.target.closest('.todo-item').dataset.id;
        e.target.checked ? markAsCompleted(id) : markAsUncompleted(id);
    };

    // delete button for list 
    const todoRemoveBtn = document.createElement('a');
    todoRemoveBtn.href = '#';
    todoRemoveBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-x"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`;
    todoRemoveBtn.onclick = (e) => {
        let id = e.target.closest('.todo-item').dataset.id;
        removeToDo(id);
    };

    todoTextSpan.prepend(todoInputCheckbox);
    todoDiv.appendChild(todoTextSpan);
    todoDiv.appendChild(todoRemoveBtn);

    return todoDiv;
}
