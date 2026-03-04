import React from 'react';
import { useSelector } from 'react-redux';

const EliteTemplate = ({ themeColor = '#7c3f00' }) => {
  const biodata = useSelector((state) => state.biodata);
  const { user } = useSelector((state) => state.auth);
  const { personalDetails, contactDetails, educationProfession, familyDetails, profilePhoto } = biodata;

  const showWatermark = !user || !user.isPremium;

  return (
    <div className="h-full w-full relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0f0c08 0%, #1a1108 50%, #0f0c08 100%)', fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', Georgia, serif", minHeight: '100%' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Cinzel:wght@400;600;700&display=swap');
        .elite-root { font-family: 'Cormorant Garamond', Georgia, serif; }
        .elite-name { font-family: 'Playfair Display', Georgia, serif; }
        .elite-label { font-family: 'Cinzel', serif; }
        .gold-text { background: linear-gradient(135deg, #e8c96a 0%, #f5e07a 40%, #c9a84c 70%, #e8c96a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .gold-border { border-color: rgba(201,168,76,0.35); }
        .gold-border-strong { border-color: rgba(201,168,76,0.7); }
        .section-line::after { content: ''; position: absolute; bottom: 0; left: 0; width: 35%; height: 1px; background: rgba(201,168,76,0.8); }
      `}</style>

      {/* Noise texture overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: '180px', opacity: 0.03 }} />

      {/* Outer border frame */}
      <div className="absolute z-10 pointer-events-none gold-border" style={{ inset: 10, border: '1px solid' }} />
      <div className="absolute z-10 pointer-events-none" style={{ inset: 14, border: '1px solid rgba(201,168,76,0.12)' }} />

      {/* Corner ornaments */}
      {[
        { top: 7, left: 7 },
        { top: 7, right: 7, transform: 'scaleX(-1)' },
        { bottom: 7, left: 7, transform: 'scaleY(-1)' },
        { bottom: 7, right: 7, transform: 'scale(-1,-1)' },
      ].map((style, i) => (
        <div key={i} className="absolute z-10 pointer-events-none" style={{ width: 32, height: 32, ...style }}>
          <svg viewBox="0 0 32 32" fill="none" style={{ width: '100%', height: '100%' }}>
            <path d="M2 30 L2 2 L30 2" stroke="rgba(201,168,76,0.85)" strokeWidth="1.5" fill="none" />
            <circle cx="2" cy="2" r="2" fill="rgba(201,168,76,0.9)" />
          </svg>
        </div>
      ))}

      {/* Watermark */}
      {showWatermark && (
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
          <p className="elite-label select-none whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.04)', fontSize: '80px', fontWeight: 700, transform: 'rotate(-38deg)', letterSpacing: '6px', border: '4px solid rgba(255,255,255,0.03)', padding: '12px 24px' }}>ShaadiBio</p>
        </div>
      )}

      {/* Main content */}
      <div className="elite-root relative z-20 p-12">

        {/* Header — name + photo */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="elite-label mb-3" style={{ fontSize: 9, letterSpacing: 5, color: 'rgba(201,168,76,0.6)', textTransform: 'uppercase' }}>✦ &nbsp; Matrimonial Biodata &nbsp; ✦</p>
            <h1 className="elite-name gold-text" style={{ fontSize: 58, fontWeight: 900, fontStyle: 'italic', lineHeight: 1.0, marginBottom: 10 }}>
              {personalDetails.fullName?.split(' ')[0]} <br />
              <span style={{ fontWeight: 400 }}>{personalDetails.fullName?.split(' ').slice(1).join(' ')}</span>
            </h1>
            <div className="flex items-center gap-3" style={{ marginTop: 8 }}>
              <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg, rgba(201,168,76,0.8), transparent)' }} />
              <span style={{ color: 'rgba(201,168,76,0.7)', fontSize: 10 }}>◆</span>
              <div style={{ width: 48, height: 1, background: 'linear-gradient(270deg, rgba(201,168,76,0.8), transparent)' }} />
            </div>
          </div>

          {profilePhoto && (
            <div style={{ padding: 3, background: 'linear-gradient(135deg, #e8c96a, #c9a84c, #e8c96a)', borderRadius: 2, boxShadow: '0 0 30px rgba(201,168,76,0.25)' }}>
              <div style={{ padding: 3, background: '#0f0c08', borderRadius: 1 }}>
                <img src={profilePhoto} className="object-cover" style={{ width: 110, height: 138, borderRadius: 1, display: 'block' }} alt="Profile" />
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-10">
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), rgba(201,168,76,0.2))' }} />
          <span style={{ color: 'rgba(201,168,76,0.5)', fontSize: 8, letterSpacing: 4 }}>◆ ◆ ◆</span>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(270deg, transparent, rgba(201,168,76,0.4), rgba(201,168,76,0.2))' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>

          {/* Personal + Contact */}
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h3 className="elite-label section-line relative pb-3 mb-5" style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: 4, color: 'rgba(201,168,76,0.85)', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>Personal</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ['Born', personalDetails.dateOfBirth],
                  ['Height', personalDetails.height],
                  ['Religion', personalDetails.religion],
                  ['Caste', personalDetails.caste],
                  ['Status', personalDetails.maritalStatus],
                ].map(([label, value]) => (
                  <li key={label} className="flex justify-between items-baseline" style={{ fontSize: 13 }}>
                    <span style={{ color: 'rgba(255,255,255,0.38)', fontStyle: 'italic', fontWeight: 300 }}>{label}</span>
                    <strong style={{ color: 'rgba(255,248,230,0.88)', fontWeight: 600, letterSpacing: 0.3 }}>{value}</strong>
                  </li>
                ))}
              </ul>
            </div>

            {!contactDetails.hideContact && (
              <div>
                <h3 className="elite-label section-line relative pb-3 mb-5" style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: 4, color: 'rgba(201,168,76,0.85)', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>Contact</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    ['Phone', contactDetails.phone],
                    ['Email', contactDetails.email],
                  ].map(([label, value]) => (
                    <li key={label} className="flex justify-between items-baseline" style={{ fontSize: 13 }}>
                      <span style={{ color: 'rgba(255,255,255,0.38)', fontStyle: 'italic', fontWeight: 300 }}>{label}</span>
                      <strong style={{ color: 'rgba(255,248,230,0.88)', fontWeight: 600, letterSpacing: 0.3 }}>{value}</strong>
                    </li>
                  ))}
                  <li style={{ marginTop: 4 }}>
                    <span style={{ color: 'rgba(255,255,255,0.38)', fontSize: 13, fontStyle: 'italic', fontWeight: 300, display: 'block', marginBottom: 4 }}>Address</span>
                    <strong style={{ color: 'rgba(255,248,230,0.82)', fontWeight: 600, fontSize: 13, lineHeight: 1.5, display: 'block' }}>{contactDetails.address}</strong>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Education & Career */}
          <div>
            <h3 className="elite-label section-line relative pb-3 mb-5" style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: 4, color: 'rgba(201,168,76,0.85)', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>Education &amp; Career</h3>
            <div className="grid grid-cols-3 gap-6">
              {[
                ['Degree', educationProfession.highestDegree],
                ['Profession', educationProfession.profession],
                ['Company', educationProfession.companyName],
              ].map(([label, value]) => (
                <div key={label} style={{ padding: '14px 16px', border: '1px solid rgba(201,168,76,0.15)', background: 'rgba(201,168,76,0.04)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontStyle: 'italic', fontWeight: 300, display: 'block', marginBottom: 6 }}>{label}</span>
                  <strong style={{ color: 'rgba(255,248,230,0.9)', fontWeight: 600, fontSize: 14, lineHeight: 1.3, display: 'block' }}>{value}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Family */}
          <div>
            <h3 className="elite-label section-line relative pb-3 mb-5" style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: 4, color: 'rgba(201,168,76,0.85)', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>Family</h3>
            <div className="grid grid-cols-2 gap-8">
              {[
                { role: 'Father', name: familyDetails.fatherName, occ: familyDetails.fatherOccupation },
                { role: 'Mother', name: familyDetails.motherName, occ: familyDetails.motherOccupation },
              ].map(({ role, name, occ }) => (
                <div key={role} style={{ padding: '14px 16px', borderLeft: '2px solid rgba(201,168,76,0.4)', background: 'rgba(201,168,76,0.03)' }}>
                  <p className="flex justify-between items-baseline mb-1" style={{ fontSize: 13 }}>
                    <span style={{ color: 'rgba(255,255,255,0.38)', fontStyle: 'italic', fontWeight: 300 }}>{role}</span>
                    <strong style={{ color: 'rgba(255,248,230,0.9)', fontWeight: 600 }}>{name}</strong>
                  </p>
                  <p style={{ color: 'rgba(201,168,76,0.55)', fontSize: 11.5, fontStyle: 'italic', textAlign: 'right' }}>{occ}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer ornament */}
        <div className="flex items-center gap-4 mt-12">
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.35))' }} />
          <span style={{ color: 'rgba(201,168,76,0.4)', fontSize: 9, letterSpacing: 5 }}>◆ ◆ ◆</span>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(270deg, transparent, rgba(201,168,76,0.35))' }} />
        </div>

      </div>
    </div>
  );
};

export default EliteTemplate;