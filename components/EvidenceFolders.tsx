
import React from 'react';

const Polaroid: React.FC<{ src: string; caption: string; rotation?: string }> = ({ src, caption, rotation = "rotate-2" }) => (
    <div className={`inline-block p-4 bg-white shadow-xl border border-gray-200 transform ${rotation} hover:rotate-0 transition-transform duration-300 w-64`}>
        <div className="relative aspect-square overflow-hidden bg-gray-100 mb-4 border border-black/5">
            <img src={src} className="w-full h-full object-cover grayscale brightness-110 contrast-125" alt="Evidence photo" />
            <div className="absolute inset-0 bg-orange-900/10 pointer-events-none"></div>
        </div>
        <p className="font-serif text-[#333] text-sm text-center font-bold tracking-tight">{caption}</p>
        <div className="absolute top-1 right-1 px-1 bg-red-600 text-white text-[8px] font-bold">EXHIBIT A</div>
    </div>
);

const FolderFile: React.FC<{
  title: string;
  subtitle: string;
  content: string;
  stamp?: string;
  watermark?: string;
  details?: string[];
  marker?: string;
}> = ({ title, subtitle, content, stamp, watermark, details, marker }) => {
  return (
    <div className="relative group transition-all duration-300 hover:z-20">
      {marker && (
          <div className="absolute -left-12 top-0 w-10 h-10 bg-yellow-400 text-black font-black flex items-center justify-center border-2 border-black shadow-md z-30 hidden md:flex">
            {marker}
          </div>
      )}
      <div className="bg-[#e6dcc8] p-8 md:p-12 text-[#1a1a1a] shadow-[15px_15px_40px_rgba(0,0,0,0.6)] border border-[#c4ba9e] transform transition-transform group-hover:-rotate-0.5">
        <div className="paper-grain absolute inset-0 pointer-events-none"></div>
        
        {watermark && (
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none select-none overflow-hidden">
            <span className="text-9xl font-black border-[12px] border-black p-6 -rotate-12 uppercase leading-none">{watermark}</span>
          </div>
        )}

        <div className="relative z-10">
          <header className="border-b-2 border-black/20 pb-4 mb-6 flex justify-between items-start">
            <div>
              <h3 className="font-bold text-xs uppercase tracking-widest text-gray-600 mb-1">{title}</h3>
              <h4 className="text-xl md:text-3xl font-bold uppercase tracking-tighter">{subtitle}</h4>
            </div>
            {stamp && (
              <div className="border-4 border-[#8b0000] text-[#8b0000] font-black px-4 py-1 rotate-12 -mt-6 -mr-6 text-sm md:text-base tracking-tighter uppercase opacity-80 bg-[#e6dcc8]/40 backdrop-blur-sm">
                {stamp}
              </div>
            )}
          </header>

          <div className="space-y-6 leading-relaxed">
            <p className="text-lg md:text-2xl whitespace-pre-wrap italic font-serif">
              "{content}"
            </p>

            {details && (
              <div className="bg-black/5 p-4 border-l-4 border-black/40 font-mono text-sm md:text-base">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {details.map((d, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-[#8b0000] font-bold">»</span> {d}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Scanned edges effect */}
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-black/5 to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
};

export const EvidenceFolders: React.FC = () => {
  return (
    <section className="space-y-16">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-[2px] flex-grow bg-gradient-to-r from-transparent to-[#444]"></div>
        <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-500">Case Documentation</h2>
        <div className="h-[2px] flex-grow bg-gradient-to-l from-transparent to-[#444]"></div>
      </div>

      <div className="grid grid-cols-1 gap-32">
        <FolderFile 
          title="File 001"
          subtitle="The Recovery"
          content="They told the world the drives were wiped. We found the fragments. $DATA is the decentralized reconstruction of the truth. We aren't just a token; we are a permanent record."
          stamp="TOP SECRET"
          marker="B"
        />

        <div className="flex flex-col md:flex-row items-center justify-around gap-12 py-8">
            <Polaroid 
                src="https://raw.githubusercontent.com/Daimmehmood/EPSTEIN-S-HARD-DRIVE/refs/heads/main/unnamed%20(2).jpg" 
                caption="Item #44 - Server Fragment"
                rotation="-rotate-3"
            />
             <Polaroid 
                src="https://raw.githubusercontent.com/Daimmehmood/EPSTEIN-S-HARD-DRIVE/refs/heads/main/unnamed%20(1).jpg" 
                caption="Datacenter Location Log"
                rotation="rotate-6"
            />
        </div>

        <FolderFile 
          title="Case 67"
          subtitle="The Client List"
          content="The names they hidden are locked in the code. As the market cap grows, the 'sectors' stabilize. Holders are the forensic keys to the vault."
          stamp="INTERNAL USE ONLY"
          marker="C"
        />

        <FolderFile 
          title="Exhibit B"
          subtitle="The Ledger"
          content="The economic footprint of the reconstruction. No taxation without verification. Every byte of $DATA is accounted for."
          watermark="CONFIDENTIAL"
          details={[
            "TAX: 0% BUY/SELL",
            "LP: PERMANENTLY BURNED",
            "OWNERSHIP: RENOUNCED",
            "TOTAL SUPPLY: 1B"
          ]}
          marker="D"
        />
      </div>
    </section>
  );
};
