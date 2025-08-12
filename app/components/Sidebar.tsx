'use client';

import { useState } from 'react';
import { 
  ChartBarIcon, 
  ArrowTrendingUpIcon, 
  BriefcaseIcon, 
  BanknotesIcon,
  PresentationChartLineIcon,
  CurrencyDollarIcon,
  HomeIcon,
  ShoppingCartIcon,
  ChevronRightIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface NavigationItem {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  active?: boolean;
}

const navigationItems: NavigationItem[] = [
  { name: 'Key Indicators', icon: ChartBarIcon, active: true },
  { name: 'Inflation', icon: ArrowTrendingUpIcon },
  { name: 'Employment', icon: BriefcaseIcon },
  { name: 'Interest Rates', icon: BanknotesIcon },
  { name: 'Economic Growth', icon: PresentationChartLineIcon },
  { name: 'Exchange Rates', icon: CurrencyDollarIcon },
  { name: 'Housing', icon: HomeIcon },
  { name: 'Consumer Spending', icon: ShoppingCartIcon },
];

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-80 bg-gray-50 shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:relative lg:z-auto lg:flex lg:flex-col
      `}>
        {/* Mobile close button */}
        <div className="flex justify-end p-4 lg:hidden">
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Header */}
        <div className="px-6 py-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900 mb-1">
            FRED Indicators
          </h1>
          <p className="text-sm text-gray-600">
            Economic Data Dashboard
          </p>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-6">
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.name}>
                <button
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-colors duration-200
                    ${item.active 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <div className="flex items-center">
                    <item.icon className="h-5 w-5 mr-3" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  {!item.active && (
                    <ChevronRightIcon className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 px-6 py-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Data provided by Federal Reserve Economic Data (FRED)
          </p>
        </div>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-30 lg:hidden bg-white p-2 rounded-lg shadow-lg border border-gray-200"
      >
        <Bars3Icon className="h-6 w-6 text-gray-700" />
      </button>
    </>
  );
}