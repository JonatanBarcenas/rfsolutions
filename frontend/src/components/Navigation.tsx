import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, BarChart3, Cloud } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const Navigation: React.FC = () => {

  const navItems = [
    {
      path: '/',
      label: 'Inicio',
      icon: <Home className="w-5 h-5" />
    },
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: <BarChart3 className="w-5 h-5" />
    }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <Cloud className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-white">Wirop</span>
          </motion.div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="nav-link flex items-center space-x-2"
              >
                {item.icon}
                <span className="text-white font-medium">{item.label}</span>
              </Link>
            ))}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;