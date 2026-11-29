import { configureStore } from '@reduxjs/toolkit';
import libGroupReducer from './slices/libGroupSlice';
import formReducer from './slices/formSlice';

const smsStore = configureStore({
  reducer: {
       libGroup:libGroupReducer,
    formSlice:formReducer
  }
})

export default smsStore;