import React, { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, Loader } from 'lucide-react'

const InstagramIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
const FacebookIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
const YoutubeIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) setSuccess(true)
      else setError(data.error || 'Something went wrong')
    } catch {
      setError('Could not connect to server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><span>Home</span> / <span>Contact</span></div>
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you — whether you want to volunteer, partner, donate, or simply learn more about our work.</p>
        </div>
      </div>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-layout">
            {/* Left — Info */}
            <div className="contact-info">
              <div className="contact-info-card">
                <h2 className="contact-info-title">Contact Information</h2>
                <p className="contact-info-subtitle">Reach us through any of the channels below. We respond within 24 hours.</p>

                <div className="contact-details">
                  <a href="tel:+919837355355" className="contact-detail-item">
                    <div className="contact-detail-icon" style={{ background: '#1B6CA8' }}>
                      <Phone size={20} />
                    </div>
                    <div>
                      <span>Phone (Primary)</span>
                      <strong>+91 98373 55355</strong>
                    </div>
                  </a>
                  <a href="tel:+919012345678" className="contact-detail-item">
                    <div className="contact-detail-icon" style={{ background: '#27AE60' }}>
                      <Phone size={20} />
                    </div>
                    <div>
                      <span>Phone (Alternate)</span>
                      <strong>+91 90123 45678</strong>
                    </div>
                  </a>
                  <a href="mailto:info@boondfoundation.org" className="contact-detail-item">
                    <div className="contact-detail-icon" style={{ background: '#E74C3C' }}>
                      <Mail size={20} />
                    </div>
                    <div>
                      <span>Email</span>
                      <strong>info@boondfoundation.org</strong>
                    </div>
                  </a>
                  <div className="contact-detail-item">
                    <div className="contact-detail-icon" style={{ background: '#9B59B6' }}>
                      <MapPin size={20} />
                    </div>
                    <div>
                      <span>Address</span>
                      <strong>Meerut Cantt, Uttar Pradesh — 250001</strong>
                    </div>
                  </div>
                  <div className="contact-detail-item">
                    <div className="contact-detail-icon" style={{ background: '#F39C12' }}>
                      <Clock size={20} />
                    </div>
                    <div>
                      <span>Office Hours</span>
                      <strong>Mon–Sat: 9:00 AM – 6:00 PM IST</strong>
                    </div>
                  </div>
                </div>

                {/* Social */}
                <div className="contact-social">
                  <h4>Follow Us</h4>
                  <div className="contact-social-links">
                    <a href="https://www.instagram.com/boondfoundationmeerut" target="_blank" rel="noopener noreferrer" className="contact-social-link" style={{ '--sc': '#E1306C' }}>
                      <InstagramIcon />
                      <span>@boondfoundationmeerut</span>
                    </a>
                    <a href="https://www.facebook.com/boondfoundation" target="_blank" rel="noopener noreferrer" className="contact-social-link" style={{ '--sc': '#1877F2' }}>
                      <FacebookIcon />
                      <span>/boondfoundation</span>
                    </a>
                    <a href="https://www.youtube.com/@boondfoundation" target="_blank" rel="noopener noreferrer" className="contact-social-link" style={{ '--sc': '#FF0000' }}>
                      <YoutubeIcon />
                      <span>@boondfoundation</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="map-placeholder">
                <div className="map-inner">
                  <MapPin size={40} />
                  <p>Boond Foundation Trust</p>
                  <span>Meerut Cantt, UP — 250001</span>
                  <a
                    href="https://maps.google.com/?q=Meerut+Cantt+Uttar+Pradesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline map-btn"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="contact-form-wrap">
              {success ? (
                <div className="contact-success">
                  <div className="success-icon">✉️</div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out! We'll get back to you within 24 hours at <strong>{form.email}</strong>.</p>
                  <button className="btn btn-blue" onClick={() => { setSuccess(false); setForm({ name:'', email:'', phone:'', subject:'', message:'' }) }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <h2>Send Us a Message</h2>
                  <p className="contact-form-subtitle">Fill in the form below and we'll get back to you soon.</p>

                  {error && <div className="alert alert-error">{error}</div>}

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input className="form-control" placeholder="Your name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input className="form-control" type="email" placeholder="you@email.com" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input className="form-control" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Subject</label>
                      <select className="form-control" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                        <option value="">Select Subject</option>
                        <option value="volunteer">Volunteering</option>
                        <option value="donation">Donation Query</option>
                        <option value="partnership">Partnership</option>
                        <option value="media">Media Inquiry</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Your Message *</label>
                    <textarea className="form-control" rows={5} placeholder="Tell us how we can help..." required value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                  </div>

                  <button type="submit" className="btn btn-blue contact-submit-btn" disabled={loading}>
                    {loading ? <><Loader size={18} className="spin" /> Sending...</> : <><Send size={18} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
