import React, { useState } from 'react'
import { Heart, Check, Loader, QrCode, CreditCard, Banknote, Smartphone } from 'lucide-react'
import './Donate.css'

const CAUSES = [
  { id: 'education', label: 'Education', icon: '📚', color: '#3498DB', desc: 'Support scholarships and school supplies' },
  { id: 'health', label: 'Healthcare', icon: '🏥', color: '#E74C3C', desc: 'Fund free medical camps' },
  { id: 'empowerment', label: 'Women Empowerment', icon: '👩‍🎓', color: '#9B59B6', desc: 'Enable skill development programs' },
  { id: 'environment', label: 'Environment', icon: '🌳', color: '#27AE60', desc: 'Plant trees and conserve water' },
  { id: 'relief', label: 'Food & Relief', icon: '🍱', color: '#F39C12', desc: 'Feed families in need' },
  { id: 'general', label: 'General Fund', icon: '❤️', color: '#1B6CA8', desc: 'Where it is needed most' },
]

const AMOUNTS = [500, 1000, 2000, 5000, 10000]

const IMPACT = {
  500: 'feeds 5 children for a week',
  1000: 'provides medicines for 10 patients',
  2000: 'buys school kit for 4 students',
  5000: 'sponsors a child\'s education for a month',
  10000: 'runs a medical camp for 50 people',
}

