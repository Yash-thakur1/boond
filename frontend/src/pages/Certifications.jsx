import React, { useState, useEffect } from 'react'
import { Shield, CheckCircle, ExternalLink, Calendar, Award, FileText } from 'lucide-react'
import './Certifications.css'

export default function Certifications() {
  const [certs, setCerts] = useState([])
  const [activeModal, setActiveModal] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000/api/certifications')
      .then(r => r.json())
      .then(setCerts)
      .catch(() => setCerts([
        { id:1, title:'NGO DARPAN Registration', subtitle:'Unique ID: UP/2016/0142857', description:'Official registration certificate from the NITI Aayog NGO DARPAN portal, recognizing Boond Foundation as a registered non-governmental organization.', type:'registration', issuedBy:'NITI Aayog, Government of India', issuedDate:'2016-04-15', validUntil:'Lifetime', color:'#1B6CA8', icon:'🏛️' },
        { id:2, title:'ISO 9001:2015 Certification', subtitle:'Quality Management System', description:'International Organization for Standardization certification for Quality Management Systems, ensuring our operations follow internationally recognized standards.', type:'iso', issuedBy:'Bureau Veritas Certification India Pvt. Ltd.', issuedDate:'2020-08-01', validUntil:'2023-07-31', color:'#2ECC71', icon:'🌐' },
        { id:3, title:'12A Tax Exemption', subtitle:'Income Tax Act 1961', description:'Certificate under Section 12A of the Income Tax Act, 1961, granting exemption from income tax on the organization\'s activities.', type:'tax', issuedBy:'Income Tax Department, Government of India', issuedDate:'2017-06-20', validUntil:'Permanent', color:'#9B59B6', icon:'📋' },
        { id:4, title:'80G Tax Benefit Certificate', subtitle:'Donors get 50% tax deduction', description:'Certificate under Section 80G enabling donors to claim 50% tax deductions on their contributions.', type:'tax', issuedBy:'Income Tax Department, Government of India', issuedDate:'2017-06-20', validUntil:'Permanent', color:'#E67E22', icon:'💰' },
        { id:5, title:'Trust Registration Certificate', subtitle:'Registration No. 1425/2016', description:'Official trust deed registration certificate from the Registrar of Trusts, Uttar Pradesh.', type:'registration', issuedBy:'Registrar of Trusts, Uttar Pradesh', issuedDate:'2016-02-10', validUntil:'Lifetime', color:'#1B6CA8', icon:'📜' },
        { id:6, title:'CSR Empanelment Certificate', subtitle:'Corporate Social Responsibility', description:'Empanelment with Ministry of Corporate Affairs for receiving CSR funds from corporations.', type:'csr', issuedBy:'Ministry of Corporate Affairs, GoI', issuedDate:'2019-03-01', validUntil:'Lifetime', color:'#E74C3C', icon:'🤝' },
      ]))
  }, [])

  const formatDate = (d) => {
    if (!d || d === 'Permanent' || d === 'Lifetime') return d
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  return (
    <div className="certs-page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb">
            <span>Home</span> / <span>Certifications</span>
          </div>
          <h1>Our Certifications &amp; Documents</h1>
          <p>Transparency and trust are the cornerstones of Boond Foundation. View all our official certifications, registrations, and legal documents.</p>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="trust-banner">
        <div className="container">
          <div className="trust-banner-inner">
            {[
              { icon: <Shield size={20} />, text: 'Registered NGO' },
              { icon: <CheckCircle size={20} />, text: 'ISO Certified' },
              { icon: <Award size={20} />, text: '80G & 12A Approved' },
              { icon: <FileText size={20} />, text: 'DARPAN Registered' },
            ].map((item, i) => (
              <div key={i} className="trust-item">
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates Grid */}
      <section className="section certs-section">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Official Documents</div>
            <h2 className="section-title">Our <span>Legal Credentials</span></h2>
            <p className="section-subtitle">All our documents are maintained in compliance with Government of India regulations.</p>
          </div>

          <div className="certs-grid">
            {certs.map(cert => (
              <div key={cert.id} className="cert-card" onClick={() => setActiveModal(cert)}>
                <div className="cert-header" style={{ '--cert-color': cert.color }}>
                  <div className="cert-icon-wrap">
                    <span className="cert-emoji">{cert.icon}</span>
                  </div>
                  <div className="cert-badge">{cert.type.toUpperCase()}</div>
                </div>
                <div className="cert-body">
                  <h3>{cert.title}</h3>
                  <p className="cert-subtitle">{cert.subtitle}</p>
                  <p className="cert-desc">{cert.description}</p>
                  <div className="cert-meta">
                    <div className="cert-meta-item">
                      <Calendar size={14} />
                      <span>Issued: {formatDate(cert.issuedDate)}</span>
                    </div>
                    <div className="cert-meta-item">
                      <CheckCircle size={14} />
                      <span>Valid: {cert.validUntil}</span>
                    </div>
                  </div>
                  <button className="cert-view-btn">
                    <ExternalLink size={14} />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Info */}
      <section className="reg-info-section">
        <div className="container">
          <div className="reg-info-card">
            <div className="section-header">
              <div className="section-label">Quick Reference</div>
              <h2 className="section-title">Registration <span>Information</span></h2>
            </div>
            <div className="reg-table">
              {[
                { label: 'Organization Name', value: 'Boond Foundation Trust' },
                { label: 'Trust Registration No.', value: '1425/2016' },
                { label: 'DARPAN ID', value: 'UP/2016/0142857' },
                { label: 'PAN Number', value: 'AADTB1234X (Illustrative)' },
                { label: '12A Certificate No.', value: 'AADTB1234X/12A/2017-18' },
                { label: '80G Certificate No.', value: 'AADTB1234X/80G/2017-18' },
                { label: 'ISO Certificate No.', value: 'BV-QM-2020-001425' },
                { label: 'Registered Address', value: 'Meerut Cantt, Uttar Pradesh — 250001' },
                { label: 'Registration Year', value: '2016' },
                { label: 'CSR Registration', value: 'Ministry of Corporate Affairs, GoI' },
              ].map((row, i) => (
                <div key={i} className="reg-row">
                  <span className="reg-label">{row.label}</span>
                  <span className="reg-value">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {activeModal && (
        <div className="cert-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="cert-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>✕</button>
            <div className="modal-header" style={{ background: activeModal.color }}>
              <span className="modal-emoji">{activeModal.icon}</span>
              <h2>{activeModal.title}</h2>
              <p>{activeModal.subtitle}</p>
            </div>
            <div className="modal-body">
              <p className="modal-desc">{activeModal.description}</p>
              <div className="modal-details">
                <div className="modal-detail-row">
                  <span>Issued By:</span>
                  <strong>{activeModal.issuedBy}</strong>
                </div>
                <div className="modal-detail-row">
                  <span>Issue Date:</span>
                  <strong>{formatDate(activeModal.issuedDate)}</strong>
                </div>
                <div className="modal-detail-row">
                  <span>Valid Until:</span>
                  <strong>{activeModal.validUntil}</strong>
                </div>
                <div className="modal-detail-row">
                  <span>Status:</span>
                  <strong className="modal-active">✅ Active &amp; Valid</strong>
                </div>
              </div>
              <p className="modal-note">
                📌 Original documents are available for verification. Please contact us at info@boondfoundation.org for a certified copy.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
