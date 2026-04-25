import React from 'react';
import { Leaf, MapPin, Phone, Mail, Clock, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import './index.css';

function App() {
  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">
            <Leaf className="logo-icon" size={32} />
            <span>Chino's Tree Care</span>
          </div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About Us</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#estimate" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
            Get a Quote
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <img 
          src="/images/chins_hero.png" 
          alt="Beautiful brick driveway and lawn" 
          className="hero-bg" 
        />
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">Schaumburg's Most Trusted Tree Service — 4.9 Stars, 250+ Reviews</h1>
          <p className="hero-subtitle">
            Professional tree removal, pruning, stump grinding, and hardscaping across Cook, DuPage, Kane, Lake, Will, and McHenry Counties.
          </p>
          <div className="hero-actions" style={{ flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#estimate" className="btn btn-primary">
                Get a Free Estimate <ChevronRight size={20} />
              </a>
              <button className="btn btn-outline">
                Our Services
              </button>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontWeight: '500' }}>We typically respond within 24 hours</span>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="trust-bar section-bg" style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontWeight: '600', color: 'var(--text-main)', fontSize: '0.95rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={18} color="var(--primary)" /> Licensed & Insured
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Star size={18} fill="var(--primary)" color="var(--primary)" /> 4.9★ / 250+ Reviews
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={18} color="var(--primary)" /> Serving 6 Illinois Counties
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={18} color="var(--primary)" /> Free Estimates
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Comprehensive landscaping and lawn care solutions designed to keep your property looking its absolute best year-round.
            </p>
          </div>
          
          <div className="grid grid-3">
            {/* Service 1 */}
            <div className="service-card">
              <img src="/images/chins_paving.png" alt="Brick Paving" className="service-image" />
              <div className="service-content">
                <div className="service-icon">
                  <Leaf size={24} />
                </div>
                <h3 className="service-title">Patio Hardscapes & Fencing</h3>
                <p className="service-desc">
                  High-quality paver patio and sturdy fence installations designed to enhance your outdoor space and protect your boundaries.
                </p>
                <a href="#estimate" className="service-link">
                  Learn more <ChevronRight size={16} />
                </a>
              </div>
            </div>

            {/* Service 2 */}
            <div className="service-card">
              <img src="/images/fresh-mulch.jpg" alt="Lawn Care & Fertilization" className="service-image" />
              <div className="service-content">
                <div className="service-icon">
                  <Leaf size={24} />
                </div>
                <h3 className="service-title">Stump Grinding & Landscaping</h3>
                <p className="service-desc">
                  Tree roots big and small stand no match. We keep roots from damaging property and install fresh, clean mulch beds.
                </p>
                <a href="#estimate" className="service-link">
                  Learn more <ChevronRight size={16} />
                </a>
              </div>
            </div>

            {/* Service 3 */}
            <div className="service-card">
              <img src="/images/tree-removal.jpg" alt="Tree & Snow Removal" className="service-image" />
              <div className="service-content">
                <div className="service-icon">
                  <Leaf size={24} />
                </div>
                <h3 className="service-title">Tree Pruning & Removal</h3>
                <p className="service-desc">
                  Safety is our number one priority. Our professional climbers remove and prune trees in a smart, safe, and timely manner.
                </p>
                <a href="#estimate" className="service-link">
                  Learn more <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / About Section */}
      <section id="about" className="section">
        <div className="container grid grid-2" style={{ alignItems: 'center' }}>
          <div>
            <h2 className="section-title">Why Choose Us?</h2>
            <p className="section-subtitle" style={{ margin: '0 0 2rem 0', textAlign: 'left' }}>
              We are dedicated experts providing top-tier tree care and landscaping services with a focus on safety, reliability, and doing it right the first time.
            </p>
            
            <div className="feature-list">
              <div className="feature-item">
                <CheckCircle2 className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Fully Licensed & Insured</h4>
                  <p className="feature-item-desc">Peace of mind knowing your property is protected.</p>
                </div>
              </div>
              <div className="feature-item">
                <CheckCircle2 className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Satisfaction Guaranteed</h4>
                  <p className="feature-item-desc">We don't consider the job done until you're completely happy.</p>
                </div>
              </div>
              <div className="feature-item">
                <CheckCircle2 className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Professional & Reliable</h4>
                  <p className="feature-item-desc">Clear communication, on-time service, and attention to detail.</p>
                </div>
              </div>
            </div>
            
            <a href="#estimate" className="btn btn-primary" style={{ marginTop: '2.5rem', display: 'inline-block' }}>
              Learn More About Us
            </a>
          </div>
          
          <div className="trust-image-wrapper">
            <img src="/images/mulch-installation-workers.jpg" alt="Our team at work" style={{ width: '100%', height: '500px', objectFit: 'cover' }} />
            <div className="trust-badge">
              <div className="trust-badge-number">10+</div>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.2 }}>
                Years of <br />Experience
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Process Section */}
      <section id="process" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">The Tree Care Process</h2>
            <p className="section-subtitle">
              From climbing to grinding, we handle every step of the tree removal process safely and efficiently.
            </p>
          </div>
          <div className="grid grid-4" style={{ gap: '1.5rem', marginTop: '2rem' }}>
            <div className="process-card text-center" style={{ padding: '1.5rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <img src="/images/process-cut.webp" alt="Climb" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem' }} />
              <h3 className="service-title" style={{ marginBottom: '0.5rem' }}>1. Climb</h3>
              <p className="service-desc">Our expert climbers safely scale trees of any size to begin work.</p>
            </div>
            <div className="process-card text-center" style={{ padding: '1.5rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <img src="/images/process-grind.webp" alt="Cut" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem' }} />
              <h3 className="service-title" style={{ marginBottom: '0.5rem' }}>2. Cut</h3>
              <p className="service-desc">Precision cutting ensures branches fall exactly where planned.</p>
            </div>
            <div className="process-card text-center" style={{ padding: '1.5rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <img src="/images/process-chip.webp" alt="Chip" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem' }} />
              <h3 className="service-title" style={{ marginBottom: '0.5rem' }}>3. Chip</h3>
              <p className="service-desc">We clean up thoroughly by chipping all branches on-site.</p>
            </div>
            <div className="process-card text-center" style={{ padding: '1.5rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <img src="/images/process-climb.webp" alt="Grind" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem' }} />
              <h3 className="service-title" style={{ marginBottom: '0.5rem' }}>4. Grind</h3>
              <p className="service-desc">Stumps are ground down below the surface, leaving a clean yard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Work Gallery */}
      <section id="gallery" className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Our Recent Work</h2>
            <p className="section-subtitle">
              Take a look at some of our latest tree removal, mulching, and hardscaping projects in the Schaumburg area.
            </p>
          </div>
          <div className="grid grid-3" style={{ gap: '1rem' }}>
            <img src="/images/red-mulch-bed.jpg" alt="Red Mulch Bed" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/stone-pathway-soil.jpg" alt="Stone Pathway" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/sod-installation.jpg" alt="Sod Installation" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            
            <img src="/images/climbing-tree-cut.jpg" alt="Arborist climbing tree" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/cutting-small-tree.jpg" alt="Cutting tree branches" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/green-lift-tree.jpg" alt="Tree service lift" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            
            <img src="/images/red-mulch-utility.jpg" alt="Red Mulch Landscape" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/paver-install.jpg" alt="Paver patio installation" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/uprooted-tree.jpg" alt="Tree Removal Services" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />

            <img src="/images/red-mulch-wide.jpg" alt="Red Mulch Wide Shot" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/tree-log.jpg" alt="Cut tree logs" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
            <img src="/images/paver-install-2.jpg" alt="Completed paver patio" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">4.9★ / 250+ Verified Reviews</h2>
            <p className="section-subtitle">
              Don't just take our word for it. Here is what homeowners in the area have to say about our services.
            </p>
          </div>
          
          <div className="grid grid-3">
            <div className="testimonial-card">
              <div className="stars">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>
              <p className="quote">
                "They did an excellent job trimming a large tree in my back yard. Then cleaned up afterwards. On time, very friendly, fair prices. Will hire them again."
              </p>
              <div className="author">
                <div className="author-avatar">S</div>
                <div>
                  <div className="author-name">Scott H.</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Local Homeowner</div>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="stars">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>
              <p className="quote">
                "Super courteous, punctual and excellent communication. Exceptional value for the quality. Will call again. I would recommend them to friends and family."
              </p>
              <div className="author">
                <div className="author-avatar">M</div>
                <div>
                  <div className="author-name">Mabalene P.</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Local Homeowner</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>
              <p className="quote">
                "I received a prompt quote, and I decided to go with him. He came the day he said he would, and they did a GREAT job! I’d use this service again in the future!"
              </p>
              <div className="author">
                <div className="author-avatar">L</div>
                <div>
                  <div className="author-name">Lynn H.</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Local Homeowner</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-banner-content">
          <h2 className="cta-banner-title">Ready for Expert Tree Care?</h2>
          <p className="cta-banner-desc">
            Contact us today for a free, no-obligation quote. Safety above all else.
          </p>
          <a href="#estimate" className="btn btn-white" style={{ display: 'inline-block' }}>
            Get Your Free Quote Now
          </a>
        </div>
      </section>

      {/* Estimate Request Form Section */}
      <section id="estimate" className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Request a Free Estimate</h2>
            <p className="section-subtitle">
              Fill out the form below and we will reach out to schedule your assessment.
            </p>
          </div>
          
          <div style={{ maxWidth: '800px', margin: '0 auto', background: 'var(--bg-color)', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
            <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name *</label>
                  <input type="text" id="name" required className="form-control" />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input type="email" id="email" required className="form-control" />
                </div>
              </div>
              
              <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number *</label>
                  <input type="tel" id="phone" required className="form-control" />
                </div>
                <div className="form-group">
                  <label htmlFor="address" className="form-label">Street Address</label>
                  <input type="text" id="address" className="form-control" />
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="form-group">
                  <label htmlFor="city" className="form-label">City</label>
                  <input type="text" id="city" className="form-control" />
                </div>
                <div className="form-group">
                  <label htmlFor="state" className="form-label">State</label>
                  <input type="text" id="state" className="form-control" />
                </div>
              </div>
              
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="description" className="form-label">Project Description</label>
                <textarea id="description" rows="4" className="form-control"></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}>
                Submit Quote Request
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <Leaf size={28} color="var(--primary)" />
                <span>Chino's Tree Care</span>
              </div>
              <p className="footer-desc">
                Providing premium tree removal, pruning, stump grinding, and patio hardscapes. We do it right the first time.
              </p>
              <div className="social-links">
                <a href="#" target="_blank" rel="noreferrer">FB</a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-title">Quick Links</h4>
              <div className="footer-links">
                <a href="#services">Our Services</a>
                <a href="#about">About Us</a>
                <a href="#testimonials">Testimonials</a>
                <a href="#estimate">Free Estimates</a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-title">Contact Us</h4>
              <div className="footer-contact">
                <div className="contact-item">
                  <Phone size={20} />
                  <span>630-709-1735</span>
                </div>
                <div className="contact-item">
                  <Mail size={20} />
                  <span>chinostreecare@gmail.com</span>
                </div>
                <div className="contact-item">
                  <MapPin size={20} />
                  <span>Schaumburg, IL<br/>Covering Cook, Dupage, Kane, Lake, Will, and McHenry</span>
                </div>
                <div className="contact-item">
                  <Clock size={20} />
                  <span>Mon-Sun: 8:00 AM - 5:00 PM</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Chino's Tree Care. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
