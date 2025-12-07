import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './About.jsx'
import Shop from './Shop.jsx'
import Registration from './Registration.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const route=createBrowserRouter([
  {path:"/app", element:<App/>},
  {path:"/about" , element: <About/>},
  {path:"/shop" , element: <Shop/>},
  {path:"/registration" , element: <Registration/>},
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={route}/>
  </StrictMode>,
)
