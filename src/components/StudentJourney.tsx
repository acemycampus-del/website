'use client';

import React from 'react';

interface StudentJourneyProps {
  onOpenCounselling: (stepName?: string) => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'What careers, fields and opportunities are possible?',
  },
  {
    num: '02',
    title: 'Understand',
    desc: 'What strengths, interests, skills and aspirations matter?',
  },
  {
    num: '03',
    title: 'Explore',
    desc: 'Which courses and pathways lead toward the goal?',
  },
  {
    num: '04',
    title: 'Compare',
    desc: 'Which institutions fit academics, budget and location?',
  },
  {
    num: '05',
    title: 'Match',
    desc: "Which options align with the student's profile?",
  },
  {
    num: '06',
    title: 'Choose',
    desc: 'What is the right informed choice for this student?',
  },
  {
    num: '07',
    title: 'Ace',
    desc: 'How can the student apply, enrol and transition?',
  },
  {
    num: '08',
    title: 'Grow',
    desc: "How do we keep supporting the student's journey?",
  },
];

export const StudentJourney: React.FC<StudentJourneyProps> = ({ onOpenCounselling }) => {
  return (
    <section
      id="journey"
      style={{
        background: 'linear-gradient(135deg, #072752 0%, #0A3871 100%)',
        padding: '72px 20px',
        color: '#FFFFFF',
      }}
    >
      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#FF8C4B',
              background: 'rgba(255, 111, 30, 0.14)',
              border: '1px solid rgba(255, 111, 30, 0.3)',
              padding: '6px 14px',
              borderRadius: '9999px',
              marginBottom: '14px',
            }}
          >
            THE STUDENT JOURNEY
          </div>
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              margin: '0 0 14px 0',
              fontFamily: 'var(--font-outfit), sans-serif',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            Eight steps from first question to{' '}
            <span style={{ color: '#FF6F1E' }}>lifelong support.</span>
          </h2>
          <p
            style={{
              color: '#94A3B8',
              fontSize: '0.98rem',
              maxWidth: '620px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            From career discovery to admission and beyond, here is how we guide students and
            parents at every stage.
          </p>
        </div>

        {/* 4x2 Grid */}
        <div className="journey-grid-8">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="journey-step-card-dark"
              onClick={() => onOpenCounselling(step.title)}
            >
              <div
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#FF8C4B',
                  marginBottom: '10px',
                  fontFamily: 'var(--font-outfit), sans-serif',
                }}
              >
                {step.num}
              </div>
              <h3
                style={{
                  fontSize: '1.08rem',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  margin: '0 0 8px 0',
                  fontFamily: 'var(--font-outfit), sans-serif',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: '#94A3B8',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .journey-grid-8 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .journey-step-card-dark {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 14px;
          padding: 24px 22px;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .journey-step-card-dark:hover {
          transform: translateY(-3px);
          border-color: rgba(255, 111, 30, 0.6);
          background: rgba(255, 255, 255, 0.09);
        }
        @media (max-width: 1024px) {
          .journey-grid-8 {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .journey-grid-8 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
