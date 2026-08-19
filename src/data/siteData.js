/**
 * Centralized data for Front Desk landing page.
 * All image URLs, copy, and configuration lives here.
 */

// ─── Clinic Types ─────────────────────────────────────────────────────────
export const clinicTypes = [
  {
    id: 'dental',
    name: 'Dental Clinic',
    tag: 'Dental',
    accent: '#0A0A0B',
    accentLight: '#C9A961',
    bg: '#F4F1E8',
    textColor: '#0A0A0B',
    description: 'Price enquiries, treatment questions and appointment bookings handled automatically — before your team even arrives in the morning.',
    patientQuestion: 'Hi, how much is a teeth cleaning? And do you have anything available this week?',
    aiResponse: 'Hi! Our professional scale & polish is AED 250. We have openings Thu 3 PM and Fri 10 AM — which works better for you? 😊',
    appointmentSlots: ['Thu 3:00 PM', 'Thu 5:30 PM', 'Fri 10:00 AM'],
    service: 'Scale & Polish — AED 250',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=900&q=90&auto=format&fit=crop',
    stat: '87% of booking enquiries resolved without staff',
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    tag: 'Skin & Aesthetics',
    accent: '#1a0e08',
    accentLight: '#C9A961',
    bg: '#F9F5EE',
    textColor: '#1a0e08',
    description: 'Skin treatment queries, laser session costs and consultation availability — answered instantly with your real procedure pricing.',
    patientQuestion: 'Do you do laser hair removal for full legs? What\'s the cost for a 6-session package?',
    aiResponse: 'Yes! Full leg laser (6 sessions) is AED 999 — saving AED 195 vs. individual sessions. Want to book a free skin assessment first?',
    appointmentSlots: ['Mon 2:00 PM', 'Wed 11:00 AM', 'Sat 9:30 AM'],
    service: 'Full Leg Laser Package — AED 999',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=900&q=90&auto=format&fit=crop',
    stat: '3× more consultations booked via WhatsApp',
  },
  {
    id: 'physio',
    name: 'Physiotherapy',
    tag: 'Rehab & Recovery',
    accent: '#0c1a2e',
    accentLight: '#C9A961',
    bg: '#F0F4FA',
    textColor: '#0c1a2e',
    description: 'Session bookings, rehab programme queries and therapist availability — managed automatically so your physiotherapists focus on treatment.',
    patientQuestion: 'I have lower back pain and want to start physio. Do you accept Daman insurance?',
    aiResponse: 'Yes, we\'re on Daman\'s approved list! An initial assessment is AED 180 (often fully covered). I can book you in as early as tomorrow morning. Shall I?',
    appointmentSlots: ['Tomorrow 9:00 AM', 'Tomorrow 2:00 PM', 'Thu 11:30 AM'],
    service: 'Initial Assessment — AED 180',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=90&auto=format&fit=crop',
    stat: '94% of insurance queries resolved instantly',
  },
  {
    id: 'diagnostics',
    name: 'Diagnostics',
    tag: 'Lab & Pathology',
    accent: '#180a2e',
    accentLight: '#C9A961',
    bg: '#F3F0FA',
    textColor: '#180a2e',
    description: 'Test bookings, result query routing and lab opening hours across all your collection points — handled precisely.',
    patientQuestion: 'How long does a complete blood count take and can I walk in today?',
    aiResponse: 'A CBC takes about 10 minutes to collect, results in 4 hours. Our Marina branch accepts walk-ins until 8 PM today. Want directions or to pre-register?',
    appointmentSlots: ['Walk-in available', 'Pre-reg: Today 6 PM', 'Tomorrow morning'],
    service: 'Complete Blood Count — AED 85',
    image: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=900&q=90&auto=format&fit=crop',
    stat: 'Zero missed result-query calls',
  },
  {
    id: 'eyecare',
    name: 'Eye Care',
    tag: 'Ophthalmology',
    accent: '#08182e',
    accentLight: '#C9A961',
    bg: '#EEF4FA',
    textColor: '#08182e',
    description: 'Eye exam bookings, eyewear collection updates and specialist referral questions — routed correctly every time.',
    patientQuestion: 'My glasses are ready for collection? Also, can I book a contact lens fitting?',
    aiResponse: 'Yes, your glasses arrived today! 🎉 For contact lens fittings, Dr Hessa has availability Sat 10 AM or Sun 3 PM. Want me to book one?',
    appointmentSlots: ['Sat 10:00 AM', 'Sun 3:00 PM', 'Mon 5:00 PM'],
    service: 'Contact Lens Fitting — AED 120',
    image: 'https://images.unsplash.com/photo-1543286386-2e659306cd6c?w=900&q=90&auto=format&fit=crop',
    stat: 'Frame collection queries down 90%',
  },
  {
    id: 'multispecialty',
    name: 'Multi-Specialty',
    tag: 'Clinic Group',
    accent: '#0A0A0B',
    accentLight: '#C9A961',
    bg: '#F4F1E8',
    textColor: '#0A0A0B',
    description: 'Multi-department routing, per-branch availability and specialist referrals — one platform handles your entire network.',
    patientQuestion: 'I need to see a cardiologist at your Downtown branch. When is the earliest available?',
    aiResponse: 'Dr Hassan (Cardiology) has a slot at Downtown on Wed 11:00 AM. Shall I book it? You\'ll get a WhatsApp reminder the day before.',
    appointmentSlots: ['Wed 11:00 AM', 'Thu 2:30 PM', 'Fri 9:00 AM'],
    service: 'Cardiology Consultation — AED 300',
    image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=900&q=90&auto=format&fit=crop',
    stat: 'Correct department routing: 99.2%',
  },
];

