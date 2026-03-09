import { configureStore } from '@reduxjs/toolkit';
import taskReducer from './taskSlice';

/**
 * Configure the Redux store with the task reducer
 * The store will have a state structure of { tasks: { tasks: [], filter: '' } }
 */
export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});
