'use client';

import Link from 'next/link';
import Image from 'next/image';
import { TBHeader, TBFooter, AnnouncementBar, Ticker, YELLOW, NAV_LINKS } from './components';

function Hero() {
  return (
    <section className="tb-hero-grid" style={{ background: '#000', minHeight: '88vh', display: 'grid', gridTemplateColumns: '1fr 1fr', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px 60px 80px 80px' }}>
        <span className="tb-label">Tech Boss Limited · 科技波士</span>
        <h1 className="tb-h1" style={{ marginBottom: 24 }}>
          Learn the Future.<br />
          <span style={{ color: YELLOW }}>Be the Future.</span>
        </h1>
        <div className="tb-gold-bar" />
        <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: 15, color: '#aaa', lineHeight: 1.85, marginBottom: 40, maxWidth: 460 }}>
          一個結合AI企業支援、AI個人成長與AI創意孵化的AI平台，專為創業者與創作者而設，助你從靈感走向實踐，成就更有影響力的未來。
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <a href="https://wa.me/85292318254" target="_blank" rel="noreferrer" className="tb-btn-yellow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp Us
          </a>
          <Link href="/corporate-services" className="tb-btn-outline">Our Services</Link>
        </div>
        <div style={{ display: 'flex', gap: 40, marginTop: 64, flexWrap: 'wrap' }}>
          {[['50+','App Clients'],['3','Awards'],['2','Offices'],['5+','Years']].map(([n,l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontSize: 28, fontWeight: 900, color: YELLOW }}>{n}</div>
              <div style={{ fontSize: 12, color: '#555', marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="tb-hero-img-col" style={{ position: 'relative', overflow: 'hidden', background: '#0a0a0a' }}>
        <Image src="/images/hero-tshirt.png" alt="Tech Boss" fill style={{ objectFit: 'contain', padding: 40 }} priority />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #000 0%, transparent 25%)' }} />
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    { zh: '會計及審計', en: 'Account & Audit', icon: '/icons/accounting.png', desc: '企業會計、稅務申報、年度審計及財務管理諮詢服務', href: '/corporate-services' },
    { zh: '公司秘書', en: 'Com Sec', icon: '/icons/comsec.png', desc: '公司成立、周年申報、法定文件管理及公司秘書服務', href: '/corporate-services' },
    { zh: '沙盒商務中心', en: 'Office Booking', icon: '/icons/booking.png', desc: '九龍灣辦公空間、會議室及虛擬辦公室預訂服務', href: '/corporate-services' },
    { zh: '波士學堂', en: 'Tech Boss Course', icon: '/icons/course.png', desc: 'AI工具實戰課程、創業培訓及科技應用工作坊', href: '/pricing' },
  ];
  return (
    <section className="tb-section" style={{ background: '#000' }}>
      <div className="tb-container">
        <span className="tb-label">What We Do</span>
        <h2 className="tb-h2" style={{ marginBottom: 12 }}>Corporate Services</h2>
        <div className="tb-gold-bar" />
        <div className="tb-grid-4">
          {services.map(s => (
            <Link key={s.en} href={s.href} className="tb-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <Image src={s.icon} alt={s.en} width={64} height={64} style={{ width: 56, height: 56, objectFit: 'contain', marginBottom: 20 }} />
              <span className="tb-label" style={{ marginBottom: 4 }}>{s.en}</span>
              <h3 className="tb-h3" style={{ marginBottom: 12 }}>{s.zh}</h3>
              <p style={{ fontSize: 13, color: '#888', lineHeight: 1.7, flex: 1 }}>{s.desc}</p>
              <div style={{ marginTop: 20, color: YELLOW, fontSize: 13, fontWeight: 700, fontFamily: 'Montserrat,sans-serif' }}>Learn More →</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WelcomeSection() {
  return (
    <section className="tb-grid-2" style={{ background: '#0a0a0a', minHeight: '55vh' }}>
      <div style={{ padding: '80px 60px 80px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 600 }}>
        <span className="tb-label">About Us · 關於我們</span>
        <h2 className="tb-h2" style={{ marginBottom: 12 }}>Welcome to Tech Boss</h2>
        <div className="tb-gold-bar" />
        <p style={{ fontSize: 15, color: '#aaa', lineHeight: 1.85, marginBottom: 16 }}>
          一個結合AI企業支援、AI個人成長與AI創意孵化的AI平台，專為創業者與創作者而設。
        </p>
        <p style={{ fontSize: 13, color: '#555', marginBottom: 40 }}>Room 1002B, 10/F, Metro Centre II, 21 Lam Hing St, Kowloon Bay</p>
        <a href="https://wa.me/85292318254" target="_blank" rel="noreferrer" className="tb-btn-yellow" style={{ width: 'fit-content' }}>Contact Us</a>
      </div>
      <div style={{ overflow: 'hidden', minHeight: 400 }}>
        <iframe
          src="https://maps.google.com/maps?q=Metro+Centre+II,+21+Lam+Hing+St,+Kowloon+Bay,+Hong+Kong&output=embed"
          width="100%" height="100%"
          style={{ border: 0, minHeight: 480, filter: 'invert(90%) hue-rotate(180deg)' }}
          loading="lazy" title="Office Location"
        />
      </div>
    </section>
  );
}

function ERPSection() {
  return (
    <section className="tb-grid-2" style={{ background: '#000', minHeight: '55vh' }}>
      <div style={{ overflow: 'hidden', minHeight: 400 }}>
        <Image src="/images/mascot-headset.jpg" alt="Tech Boss" width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ padding: '80px 80px 80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span className="tb-label">Award-Winning Technology</span>
        <h2 className="tb-h2" style={{ marginBottom: 12 }}>ERP Powered by AI</h2>
        <div className="tb-gold-bar" />
        <p style={{ fontSize: 15, color: '#aaa', lineHeight: 1.85, marginBottom: 40 }}>
          Tech Boss, recognized by Cyberport HK Tech 300 (CityU) and PolyU Microfund, specializes in AI-powered ERP systems for clinics, inventory, logistics, and property management. Our IoT solutions include smart vending machines, IoT farms, and STEAM classrooms.
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Link href="/ai-project" className="tb-btn-yellow">AI Solutions</Link>
          <Link href="/our-story" className="tb-btn-outline">Our Story</Link>
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  const clients = [
    { src: '/images/client-pet-iot.png', name: 'Pet IoT App', cat: 'IoT / Pet Care' },
    { src: '/images/client-job.jpg', name: 'Job Platform', cat: 'Recruitment' },
    { src: '/images/client-travel.png', name: 'Travel Platform', cat: 'Travel & Tours' },
    { src: '/images/client-cat.jpg', name: 'Coffee Cat', cat: 'F&B' },
    { src: '/images/client-lobo.jpg', name: 'Lobo Lobo', cat: 'Fashion' },
    { src: '/images/client-bag.png', name: 'Bag Brand', cat: 'Retail' },
    { src: '/images/client-rfood.png', name: 'Food Delivery', cat: 'F&B' },
    { src: '/images/client-petclothing.png', name: 'Pet Clothing', cat: 'Pet / Fashion' },
  ];
  return (
    <section className="tb-section" style={{ background: '#0a0a0a' }}>
      <div className="tb-container" style={{ marginBottom: 48 }}>
        <span className="tb-label">Tech Boss App</span>
        <h2 className="tb-h2" style={{ marginBottom: 12 }}>Client Stories</h2>
        <div className="tb-gold-bar" />
        <p style={{ fontSize: 15, color: '#888', maxWidth: 520 }}>50+ Hong Kong startups launched their app with Tech Boss — without writing a single line of code.</p>
      </div>
      <div className="tb-clients">
        {clients.map(c => (
          <div key={c.name} style={{ position: 'relative', overflow: 'hidden' }}>
            <Image src={c.src} alt={c.name} width={400} height={300} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)', padding: '28px 16px 12px' }}>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 13, color: '#fff' }}>{c.name}</div>
              <div style={{ fontSize: 11, color: YELLOW, marginTop: 3 }}>{c.cat}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="tb-container" style={{ marginTop: 48, textAlign: 'center' }}>
        <Link href="/clients" className="tb-btn-yellow">View All Clients</Link>
      </div>
    </section>
  );
}

function AppBuilderSection() {
  const screens = ['/images/diy-burger.png','/images/diy-calendar.png','/images/diy-payment.png','/images/diy-address.png','/images/diy-cart.png'];
  return (
    <section style={{ background: '#000' }}>
      <div className="tb-section" style={{ paddingBottom: 60 }}>
        <div className="tb-container" style={{ textAlign: 'center' }}>
          <span className="tb-label">No-Code Platform · 無代碼平台</span>
          <h2 className="tb-h2" style={{ marginBottom: 8 }}>DIY Your App</h2>
          <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(1.2rem,2.5vw,1.8rem)', color: YELLOW, marginBottom: 20 }}>Just Like Building a Burger</h3>
          <div className="tb-gold-bar" style={{ margin: '0 auto 32px' }} />
          <p style={{ fontSize: 15, color: '#888', maxWidth: 540, margin: '0 auto 40px', lineHeight: 1.8 }}>
            Tech Boss App allows startup owners to build apps without coding — at the lowest cost with ready-made templates. Our vision: the &ldquo;Squarespace&rdquo; of mobile apps.
          </p>
          <a href="https://app.techboss.app" target="_blank" rel="noreferrer" className="tb-btn-yellow">Start Building Free</a>
        </div>
      </div>
      <div className="tb-container" style={{ paddingBottom: 80 }}>
        <div className="tb-diy-screens">
          {screens.map((s, i) => (
            <div key={i} style={{ background: '#111', borderRadius: 14, overflow: 'hidden', padding: 6 }}>
              <Image src={s} alt={`App screen ${i+1}`} width={160} height={300} style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
            </div>
          ))}
        </div>
      </div>
      <div className="tb-grid-2" style={{ borderTop: '1px solid #111' }}>
        <div style={{ padding: '80px 60px 80px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span className="tb-label">AI App Builder</span>
          <h2 className="tb-h2" style={{ marginBottom: 12 }}>Build Without Coding</h2>
          <div className="tb-gold-bar" />
          <p style={{ fontSize: 15, color: '#aaa', lineHeight: 1.85, marginBottom: 40 }}>
            Pick your industry template, customize your brand colours and logo, add modules — booking, payment, loyalty, push notifications — then publish to iOS &amp; Android in days.
          </p>
          <a href="https://app.techboss.app" target="_blank" rel="noreferrer" className="tb-btn-yellow" style={{ width: 'fit-content' }}>Build Now →</a>
        </div>
        <div style={{ background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', minHeight: 400 }}>
          <Image src="/images/mascot-thumbsup.jpg" alt="Tech Boss App Builder" width={600} height={500} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    </section>
  );
}

function BrandingSection() {
  const imgs = ['/images/brand-1.png','/images/brand-2.png','/images/brand-3.png','/images/brand-4.png','/images/brand-5.png','/images/brand-6.png','/images/brand-7.png'];
  return (
    <section className="tb-section" style={{ background: '#0a0a0a' }}>
      <div className="tb-container">
        <span className="tb-label">Branding & Design</span>
        <h2 className="tb-h2" style={{ marginBottom: 12 }}>Our Branding Clients</h2>
        <div className="tb-gold-bar" />
        <p style={{ fontSize: 14, color: '#666', marginBottom: 48 }}>Whatever it is, the way you tell your story online can make all the difference.</p>
        <div className="tb-branding">
          {imgs.map((src, i) => (
            <div key={i} style={{ overflow: 'hidden' }}>
              <Image src={src} alt={`Brand client ${i+1}`} width={300} height={225} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
            </div>
          ))}
          <div style={{ background: '#111', border: '1px solid #1a1a1a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 20 }}>
            <span style={{ fontFamily: 'Montserrat,sans-serif', fontSize: 24, fontWeight: 900, color: YELLOW }}>50+</span>
            <span style={{ color: '#888', fontSize: 12, textAlign: 'center' }}>Happy Clients</span>
            <Link href="/clients" className="tb-btn-yellow" style={{ fontSize: 12, padding: '10px 18px' }}>View All</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AwardsSection() {
  const timeline = [
    { year: '2022', short: '22', label: 'Dream It', sub: 'Founded Tech Boss' },
    { year: '2023', short: '23', label: 'Build It', sub: 'Cyberport HK Tech 300\nPolyU Microfund' },
    { year: '2024', short: '24', label: 'Grow It', sub: 'Educate It\n50+ App Clients' },
    { year: '2025', short: '25', label: 'Scale It', sub: 'AI Platform Launch' },
  ];
  return (
    <section className="tb-section" style={{ background: '#000' }}>
      <div className="tb-container">
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <span className="tb-label">Recognition</span>
          <h2 className="tb-h2" style={{ marginBottom: 12 }}>Awards & Milestones</h2>
          <div className="tb-gold-bar" style={{ margin: '0 auto' }} />
        </div>
        <div className="tb-timeline">
          {timeline.map(t => (
            <div key={t.year} className="tb-timeline-item">
              <div className="tb-timeline-dot">{t.short}</div>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 18, color: '#fff', marginBottom: 8 }}>{t.year}</div>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 13, color: YELLOW, marginBottom: 8 }}>{t.label}</div>
              <div style={{ fontSize: 12, color: '#555', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{t.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="tb-section" style={{ background: '#0a0a0a', borderTop: '1px solid #111' }}>
      <div className="tb-container">
        <div className="tb-grid-contact">
          <div>
            <span className="tb-label">Get In Touch</span>
            <h2 className="tb-h2" style={{ marginBottom: 12 }}>Let&apos;s Work Together.</h2>
            <div className="tb-gold-bar" />
            <p style={{ fontSize: 15, color: '#888', lineHeight: 1.85, marginBottom: 32 }}>Our specialist will contact you within 24 hours to understand your needs and propose the best solution.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[['Address','Room 1002B, 10/F, Metro Centre II,\n21 Lam Hing St, Kowloon Bay'],['Email','hello@techboss.app'],['WhatsApp','+852 9231 8254']].map(([k,v]) => (
                <div key={k} style={{ fontSize: 13, color: '#555' }}>
                  <strong style={{ color: '#aaa', display: 'block', marginBottom: 3 }}>{k}</strong>
                  <span style={{ whiteSpace: 'pre-line' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div><label className="tb-form-label">First Name</label><input className="tb-form-input" placeholder="First Name" /></div>
              <div><label className="tb-form-label">Last Name</label><input className="tb-form-input" placeholder="Last Name" /></div>
            </div>
            <div><label className="tb-form-label">Email <span style={{ color: YELLOW }}>*</span></label><input type="email" className="tb-form-input" placeholder="your@email.com" /></div>
            <div>
              <label className="tb-form-label">Phone</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <select className="tb-form-input" style={{ width: 90, flexShrink: 0 }}><option>+852</option><option>+86</option><option>+1</option></select>
                <input className="tb-form-input" style={{ flex: 1 }} placeholder="Phone number" />
              </div>
            </div>
            <div>
              <label className="tb-form-label">Your Need</label>
              <input className="tb-form-input" placeholder="Company / Product" style={{ marginBottom: 8 }} />
              <textarea className="tb-form-input" style={{ minHeight: 120, resize: 'vertical' }} placeholder="Tell us about your project..." />
            </div>
            <button type="submit" className="tb-btn-yellow" style={{ width: 'fit-content' }}>Send Message →</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <TBHeader />
      <Ticker />
      <main>
        <Hero />
        <div className="tb-divider" />
        <WelcomeSection />
        <div className="tb-divider" />
        <ServicesSection />
        <div className="tb-divider" />
        <ERPSection />
        <div className="tb-divider" />
        <ClientsSection />
        <div className="tb-divider" />
        <AppBuilderSection />
        <div className="tb-divider" />
        <BrandingSection />
        <div className="tb-divider" />
        <AwardsSection />
        <ContactSection />
      </main>
      <TBFooter />
    </>
  );
}
