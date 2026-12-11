'use client';

import OffCanva from '@/app/ui/offCanva';
import NavLink from '@/app/ui/navLink';
import { useState } from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';


export default function NavBar() {
    
    const [isOpen, setIsOpen] = useState(false);

    return (
    <>
      <div className="bg-white flex items-center justify-between p-5">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      <OffCanva
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Menu"
        position="left"
      >
        <NavLink /> 
      </OffCanva>    
    </>
  );
}
