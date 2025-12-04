import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
// import Home from './Pages/Home.jsx'
import CreateTenant from './Pages/CreateTenant.jsx'

let router = createBrowserRouter([
  {
    path : "",
    element: <Layout/>,
    children: [
      // {
      //   path :"/",
      //   element: <Home/>
      // },
        {
        path :"/",
        element: <CreateTenant/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}/>
)
