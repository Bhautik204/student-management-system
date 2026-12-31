import { useRef } from 'react';
import Sidebar from './Sidebar';
import TopNavBar from './TopNavBar';

const Layout = ({ children, fullHeight = false }) => {
  const containerRef = useRef(null);

  return (
    <div className="flex bg-[#F8FAFC] dark:bg-slate-950 min-h-screen font-sans selection:bg-indigo-600 selection:text-white">
      {/* Sidebar - Fixed Position */}
      <Sidebar />

      {/* Main Content Area */}
      <main
        ref={containerRef}
        className={`flex-1 flex flex-col min-h-screen relative ${fullHeight ? 'h-screen overflow-hidden' : ''}`}
      >
        {/* Sticky Top Navigation Bar */}
        <TopNavBar />

        {/* Background Decorative Elements */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[20%] w-[30%] h-[30%] bg-blue-600/5 rounded-full blur-[100px]" />
        </div>

        {/* Dynamic Header / Breadcrumb Space could go here */}

        {/* Content Body */}
        <div className={`flex-1 relative z-10 p-4 md:p-10 ${fullHeight ? 'overflow-y-auto custom-scrollbar' : ''}`}>
          {children}
        </div>

        {/* Global Footer (Optional) */}
        {!fullHeight && (
          <footer className="relative z-10 px-10 py-12 border-t border-slate-100 dark:border-slate-900 bg-white/30 backdrop-blur-sm">
            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="size-6 bg-slate-900 rounded-lg" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">University Academic Node • 2026</span>
              </div>
              <div className="flex gap-8">
                <a href="#" className="text-[10px] font-black text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">Protocol</a>
                <a href="#" className="text-[10px] font-black text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">Archive</a>
                <a href="#" className="text-[10px] font-black text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">End-to-End Encryption</a>
              </div>
            </div>
          </footer>
        )}
      </main>

      {/* Global Inline Styles for Shaders and Custom Scrollbars */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(15, 23, 42, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(15, 23, 42, 0.1);
        }
        
        .text-shadow {
          text-shadow: 0 0 20px rgba(79, 70, 229, 0.1);
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}} />
    </div>
  );
};

export default Layout;
