import React, { useState, useEffect } from 'react'
import { Mail } from 'lucide-react'
import './Members.css'

const AVATAR_COLORS = ['#1B6CA8','#E74C3C','#27AE60','#9B59B6','#F39C12','#1ABC9C','#E67E22','#2C3E50']

function MemberCard({ member, index }) {
  const initials = member.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()
  return (
    <div className="member-card">
      <div className="member-avatar-wrap" style={{ '--avatar-color': AVATAR_COLORS[index % AVATAR_COLORS.length] }}>
        <div className="member-avatar">{initials}</div>
        <div className="member-avatar-ring"></div>
      </div>
      <div className="member-info">
        <div className={`member-category-badge ${member.category}`}>{member.category === 'trustee' ? '⭐ Trustee' : '👤 Team'}</div>
        <h3>{member.name}</h3>
        <p className="member-role">{member.role}</p>
        <p className="member-bio">{member.bio}</p>
        <div className="member-spec">
          <span>🎯</span>
          <span>{member.specialization}</span>
        </div>
        <div className="member-actions">
          <a href={`mailto:${member.email}`} className="member-action-btn" title="Email">
            <Mail size={15} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Members() {
  const [members, setMembers] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetch('http://localhost:5000/api/members')
      .then(r => r.json())
      .then(setMembers)
      .catch(() => setMembers([
        { id:1, name:'Dr. Rajesh Kumar Sharma', role:'Founder & Chairman', category:'trustee', bio:'A visionary social entrepreneur with over 20 years of experience in community development.', email:'chairman@boondfoundation.org', specialization:'Community Development & Policy' },
        { id:2, name:'Priya Sharma', role:'Executive Director', category:'trustee', bio:'With a Master\'s in Social Work, Priya leads all on-ground operations of the foundation.', email:'director@boondfoundation.org', specialization:'Social Work & Program Management' },
        { id:3, name:'Amit Verma', role:'Trustee & Legal Advisor', category:'trustee', bio:'Senior advocate ensuring Boond Foundation maintains highest standards of legal compliance.', email:'legal@boondfoundation.org', specialization:'Legal & Compliance' },
        { id:4, name:'Sunita Agarwal', role:'Head of Education Programs', category:'team', bio:'Former school principal designing literacy programs for underprivileged children.', email:'education@boondfoundation.org', specialization:'Primary Education & Literacy' },
        { id:5, name:'Dr. Rakesh Pandey', role:'Head of Health Initiatives', category:'team', bio:'MBBS doctor running free medical camps and health awareness sessions.', email:'health@boondfoundation.org', specialization:'Public Health & Medicine' },
        { id:6, name:'Neha Gupta', role:'Women Empowerment Lead', category:'team', bio:'Passionate advocate running skill development workshops for women.', email:'women@boondfoundation.org', specialization:'Women Empowerment & Skill Dev' },
        { id:7, name:'Vikram Singh', role:'Environment Program Coordinator', category:'team', bio:'Environmental engineer leading tree plantation and water conservation projects.', email:'environment@boondfoundation.org', specialization:'Environmental Conservation' },
        { id:8, name:'Meenakshi Rao', role:'Fundraising & Communications', category:'team', bio:'Digital marketing expert managing outreach and fundraising campaigns.', email:'communications@boondfoundation.org', specialization:'Fundraising & Digital Strategy' },
      ]))
  }, [])

  const filtered = filter === 'all' ? members : members.filter(m => m.category === filter)
  const trustees = members.filter(m => m.category === 'trustee')
  const team = members.filter(m => m.category === 'team')

  return (
    <div className="members-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumb">
            <span>Home</span> / <span>Our Team</span>
          </div>
          <h1>The People Behind the Mission</h1>
          <p>Dedicated changemakers who have committed their lives to building a better, more equitable society through Boond Foundation.</p>
        </div>
      </div>

      {/* Team Section */}
      <section className="section members-section">
        <div className="container">
          {/* Trustees */}
          <div className="members-group">
            <div className="members-group-header">
              <div className="section-label">Leadership</div>
              <h2 className="section-title">Board of <span>Trustees</span></h2>
              <p className="section-subtitle">Our founding members who guide the vision and governance of Boond Foundation Trust.</p>
            </div>
            <div className="members-grid trustees-grid">
              {trustees.map((m, i) => <MemberCard key={m.id} member={m} index={i} />)}
            </div>
          </div>

          {/* Core Team */}
          <div className="members-group" style={{ marginTop: '70px' }}>
            <div className="members-group-header">
              <div className="section-label">Core Team</div>
              <h2 className="section-title">Our <span>Dedicated Team</span></h2>
              <p className="section-subtitle">The on-ground champions who bring our programs to life every single day.</p>
            </div>
            <div className="members-grid team-grid">
              {team.map((m, i) => <MemberCard key={m.id} member={m} index={i + trustees.length} />)}
            </div>
          </div>

          {/* Join CTA */}
          <div className="volunteer-cta">
            <div className="volunteer-cta-content">
              <span className="volunteer-emoji">🤝</span>
              <div>
                <h3>Want to Join Our Mission?</h3>
                <p>We are always looking for passionate volunteers and team members. Reach out to us!</p>
              </div>
              <a href="/contact" className="btn btn-primary">Volunteer Now</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
