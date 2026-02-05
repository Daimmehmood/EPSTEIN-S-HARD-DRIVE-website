
import React, { useEffect, useState } from 'react';

export const TerminalHeader: React.FC = () => {
  const [statusText, setStatusText] = useState('');
  const fullText = "Status: 1,000,000 Sectors Recovered. No Redactions Possible.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setStatusText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="border-2 border-[#444] bg-[#1a1a1a]/95 backdrop-blur-md p-6 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 p-4 opacity-20 select-none pointer-events-none text-[8px] font-mono leading-none hidden md:block">
        SN: 0422-99-DATA-1B<br/>
        REF: ST_JAMES_DRIVE<br/>
        CHKSUM: 0x9f2a...c3
      </div>
      
      <div className="absolute top-0 left-0 w-full h-1 bg-[#444] opacity-50"></div>
      
      <div className="flex flex-col md:flex-row gap-10 items-center">
        <div className="w-full md:w-1/3 flex justify-center relative">
          {/* Forensic Marker [A] */}
          <div className="absolute -top-4 -left-4 w-10 h-10 bg-yellow-400 text-black font-black flex items-center justify-center border-2 border-black rotate-[-15deg] z-20 shadow-md">
            A
          </div>
          
          <div className="relative p-3 bg-[#e6dcc8] shadow-2xl transform -rotate-1 group">
            <div className="paper-grain absolute inset-0 pointer-events-none"></div>
            <img 
              src="https://raw.githubusercontent.com/Daimmehmood/EPSTEIN-S-HARD-DRIVE/refs/heads/main/unnamed.jpg" 
              alt="EPSTEIN HARD DRIVE" 
              className="w-full h-auto grayscale border border-black/10 glitch-hover transition-transform duration-75"
            />
            {/* Mock Barcode */}
            <div className="mt-2 h-8 w-full bg-black/10 flex items-end justify-center px-1 overflow-hidden opacity-60">
                <div className="flex gap-[1px] w-full h-full items-end">
                    {[...Array(40)].map((_, i) => (
                        <div key={i} className="bg-black" style={{ width: Math.random() > 0.5 ? '2px' : '1px', height: `${40 + Math.random() * 60}%` }}></div>
                    ))}
                </div>
            </div>
            <div className="absolute top-2 right-2 px-2 py-0.5 border-2 border-[#8b0000] text-[#8b0000] font-bold text-[10px] transform rotate-12 opacity-80 select-none bg-[#e6dcc8]/80 backdrop-blur-sm">
              EVIDENCE ID: 001
            </div>
          </div>
        </div>

        <div className="w-full md:w-2/3 space-y-6">
          <div className="space-y-2 relative">
            <div className="absolute -top-6 left-0 text-[10px] text-gray-600 font-mono tracking-tighter">
              [ SECURE_SHELL_ESTABLISHED ]
            </div>
            <h2 className="text-[#8b0000] font-bold text-sm tracking-widest uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-[#8b0000] animate-ping rounded-full"></span>
              Accessing Directory:
            </h2>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              /ST_JAMES_ARCHIVE/<span className="text-gray-500">DRIVE_001</span>
            </h1>
          </div>

          <p className="text-lg text-gray-400 font-mono h-12 border-l-2 border-[#8b0000] pl-4 bg-white/5 flex items-center">
            {statusText}<span className="animate-pulse bg-[#d4d4d4] w-2 h-5 ml-1 inline-block"></span>
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <a 
              href="https://raydium.io" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-[#8b0000] hover:bg-[#a50000] text-white font-bold tracking-[0.2em] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all uppercase"
            >
              [ LOG IN / DECRYPT ]
            </a>
            <div className="px-6 py-4 border border-[#333] flex items-center font-mono text-xs text-gray-500 uppercase">
              SECTORS: 100.0% RECOVERED
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative corner markers */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#555]"></div>
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#555]"></div>
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#555]"></div>
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#555]"></div>
    </section>
  );
};
