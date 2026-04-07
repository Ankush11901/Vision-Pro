import ScrollSequence from '@/components/ScrollSequence';
import TextSection from '@/components/TextSection';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="main-container">
        
        {/* Background Canvas pinned to screen */}
        <ScrollSequence />
        
        {/* Foreground Content */}
        <div className="content-overlay">
          
          <TextSection spacer />
          
          <TextSection>
            <h1 className="headline gradient-text">Apple Vision Pro</h1>
            <p className="subcopy">Spatial computing, reimagined.</p>
            <p className="supporting-point">A new era of immersive computing—where digital content blends seamlessly with your world.</p>
          </TextSection>

          <TextSection>
            <h2 className="headline gradient-text">Precision-engineered <br/> for spatial computing.</h2>
            <p className="supporting-point">Advanced sensors, high-resolution displays, and custom silicon work in perfect harmony.</p>
            <p className="supporting-point">Every component is designed to deliver seamless interaction between the physical and digital worlds.</p>
          </TextSection>

          <TextSection>
            <h2 className="headline gradient-text">Intelligence that sees everything.</h2>
            <p className="supporting-point">Advanced sensor array tracks movement with extreme precision.</p>
            <p className="supporting-point">Real-time spatial mapping understands your environment.</p>
            <p className="supporting-point">Eye and hand tracking create a truly intuitive interface.</p>
          </TextSection>

          <TextSection>
            <h2 className="headline gradient-text">Immersive, lifelike visuals.</h2>
            <p className="supporting-point">Ultra-high-resolution micro-OLED displays deliver stunning clarity and depth.</p>
            <p className="supporting-point">Every interaction feels fluid, natural, and deeply immersive.</p>
          </TextSection>

          <TextSection>
            <h2 className="headline gradient-text">Step into a new dimension.</h2>
            <p className="subcopy" style={{ marginBottom: "40px" }}>Apple Vision Pro. Designed for the future of computing.</p>
            <div style={{ pointerEvents: 'auto' }}>
              <button className="cta-button">Experience Vision Pro</button>
              <button className="cta-button cta-secondary">Explore features</button>
            </div>
          </TextSection>

          <TextSection spacer />
        </div>
      </main>
    </>
  );
}
