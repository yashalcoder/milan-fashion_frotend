import React, { useState, useEffect } from "react";
import { Sparkles, Phone, ShoppingCart, User } from "lucide-react";

const LuxuryFashionStylist = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Lato:wght@300;400;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Lato', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        .heading-font {
          font-family: 'Cormorant Garamond', serif;
        }
        
        .luxury-button {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .luxury-button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .luxury-button:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .stat-card {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .stat-card:hover {
          transform: translateY(-8px);
        }
        
        .fade-in {
          animation: fadeIn 1s ease-in;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .nav-link {
          position: relative;
          transition: color 0.3s ease;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background: #D4AF37;
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .hero-overlay {
          background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%);
        }
        
        .glass-effect {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.95);
        }
      `}</style>

      {/* Footer */}
      <footer className="bg-neutral-950 text-neutral-400 py-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="heading-font text-white text-xl mb-6 font-light">
                Global Fashion Stylist
              </div>
              <p className="text-sm font-light leading-relaxed">
                Bringing Milan's luxury fashion experience directly to you.
              </p>
            </div>
            {[
              {
                title: "Services",
                items: [
                  "Personal Styling",
                  "Wardrobe Consultation",
                  "Shopping Assistance",
                  "Virtual Sessions",
                ],
              },
              {
                title: "Company",
                items: ["About Us", "Our Team", "Careers", "Press"],
              },
              {
                title: "Legal",
                items: [
                  "Privacy Policy",
                  "Terms of Service",
                  "Cookie Policy",
                  "Refund Policy",
                ],
              },
            ].map((col, idx) => (
              <div key={idx}>
                <div className="text-white text-sm tracking-widest uppercase mb-6 font-normal">
                  {col.title}
                </div>
                <ul className="space-y-3">
                  {col.items.map((item, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-sm font-light hover:text-white transition-colors duration-300"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm font-light">
              © 2025 Global Fashion Stylist. All rights reserved.
            </p>
            <div className="flex space-x-8">
              {["Instagram", "Facebook", "Twitter", "Pinterest"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-sm font-light hover:text-white transition-colors duration-300"
                  >
                    {social}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LuxuryFashionStylist;
