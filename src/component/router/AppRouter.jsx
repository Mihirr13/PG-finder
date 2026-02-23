import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Login } from '../Login'
import { Signup } from '../Signup'
import { UserNavbar } from '../user/UserNavbar'
import { AdminSidebar } from '../admin/AdminSidebar'
import { UserDetail } from '../user/UserDetail'
import { AdminDetail } from '../admin/AdminDetail'
import { UseEffectDemo } from '../user/UseEffectDemo'
import { GetApiDemo } from '../user/GetApiDemo'

const router =createBrowserRouter([
    {
        path:"/",
        element:<Login/>
    },
    {
        path:"/signup",
        element:<Signup/>
    },
    {
        path:"/user",
        element:<UserNavbar/>,
        children:[
        {path:"userdetail" , element:<UserDetail/>},
        {path:"count" , element:<UseEffectDemo/>},
        {path:"getapi" , element:<GetApiDemo/>}
        ]
    },
    {
        path:"/admin",
        element:<AdminSidebar/>,
        children:[
            {path:"admindetail", element:<AdminDetail/>}
        ]
    }

])

export const AppRouter = () => {
  return <RouterProvider router={router}></RouterProvider>
}
export default AppRouter
