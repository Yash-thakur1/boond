import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ChevronDown, Users, Globe, Award, Leaf, BookOpen, Activity, Droplets, ArrowRight } from 'lucide-react'
import './Home.css'

/* ── Impact Counter ── */
function Counter({ end, suffix = '', label, icon: Icon, color }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const duration = 2000
          const step = (end / duration) * 16
          const timer = setInterval(() => {
            start += step
            if (start >= end) { setCount(end); clearInterval(timer) }
            else setCount(Math.floor(start))
          }, 16)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end])

  return (
    <div className="counter-card" ref={ref} style={{ '--card-color': color }}>
      <div className="counter-icon"><Icon size={28} /></div>
      <div className="counter-number">{count.toLocaleString()}{suffix}</div>
      <div className="counter-label">{label}</div>
    </div>
  )
}

/* ── Campaign Card ── */
function CampaignCard({ campaign }) {
  const pct = Math.min((campaign.raised / campaign.goal) * 100, 100)
  return (
    <div className="campaign-card">
      <div className="campaign-header" style={{ background: campaign.color }}>
        <span className="campaign-icon">{campaign.icon}</span>
        <span className={`badge ${campaign.status === 'ongoing' ? 'badge-ongoing' : 'badge-completed'}`}>
          {campaign.status}
        </span>
      </div>
      <div className="campaign-body">
        <span className="campaign-category">{campaign.category}</span>
        <h3>{campaign.title}</h3>
        <p>{campaign.description}</p>
        <div className="campaign-meta">
          <span>📍 {campaign.location}</span>
          <span>👥 {campaign.beneficiaries.toLocaleString()} beneficiaries</span>
        </div>
        <div className="campaign-progress">
          <div className="progress-info">
            <span>Raised: ₹{(campaign.raised / 1000).toFixed(0)}K</span>
            <span>Goal: ₹{(campaign.goal / 1000).toFixed(0)}K</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${pct}%`, background: campaign.color }}
            />
          </div>
          <div className="progress-pct">{Math.floor(pct)}% funded</div>
        </div>
        <Link to="/donate" className="btn btn-blue campaign-donate-btn">
          Support this Cause <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

/* ── Work Gallery Card ── */
function GalleryCard({ item, index }) {
  const colors = ['#1B6CA8', '#E74C3C', '#27AE60', '#9B59B6', '#F39C12', '#1ABC9C']
  const emojis = ['📚', '🏥', '🌳', '👩‍🎓', '🍱', '💧']
  const patterns = [
    'M0,50 Q25,20 50,50 T100,50',
    'M0,30 Q50,70 100,30',
    'M0,60 Q30,20 60,60 T120,60',
  ]
  return (
    <div className="gallery-card" style={{ '--gcolor': colors[index % colors.length] }}>
      <div className="gallery-visual">
        <div className="gallery-emoji">{emojis[index % emojis.length]}</div>
        <svg className="gallery-wave" viewBox="0 0 100 30" preserveAspectRatio="none">
          <path d={patterns[index % patterns.length]} stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none"/>
        </svg>
      </div>
      <div className="gallery-info">
        <span className="gallery-category">{item.category}</span>
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
    </div>
  )
}

/* ── Testimonial ── */
const testimonials = [
  {
    text: "Boond Foundation gave my daughter the opportunity to study. Because of their scholarships, she is now in Class 10 and dreams of becoming a doctor.",
    name: "Ramesh Kumar",
    role: "Parent, Village Bamheta",
    initials: "RK"
  },
  {
    text: "The free medical camp was a blessing. I had never visited a doctor before. The volunteers treated me with such care and provided medicines free of cost.",
    name: "Savitri Devi",
    role: "Beneficiary, Hapur",
    initials: "SD"
  },
  {
    text: "Through Aakar program, I learned tailoring. Now I earn my own income and can support my family independently. Boond Foundation changed my life.",
    name: "Meena Begum",
    role: "Trainee, Women Empowerment Program",
    initials: "MB"
  },
]

/* ── Main Component ── */
export default function Home() {
  const [campaigns, setCampaigns] = useState([])
  const [gallery, setGallery] = useState([])
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    fetch('http://localhost:5000/api/campaigns')
      .then(r => r.json())
      .then(setCampaigns)
      .catch(() => setCampaigns([
        { id:1, title:'Project Shiksha 2024', description:'Education for 500+ children in rural villages.', category:'Education', status:'ongoing', raised:280000, goal:500000, beneficiaries:500, location:'Meerut Rural, UP', color:'#3498DB', icon:'📚' },
        { id:2, title:'Swasth Bharat Health Camp', description:'Free medical camps across Meerut & Hapur districts.', category:'Health', status:'ongoing', raised:150000, goal:300000, beneficiaries:2000, location:'Meerut & Hapur', color:'#E74C3C', icon:'🏥' },
        { id:3, title:'Aakar — Women Empowerment', description:'Skill development for 200 women towards independence.', category:'Empowerment', status:'ongoing', raised:180000, goal:250000, beneficiaries:200, location:'Meerut City', color:'#9B59B6', icon:'👩‍🎓' },
        { id:4, title:'Hariyali Tree Plantation', description:'10,000 trees planted across Meerut district.', category:'Environment', status:'completed', raised:120000, goal:100000, beneficiaries:5000, location:'Meerut District', color:'#27AE60', icon:'🌳' },
      ]))

    fetch('http://localhost:5000/api/gallery')
      .then(r => r.json())
      .then(setGallery)
      .catch(() => setGallery([
        { id:1, title:'Free Education Drive', category:'Education', description:'Books, stationery, and devices for children.' },
        { id:2, title:'Medical Camp', category:'Health', description:'500+ patients treated in remote areas.' },
        { id:3, title:'Tree Plantation Drive', category:'Environment', description:'5000 saplings across Meerut district.' },
        { id:4, title:'Women Skill Development', category:'Empowerment', description:'Vocational training for self-reliance.' },
        { id:5, title:'Food Distribution', category:'Relief', description:'Monthly drives for 1000+ families.' },
        { id:6, title:'Clean Water Initiative', category:'Environment', description:'Purification systems for schools.' },
      ]))

    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="home">
      {/* ══ HERO ══ */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-circle hero-circle-1"></div>
          <div className="hero-circle hero-circle-2"></div>
          <div className="hero-circle hero-circle-3"></div>
          <div className="hero-drops">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="hero-drop" style={{ '--i': i }}></div>
            ))}
          </div>
        </div>

        <div className="container hero-content">
          <div className="hero-badge animate-fade-up">
            <Droplets size={14} />
            Boond Foundation Trust, Meerut
          </div>
          <h1 className="hero-title animate-fade-up animate-delay-1">
            Every Drop<br />
            <span className="hero-accent">Makes an Ocean</span>
          </h1>
          <p className="hero-subtitle animate-fade-up animate-delay-2">
            Together we are transforming lives through education, healthcare, women empowerment,
            and environmental conservation across Meerut and beyond.
          </p>
          <div className="hero-actions animate-fade-up animate-delay-3">
            <Link to="/donate" className="btn btn-primary hero-btn-donate">
              <Heart size={18} />
              Donate Now
            </Link>
            <a href="#about" className="btn btn-outline">
              Learn More
            </a>
          </div>

          <div className="hero-stats animate-fade-up animate-delay-4">
            <div className="hero-stat">
              <strong>15,000+</strong>
              <span>Lives Touched</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <strong>45+</strong>
              <span>Villages Covered</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <strong>8+</strong>
              <span>Years of Impact</span>
            </div>
          </div>
        </div>

        <a href="#about" className="hero-scroll-cue">
          <ChevronDown size={24} />
        </a>
      </section>

      {/* ══ ABOUT ══ */}
      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-illustration">
              <div className="about-circle-bg"></div>
              <div className="about-emoji-grid">
                {['📚','🏥','🌱','👩‍🎓','💧','🤝','🌍','❤️'].map((e,i) => (
                  <div key={i} className="about-emoji-cell" style={{ '--di': i }}>{e}</div>
                ))}
              </div>
              <div className="about-center-badge">
                <Droplets size={32} />
                <span>Est. 2016</span>
              </div>
            </div>
          </div>
          <div className="about-content">
            <div className="section-label">Who We Are</div>
            <h2 className="section-title">Serving Humanity Since <span>2016</span></h2>
            <p className="about-text">
              <strong>Boond Foundation Trust</strong> is a registered NGO based in Meerut, Uttar Pradesh,
              dedicated to creating sustainable change in underserved communities. Founded in 2016,
              we believe that every small contribution — every "boond" (drop) — has the power to
              transform lives and build a better society.
            </p>
            <p className="about-text">
              Our work spans across education, healthcare, women empowerment, environmental
              conservation, and emergency relief — reaching thousands of people across 45+ villages
              in the Meerut region.
            </p>
            <div className="about-values">
              {[
                { icon: '🎯', title: 'Our Mission', desc: 'Empower communities through sustainable development programs' },
                { icon: '👁️', title: 'Our Vision', desc: 'A society free from poverty, ignorance, and inequality' },
              ].map(v => (
                <div key={v.title} className="about-value">
                  <span>{v.icon}</span>
                  <div>
                    <strong>{v.title}</strong>
                    <p>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="about-actions">
              <Link to="/members" className="btn btn-blue">Meet Our Team</Link>
              <Link to="/certifications" className="btn btn-outline about-cert-btn">View Certifications</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ IMPACT COUNTERS ══ */}
      <section className="impact-section">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Our Impact</div>
            <h2 className="section-title">Numbers That <span>Tell Our Story</span></h2>
          </div>
          <div className="counters-grid">
            <Counter end={15000} suffix="+" label="Lives Touched" icon={Heart} color="#E74C3C" />
            <Counter end={120} suffix="+" label="Projects Completed" icon={Award} color="#1B6CA8" />
            <Counter end={350} suffix="+" label="Volunteers" icon={Users} color="#27AE60" />
            <Counter end={45} suffix="+" label="Villages Covered" icon={Globe} color="#F5A623" />
            <Counter end={800} suffix="+" label="Scholarships Given" icon={BookOpen} color="#9B59B6" />
            <Counter end={8} suffix="+" label="Years of Service" icon={Activity} color="#1ABC9C" />
          </div>
        </div>
      </section>

      {/* ══ OUR WORK GALLERY ══ */}
      <section className="section gallery-section" id="work">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Our Work</div>
            <h2 className="section-title">What We <span>Do</span></h2>
            <p className="section-subtitle">From education to environment, our programs touch every aspect of community life.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CAMPAIGNS ══ */}
      <section className="section campaigns-section" id="campaigns">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Active Campaigns</div>
            <h2 className="section-title">Support Our <span>Causes</span></h2>
            <p className="section-subtitle">Your donation directly fuels these life-changing programs on the ground.</p>
          </div>
          <div className="campaigns-grid">
            {campaigns.map(c => <CampaignCard key={c.id} campaign={c} />)}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Stories of Change</div>
            <h2 className="section-title">Voices from the <span>Field</span></h2>
          </div>
          <div className="testimonials-wrap">
            {testimonials.map((t, i) => (
              <div key={i} className={`testimonial-card ${i === activeTestimonial ? 'active' : ''}`}>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initials}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
            <div className="testimonial-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${i === activeTestimonial ? 'active' : ''}`}
                  onClick={() => setActiveTestimonial(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-bg-circles">
              <div className="cta-circle cta-circle-1"></div>
              <div className="cta-circle cta-circle-2"></div>
            </div>
            <div className="cta-content">
              <h2>Ready to Make a Difference?</h2>
              <p>Every rupee you donate brings us closer to a world of equity and hope. Join thousands of changemakers.</p>
              <div className="cta-actions">
                <Link to="/donate" className="btn btn-primary">
                  <Heart size={18} />
                  Donate Now
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Volunteer with Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
