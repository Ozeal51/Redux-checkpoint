import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/taskSlice';

/**
 * ListTask component filters and displays the list of tasks.
 */
const ListTask = () => {
  // Extract tasks and current filter from the Redux store
  const { tasks, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  /**
   * Filters tasks based on the current filter state
   */
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true; // Return all tasks if filter is 'all'
  });

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Filter navigation */}
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => dispatch(setFilter('all'))}
        >
          All
        </button>
        <button 
          className={filter === 'done' ? 'active' : ''} 
          onClick={() => dispatch(setFilter('done'))}
        >
          Done
        </button>
        <button 
          className={filter === 'notDone' ? 'active' : ''} 
          onClick={() => dispatch(setFilter('notDone'))}
        >
          Not Done
        </button>
      </div>
      {/* Task list container */}
      <div style={{ width: '100%', maxWidth: '500px' }}>
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))
        ) : (
          <p>No tasks found.</p>
        )}
      </div>
    </div>
  );
};

export default ListTask;
