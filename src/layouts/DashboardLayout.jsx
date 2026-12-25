
import Sidebar from '../Component/sidebar'
import HeaderTopBar from '../Component/HeaderTopBar'
import { Outlet } from 'react-router-dom'

function DashboardLayout() {
  return (
      <div className="flex min-h-screen flex-col scrollbar-none md:h-screen md:min-h-0 md:flex-row">
        <Sidebar />
        <div className="w-full min-w-0 flex-1 overflow-auto scrollbar-thin md:w-8/10">
            <HeaderTopBar/>
            <Outlet />
        </div>
    </div>
  )
}

export default DashboardLayout
