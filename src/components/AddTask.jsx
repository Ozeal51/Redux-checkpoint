import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/taskSlice';

/**
 * AddTask component provides an input to add new tasks.
 */
const AddTask = () => {
  // Local state for the new task's description
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  /**
   * Dispatches the addTask action and resets the input field
   */
  const handleAddTask = () => {
    if (description.trim()) {
      dispatch(addTask(description));
      setDescription(''); // Clear input after adding
    }
  };

  return (
    <div className="add-task" style={{ marginBottom: '30px' }}>
      <input
        type="text"
        placeholder="Enter task description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        // Allow adding task by pressing Enter key
        onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
      />
      <button onClick={handleAddTask} style={{ backgroundColor: '#007bff' }}>Add Task</button>
    </div>
  );
};

export default AddTask;
