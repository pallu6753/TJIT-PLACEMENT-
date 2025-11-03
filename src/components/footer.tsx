"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
    { href: "/drives", label: "Placement Drives" },
    { href: "/recruiters", label: "Recruiters" },
    { href: "/resources", label: "Resources" },
];


export default function Footer() {
  return (
    <footer className="w-full bg-blue-900/40 text-white/80 mt-16 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* About Us Section */}
          <div className="flex flex-col space-y-4">
             <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-white text-lg">T.John Institute of Technology</span>
            </Link>
             <p className="text-sm hover:text-white transition-colors pt-2">
                <a href="https://tjohncollege.com/page/30/T.%20JOHN%20INSTITUTE%20OF%20TECHNOLOGY" target="_blank" rel="noopener noreferrer">About Us</a>
            </p>
            <p className="text-sm text-white/60">© 2025 T.John Institute of Technology. All Rights Reserved.</p>
          </div>
          
          {/* Quick Links Section */}
          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:08049030555" className="text-sm hover:text-white transition-colors">08049030555</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:tjitplacement@tjohngroup.com" className="text-sm hover:text-white transition-colors">tjitplacement@tjohngroup.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <a href="https://maps.app.goo.gl/9deLTcYaB4b9WJq5A" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-white transition-colors">Location</a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}
