import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css';
import App from './App';
import Homepage from './Pages/Homepage.jsx';
import reportWebVitals from './reportWebVitals';
import Menu from './Pages/Menu.jsx';
import AboutUs from './Pages/AboutUs.jsx';
import ErrorPage from './Pages/ErrorPage.jsx';
import Contact from './Pages/Contact.jsx';

const router = createBrowserRouter([
  {path: "/", element: <Homepage/>},
  {path: "/menu", element: <Menu/>},
  {path: "/aboutus", element: <AboutUs/>},
  {path: "/contact", element: <Contact/>},
  {path: "*", element: <ErrorPage/>}
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router ={router}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
