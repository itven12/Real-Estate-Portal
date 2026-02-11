import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Logo className="h-10 w-auto mb-4 bg-white/10 p-2 rounded" />
            <p className="text-sm">
              Your trusted partner for finding the perfect home in Tamil Nadu. 
              Connecting buyers and sellers with trust and transparency.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Properties</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="hover:text-white">Buy in Chennai</a></li>
              <li><a href="#" className="hover:text-white">Buy in Coimbatore</a></li>
              <li><a href="#" className="hover:text-white">Rentals</a></li>
              <li><a href="#" className="hover:text-white">Commercial</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Contact</h3>
            <ul className="mt-4 space-y-4">
              <li>help@homehub.in</li>
              <li>+91 44 1234 5678</li>
              <li>Chennai, Tamil Nadu, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-700 pt-8 text-center">
          <p className="text-base">&copy; 2023 HomeHub Real Estate Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;