// ─── 6 Reasons ────────────────────────────────────────────────────────────
export const reasons = [
  {
    id: 1,
    icon: 'clock',
    title: 'Never miss an enquiry again',
    body: 'Patients message at 11 pm asking about prices. Front Desk replies instantly with your exact rates — so you wake up to booked appointments, not missed leads.',
  },
  {
    id: 2,
    icon: 'calendar',
    title: 'Appointment booking on autopilot',
    body: 'From "what time are you free?" to a confirmed booking — Front Desk handles the full conversation, checks availability and logs the appointment in your system.',
  },
  {
    id: 3,
    icon: 'info',
    title: 'Answers from your actual content',
    body: 'Price lists, treatment menus, branch addresses, opening hours — Front Desk reads your real information so patients always get accurate answers, not generic replies.',
  },
  {
    id: 4,
    icon: 'user',
    title: 'Your team stays in control',
    body: 'Sensitive or clinical questions are flagged for your staff. Any team member can take over a conversation instantly — one tap and they are in the chat.',
  },
  {
    id: 5,
    icon: 'building',
    title: 'Works across every branch',
    body: 'One platform, all locations. Front Desk knows which branch a patient is contacting and responds with the right information for that specific location.',
  },
  {
    id: 6,
    icon: 'repeat',
    title: 'Eliminates repetitive questions',
    body: '"What\'s your parking?" "Do you accept insurance?" "Where are you located?" Front Desk handles these so your staff can focus on patients already in the clinic.',
  },
];

// ─── How it works steps ───────────────────────────────────────────────────
export const workflowSteps = [
  {
    step: '01',
    title: 'Connect your channels',
    body: 'Link your WhatsApp Business and Facebook Messenger accounts in minutes. No technical setup needed.',
  },
  {
    step: '02',
    title: 'Feed it your clinic data',
    body: 'Upload your services, price list, branch details and FAQs. Front Desk learns your clinic inside out.',
  },
  {
    step: '03',
    title: 'Go live instantly',
    body: 'Front Desk starts handling patient enquiries immediately. Your team gets notified when human attention is needed.',
  },
  {
    step: '04',
    title: 'Monitor and improve',
    body: 'Review conversation analytics, refine responses and update your content anytime from one clean dashboard.',
  },
];

// ─── Trust / Proof stats ─────────────────────────────────────────────────
export const trustStats = [
  { value: '94%', label: 'of enquiries resolved without staff involvement' },
  { value: '< 5s', label: 'average response time to patient messages' },
  { value: '30 +', label: 'clinic types supported out of the box' },
  { value: '24 / 7', label: 'always-on patient communication' },
];

// ─── Testimonials ─────────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    quote: "Our receptionist used to spend half her day answering the same WhatsApp questions. Now Front Desk handles it and she can actually focus on patients at the front desk.",
    author: 'Dr Nadia Farouk',
    role: 'Clinical Director',
    clinic: 'Cairo Smile Dental Centre',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
  },
  {
    id: 2,
    quote: "We have three branches and managing WhatsApp was a nightmare. Front Desk routes everything to the right location automatically. It feels like we hired three extra receptionists.",
    author: 'Dr Khaled Al-Rashid',
    role: 'Medical Director',
    clinic: 'Al Nour Specialist Clinics',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
  },
  {
    id: 3,
    quote: "Patients love getting instant replies with exact prices. Our booking rate through WhatsApp went up by 40% in the first month.",
    author: 'Dr Sara Mansour',
    role: 'Founder',
    clinic: 'Glow Dermatology & Skin',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
  },
];

