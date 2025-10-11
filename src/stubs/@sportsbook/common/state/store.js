// Stub Redux store
import { createStore } from 'redux';

const initialState = {
  balance: 1000,
  user: {
    id: 1,
    name: 'Demo User'
  }
};

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_BALANCE':
      return { ...state, balance: action.payload };
    default:
      return state;
  }
};

export const store = createStore(rootReducer);
