import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './components/Home/Home.jsx'
const routes = createBrowserRouter([
  {
    path:'/',
    element:<Home/>,
  }
])

export default function App() {
  return <RouterProvider router={ routes } >

  </RouterProvider>
}
