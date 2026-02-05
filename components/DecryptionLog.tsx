
import React from 'react';

const LogEntry: React.FC<{
  percent: string;
  tag: string;
  description: string;
  isActive?: boolean;
}> = ({ percent, tag, description, isActive }) => {
  return (
    <div className={`flex gap-4 font-mono text-sm md:text-base ${isActive ? 'text-white' : 'text-gray-500'}`}>
      <span className="text-[#8b0000] font-bold shrink-0">[{percent}]</span>
      <div className="flex flex-col gap-1">
        <span className="font-bold tracking-widest uppercase">{tag}:</span>
        <span className="leading-tight">{description}</span>
      </div>
    </div>
  );
};

export const DecryptionLog: React.FC = () => {
  return (
    <section className="bg-[#0f0f0f] border border-[#333] p-6 md:p-8 relative">
      <div className="absolute top-0 right-0 p-2 text-[10px] text-gray-600 uppercase font-mono tracking-tighter">
        Decryption_Log_v4.2.log
      </div>
      
      <div className="mb-10 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        <h2 className="text-white font-bold tracking-widest uppercase text-lg">System_Sync_Protocol</h2>
      </div>

      <div className="space-y-10 relative pl-4 md:pl-8">
        {/* Timeline Line */}
        <div className="absolute left-[3px] md:left-[7px] top-2 bottom-2 w-[1px] bg-[#333]"></div>
        
        <LogEntry 
          percent="00%"
          tag="System Boot"
          description="$DATA Launched on Raydium. Initial sector handshake complete."
          isActive
        />
        
        <LogEntry 
          percent="25%"
          tag="Sector_Scan"
          description="Initial viral leak. Narrative stabilization. Community formation around the drive."
          isActive
        />

        <LogEntry 
          percent="50%"
          tag="File_Unseal"
          description="High-tier 'evidence' meme-pack release. Unveiling the identities behind the encryption."
        />

        <LogEntry 
          percent="100%"
          tag="Global_Sync"
          description="The drive is public. The truth is immutable. Decentralized dominance established."
        />
      </div>

      <div className="mt-12 pt-6 border-t border-[#222] text-xs text-gray-600 font-mono italic">
         USER_AUTHORIZED_ACCESS_GRANTED
        <br />
         SECURE_CONNECTION_ESTABLISHED_PORT_88
      </div>
    </section>
  );
};
