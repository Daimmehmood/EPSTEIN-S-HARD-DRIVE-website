
import React, { useState, useEffect } from 'react';
import { TerminalHeader } from './components/TerminalHeader';
import { EvidenceFolders } from './components/EvidenceFolders';
import { DecryptionLog } from './components/DecryptionLog';
import { DisclaimerFooter } from './components/DisclaimerFooter';
import { AudioService } from './services/audioService';

const App: React.FC = () => {
  const [isBooted, setIsBooted] = useState(false);

  // Play a typewriter click sound on any button interaction
  const handleInteraction = () => {
    AudioService.playClick();
  };

  return (
    <div 
      className="relative min-h-screen selection:bg-[#8b0000] selection:text-white"
      onClick={handleInteraction}
    >
      {/* Global Overlays */}
      <div className="noise fixed inset-0 z-50 pointer-events-none"></div>
      <div className="scanline"></div>
      
      {/* Evidence Room Background */}
      <div 
        className="fixed inset-0 z-0 opacity-20 grayscale brightness-50"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=2070')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'contrast(1.2) brightness(0.7)'
        }}
      ></div>

      <main className="relative z-10 max-w-5xl mx-auto px-4 py-8 md:py-16">
        <TerminalHeader />
        
        <div className="mt-20 space-y-32">
          <EvidenceFolders />
          <DecryptionLog />
        </div>

        <DisclaimerFooter />
      </main>
    </div>
  );
};

export default App;
