import { StrictMode } from 'react'
import './index.css'
import App from './app/app.jsx'
import {ThemeProvider} from "@shared/context/Themecontext";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter >
    <StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </StrictMode>
  </BrowserRouter >,
)
