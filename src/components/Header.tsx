import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Bell } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-40 h-20 bg-gray-900 rounded-sm flex items-center justify-center">
            <span className="text-white text-xs font-bold">
            <img src="/Agilysys-Logo-v1.svg" alt="AB Icon" className="w-40 h-20 ml-1 filter invert" />
            </span>
          </div>
    
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Home</a>
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Services</a>
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">About Us</a>
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Contact</a>
        </nav>

        {/* User Section */}
        <div className="flex items-center space-x-4">
          <Bell className="w-5 h-5 text-gray-600" />
          <Avatar className="w-8 h-8">
            <AvatarImage src="/lovable-uploads/f2976622-5beb-48af-bff7-f45f952374e3.png" alt="User" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
};

export default Header;
