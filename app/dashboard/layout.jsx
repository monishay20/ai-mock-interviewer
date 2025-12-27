// import React from 'react'
// import Header from './_components/Header'
// import './dashboard.css';

// function DashboardLayout({children}) {
//   return (
//     <div className='dashboardBackground relative min-h-screen'>
//       <div className='overlay'></div>
//       <Header />
//       <main>{children}</main>
//     </div>
//   )
// }

// export default DashboardLayout



import React from 'react'
import Header from './_components/Header'
import './dashboard.css'

function DashboardLayout({ children }) {
  return (
    <div className="dashboardBackground relative min-h-screen">
      
      {/* Dark overlay */}
      <div className="overlay"></div>

      {/* Navbar */}
      <div className="relative z-10">
        <Header />
      </div>

      {/* Page Content */}
      <main className="relative z-10 pt-15 px-6 md:px-10">
        {children}
      </main>
    </div>
  )
}

export default DashboardLayout


