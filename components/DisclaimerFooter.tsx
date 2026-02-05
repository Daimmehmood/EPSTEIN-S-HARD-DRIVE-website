
import React from 'react';

export const DisclaimerFooter: React.FC = () => {
  return (
    <footer className="mt-32 pb-16 border-t-4 border-double border-[#333] pt-12">
      <div className="bg-[#111] p-8 border border-[#222] text-center space-y-4">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 border-2 border-gray-600 rounded-full flex items-center justify-center grayscale opacity-50">
             <span className="font-bold text-2xl">FBI</span>
          </div>
        </div>
        
        <h3 className="text-white font-bold text-sm tracking-[0.4em] uppercase">Security Disclaimer</h3>
        
        <div className="max-w-2xl mx-auto text-gray-500 font-mono text-[10px] md:text-xs leading-relaxed uppercase tracking-tight space-y-4">
          <p>
            Warning: This data is decentralized and resides on an immutable ledger. 
            The St. James Archive reconstruction project is a community-driven forensic initiative. 
            No central authority can redact, alter, or remove this archive from the distributed network. 
            By proceeding, you acknowledge that you are accessing unredacted metadata. 
            Proceed at your own risk. Digital forensics are final.
          </p>
          <p className="text-[#8b0000] font-bold border-2 border-[#8b0000] p-2 inline-block">
            NOTICE: This is a "for fun purpose" project. $DATA is a decentralized meme token. 
            It has no intrinsic value and should be treated as a social experiment and entertainment archive only.
          </p>
        </div>

        <div className="pt-8 text-gray-700 text-[10px] tracking-widest uppercase">
          &copy; 2005-2024 DEPT_OF_DECENTRALIZATION // ALL DATA IS PERMANENT
        </div>
      </div>
    </footer>
  );
};
