import React from 'react';
import { LayoutGrid, ShoppingCart, Settings, History, Users, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const NavItem = ({ to, icon: Icon, label, active }) => (
    <Link
        to={to}
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active
            ? 'bg-blue-600 text-white shadow-md'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </Link>
);

export const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div className="flex h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-10">
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                        POS System
                    </h1>
                    <p className="text-xs text-slate-500 mt-1">Maldives Edition</p>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <NavItem to="/" icon={LayoutGrid} label="POS" active={location.pathname === '/'} />
                    <NavItem to="/orders" icon={History} label="Orders" active={location.pathname === '/orders'} />
                    <NavItem to="/customers" icon={Users} label="Customers" active={location.pathname === '/customers'} />
                    <NavItem to="/inventory" icon={Menu} label="Inventory" active={location.pathname === '/inventory'} />
                    <NavItem to="/recipes" icon={Menu} label="Recipes" active={location.pathname === '/recipes'} />
                    <NavItem to="/kds" icon={History} label="KDS" active={location.pathname === '/kds'} />
                    <NavItem to="/floor" icon={LayoutGrid} label="Floor" active={location.pathname === '/floor'} />
                    <NavItem to="/reports" icon={History} label="Reports" active={location.pathname === '/reports'} />
                    <NavItem to="/settings" icon={Settings} label="Settings" active={location.pathname === '/settings'} />
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 px-4 py-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold">
                            A
                        </div>
                        <div>
                            <p className="text-sm font-medium">Admin User</p>
                            <p className="text-xs text-emerald-400">Online</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden flex flex-col relative">
                {children}
            </main>
        </div>
    );
};
