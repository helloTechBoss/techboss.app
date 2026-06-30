import Image from 'next/image';
import { TBHeader, TBFooter, TBContactStrip, TBPageHero, YELLOW } from '../components';

const APP_CLIENTS = [
  { src:'/images/client-pet-iot.png', name:'Pet IoT App', cat:'IoT / Pet Care' },
  { src:'/images/client-job.jpg', name:'Job Platform', cat:'Recruitment' },
  { src:'/images/client-travel.png', name:'Travel Platform', cat:'Travel & Tours' },
  { src:'/images/client-cat.jpg', name:'Coffee Cat', cat:'F&B' },
  { src:'/images/client-lobo.jpg', name:'Lobo Lobo', cat:'Fashion' },
  { src:'/images/client-bag.png', name:'Bag Brand', cat:'Retail' },
  { src:'/images/client-rfood.png', name:'Food Delivery', cat:'F&B / Delivery' },
  { src:'/images/client-petclothing.png', name:'Pet Clothing', cat:'Pet / Fashion' },
];

const BRAND_IMGS = ['/images/brand-1.png','/images/brand-2.png','/images/brand-3.png','/images/brand-4.png','/images/brand-5.png','/images/brand-6.png','/images/brand-7.png'];

const TESTIMONIALS = [
  { name:'Vivian Poon', role:'Hong Kong Fashion Designer', content:'Tech Boss built my brand app in just 2 weeks. The no-code platform is amazing — I can update products myself without any tech knowledge.' },
  { name:'Coffee Cat Team', role:'F&B Startup', content:'The loyalty program module transformed our customer retention. Our repeat purchase rate increased by 40% after launching with Tech Boss.' },
  { name:'Pet IoT Founder', role:'IoT Pet Care Startup', content:'The IoT integration was seamless. Real-time pet monitoring data flowing through our app — something we thought would cost 10x more.' },
];

export default function ClientsPage() {
  return (
    <>
      <TBHeader />
      <main>
        <TBPageHero label="Our Clients · 客戶案例" title="Trusted by" titleYellow="50+ HK Startups" sub="Tech Boss 已協助超過50間香港初創企業及中小企業建立自己的應用程式，實現數碼轉型。" />

        <section style={{ background: '#0a0a0a', padding: '48px 0', borderBottom: '1px solid #111' }}>
          <div className="tb-container">
            <div className="tb-grid-4">
              {[['50+','Apps Launched'],['10+','Industries'],['3','Years'],['95%','Satisfaction']].map(([n,l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: YELLOW }}>{n}</div>
                  <div style={{ fontSize: 13, color: '#666', marginTop: 8 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="tb-section" style={{ background: '#000' }}>
          <div className="tb-container" style={{ marginBottom: 48 }}>
            <span className="tb-label">App Development</span>
            <h2 className="tb-h2" style={{ marginBottom: 12 }}>Our App Clients</h2>
            <div className="tb-gold-bar" />
          </div>
          <div className="tb-clients">
            {APP_CLIENTS.map(c => (
              <div key={c.name} style={{ position: 'relative', overflow: 'hidden' }}>
                <Image src={c.src} alt={c.name} width={400} height={300} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.88),transparent)', padding: '28px 16px 12px' }}>
                  <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 13, color: '#fff' }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: YELLOW, marginTop: 3 }}>{c.cat}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="tb-container" style={{ marginTop: 48, textAlign: 'center' }}>
            <a href="https://wa.me/85292318254" target="_blank" rel="noreferrer" className="tb-btn-yellow">Build Your App</a>
          </div>
        </section>

        <section className="tb-section" style={{ background: '#0a0a0a', borderTop: '1px solid #111' }}>
          <div className="tb-container">
            <span className="tb-label">Branding & Design</span>
            <h2 className="tb-h2" style={{ marginBottom: 12 }}>Branding Clients</h2>
            <div className="tb-gold-bar" />
            <div className="tb-branding">
              {BRAND_IMGS.map((src, i) => (
                <div key={i} style={{ overflow: 'hidden' }}>
                  <Image src={src} alt={`Brand ${i+1}`} width={300} height={225} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
                </div>
              ))}
              <div style={{ background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10, padding: 20, border: '1px solid #1a1a1a' }}>
                <span style={{ fontFamily: 'Montserrat,sans-serif', fontSize: 24, fontWeight: 900, color: YELLOW }}>+More</span>
                <span style={{ color: '#888', fontSize: 12, textAlign: 'center' }}>New clients weekly</span>
              </div>
            </div>
          </div>
        </section>

        <section className="tb-section" style={{ background: '#000', borderTop: '1px solid #111' }}>
          <div className="tb-container">
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="tb-label">Client Feedback</span>
              <h2 className="tb-h2" style={{ marginBottom: 12 }}>What Our Clients Say</h2>
              <div className="tb-gold-bar" style={{ margin: '0 auto' }} />
            </div>
            <div className="tb-grid-3">
              {TESTIMONIALS.map(t => (
                <div key={t.name} style={{ background: '#111', border: '1px solid #1a1a1a', padding: '40px 32px' }}>
                  <div style={{ fontSize: 32, color: YELLOW, fontFamily: 'Georgia,serif', lineHeight: 1, marginBottom: 20 }}>&ldquo;</div>
                  <p style={{ fontSize: 14, color: '#aaa', lineHeight: 1.85, marginBottom: 28, fontStyle: 'italic' }}>{t.content}</p>
                  <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: 20 }}>
                    <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 14, color: '#fff' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: YELLOW, marginTop: 4 }}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TBContactStrip />
      </main>
      <TBFooter />
    </>
  );
}
