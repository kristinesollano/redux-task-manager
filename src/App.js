import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask } from './taskSlice';
import './App.css';
import bgImage from './background.jpg'; 

function App() {
  const [taskInput, setTaskInput] = useState('');
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleAddTask = () => {
    if (taskInput.trim() === '') {
      alert("Please enter a task!");
      return;
    }
    dispatch(addTask(taskInput));
    setTaskInput('');
  };

  return (
    <div className="background-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="glass-card">
        <h1>Task Manager</h1>
        
        <div className="input-group">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button onClick={handleAddTask}>Add Task</button>
        </div>

        <h3>My Tasks</h3>
        <ul className="task-list">
          {tasks.map((task, index) => (
            <li key={index} className="task-item">{task}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;