// ─── FAQ ─────────────────────────────────────────────────────────────────
export const faqs = [
  {
    q: 'Does it work with our existing WhatsApp Business number?',
    a: 'Yes. Front Desk connects to your existing WhatsApp Business account via the official Meta API. No new number needed — patients message the same number they already know.',
  },
  {
    q: 'What happens when a patient asks a clinical or medical question?',
    a: 'Front Desk is designed to recognise clinical questions and flag them for your team rather than attempt an answer. You configure exactly which topics should always route to a human.',
  },
  {
    q: 'How does it know our prices and services?',
    a: 'You upload your content — price lists, treatment descriptions, FAQs, branch details — through a simple dashboard. Front Desk reads your actual data, not generic templates.',
  },
  {
    q: 'Can multiple staff members manage conversations?',
    a: 'Yes. Your whole team can access the platform. Any team member can take over a conversation with one tap, and all activity is logged so nothing falls through the cracks.',
  },
  {
    q: 'How long does setup take?',
    a: 'Most clinics go live within 24 hours. Connect your channels, upload your content and Front Desk is ready. Our onboarding team guides you through the entire process.',
  },
  {
    q: 'Does it support multiple clinic branches?',
    a: 'Absolutely. Front Desk is built for multi-branch operations. Each branch can have its own hours, pricing and staff while sharing one central platform.',
  },
  {
    q: 'What happens when I need to update prices or services?',
    a: 'Update your content in the dashboard and changes take effect immediately. No developer needed, no waiting — Front Desk always works from your latest information.',
  },
];

// ─── Pricing ─────────────────────────────────────────────────────────────
export const pricingNote = {
  headline: 'Start your 30-day free trial',
  subtext: 'Full access. No credit card required. Cancel any time.',
  cta: 'Start Free Trial',
  secondary: 'See pricing plans',
};

// ─── Conversation demo data ───────────────────────────────────────────────
export const demoConversations = [
  {
    id: 'dental',
    label: 'Dental Clinic',
    messages: [
      { from: 'patient', text: 'Hi, how much is a teeth cleaning?' },
      { from: 'bot',     text: 'Hi! Our professional teeth cleaning (scale & polish) is AED 250. Would you like to book an appointment? 😊' },
      { from: 'patient', text: 'Yes please, tomorrow afternoon if possible' },
      { from: 'bot',     text: 'We have 2:00 PM and 4:30 PM available tomorrow. Which works better for you?' },
      { from: 'patient', text: '4:30 PM works' },
      { from: 'bot',     text: '✅ Confirmed! Your appointment is booked for tomorrow at 4:30 PM. You\'ll receive a reminder 2 hours before. See you then!' },
    ],
  },
  {
    id: 'dermatology',
    label: 'Dermatology',
    messages: [
      { from: 'patient', text: 'Do you do laser hair removal?' },
      { from: 'bot',     text: 'Yes! We offer laser hair removal for all skin types. Prices start from AED 199 per session depending on the area. Which area are you interested in?' },
      { from: 'patient', text: 'Full legs. Is there a package deal?' },
      { from: 'bot',     text: 'Great choice! We have a 6-session full leg package at AED 999 (saving AED 195). Would you like to book a free consultation first to assess your skin type?' },
      { from: 'patient', text: 'Yes that sounds good' },
      { from: 'bot',     text: '👍 Let me check availability for a consultation. Can I have your preferred days and times?' },
    ],
  },
  {
    id: 'physio',
    label: 'Physiotherapy',
    messages: [
      { from: 'patient', text: 'I have lower back pain. Can you help?' },
      { from: 'bot',     text: 'Lower back pain is one of our most common treatments! Our physiotherapists specialise in back pain management. An initial assessment is AED 180. Would you like to book?' },
      { from: 'patient', text: 'Does insurance cover it?' },
      { from: 'bot',     text: 'We accept most major insurance plans including Daman, Mednet and AXA. I\'d recommend calling your insurer to confirm your physiotherapy benefit. Want to book while you check?' },
    ],
  },
];
