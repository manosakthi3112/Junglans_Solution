import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SecurityComplianceSection() {
  const [activeBadgeIndex, setActiveBadgeIndex] = useState(0);

  const complianceBadges = [
    {
      title: "Air-Gapped & Zero-Telemetry",
      tag: "ARCHITECTURE",
      desc: "Independently verifiable controls guaranteeing data privacy, operational security, and confidentiality."
    },
    {
      title: "Zero-Trust Architecture",
      tag: "SECURITY",
      desc: "Strict verification model ensuring no entity inside or outside the network is trusted by default."
    },
    {
      title: "100% Offline Ready",
      tag: "PRIVACY",
      desc: "Operates with zero internet connectivity requirements, ideal for classified or air-gapped enterprise environments."
    },
    {
      title: "End-to-End Encryption",
      tag: "ENCRYPTION",
      desc: "Cryptographic protocols ensuring data is encrypted on-device before storage or optional transit."
    },
    {
      title: "HIPAA & GDPR Compliant",
      tag: "AUDITABILITY",
      desc: "Designed to meet global regulatory standards for personal health information and privacy laws."
    }
  ];

  return (
    <div className="rounded-xl p-6 sm:p-8 md:p-12 bg-white border border-[#A7F3D0] my-10 sm:my-16 shadow-sm">
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="font-mono text-xs text-[#047857] mb-3 font-medium uppercase tracking-widest">
          ENTERPRISE SECURITY &amp; AUDITABILITY
        </div>
        <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#08090c] tracking-[-0.02em]">
          Built for Mission-Critical Defense &amp; Enterprise Security
        </h2>
        <p className="font-body text-sm sm:text-base text-slate-600 mt-3">
          Our 20 software products adhere to strict enterprise security standards with zero external telemetry.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 mb-8 font-mono text-xs">
        {complianceBadges.map((badge, idx) => (
          <button
            key={idx}
            onClick={() => setActiveBadgeIndex(idx)}
            className={`p-3.5 sm:p-4 rounded-xl border transition text-left cursor-pointer ${
              activeBadgeIndex === idx
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'bg-[#F4FBF7] text-[#08090c] border-[#A7F3D0] hover:bg-[#ECFDF5]'
            }`}
          >
            <span
              className={`text-[9px] font-medium px-2 py-0.5 rounded-full uppercase block w-fit mb-2 ${
                activeBadgeIndex === idx ? 'bg-white/20 text-white' : 'bg-[#ECFDF5] text-[#047857]'
              }`}
            >
              {badge.tag}
            </span>
            <div className="font-medium font-body text-xs sm:text-sm line-clamp-2">{badge.title}</div>
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-6 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0] text-center max-w-2xl mx-auto mb-6">
        <div className="font-mono text-xs text-[#047857] font-medium mb-1 uppercase tracking-wider">
          {complianceBadges[activeBadgeIndex].tag} DETAILS
        </div>
        <h3 className="font-body text-xl sm:text-2xl font-medium text-[#08090c] mb-2">
          {complianceBadges[activeBadgeIndex].title}
        </h3>
        <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed">
          {complianceBadges[activeBadgeIndex].desc}
        </p>
      </div>

      <div className="text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 font-body text-sm bg-[#ECFDF5] hover:bg-[#047857] text-[#047857] hover:text-white border border-[#A7F3D0] px-6 py-3 rounded-lg font-medium transition"
        >
          Inquire About Enterprise Compliance Audits ↗
        </Link>
      </div>
    </div>
  );
}
