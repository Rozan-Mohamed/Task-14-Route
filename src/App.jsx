import { createBrowserRouter, RouterProvider } from "react-router"
import About from "./Pages/About/About"
import BlogDetails from "./Pages/BlogDetails/BlogDetails"
import Blog from "./Pages/Blog/Blog"
import Home from "./Pages/Home/Home"
import NotFound from "./Pages/NotFound/NotFound"
import Layout from "./Pages/Layout"

function App() {

  const routing = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: "home", element: <Home /> },
        { path: "about", element: <About /> },
        { path: "blog", element: <Blog /> },
        { path: "blog/:id", element: <BlogDetails /> },
        { path: "*", element: <NotFound /> },
      ]
    },
  ])

  return (
    <>
      <RouterProvider router={routing} />
    </>
  )
}

export default App
