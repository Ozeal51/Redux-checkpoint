import { createSlice } from '@reduxjs/toolkit';

/**
 * Initial state for the tasks slice
 * @property {Array} tasks - Array of task objects {id, description, isDone}
 * @property {string} filter - Current filter status ('all', 'done', 'notDone')
 */
const initialState = {
  tasks: [
    { id: 1, description: 'Learn Redux', isDone: false },
    { id: 2, description: 'Build a Todo App', isDone: true },
  ],
  filter: 'all', // all, done, notDone
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    /**
     * Action to add a new task
     * @param {string} action.payload - The description of the new task
     */
    addTask: (state, action) => {
      state.tasks.push({
        id: Date.now(), // Generate a unique ID using current timestamp
        description: action.payload,
        isDone: false, // New tasks are not done by default
      });
    },
    /**
     * Action to toggle the completion status of a task
     * @param {number} action.payload - The ID of the task to toggle
     */
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    /**
     * Action to edit the description of an existing task
     * @param {Object} action.payload - {id, description}
     */
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.description = description;
      }
    },
    /**
     * Action to update the task filter
     * @param {string} action.payload - The new filter value ('all', 'done', 'notDone')
     */
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
