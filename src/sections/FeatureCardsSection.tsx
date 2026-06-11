import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FeatureCard from '@/components/FeatureCard';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: 'planner',
    title: 'Plan your',
    highlight: 'study',
    highlightPos: { left: '34%', top: '10%' },
    bgColor: '#E8F2FA',
    cardBgColor: '#F6B5C3',
    image: '/study_planner_student.jpg',
    schedule: [
      { subject: 'Physics', time: '4:00 PM', color: '#A8DDD8' },
      { subject: 'Chemistry', time: '5:30 PM', color: '#F6B5C3' },
      { subject: 'Biology', time: '7:00 PM', color: '#F3C38D' },
    ],
    caption: 'Daily plan updates as you progress.',
    hasSchedule: true,
    hasChat: false,
  },
  {
    id: 'solver',
    title: 'Instantly solve',
    highlight: 'solve',
    highlightPos: { left: '44%', top: '10%' },
    bgColor: '#E6E1F8',
    cardBgColor: '#E6E1F8',
    image: '/solver_student.jpg',
    chatMessages: [
      'What is the formula for photosynthesis?',
      "Explain Newton's 2nd Law with an example.",
    ],
    inputPlaceholder: 'Ask a question...',
    caption: '',
    hasSchedule: false,
    hasChat: true,
  },
  {
    id: 'tutor',
    title: 'Learn with an AI tutor',
    highlight: 'AI tutor',
    highlightPos: { left: '34%', top: '10%' },
    bgColor: '#E8F2FA',
    cardBgColor: '#E8F2FA',
    image: '/tutor_student.jpg',
    chatMessages: [
      'Can you explain HSC Biology — Chapter 3?',
      'Give me a quick summary of that chapter.',
    ],
    inputPlaceholder: 'Type your topic...',
    caption: '',
    hasSchedule: false,
    hasChat: true,
  },
  {
    id: 'voice',
    title: 'Study with voice',
    highlight: 'voice',
    highlightPos: { left: '48%', top: '10%' },
    bgColor: '#F6B5C3',
    cardBgColor: '#F6B5C3',
    image: '/voice_student.jpg',
    chatMessages: [
      'Explain the periodic table trends.',
      'Quiz me on organic chemistry nomenclature.',
    ],
    inputPlaceholder: 'Speak or type...',
    caption: '',
    hasSchedule: false,
    hasChat: true,
    hasMic: true,
  },
  {
    id: 'tests',
    title: 'Take smart tests',
    highlight: 'tests',
    highlightPos: { left: '46%', top: '10%' },
    bgColor: '#A8DDD8',
    cardBgColor: '#A8DDD8',
    image: '/test_student.jpg',
    chatMessages: [
      'Set difficulty: HSC Standard',
      'Focus: Electricity & Magnetism',
    ],
    inputPlaceholder: '',
    caption: '',
    hasSchedule: false,
    hasChat: true,
    hasScoreRing: true,
    topics: ['Electricity', 'Magnetism', '+3'],
  },
  {
    id: 'subjects',
    title: 'All subjects & chapters',
    highlight: 'subjects',
    highlightPos: { left: '22%', top: '10%' },
    bgColor: '#E8F2FA',
    cardBgColor: '#E8F2FA',
    image: '/subjects_student.jpg',
    caption: 'Switch between HSC & SSC anytime.',
    hasSchedule: false,
    hasChat: false,
    hasSubjectList: true,
    chapters: [
      'Physics 1st Paper — Chapter 1',
      'Physics 1st Paper — Chapter 2',
      'Physics 1st Paper — Chapter 3',
    ],
  },
  {
    id: 'notes',
    title: 'Study notes & answers',
    highlight: 'notes',
    highlightPos: { left: '38%', top: '10%' },
    bgColor: '#F3C38D',
    cardBgColor: '#F3C38D',
    image: '/notes_student.jpg',
    chatMessages: [
      'Show me HSC Physics Chapter 3 notes.',
      'Give me the key formulas and definitions.',
    ],
    inputPlaceholder: 'Ask for notes...',
    caption: '',
    hasSchedule: false,
    hasChat: true,
  },
  {
    id: 'ace',
    title: 'Understand & Ace exams',
    highlight: 'Ace',
    highlightPos: { left: '50%', top: '10%' },
    bgColor: '#E8F2FA',
    cardBgColor: '#E8F2FA',
    image: '/ace_student.jpg',
    caption: 'Built for the Bangladeshi curriculum.',
    hasSchedule: false,
    hasChat: false,
    isClosing: true,
  },
];

export default function FeatureCardsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative">
      {features.map((feature, index) => (
        <FeatureCard
          key={feature.id}
          {...feature}
          zIndex={(index + 2) * 10}
          entranceDirection={
            index % 4 === 0 ? 'bottom' :
            index % 4 === 1 ? 'right' :
            index % 4 === 2 ? 'left' :
            'bottom'
          }
        />
      ))}
    </div>
  );
}
