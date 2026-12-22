import { SearchIcon, PanelLeft } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme, toggleSnow } from '../features/themeSlice'
import { MoonIcon, SunIcon, Snowflake } from 'lucide-react'
import { assets } from '../assets/assets'
import { UserButton } from '@clerk/clerk-react'
import { dark } from '@clerk/themes'

const Navbar = ({ setIsSidebarOpen }) => {

    const dispatch = useDispatch();
    const { theme, snowEnabled } = useSelector(state => state.theme);

    return (
        <div className="w-full bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-3 sm:px-6 xl:px-16 py-2.5 sm:py-3 flex-shrink-0">
            <div className="flex items-center justify-between gap-2 max-w-6xl mx-auto">
                {/* Left section */}
                <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                    {/* Sidebar Trigger */}
                    <button onClick={() => setIsSidebarOpen((prev) => !prev)} className="sm:hidden p-1.5 rounded-lg transition-colors text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 shrink-0" aria-label="Toggle sidebar">
                        <PanelLeft size={20} />
                    </button>

                    {/* Search Input */}
                    <div className="relative flex-1 min-w-0 max-w-sm">
                        <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-400 size-3.5" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-8 pr-2 sm:pr-4 py-1.5 sm:py-2 w-full bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-md text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>
                </div>

                {/* Right section */}
                <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">

                    {/* Snow Toggle */}
                    <button
                        onClick={() => dispatch(toggleSnow())}
                        title={snowEnabled ? "Disable snow" : "Enable snow"}
                        aria-label={snowEnabled ? "Disable snow effect" : "Enable snow effect"}
                        className={`size-8 flex items-center justify-center shadow rounded-lg transition hover:scale-105 active:scale-95 ${
                            snowEnabled
                                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-500 dark:text-blue-300 ring-1 ring-blue-200 dark:ring-blue-800"
                                : "bg-white dark:bg-zinc-800 text-gray-400 dark:text-zinc-500"
                        }`}
                    >
                        <Snowflake className="size-4" />
                    </button>

                    {/* Theme Toggle */}
                    <button onClick={() => dispatch(toggleTheme())} className="size-8 flex items-center justify-center bg-white dark:bg-zinc-800 shadow rounded-lg transition hover:scale-105 active:scale-95">
                        {
                            theme === "light"
                                ? (<MoonIcon className="size-4 text-gray-800 dark:text-gray-200" />)
                                : (<SunIcon className="size-4 text-yellow-400" />)
                        }
                    </button>

                    {/* User Button */}
                    <UserButton
                        appearance={{
                            baseTheme: theme === 'dark' ? dark : undefined,
                        }}
                        userProfileProps={{
                            appearance: {
                                baseTheme: theme === 'dark' ? dark : undefined,
                            },
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default Navbar
