import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, FileText, Mail, Info } from 'lucide-react';

interface LegalContentProps {
  type: 'privacy' | 'terms' | 'contact';
  onBack: () => void;
}

const content = {
  privacy: {
    title: 'Privacy Protocol',
    subtitle: 'SECURE DATA ARCHIVE // P-22',
    icon: <Shield className="w-8 h-8 text-accent" />,
    sections: [
      {
        id: '01',
        label: 'Encryption Standard',
        text: 'All data transmitted within the Strum & Co. archive is protected via 256-bit AES encryption. User identities are isolated and cryptographically secured to prevent unauthorized intercept.'
      },
      {
        id: '02',
        label: 'Collection Parameters',
        text: 'We only log the essential identifiers required for authentication: Operative Name and Email Gateway. We do not track browsing patterns outside of archive interactions.'
      },
      {
        id: '03',
        label: 'Cookie Intelligence',
        text: 'The archive utilizes session-based cookies to maintain your authentication state and cart synchronization. These are temporary artifacts and do not contain PII.'
      },
      {
        id: '04',
        label: 'Archive Logs',
        text: 'Operational logs are maintained for security auditing. These logs include IP access timestamps and identity verification tokens, kept in cold storage for 30 cycles before termination.'
      },
      {
        id: '05',
        label: 'Third-Party Interfacing',
        text: 'Data is strictly contained within our vault. The only external interface is the encrypted WhatsApp gateway used for final dispatch verification and logistics coordination.'
      },
      {
        id: '06',
        label: 'Operative Rights',
        text: 'All registered entities maintain the right to request a full identity purge (Deletion) or archive extract (Access). Requests are processed via the secure contact node within 7 operational cycles.'
      },
      {
        id: '07',
        label: 'Breach Protocol',
        text: 'In the event of a system compromise, all active protocol IDs will be temporarily suspended. Operatives will be notified via their primary email gateway regarding identity reset procedures.'
      }
    ]
  },
  terms: {
    title: 'Service Terms',
    subtitle: 'ARCHIVE ACCESS RULES // T-09',
    icon: <FileText className="w-8 h-8 text-accent" />,
    sections: [
      {
        id: '01',
        label: 'Protocol Registration',
        text: 'Access to high-tier archive units requires a verified Protocol ID. By initiating a session, you agree to maintain the confidentiality of your access tokens and identity keys.'
      },
      {
        id: '02',
        label: 'Archive Acquisition',
        text: 'All listed items represent unique archival units. Availability is confirmed in real-time during the WhatsApp dispatch phase. We reserve the right to halt acquisitions based on logistical constraints.'
      },
      {
        id: '03',
        label: 'Dispatch Logistics',
        text: 'Dispatch execution is finalized individually. Shipping parameters, tax assessments, and specialized handling fees are calculated at the point of encrypted contact.'
      },
      {
        id: '04',
        label: 'The Archive Property',
        text: 'Strum & Co. retains all intellectual rights to archive nomenclature, media assets, and technical documentation. Unauthorized replication of the archive structure is strictly prohibited.'
      },
      {
        id: '05',
        label: 'Liability Limitation',
        text: 'Our liability is strictly limited to the verified acquisition value of the individual unit. We are not responsible for temporal delays or logistical discrepancies beyond our primary control nodes.'
      },
      {
        id: '06',
        label: 'Terminal Termination',
        text: 'We reserve the right to terminate any active protocol ID or session without prior notification if a breach of archival security or etiquette is detected.'
      }
    ]
  },
  contact: {
    title: 'Archive Support',
    subtitle: 'COMMUNICATION GATEWAY // C-45',
    icon: <Mail className="w-8 h-8 text-accent" />,
    sections: [
      {
        id: '01',
        label: 'Primary Channel',
        text: 'Direct communication is routed via the WhatsApp archive gateway for identity confirmation and real-time support.'
      },
      {
        id: '02',
        label: 'Secure Dispatch',
        text: 'For inquiries regarding current orders, please provide your Archive ID and Order Hash for expedited processing.'
      },
      {
        id: '03',
        label: 'Emergency Override',
        text: 'Manual verification available for complex logistics or bulk archive acquisitions. Reach out via the main contact node.'
      }
    ]
  }
};

export default function LegalContent({ type, onBack }: LegalContentProps) {
  const data = content[type];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto py-32 px-6"
    >
      <button 
        onClick={onBack}
        className="group flex items-center gap-3 mb-16 text-white/40 hover:text-accent transition-colors"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span className="label-tiny">Back to Archive</span>
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-24 pb-12 border-b border-white/10">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            {data.icon}
            <span className="label-tiny text-accent">{data.subtitle}</span>
          </div>
          <h1 className="text-6xl sm:text-7xl md:text-9xl font-display leading-[0.85] uppercase m-0">
            {data.title}
          </h1>
        </div>
      </div>

      <div className="space-y-0">
        {data.sections.map((section) => (
          <div 
            key={section.id} 
            className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16 border-b border-white/5 group hover:bg-white/[0.02] transition-colors"
          >
            <div className="col-span-1 space-y-2">
              <span className="text-4xl font-display text-white/20 group-hover:text-accent transition-colors">
                {section.id}
              </span>
              <p className="label-tiny opacity-40 uppercase tracking-widest">{section.label}</p>
            </div>
            <div className="col-span-3">
              <p className="text-xl md:text-2xl font-bold uppercase tracking-tight text-white/60 leading-relaxed max-w-2xl group-hover:text-white transition-colors">
                {section.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-32 p-12 bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <p className="label-tiny text-accent uppercase tracking-widest flex items-center gap-2">
            <Info className="w-3 h-3" /> System Acknowledgement
          </p>
          <p className="text-sm text-white/40 font-bold uppercase tracking-tight">
            Last Protocol Update: 18 April 2026 // Archive Revision 4.2
          </p>
        </div>
        <button 
          onClick={onBack}
          className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest text-[10px] hover:bg-accent hover:text-white transition-all transform active:scale-95 whitespace-nowrap"
        >
          Return to Vault
        </button>
      </div>
    </motion.div>
  );
}
