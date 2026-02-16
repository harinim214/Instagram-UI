import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestions from './Suggestions'

function App() {
  return (
  <div className="container-fluid">
  <div className="row">

    <div className="col-3 col-md-2 p-0">
      <Sidebar />
    </div>

    <div className="col-9 col-md-10">
      <Feed />
    </div>

  </div>
</div>
  )
}

export default App
