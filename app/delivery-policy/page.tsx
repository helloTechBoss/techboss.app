import { TBHeader, TBFooter } from '../components';

export default function Page() {
  return (
    <>
      <TBHeader />
      <main>
        <section style={{ background: '#000', padding: '100px 0 80px', borderBottom: '1px solid #111' }}>
          <div className="tb-container">
            <h1 className="tb-h1" style={{ marginBottom: 12 }}>delivery policy</h1>
            <div className="tb-gold-bar" />
          </div>
        </section>
        <section className="tb-section" style={{ background: '#000' }}>
          <div className="tb-container">
            <p style={{ color: '#888', fontSize: 15 }}>Content coming soon. Contact us at <a href="mailto:hello@techboss.app" style={{ color: '#F5C518' }}>hello@techboss.app</a></p>
          </div>
        </section>
      </main>
      <TBFooter />
    </>
  );
}
