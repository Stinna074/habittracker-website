const habitInput = document.getElementById('habitInput');
const habitList = document.getElementById('habitList');

let habits = JSON.parse(localStorage.getItem('habits') || '[]');

function saveHabits() {
  localStorage.setItem('habits', JSON.stringify(habits));
}

function render() {
  habitList.innerHTML = '';
  habits.forEach((habit, index) => {
    const li = document.createElement('li');
    li.className = 'habit-item' + (habit.done ? ' done' : '');
    li.innerHTML = `
      <span class="habit-name">${habit.name}</span>
      <div class="actions">
        <button class="btn-done" onclick="toggleDone(${index})">${habit.done ? 'Undo' : 'Done'}</button>
        <button class="btn-delete" onclick="deleteHabit(${index})">Delete</button>
      </div>
    `;
    habitList.appendChild(li);
  });
}

function addHabit() {
  const name = habitInput.value.trim();
  if (!name) return;
  habits.push({ name, done: false });
  habitInput.value = '';
  saveHabits();
  render();
}

function toggleDone(index) {
  habits[index].done = !habits[index].done;
  saveHabits();
  render();
}

function deleteHabit(index) {
  habits.splice(index, 1);
  saveHabits();
  render();
}

habitInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addHabit();
});

render();
