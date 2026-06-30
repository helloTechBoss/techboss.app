import { TBHeader, TBFooter, TBContactStrip, TBPageHero, YELLOW } from '../components';

const APP_PLANS = [
  { name:'Basic', zh:'基本計劃', price:'HK$3,800', period:'one-time', highlight:false, tag:'', features:['App with up to 5 modules','Basic branding (logo + colours)','iOS & Android publishing','3 months free maintenance','Email support'], notIncl:['Custom integrations','Analytics dashboard'] },
  { name:'Deluxe', zh:'豪華計劃', price:'HK$9,800', period:'one-time', highlight:true, tag:'BEST VALUE', features:['App with up to 15 modules','Full custom branding & UI','Payment gateway integration','Loyalty / membership module','Push notification system','6 months free maintenance','WhatsApp priority support','Analytics dashboard'], notIncl:[] },
  { name:'Gold', zh:'黃金計劃', price:'HK$28,800', period:'one-time', highlight:false, tag:'', features:['Unlimited modules','Full bespoke UI design','ERP / POS integration','IoT device integration','Multi-language support','Admin dashboard (web)','12 months maintenance','Dedicated account manager'], notIncl:[] },
];

const COURSE_PLANS = [
  { name:'One-Day Workshop', zh:'一日工作坊', price:'HK$880', period:'/person', features:['ChatGPT masterclass','AI content creation','Lunch included','Certificate'] },
  { name:'Tech Boss Course', zh:'波士學堂課程', price:'HK$3,800', period:'/person', features:['8 sessions (16 hours)','No-code app building','AI marketing tools','Startup business model','Private community','Certificate'] },
  { name:'1-on-1 Mentoring', zh:'一對一輔導', price:'HK$1,200', period:'/hour', features:['Personalized advice','Business strategy','Tech stack review','Follow-up resources'] },
];

export default function PricingPage() {
  return (
    <>
      <TBHeader />
      <main>
        <TBPageHero label="Pricing · 收費方案" title="Simple, Transparent" titleYellow="Pricing." sub="No hidden fees. No surprises. Choose the plan that fits your stage and budget." />

        <section className="tb-section" style={{ background: '#000' }}>
          <div className="tb-container">
            <span className="tb-label">App Development</span>
            <h2 className="tb-h2" style={{ marginBottom: 12 }}>App Builder Plans</h2>
            <div className="tb-gold-bar" />
            <div className="tb-grid-3">
              {APP_PLANS.map(p => (
                <div key={p.name} style={{ background: p.highlight ? '#111' : '#0a0a0a', border: p.highlight ? `2px solid ${YELLOW}` : '1px solid #111', padding: '48px 36px', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                  {p.tag && <div style={{ position: 'absolute', top: -1, left: 32, background: YELLOW, color: '#000', fontSize: 10, fontWeight: 700, fontFamily: 'Montserrat,sans-serif', letterSpacing: '0.12em', padding: '4px 14px' }}>{p.tag}</div>}
                  <div style={{ fontSize: 11, color: '#555', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>{p.zh}</div>
                  <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 22, color: '#fff', marginBottom: 12 }}>{p.name}</h3>
                  <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem,3vw,2.2rem)', color: p.highlight ? YELLOW : '#fff' }}>{p.price}</div>
                  <div style={{ fontSize: 12, color: '#555', marginBottom: 28 }}>{p.period}</div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                    {p.features.map(f => <li key={f} style={{ display: 'flex', gap: 10, fontSize: 13, color: '#aaa' }}><span style={{ color: YELLOW, flexShrink: 0 }}>✓</span>{f}</li>)}
                    {p.notIncl.map(f => <li key={f} style={{ display: 'flex', gap: 10, fontSize: 13, color: '#333' }}><span style={{ color: '#333', flexShrink: 0 }}>✕</span>{f}</li>)}
                  </ul>
                  <a href="https://wa.me/85292318254" target="_blank" rel="noreferrer" className={p.highlight ? 'tb-btn-yellow' : 'tb-btn-outline'} style={{ marginTop: 32, justifyContent: 'center' }}>Get Started</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="tb-section" style={{ background: '#0a0a0a', borderTop: '1px solid #111' }}>
          <div className="tb-container">
            <span className="tb-label">Education · 教育</span>
            <h2 className="tb-h2" style={{ marginBottom: 12 }}>Course & Training</h2>
            <div className="tb-gold-bar" />
            <div className="tb-grid-3">
              {COURSE_PLANS.map(p => (
                <div key={p.name} className="tb-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="tb-label">{p.zh}</span>
                  <h3 className="tb-h3" style={{ marginBottom: 12 }}>{p.name}</h3>
                  <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 28, color: YELLOW, marginBottom: 4 }}>{p.price}</div>
                  <div style={{ fontSize: 12, color: '#555', marginBottom: 24 }}>{p.period}</div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, marginBottom: 28 }}>
                    {p.features.map(f => <li key={f} style={{ display: 'flex', gap: 10, fontSize: 13, color: '#aaa' }}><span style={{ color: YELLOW, flexShrink: 0 }}>✓</span>{f}</li>)}
                  </ul>
                  <a href="https://wa.me/85292318254" target="_blank" rel="noreferrer" className="tb-btn-yellow">Enquire</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="tb-section" style={{ background: '#000', borderTop: '1px solid #111' }}>
          <div className="tb-container" style={{ maxWidth: 720, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="tb-label">FAQ</span>
              <h2 className="tb-h2" style={{ marginBottom: 12 }}>Common Questions</h2>
              <div className="tb-gold-bar" style={{ margin: '0 auto' }} />
            </div>
            {[
              { q:'How long does it take to build my app?', a:'Basic apps typically take 2–3 weeks. Deluxe takes 4–6 weeks. Gold/custom projects are scoped individually.' },
              { q:'Do I need any technical knowledge?', a:'No. Our no-code platform is designed for non-technical users. We handle all technical work — you focus on your business.' },
              { q:'Can I update the app content myself?', a:'Yes. All apps include a dashboard where you can update menus, products, prices, banners, and push notifications without code.' },
              { q:'Is there a monthly subscription fee?', a:'The setup fee is one-time. Optional maintenance plans start from HK$480/month covering bug fixes, OS updates, and minor changes.' },
            ].map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid #111', padding: '28px 0' }}>
                <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 10 }}><span style={{ color: YELLOW, marginRight: 10 }}>Q.</span>{faq.q}</div>
                <p style={{ fontSize: 14, color: '#888', lineHeight: 1.8, paddingLeft: 24 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <TBContactStrip />
      </main>
      <TBFooter />
    </>
  );
}
