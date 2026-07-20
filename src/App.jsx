import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Component/Header'
import Sidebar from './Component/Sidebar'

import Users from './Pages/Users/Users'
import Dashboard from './Pages/Dashboard/Dashboard'

function App() {
  

  return (
    <>
     <BrowserRouter>
     {/* body --> 2 lines */}
     <div className="admin-shell">
        <div className="sidebar-backdrop" data-sidebar-close></div>
        {/* header */}
        <div className="admin-main">
     <Header/>


     
     <Sidebar/>

     <Routes>
      <Route path="/" element={<Dashboard/>} />
      
      <Route path="/users" element={<Users/>} />
     </Routes>
     </div>
     </div>
     </BrowserRouter>
    </>
  )
}

export default App
