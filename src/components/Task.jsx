import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/taskSlice';

/**
 * Task component displays a single task item.
 * @param {Object} props.task - Task object {id, description, isDone}
 */
const Task = ({ task }) => {
  // Local state for handling the edit mode
  const [isEditing, setIsEditing] = useState(false);
  // Local state for the updated description during editing
  const [newDescription, setNewDescription] = useState(task.description);
  const dispatch = useDispatch();

  /**
   * Dispatches the edit action and exits edit mode
   */
  const handleEdit = () => {
    if (newDescription.trim()) {
      dispatch(editTask({ id: task.id, description: newDescription }));
      setIsEditing(false);
    }
  };

  return (
    <div className="task-item">
      {isEditing ? (
        // Render edit mode UI
        <div style={{ display: 'flex', width: '100%', gap: '5px' }}>
          <input
            type="text"
            className="edit-input"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            style={{ flexGrow: 1 }}
          />
          <button onClick={handleEdit}>Save</button>
          <button onClick={() => setIsEditing(false)} style={{ backgroundColor: '#dc3545' }}>Cancel</button>
        </div>
      ) : (
        // Render display mode UI
        <>
          <input
            type="checkbox"
            checked={task.isDone}
            onChange={() => dispatch(toggleTask(task.id))}
          />
          <span className={`task-description ${task.isDone ? 'done' : ''}`}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#28a745' }}>Edit</button>
        </>
      )}
    </div>
  );
};

export default Task;
