import Image from 'next/image';
import Link from 'next/link';
import { TBHeader, TBFooter, TBContactStrip, TBPageHero, YELLOW } from '../components';

const ERP = [
  { title:'Clinic & Chinese Medicine ERP', zh:'診所及中醫ERP', icon:'🏥', desc:'Appointment booking, patient records, prescription management, inventory — tailored for HK clinics.' },
  { title:'Property Management System', zh:'物業管理系統', icon:'🏢', desc:'Tenant management, maintenance requests, fee collection, and reporting for property companies.' },
  { title:'Inventory & Logistics ERP', zh:'庫存及物流ERP', icon:'📦', desc:'Real-time stock tracking, purchase orders, warehouse management, and delivery optimization.' },
  { title:'Smart Vending Machine IoT', zh:'智能自動售賣機IoT', icon:'🤖', desc:'IoT-connected vending machines with real-time sales data, remote inventory, and cashless payment.' },
  { title:'IoT Smart Farm', zh:'IoT智能農場', icon:'🌱', desc:'Sensor-driven crop monitoring, automated irrigation, environmental controls, and harvest analytics.' },
  { title:'STEAM Classroom System', zh:'STEAM教室系統', icon:'🔬', desc:'Interactive IoT learning environment management, student progress tracking, and curriculum delivery.' },
];

const SCREENS = ['/images/diy-burger.png','/images/diy-calendar.png','/images/diy-payment.png','/images/diy-address.png','/images/diy-cart.png'];

export default function AIProjectPage() {
  return (
    <>
      <TBHeader />
      <main>
        <TBPageHero label="AI Project · AI項目" title="Build Smarter." titleYellow="Powered by AI." sub="從ERP系統到無代碼App Builder，Tech Boss 以AI技術驅動您的業務數碼轉型。" />

        <section style={{ background: '#000', borderBottom: '1px solid #111' }}>
          <div className="tb-grid-2" style={{ minHeight: '60vh' }}>
            <div style={{ padding: '80px 60px 80px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="tb-label">No-Code Platform · 無代碼平台</span>
              <h2 className="tb-h2" style={{ marginBottom: 8 }}>DIY App Builder</h2>
              <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1rem,2vw,1.3rem)', color: YELLOW, marginBottom: 20 }}>Just Like Building a Burger</h3>
              <div className="tb-gold-bar" />
              <p style={{ fontSize: 15, color: '#aaa', lineHeight: 1.85, marginBottom: 32 }}>
                Tech Boss App allows startup owners to build iOS &amp; Android apps without any coding — at the lowest cost with ready-made templates. Our vision: the &ldquo;Squarespace&rdquo; of mobile apps.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
                {['Pick your industry template','Customize colours & branding','Add modules: booking, payment, loyalty','Publish to iOS & Android','Manage from your dashboard'].map(item => (
                  <li key={item} style={{ display: 'flex', gap: 12, fontSize: 14, color: '#aaa' }}><span style={{ color: YELLOW, flexShrink: 0 }}>✦</span>{item}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <a href="https://app.techboss.app" target="_blank" rel="noreferrer" className="tb-btn-yellow">Start Building Free</a>
                <Link href="/pricing" className="tb-btn-outline">View Pricing</Link>
              </div>
            </div>
            <div style={{ background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
              <div className="tb-diy-screens" style={{ maxWidth: 480, width: '100%' }}>
                {SCREENS.map((s, i) => (
                  <div key={i} style={{ background: '#111', borderRadius: 14, overflow: 'hidden', padding: 6 }}>
                    <Image src={s} alt={`Screen ${i+1}`} width={160} height={300} style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="tb-section" style={{ background: '#000' }}>
          <div className="tb-container">
            <span className="tb-label">Enterprise Solutions</span>
            <h2 className="tb-h2" style={{ marginBottom: 12 }}>ERP & IoT Systems</h2>
            <div className="tb-gold-bar" />
            <p style={{ fontSize: 15, color: '#888', maxWidth: 600, marginBottom: 64, lineHeight: 1.8 }}>Award-winning ERP systems built for Hong Kong businesses — recognized by Cyberport HK Tech 300 and PolyU Microfund.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2 }}>
              {ERP.map(s => (
                <div key={s.title} className="tb-card">
                  <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                  <h3 className="tb-h3" style={{ marginBottom: 6 }}>{s.title}</h3>
                  <div style={{ fontSize: 11, color: '#555', marginBottom: 16 }}>{s.zh}</div>
                  <p style={{ fontSize: 13, color: '#888', lineHeight: 1.75 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="tb-grid-2" style={{ background: '#0a0a0a', borderTop: '1px solid #111', minHeight: '50vh' }}>
          <div style={{ overflow: 'hidden', minHeight: 400 }}>
            <Image src="/images/mascot-tshirts.jpg" alt="Tech Boss" width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ padding: '80px 80px 80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span className="tb-label">Awards · 獎項</span>
            <h2 className="tb-h2" style={{ marginBottom: 12 }}>Award-Winning Team</h2>
            <div className="tb-gold-bar" />
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
              {[['2023','Cyberport HK Tech 300','City University of Hong Kong'],['2023','PolyU Microfund','The Hong Kong Polytechnic University']].map(([y,t,o]) => (
                <li key={t} style={{ borderLeft: `3px solid ${YELLOW}`, paddingLeft: 20 }}>
                  <div style={{ fontSize: 11, color: YELLOW, fontFamily: 'Montserrat,sans-serif', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 4 }}>{y}</div>
                  <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 4 }}>{t}</div>
                  <div style={{ fontSize: 12, color: '#555' }}>{o}</div>
                </li>
              ))}
            </ul>
            <Link href="/our-story" className="tb-btn-yellow" style={{ width: 'fit-content' }}>Our Story →</Link>
          </div>
        </section>

        <TBContactStrip />
      </main>
      <TBFooter />
    </>
  );
}
