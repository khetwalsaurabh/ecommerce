// // main.jsx
// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
// import "./components/style.css"
// import { Provider } from 'react-redux';
// import store from "./components/redux/store.js"  // ✅ Fixed: Changed from "./components/redux/store.js" to "./redux/store.js"

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <Provider store={store}>
//       <App />
//     </Provider>
//   </StrictMode>
// )


// // main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./components/style.css"
import { Provider } from 'react-redux';
import store, { persistor } from './components/redux/store.js'; // ✅ Fixed: Changed from "./components/redux/store.js" to "./redux/store.js"
import { PersistGate } from "redux-persist/integration/react";


createRoot(document.getElementById('root')).render(
 <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <App />
    </PersistGate>
  </Provider>
)
