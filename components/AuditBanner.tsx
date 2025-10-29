'use client';

export default function AuditBanner() {
  return (
    <>
      <div style={{background:'linear-gradient(135deg, rgba(10,14,39,0.98) 0%, rgba(26,31,58,0.98) 100%)',borderBottom:'1px solid rgba(0,229,255,0.2)',padding:'12px 24px',position:'fixed',top:0,width:'100%',zIndex:10000,backdropFilter:'blur(10px)'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',gap:'20px',flexWrap:'wrap'}}>
          <span style={{color:'#fff',fontSize:'15px',fontWeight:500}}>
            <strong style={{color:'#00e5ff'}}>FREE</strong> AI Readiness Audit - Calculate Your Revenue Losses
          </span>
          <button onClick={()=>(window as any).Calendly?.initPopupWidget({url:'https://calendly.com/jasonriello-corereceptionai/30min'})} style={{background:'linear-gradient(135deg,#00e5ff 0%,#00bcd4 100%)',color:'#0a0e27',border:'none',padding:'10px 24px',borderRadius:'6px',fontWeight:700,fontSize:'14px',cursor:'pointer',boxShadow:'0 4px 15px rgba(0,229,255,0.3)',transition:'all 0.3s ease'}}>
            Get Free Audit
          </button>
        </div>
      </div>
      <div style={{height:'60px'}}></div>
    </>
  );
}
