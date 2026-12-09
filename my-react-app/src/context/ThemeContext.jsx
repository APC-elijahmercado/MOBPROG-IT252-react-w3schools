import React, { createContext, useReducer } from 'react';

// 1. Create theme context instance
export const ThemeContext = createContext();

// 2. Reducer function handling theme toggle actions
const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };
    default:
      return state;
  }
};

// 3. Provider component defaulting to light mode (darkMode: false)
export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, { darkMode: false });

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};