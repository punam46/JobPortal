import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from "./components/auth/Login"
import SignUp from "./components/auth/SignUp"
import Browse from './components/Browse'
import Home from './components/Home'
import JobDescription from './components/JobDescription'
import Jobs from './components/Jobs'
import Profile from './components/Profile'
import PostJobs from './components/admin/PostJobs'
import Companies from './components/admin/Companies'
import CompanyCreate from './components/admin/CompanyCreate'
import CompanySetup from './components/admin/CompanySetup'
import AdminJobs from './components/admin/AdminJobs'
import Applicants from './components/admin/Applicants'
const appRouter = createBrowserRouter([
    {
        path: '/',
        element:<Home/>
    },
    {
        path: '/login',
        element:<Login/>
    },
    {
        path: '/signup',
        element:<SignUp/>
    },
    {
        path: '/jobs',
        element:<Jobs/>
    },
    {
        path: '/description/:id',
        element:<JobDescription/>
    },
    {
        path: '/browse',
        element:<Browse/>
    },
    {
        path: '/profile',
        element:<Profile/>
    },

    //admin ke liye yaha se start hoga

    {
        path: "/admin/companies",
        element:<Companies/>
    },
    {
        path: "/admin/companies/create",
        element:<CompanyCreate/>
    },

    {
        path: "/admin/companies/:id",
        element:<CompanySetup/>
    },

    
    {
        path: "/admin/adminjobs",
        element:<AdminJobs/>
    },

    {
        path: "/admin/adminjobs/create",
        element:<PostJobs/>
    },
   
    {
        path: "/admin/adminjobs/:id/applicants",
        element:<Applicants/>
    },

])

const App = () => {
    return (
      <> 
           
            <RouterProvider router={appRouter} />
            
     </>
  )
}

export default App