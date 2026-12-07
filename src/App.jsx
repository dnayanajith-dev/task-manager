
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // Load saved tasks from LocalStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  const [task, setTask] = useState('');

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add new task
  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task.trim(),
      completed: false
    };

    setTasks(prev => [...prev, newTask]);
    setTask('');
  };

  // Complete or uncomplete task
  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(item => item.id !== id));
  };

  const completedCount = tasks.filter(
    item => item.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app">

      <div className="container">

        <h1>My Task Manager</h1>

        <p className="subtitle">
          Organize your daily activities
        </p>

        {/* Add Task Section */}
        <div className="task-input">

          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') addTask();
            }}
            placeholder="Enter a new task..."
          />

          <button onClick={addTask}>
            + Add Task
          </button>

        </div>

        {/* Task Statistics */}
        <div className="stats">

          <div>
            Total Tasks: {tasks.length}
          </div>

          <div>
            Completed: {completedCount}
          </div>

          <div>
            Pending: {pendingCount}
          </div>

        </div>

        {/* Task List */}
        <div className="task-list">

          {tasks.length === 0 ? (

            <p className="empty">
              No tasks yet. Add your first task!
            </p>

          ) : (

            tasks.map(item => (

              <div className="task-item" key={item.id}>

                <span
                  onClick={() => toggleTask(item.id)}
                  className={
                    item.completed ? 'completed' : ''
                  }
                >
                  {item.completed ? '☑' : '☐'} {item.title}
                </span>

                <button
                  className="delete"
                  onClick={() => deleteTask(item.id)}
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default App;
