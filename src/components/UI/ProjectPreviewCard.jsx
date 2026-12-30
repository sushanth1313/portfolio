import React from 'react';

/**
 * Bespoke monochrome architectural UI & system preview showcase for each verified project.
 * Gives recruiters an immediate visual impression of each app's interface or backend topology.
 */
export function ProjectPreviewCard({ project }) {
  const domainLabel = project.links.live
    ? project.links.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/sushanth1313/${project.id === 'spotify-backend' ? 'backend-spotify' : project.id === 'backend-ledger' ? 'backend-ledger' : project.id}`;

  return (
    <div className="project-visual-frame" aria-label={`${project.title} visual preview`}>
      {/* Minimal monochrome browser / console chrome bar */}
      <div className="project-visual-bar">
        <div className="pv-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="pv-url">{domainLabel}</span>
        <span className="pv-status">{project.links.live ? 'LIVE' : 'ARCH'}</span>
      </div>

      {/* Tailored SVG architectural preview canvas */}
      <div className="project-visual-canvas">
        {project.id === 'synapsa-web' && (
          <svg viewBox="0 0 420 155" className="pv-svg" role="img" aria-label="Synapsa Web 3D NOVA preview">
            <rect width="420" height="155" fill="#0E1117" />
            <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
              <line x1="0" y1="38" x2="420" y2="38" />
              <line x1="0" y1="118" x2="420" y2="118" />
              <line x1="150" y1="0" x2="150" y2="155" />
            </g>
            <circle cx="76" cy="78" r="36" fill="none" stroke="#E5E9F0" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="76" cy="78" r="24" fill="rgba(255,255,255,0.06)" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="76" cy="78" r="7" fill="#FFFFFF" />
            <text x="76" y="132" fill="#A7B0BE" fontSize="8" textAnchor="middle" letterSpacing="2">3D AI NOVA</text>
            <rect x="168" y="24" width="110" height="10" rx="2" fill="#FFFFFF" opacity="0.9" />
            <rect x="168" y="42" width="180" height="6" rx="2" fill="#8C95A6" opacity="0.55" />
            <rect x="168" y="62" width="72" height="44" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
            <rect x="248" y="62" width="72" height="44" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
            <rect x="328" y="62" width="72" height="44" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
            <polyline points="178,96 196,80 212,86 230,72" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
            <polyline points="258,92 276,84 294,74 310,78" fill="none" stroke="#C5CCD8" strokeWidth="1.6" />
            <text x="168" y="134" fill="#9DA6B4" fontSize="8" letterSpacing="1.6">REACT · TYPESCRIPT · THREE.JS · GEMINI</text>
          </svg>
        )}

        {project.id === 'smart-land-valuation' && (
          <svg viewBox="0 0 420 155" className="pv-svg" role="img" aria-label="Smart Land Valuation GIS preview">
            <rect width="420" height="155" fill="#101319" />
            {/* Geospatial parcel wireframe */}
            <g stroke="rgba(255,255,255,0.12)" fill="none" strokeWidth="1">
              <polygon points="24,34 115,24 176,58 158,128 38,120" fill="rgba(255,255,255,0.04)" />
              <line x1="24" y1="76" x2="170" y2="76" />
              <line x1="94" y1="26" x2="94" y2="124" />
            </g>
            <circle cx="94" cy="76" r="5" fill="#FFFFFF" />
            <circle cx="94" cy="76" r="14" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" />
            <text x="100" y="142" fill="#9BA4B3" fontSize="8" textAnchor="middle" letterSpacing="1.6">MYSURU GIS PARCEL</text>
            {/* Regression KPI tiles */}
            <rect x="200" y="22" width="94" height="46" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" />
            <text x="212" y="40" fill="#9BA4B3" fontSize="7.5" letterSpacing="1.4">HOLDOUT R²</text>
            <text x="212" y="59" fill="#FFFFFF" fontSize="15" fontWeight="700">0.8511</text>
            <rect x="304" y="22" width="94" height="46" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" />
            <text x="316" y="40" fill="#9BA4B3" fontSize="7.5" letterSpacing="1.4">HOLDOUT MAE</text>
            <text x="316" y="59" fill="#FFFFFF" fontSize="14" fontWeight="700">₹385.80</text>
            <rect x="200" y="80" width="198" height="48" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
            <text x="212" y="99" fill="#C4CBD6" fontSize="8" letterSpacing="1.2">EXTRATREES REGRESSOR · 1,050 RECORDS</text>
            <rect x="212" y="110" width="168" height="5" rx="2.5" fill="rgba(255,255,255,0.14)" />
            <rect x="212" y="110" width="144" height="5" rx="2.5" fill="#FFFFFF" />
          </svg>
        )}

        {project.id === 'chitti-ai' && (
          <svg viewBox="0 0 420 155" className="pv-svg" role="img" aria-label="Chitti AI conversational preview">
            <rect width="420" height="155" fill="#0F1218" />
            <rect x="24" y="20" width="104" height="115" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
            <rect x="34" y="34" width="66" height="6" rx="2" fill="#FFFFFF" opacity="0.85" />
            <rect x="34" y="52" width="80" height="5" rx="2" fill="#8E97A6" opacity="0.45" />
            <rect x="34" y="66" width="70" height="5" rx="2" fill="#8E97A6" opacity="0.45" />
            <rect x="34" y="80" width="76" height="5" rx="2" fill="#8E97A6" opacity="0.45" />
            <rect x="146" y="24" width="250" height="32" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
            <text x="160" y="44" fill="#FFFFFF" fontSize="8.5" letterSpacing="0.8">GEMINI API + LIVE GOOGLE SEARCH GROUNDING</text>
            <rect x="184" y="68" width="212" height="28" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
            <text x="198" y="85" fill="#B8C0CC" fontSize="8" letterSpacing="0.8">GROQ FALLBACK · JWT AUTH · MONGODB</text>
            <rect x="146" y="108" width="250" height="26" rx="13" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.22)" />
            <circle cx="381" cy="121" r="7" fill="#FFFFFF" />
          </svg>
        )}

        {(project.id === 'spotify-backend' || project.id === 'backend-ledger') && (
          <svg viewBox="0 0 420 155" className="pv-svg" role="img" aria-label={`${project.title} API architecture preview`}>
            <rect width="420" height="155" fill="#0E1117" />
            {/* Layered backend pipeline diagram */}
            <rect x="24" y="44" width="96" height="62" rx="5" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.24)" />
            <text x="72" y="72" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontWeight="600">EXPRESS 5</text>
            <text x="72" y="88" fill="#9DA6B4" fontSize="7.5" textAnchor="middle">REST ROUTES</text>

            <line x1="120" y1="75" x2="158" y2="75" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="3 3" />

            <rect x="158" y="44" width="104" height="62" rx="5" fill="rgba(255,255,255,0.08)" stroke="#FFFFFF" />
            <text x="210" y="72" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontWeight="600">JWT + BCRYPT</text>
            <text x="210" y="88" fill="#C4CBD6" fontSize="7.5" textAnchor="middle">
              {project.id === 'spotify-backend' ? 'MULTER · IMAGEKIT' : 'ACCOUNTS · LEDGER'}
            </text>

            <line x1="262" y1="75" x2="300" y2="75" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="3 3" />

            <rect x="300" y="44" width="96" height="62" rx="5" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.24)" />
            <text x="348" y="72" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontWeight="600">MONGODB</text>
            <text x="348" y="88" fill="#9DA6B4" fontSize="7.5" textAnchor="middle">MONGOOSE ODM</text>

            <text x="210" y="136" fill="#9BA4B3" fontSize="8" textAnchor="middle" letterSpacing="1.8">
              {project.id === 'spotify-backend'
                ? 'HTTP-ONLY COOKIES · JEST & SUPERTEST'
                : 'TRANSACTION PIPELINE · NODEMAILER ALERTS'}
            </text>
          </svg>
        )}

        {project.id === 'spy-ai' && (
          <svg viewBox="0 0 420 155" className="pv-svg" role="img" aria-label="Spy AI architecture preview">
            <rect width="420" height="155" fill="#0F1218" />
            <rect x="28" y="24" width="364" height="106" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)" />
            <text x="48" y="54" fill="#FFFFFF" fontSize="13" fontWeight="700" letterSpacing="1.5">SPY AI · CODESTORM 2026</text>
            <text x="48" y="74" fill="#C4CBD6" fontSize="9" letterSpacing="1">2ND PLACE (RUNNER-UP) · NODE.JS ESM + @GOOGLE/GENAI</text>
            <rect x="48" y="92" width="112" height="22" rx="11" fill="#FFFFFF" />
            <text x="104" y="106" fill="#111419" fontSize="8" textAnchor="middle" fontWeight="700">GOOGLE SEARCH</text>
            <rect x="170" y="92" width="122" height="22" rx="11" fill="none" stroke="rgba(255,255,255,0.35)" />
            <text x="231" y="106" fill="#FFFFFF" fontSize="8" textAnchor="middle">EXPRESS ESM API</text>
          </svg>
        )}

        {project.id === 'retina-ai' && (
          <svg viewBox="0 0 420 155" className="pv-svg" role="img" aria-label="Retina AI deep learning preview">
            <rect width="420" height="155" fill="#0E1117" />
            <circle cx="88" cy="78" r="42" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
            <circle cx="88" cy="78" r="28" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="6 3" />
            <circle cx="88" cy="78" r="10" fill="rgba(255,255,255,0.18)" stroke="#FFFFFF" />
            <text x="160" y="52" fill="#FFFFFF" fontSize="12" fontWeight="700" letterSpacing="1.4">RETINA AI · KERAS CNN</text>
            <text x="160" y="72" fill="#B8C0CC" fontSize="8.5" letterSpacing="0.8">DIABETIC RETINOPATHY CLASSIFICATION PIPELINE</text>
            <rect x="160" y="90" width="66" height="22" rx="3" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
            <text x="193" y="104" fill="#FFFFFF" fontSize="7.5" textAnchor="middle">PILLOW</text>
            <rect x="234" y="90" width="66" height="22" rx="3" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
            <text x="267" y="104" fill="#FFFFFF" fontSize="7.5" textAnchor="middle">KERAS</text>
            <rect x="308" y="90" width="66" height="22" rx="3" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
            <text x="341" y="104" fill="#FFFFFF" fontSize="7.5" textAnchor="middle">DOCKER</text>
          </svg>
        )}
      </div>
    </div>
  );
}
