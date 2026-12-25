import { Link } from 'react-router-dom'
import { MdSpaceDashboard } from "react-icons/md";
import { FaShop, FaChartLine  } from "react-icons/fa6";



function Sidebar() {
    return (
        <>
            <div className="w-full shrink-0 border-b border-primary/30 md:w-2/10 md:border-b-0 md:border-r">
                <div className="logo-box flex items-center justify-start gap-2 border-b border-primary/20 bg-green-950 p-2 md:p-0">
                    <img src="/logo.svg" alt="logo" className="w-10 object-cover animate-spin animate-spin-slow md:w-[87px]" />
                    <h5 className="site-name text-lg text-jstext-white md:text-2xl">Doom Store</h5>
                </div>
                <div className="pages flex justify-around md:block">
                    <Link to="/" className="page-item nav-menu-link flex-1 justify-center px-1 text-sm sm:justify-start md:flex-none md:px-2">
                        <MdSpaceDashboard />
                        <span className="text-jstext-white">Dashboard</span>
                    </Link>
                    <Link to="/products" className="page-item nav-menu-link flex-1 justify-center px-1 text-sm sm:justify-start md:flex-none md:px-2">
                        <FaShop />
                        <span className="text-jstext-white">Products</span>
                    </Link>
                    <Link to="/sales" className="page-item nav-menu-link flex-1 justify-center px-1 text-sm sm:justify-start md:flex-none md:px-2">
                        <FaChartLine />
                        <span className="text-jstext-white">Sales</span>
                    </Link>

                </div>
            </div>
        </>
    )
}

export default Sidebar

