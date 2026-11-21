import React from 'react';

export default function InvitationMessage() {
  return (
    <section id="invitation" className="relative py-20 md:py-28 overflow-hidden" style={{ background:'linear-gradient(180deg,#FFF8ED,#FAF6EF)' }}>

      {/* Large watermark OM */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ fontSize:'22rem',color:'rgba(107,27,42,0.04)',userSelect:'none' }} aria-hidden="true">ॐ</div>

      {/* SVG floral border top */}
      <div style={{ textAlign:'center',marginBottom:0 }}>
        <svg width="100%" height="40" viewBox="0 0 800 40" preserveAspectRatio="xMidYMid meet" fill="none">
          <path d="M0 20 Q200 2 400 20 Q600 38 800 20" stroke="rgba(201,168,76,0.3)" strokeWidth="1" fill="none"/>
          <circle cx="400" cy="20" r="4" fill="rgba(201,168,76,0.4)"/>
          <circle cx="200" cy="11" r="2.5" fill="rgba(201,168,76,0.3)"/>
          <circle cx="600" cy="29" r="2.5" fill="rgba(201,168,76,0.3)"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* Top ornament */}
        <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:16,marginBottom:16 }}>
          <div style={{ flex:1,height:1,background:'linear-gradient(to right,transparent,rgba(201,168,76,0.5))' }}/>
          <span style={{ color:'#C9A84C',fontSize:'1.6rem' }}>✿</span>
          <div style={{ flex:1,height:1,background:'linear-gradient(to left,transparent,rgba(201,168,76,0.5))' }}/>
        </div>

        <p style={{ color:'#C9A84C',fontSize:'0.6rem',letterSpacing:'0.4em',textTransform:'uppercase',fontFamily:"'Lato',sans-serif",marginBottom:16 }}>
          From the Heart
        </p>

        {/* Main card */}
        <div className="relative" style={{
          padding:'clamp(2rem,5vw,3.5rem)',
          border:'1px solid rgba(201,168,76,0.3)',
          background:'rgba(255,252,246,0.9)',
          backdropFilter:'blur(5px)',
        }}>
          {/* Corner decorations */}
          {[['tl',{top:0,left:0}],['tr',{top:0,right:0}],['bl',{bottom:0,left:0}],['br',{bottom:0,right:0}]].map(([k,s])=>(
            <div key={k} style={{
              position:'absolute',width:36,height:36,...s,
              ...(k==='tl'&&{borderTop:'1.5px solid #C9A84C',borderLeft:'1.5px solid #C9A84C'}),
              ...(k==='tr'&&{borderTop:'1.5px solid #C9A84C',borderRight:'1.5px solid #C9A84C'}),
              ...(k==='bl'&&{borderBottom:'1.5px solid #C9A84C',borderLeft:'1.5px solid #C9A84C'}),
              ...(k==='br'&&{borderBottom:'1.5px solid #C9A84C',borderRight:'1.5px solid #C9A84C'}),
            }}/>
          ))}

          {/* Shubhamasthu */}
          <p className="font-script" style={{ color:'#C9A84C',fontSize:'clamp(2.2rem,5vw,3rem)',marginBottom:8 }}>
            Shubhamasthu
          </p>
          <div style={{ width:80,height:1,background:'linear-gradient(to right,transparent,#C9A84C,transparent)',margin:'0 auto 20px' }}/>

          {/* OM */}
          <p style={{ fontSize:'2.2rem',color:'rgba(107,27,42,0.5)',marginBottom:16 }}>ॐ</p>

          <p className="font-serif" style={{ color:'#6B1B2A',fontStyle:'italic',lineHeight:1.9,fontSize:'clamp(1rem,2vw,1.2rem)',marginBottom:20 }}>
            With the blessings of the Almighty and our elders, we cordially invite you and your family to grace this auspicious occasion and bless the newly married couple.
          </p>

          <div style={{ width:100,height:1,background:'linear-gradient(to right,transparent,#C9A84C,transparent)',margin:'0 auto 20px' }}/>

          <p className="font-serif" style={{ color:'#8B6B50',fontStyle:'italic',fontSize:'1rem',marginBottom:24 }}>
            Your presence and blessings are our greatest treasure.
          </p>

          {/* Hosts */}
          <div style={{ marginTop:8 }}>
            <p style={{ color:'#C9A84C',fontSize:'0.6rem',letterSpacing:'0.4em',textTransform:'uppercase',fontFamily:"'Lato',sans-serif",marginBottom:14 }}>
              Hosted by
            </p>
            <p className="font-serif" style={{ color:'#6B1B2A',fontSize:'clamp(1rem,2vw,1.3rem)' }}>Smt. Ganji Baleshwari</p>
            <p style={{ color:'#8B6B50',fontSize:'0.8rem',marginBottom:12 }}>Ex-Councillor</p>
            <div style={{ width:50,height:1,background:'linear-gradient(to right,transparent,#C9A84C,transparent)',margin:'0 auto 12px' }}/>
            <p className="font-serif" style={{ color:'#6B1B2A',fontSize:'clamp(1rem,2vw,1.3rem)' }}>Sri Ganji Venkat Ramulu</p>
            <p style={{ color:'#8B6B50',fontSize:'0.8rem' }}>Ex-Councillor</p>
          </div>
        </div>

        {/* Bottom ornament */}
        <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:16,marginTop:20 }}>
          <div style={{ flex:1,height:1,background:'linear-gradient(to right,transparent,rgba(201,168,76,0.5))' }}/>
          <span style={{ color:'#C9A84C',fontSize:'1.6rem' }}>✿</span>
          <div style={{ flex:1,height:1,background:'linear-gradient(to left,transparent,rgba(201,168,76,0.5))' }}/>
        </div>
      </div>

      {/* SVG floral border bottom */}
      <div style={{ textAlign:'center',marginTop:0 }}>
        <svg width="100%" height="40" viewBox="0 0 800 40" preserveAspectRatio="xMidYMid meet" fill="none">
          <path d="M0 20 Q200 38 400 20 Q600 2 800 20" stroke="rgba(201,168,76,0.3)" strokeWidth="1" fill="none"/>
          <circle cx="400" cy="20" r="4" fill="rgba(201,168,76,0.4)"/>
        </svg>
      </div>
    </section>
  );
}
