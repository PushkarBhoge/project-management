import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import MyTasksSidebar from './MyTasksSidebar'
import ProjectSidebar from './ProjectsSidebar'
import WorkspaceDropdown from './WorkspaceDropdown'
import { FolderOpenIcon, LayoutDashboardIcon, SettingsIcon, UsersIcon } from 'lucide-react'
import { useClerk } from '@clerk/clerk-react'
import { useSelector } from 'react-redux'
import { dark } from '@clerk/themes'
import { assets } from '../assets/assets'

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {

    const {openUserProfile} = useClerk()
    const { theme } = useSelector(state => state.theme)

    const menuItems = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboardIcon },
        { name: 'Projects', href: '/projects', icon: FolderOpenIcon },
        { name: 'Team', href: '/team', icon: UsersIcon },
    ]

    const sidebarRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setIsSidebarOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [setIsSidebarOpen]);

    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-[1px] z-30 sm:hidden transition-opacity duration-300 ease-in-out ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={closeSidebar}
                aria-hidden={!isSidebarOpen}
            />
            <div ref={sidebarRef} className={`z-40 bg-white dark:bg-zinc-900 w-64 max-w-[85vw] sm:w-68 shrink-0 flex flex-col h-screen border-r border-gray-200 dark:border-zinc-800 max-sm:fixed max-sm:top-0 max-sm:left-0 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'max-sm:translate-x-0' : 'max-sm:-translate-x-full'} `} >
            {/* Brand Header */}
            <NavLink to="/" onClick={closeSidebar} className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-200 dark:border-zinc-800 shrink-0 hover:bg-gray-50/70 dark:hover:bg-zinc-800/40 transition-colors">
                <img src={assets.logo_transparent} alt="ProjectFlow Logo" className="size-7 object-contain shrink-0" />
                <span className="font-bold text-base tracking-tight text-gray-900 dark:text-white">
                    Project<span className="text-blue-600 dark:text-blue-400">Flow</span>
                </span>
            </NavLink>
            <WorkspaceDropdown />
            <hr className='border-gray-200 dark:border-zinc-800' />
            <div className='flex-1 overflow-y-scroll no-scrollbar flex flex-col'>
                <div>
                    <div className='p-4'>
                        {menuItems.map((item) => (
                            <NavLink to={item.href} key={item.name} onClick={closeSidebar} className={({ isActive }) => `flex items-center gap-3 py-2 px-4 text-gray-800 dark:text-zinc-100 cursor-pointer rounded transition-all  ${isActive ? 'bg-gray-100 dark:bg-zinc-900 dark:bg-gradient-to-br dark:from-zinc-800 dark:to-zinc-800/50  dark:ring-zinc-800' : 'hover:bg-gray-50 dark:hover:bg-zinc-800/60'}`} >
                                <item.icon size={16} />
                                <p className='text-sm truncate'>{item.name}</p>
                            </NavLink>
                        ))}
                        <button onClick={() => { closeSidebar(); openUserProfile({ appearance: { baseTheme: theme === 'dark' ? dark : undefined } }); }} className='flex w-full items-center gap-3 py-2 px-4 text-gray-800 dark:text-zinc-100 cursor-pointer rounded hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-all'>
                            <SettingsIcon size={16} />
                            <p className='text-sm truncate'>Settings</p>
                        </button>
                    </div>
                    <MyTasksSidebar onNavigate={closeSidebar} />
                    <ProjectSidebar onNavigate={closeSidebar} />
                </div>


            </div>

        </div>
        </>
    )
}

export default Sidebar
