let savedTasks = JSON.parse(localStorage.getItem('savedTasks')) || [];

function rendersavedTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';
  savedTasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;
    li.style.textDecoration = task.completed ? 'line-through' : 'none';

    // Toggle complete
    li.addEventListener('click', () => {
      savedTasks[index].completed = !savedTasks[index].completed;
      saveAndRender();
    });

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = '❌';
    delBtn.addEventListener('click', () => {
      savedTasks.splice(index, 1);
      saveAndRender();
    });

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function saveAndRender() {
  localStorage.setItem('savedTasks', JSON.stringify(savedTasks));
  rendersavedTasks();
}

document.getElementById('add-task-btn').addEventListener('click', () => {
  const input = document.getElementById('task-input');
  const text = input.value.trim();
  console.log(text)
  if (text !== '') {
    savedTasks.push({ text, completed: false });
    input.value = '';
    saveAndRender();
  }
});

rendersavedTasks();
