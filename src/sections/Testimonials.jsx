import React from 'react';
import { FaStar } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'VP of Product',
    company: 'Apex Dynamics',
    avatarInitials: 'ER',
    rating: 5,
    review: 'NorthPeak Digital transformed our legacy fintech portal into a modern lightning-fast app. Their engineering rigor and attention to micro-interactions are unlike any agency we have partnered with.',
  },
  {
    name: 'Priya Mehta',
    role: 'Co-Founder & CTO',
    company: 'Quantum AI Systems',
    avatarInitials: 'MV',
    rating: 5,
    review: 'They shipped our enterprise dashboard two weeks ahead of schedule with 100 Lighthouse performance scores across the board. The team is hyper-responsive and operates like internal senior tech leads.',
  },
  {
    name: 'Aman Verma',
    role: 'Head of Growth',
    company: 'Velour Luxury Group',
    avatarInitials: 'SC',
    rating: 5,
    review: 'Our mobile conversion rate increased by 42% within three weeks of launching the new web app built by NorthPeak. Their data-driven UX decisions delivered immediate measurable revenue ROI.',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <SectionHeader
          badge="Client Endorsements"
          title="Validated by Industry Leaders"
          subtitle="Discover what founders and tech executives say about collaborating with NorthPeak Digital."
        />

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card">
              <div>
                <div className="stars" aria-label={`Rating: ${item.rating} out of 5 stars`}>
                  {[...Array(item.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="testimonial-review">"{item.review}"</p>
              </div>

              <div className="testimonial-author">
                <div className="avatar-circle">{item.avatarInitials}</div>
                <div className="author-info">
                  <h4>{item.name}</h4>
                  <p>{item.role}, {item.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
