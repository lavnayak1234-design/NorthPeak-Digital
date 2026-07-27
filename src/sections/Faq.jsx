import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';

const faqs = [
  {
    question: 'What is your typical project timeline?',
    answer: 'Standard landing pages and MVP prototypes take 2–3 weeks. Complete full-stack web applications and complex digital products take between 4 to 8 weeks depending on custom feature requirements and integrations.',
  },
  {
    question: 'Do I get full IP code ownership after launch?',
    answer: 'Yes, 100%. Upon completion and final sign-off, full intellectual property rights and codebase repositories (GitHub/GitLab) are completely transferred to your organization.',
  },
  {
    question: 'How do you guarantee Lighthouse 95+ performance?',
    answer: 'We architect every application with clean vanilla CSS, efficient code-splitting, WebP/SVG asset compression, font preloading, minimal DOM depth, and zero bloated third-party scripts.',
  },
  {
    question: 'What support is included post-launch?',
    answer: 'Every project includes 30 days of complimentary post-launch hyper-care covering bug fixes, server deployment assistance, monitoring alerts configuration, and team handoff training.',
  },
  {
    question: 'How do we kick off a new engagement?',
    answer: 'Simply fill out our contact form below or book a 30-minute strategy session. We review your requirements within 24 hours and provide a detailed scope, architecture plan, and fixed-price proposal.',
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="section">
      <div className="container">
        <SectionHeader
          badge="Got Questions?"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our engineering process and working together."
        />

        <div className="faq-list" role="tablist">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`faq-item ${isOpen ? 'active' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-header-${index}`}
                >
                  <span>{faq.question}</span>
                  <FaChevronDown className="faq-toggle-icon" />
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className="faq-answer"
                  role="region"
                  aria-labelledby={`faq-header-${index}`}
                  style={{ maxHeight: isOpen ? '250px' : '0px' }}
                >
                  <div className="faq-answer-inner">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
