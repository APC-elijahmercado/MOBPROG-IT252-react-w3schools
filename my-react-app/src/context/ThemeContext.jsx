import React, { createContext, useReducer } from 'react';

// 1. Create theme context instance
export const ThemeContext = createContext();

// 2. Reducer function handling light/dark mode toggles
const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };
    default:
      return state;
  }
};

// 3. Provider component wrapping children with theme state and dispatch
export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, { darkMode: true });

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};