import React from 'react'
import Sidebar from '../components/Sidebar/Sidebar'
import Dashboard1 from '../components/Dashboard1/Dashboard1'
function App() {
  return (
    <div className=" grid gap-4 p-4 [grid-template-columns:220px_1fr]">
      <Sidebar />
      <Dashboard1 />
    </div>
  )
}

export default App
