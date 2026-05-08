import React from 'react'
import Login from '../pages/Login'
import { BrowserRouter , Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard'

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Login />} />
                <Route path='/Dashboard' element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    )
}

export default Router