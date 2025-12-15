import React from 'react'

import { Outlet } from 'react-router-dom'
import AdminSideBar from './AdminSideBar'

const AdminLayout = () => {
    return (
        <div className='h-screen flex flex-col'>


            <div className='flex flex-1'>
                <div className=' fixed  left-0 bottom-0 z-40 bg-white'>
                    <AdminSideBar />
                </div>
                <main className='flex-1 ml-0 lg:ml-59 overflow-auto'>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default AdminLayout