export default function Donate() {
  const [amount, setAmount] = useState(1000)
  const [customAmount, setCustomAmount] = useState('')
  const [cause, setCause] = useState('general')
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const finalAmount = customAmount ? parseFloat(customAmount) : amount

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('http://localhost:5000/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, amount: finalAmount, cause, paymentMethod }),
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

  if (success) {
    return (
      <div className="donate-page">
        <div className="page-hero">
          <div className="container page-hero-content">
            <h1>Donate to Boond Foundation</h1>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="donate-success">
              <div className="success-icon"><Check size={40} /></div>
              <h2>Thank You for Your Generosity! 🙏</h2>
              <p>Your donation of <strong>₹{finalAmount.toLocaleString()}</strong> has been recorded. Our team will contact you at <strong>{form.email}</strong> with payment confirmation.</p>
              <p className="success-impact">Your contribution will {IMPACT[finalAmount] || 'make a real difference'}.</p>
              <div className="success-actions">
                <a href="/" className="btn btn-blue">Back to Home</a>
                <button className="btn btn-outline donate-again-btn" onClick={() => { setSuccess(false); setForm({ name:'', email:'', phone:'', message:'' }) }}>Donate Again</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="donate-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb"><span>Home</span> / <span>Donate</span></div>
          <h1>Make a Difference Today</h1>
          <p>Your generosity creates ripples of change. Every rupee brings us closer to a world of equity, health, and opportunity.</p>
        </div>
      </div>

      <section className="section donate-section">
        <div className="container">
          <div className="donate-layout">
            {/* Left — Form */}
            <div className="donate-form-wrap">
              <form onSubmit={handleSubmit} className="donate-form">
                {/* Amount */}
                <div className="donate-block">
                  <h3 className="donate-block-title">1. Choose Amount</h3>
                  <div className="amount-grid">
                    {AMOUNTS.map(a => (
                      <button
                        key={a}
                        type="button"
                        className={`amount-btn ${!customAmount && amount === a ? 'active' : ''}`}
                        onClick={() => { setAmount(a); setCustomAmount('') }}
                      >
                        ₹{a.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <div className="custom-amount-wrap">
                    <span className="custom-rupee">₹</span>
                    <input
                      type="number"
                      className="form-control custom-amount-input"
                      placeholder="Enter custom amount"
                      value={customAmount}
                      onChange={e => setCustomAmount(e.target.value)}
                      min="100"
                    />
                  </div>
                  {(IMPACT[finalAmount] || customAmount) && (
                    <div className="impact-hint">
                      <Heart size={14} />
                      <span>₹{finalAmount?.toLocaleString()} {IMPACT[finalAmount] || 'makes a real difference in our community'}.</span>
                    </div>
                  )}
                </div>

                {/* Cause */}
                <div className="donate-block">
                  <h3 className="donate-block-title">2. Select Cause</h3>
                  <div className="cause-grid">
                    {CAUSES.map(c => (
                      <label
                        key={c.id}
                        className={`cause-option ${cause === c.id ? 'active' : ''}`}
                        style={{ '--cause-color': c.color }}
                      >
                        <input type="radio" name="cause" value={c.id} checked={cause === c.id} onChange={() => setCause(c.id)} className="sr-only" />
                        <span className="cause-emoji">{c.icon}</span>
                        <span className="cause-label">{c.label}</span>
                        {cause === c.id && <span className="cause-check">✓</span>}
                      </label>
                    ))}
                  </div>
                  {cause && (
                    <p className="cause-desc">{CAUSES.find(c => c.id === cause)?.desc}</p>
                  )}
                </div>

                {/* Payment Method */}
                <div className="donate-block">
                  <h3 className="donate-block-title">3. Payment Method</h3>
                  <div className="payment-methods">
                    {[
                      { id: 'upi', label: 'UPI / QR Code', icon: <Smartphone size={18} /> },
                      { id: 'bank', label: 'Bank Transfer', icon: <Banknote size={18} /> },
                      { id: 'card', label: 'Card / Online', icon: <CreditCard size={18} /> },
                    ].map(pm => (
                      <button
                        key={pm.id}
                        type="button"
                        className={`payment-btn ${paymentMethod === pm.id ? 'active' : ''}`}
                        onClick={() => setPaymentMethod(pm.id)}
                      >
                        {pm.icon}
                        {pm.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="upi-section">
                      <div className="qr-placeholder">
                        <QrCode size={48} />
                        <p>UPI QR Code</p>
                        <p className="upi-id">boondfoundation@upi</p>
                      </div>
                      <div className="upi-info">
                        <p>Scan the QR code with any UPI app:</p>
                        <div className="upi-apps">
                          {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                            <span key={app} className="upi-app-chip">{app}</span>
                          ))}
                        </div>
                        <p className="upi-id-text">UPI ID: <strong>boondfoundation@upi</strong></p>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'bank' && (
                    <div className="bank-details">
                      {[
                        { label: 'Account Name', value: 'Boond Foundation Trust' },
                        { label: 'Account Number', value: '12345678901234' },
                        { label: 'IFSC Code', value: 'SBIN0012345' },
                        { label: 'Bank', value: 'State Bank of India' },
                        { label: 'Branch', value: 'Meerut Cantt Branch' },
                      ].map(row => (
                        <div key={row.label} className="bank-row">
                          <span>{row.label}:</span>
                          <strong>{row.value}</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="card-note">
                      <p>🚧 Online card payment integration coming soon. Please use UPI or Bank Transfer for now, or contact us directly.</p>
                      <p>📞 <strong>+91 98373 55355</strong></p>
                    </div>
                  )}
                </div>

                {/* Donor Info */}
                <div className="donate-block">
                  <h3 className="donate-block-title">4. Your Information</h3>
                  {error && <div className="alert alert-error">{error}</div>}
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input className="form-control" placeholder="Your full name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Email *</label>
                      <input className="form-control" type="email" placeholder="your@email.com" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input className="form-control" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Message (Optional)</label>
                    <textarea className="form-control" placeholder="A message or reason for your donation..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} rows={3} />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary donate-submit-btn" disabled={loading || !finalAmount}>
                  {loading ? <><Loader size={18} className="spin" /> Processing...</> : <><Heart size={18} /> Donate ₹{finalAmount?.toLocaleString()}</>}
                </button>
                <p className="donate-disclaimer">🔒 Your information is secure. 80G tax exemption certificate will be provided.</p>
              </form>
            </div>

            {/* Right — Info Panel */}
            <div className="donate-info-panel">
              <div className="donate-summary">
                <h3>Donation Summary</h3>
                <div className="summary-row">
                  <span>Amount</span>
                  <strong>₹{finalAmount?.toLocaleString() || 0}</strong>
                </div>
                <div className="summary-row">
                  <span>Cause</span>
                  <strong>{CAUSES.find(c => c.id === cause)?.label}</strong>
                </div>
                <div className="summary-row">
                  <span>Payment</span>
                  <strong className="cap">{paymentMethod.toUpperCase()}</strong>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <strong>₹{finalAmount?.toLocaleString() || 0}</strong>
                </div>
                <div className="tax-badge">
                  ✅ 50% Tax Deduction Under 80G
                </div>
              </div>

              <div className="donate-why">
                <h4>Why Donate to Us?</h4>
                {[
                  '✅ Registered NGO under Trust Act',
                  '✅ 80G & 12A certified — Tax benefits',
                  '✅ DARPAN registered & CSR eligible',
                  '✅ ISO 9001:2015 Quality Certified',
                  '✅ 100% transparent fund utilization',
                  '✅ 8+ years of proven impact',
                ].map((point, i) => (
                  <p key={i}>{point}</p>
                ))}
              </div>

              <div className="donate-contact">
                <h4>Need Help?</h4>
                <p>📞 <a href="tel:+919837355355">+91 98373 55355</a></p>
                <p>✉️ <a href="mailto:info@boondfoundation.org">info@boondfoundation.org</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
