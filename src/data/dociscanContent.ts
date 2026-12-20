export interface ProblemCard {
  number: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  detail: string;
}

export interface AgentFunction {
  index: string;
  title: string;
  description: string;
}

export type SmartFeatureBadge = 'WhatsApp' | 'Voice Agent';

export type SmartFeatureIconName =
  | 'confirmation'
  | 'reminder'
  | 'location'
  | 'review'
  | 'delay'
  | 'offer'
  | 'emergency'
  | 'closed';

export interface SmartFeature {
  id: SmartFeatureIconName;
  title: string;
  description: string;
  badge: SmartFeatureBadge;
}

export interface DemoDoctor {
  id: string;
  name: string;
  specialty: string;
  timings: string;
  hindiKeywords: string;
  status: 'Available' | 'Afternoon Shift';
}

export interface SampleAppointment {
  appointmentId: string;
  patientName: string;
  age: number;
  phone: string;
  problem: string;
  doctor: string;
  slot: string;
  status: 'Confirmed' | 'Rescheduled' | 'Cancelled';
}

export interface SampleCallLog {
  id: string;
  caller: string;
  duration: string;
  language: string;
  outcome: string;
  snippet: string;
}

export interface PricingTier {
  name: string;
  subtitle: string;
  priceSubtext: string;
  ctaLabel: string;
  whatsappMessage: string;
  popular?: boolean;
  features: string[];
}

export interface NumberOption {
  provider: string;
  pricing: string;
  setup: string;
  notes: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Number Setup', href: '#number-setup' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const MARQUEE_BENEFITS = [
  '24×7 Instant Call Pickup',
  'Hindi & Simple Indian English',
  'Digit-by-Digit Phone Verification',
  'Unique Appointment IDs',
  'Reschedule & Cancellation Support',
  'Zero Hallucinated Doctors or Fees',
  'Full Call Transcripts in Admin Panel',
  'Dedicated Hospital Database',
] as const;

export const DEMO_HOSPITAL_DOCTORS: DemoDoctor[] = [
  {
    id: '01',
    name: 'Dr. Meera Deshmukh',
    specialty: 'General Physician',
    timings: '10:00 AM – 2:00 PM · 5:00 PM – 8:00 PM',
    hindiKeywords: 'बुखार, खांसी, कमजोरी, सिर दर्द',
    status: 'Available',
  },
  {
    id: '02',
    name: 'Dr. Rohan Kulkarni',
    specialty: 'Gastroenterology',
    timings: '11:00 AM – 3:00 PM',
    hindiKeywords: 'पेट दर्द, गैस, एसिडिटी, पाचन',
    status: 'Available',
  },
  {
    id: '03',
    name: 'Dr. Priya Sharma',
    specialty: 'Dentist',
    timings: '10:30 AM – 1:30 PM · 4:30 PM – 7:30 PM',
    hindiKeywords: 'दांत दर्द, मसूड़ों में सूजन, सफाई',
    status: 'Afternoon Shift',
  },
];

export const PROBLEMS_SOLVED: ProblemCard[] = [
  {
    number: '01',
    title: 'Missed calls',
    description:
      'Hospitals lose patients when the phone rings unanswered or the line is busy. Dociscan answers every call, 24×7.',
  },
  {
    number: '02',
    title: 'Front-desk overload',
    description:
      'Reception staff spend hours on repetitive appointment calls. Dociscan handles routine booking calls so staff can focus on patients present in the hospital.',
  },
  {
    number: '03',
    title: 'After-hours bookings',
    description:
      'Patients call in the evening and at night. Dociscan books them instantly instead of asking them to call back tomorrow.',
  },
  {
    number: '04',
    title: 'Messy records',
    description:
      'Phone bookings written on paper get lost or misheard. Dociscan saves every booking digitally with a unique Appointment ID and a full call transcript.',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Patient calls',
    detail: 'Patient dials your hospital’s own phone number anytime—morning OPD rush or midnight.',
  },
  {
    step: '02',
    title: 'AI answers in Hindi or English',
    detail:
      'Dociscan picks up immediately in Hindi by default, discloses AI + recording, and switches to simple Indian English if requested.',
  },
  {
    step: '03',
    title: 'AI books the appointment',
    detail:
      'Collects name, age, 10-digit phone (digit-by-digit check), symptom, doctor, date, and time, then confirms only after the caller says yes.',
  },
  {
    step: '04',
    title: 'Appears in hospital admin panel',
    detail:
      'The confirmed appointment lands live in your hospital’s admin panel with a unique Appointment ID and complete transcript.',
  },
];

export const AGENT_FUNCTIONS: AgentFunction[] = [
  {
    index: '01',
    title: 'Instant 24×7 Bilingual Pickup',
    description:
      'Answers incoming calls instantly, 24×7, in Hindi by default; switches seamlessly to simple Indian English when the caller speaks English.',
  },
  {
    index: '02',
    title: 'Transparent Hospital Greeting',
    description:
      'Greets the caller with the hospital’s name and discloses once at the start that it is an AI assistant and the call may be recorded.',
  },
  {
    index: '03',
    title: 'Step-by-Step Verified Booking',
    description:
      'Patient name → age → mobile number (confirmed digit-by-digit) → health problem → doctor → date → time → spoken summary → saves only after yes.',
  },
  {
    index: '04',
    title: 'Hindi Symptom & Doctor Matching',
    description:
      'Matches Hindi symptom words (पेट दर्द, दांत दर्द, बुखार) to the right specialist, suggests the nearest available alternative if needed, and never invents doctors, fees, or timings.',
  },
  {
    index: '05',
    title: 'Unique Appointment IDs',
    description:
      'Generates a deterministic unique Appointment ID for every confirmed booking in YYYYMMDD-DOC-SEQ format (e.g., 20261217-01-006).',
  },
  {
    index: '06',
    title: 'Reschedule & Cancellations',
    description:
      'Handles reschedule and cancellation requests for existing bookings while updating confirmed fields immediately without re-asking.',
  },
  {
    index: '07',
    title: 'Live Transcripts & Admin Panel',
    description:
      'Saves a full transcript of every call and shows bookings, doctors, and call logs live inside your hospital’s dedicated admin panel.',
  },
  {
    index: '08',
    title: 'Polite Auto-Closing',
    description:
      'Ends the call politely on its own right after confirming the booking; if the caller stays silent too long, closes the call gracefully.',
  },
];

export const SMART_FEATURES: SmartFeature[] = [
  {
    id: 'confirmation',
    title: 'WhatsApp Confirmation',
    description:
      'Booking hote hi patient ke WhatsApp par confirmation — doctor, date, time aur appointment number ke saath.',
    badge: 'WhatsApp',
  },
  {
    id: 'reminder',
    title: 'Smart Reminder',
    description:
      'Appointment se pehle reminder, "Aa raha hoon" aur "Cancel" button ke saath. Cancel dabate hi slot khali, hospital ko turant pata.',
    badge: 'WhatsApp',
  },
  {
    id: 'location',
    title: 'Location on WhatsApp',
    description:
      'Patient ko hospital ka rasta na mile to agent call par samjhata hai, aur WhatsApp par location pin bhej deta hai.',
    badge: 'WhatsApp',
  },
  {
    id: 'review',
    title: 'Google Review Request',
    description:
      'Visit ke baad patient ko review ka message — ek tap mein Google par stars dene ka page khul jata hai.',
    badge: 'WhatsApp',
  },
  {
    id: 'delay',
    title: 'Doctor Delay Alerts',
    description:
      'Doctor late ho ya chhutti par, us din ke sab patients ko ek click mein WhatsApp par khabar.',
    badge: 'WhatsApp',
  },
  {
    id: 'offer',
    title: 'Return-Visit Offers',
    description:
      'Hospital chahe to patient ko agli visit ke liye discount coupon bhej sakta hai — code ke saath, panel se redeem.',
    badge: 'WhatsApp',
  },
  {
    id: 'emergency',
    title: 'Emergency Detection',
    description:
      'Accident, heart attack, khoon behna — agent emergency pehchanta hai, booking rok kar turant emergency number aur ambulance ki jaankari deta hai.',
    badge: 'Voice Agent',
  },
  {
    id: 'closed',
    title: 'Closed-Day Smart Booking',
    description:
      'Hospital band wale din agent booking leta hi nahi — patient ko pehle hi bata kar agle khule din ka samay deta hai.',
    badge: 'Voice Agent',
  },
];

export const AGENT_PERSONALITY_POINTS = [
  'Warm, patient, and respectful tone—just like an experienced hospital receptionist.',
  'Asks one clear question at a time; never rushes and never argues with the caller.',
  'Empathy first when a patient mentions pain or urgent discomfort.',
  'Polite Hindi retry if audio is unclear, and confirms every detail before saving.',
  'Understands natural Hindi time phrases like "dopahar ke 12 baje" as 12:00 PM.',
];

export const AGENT_SAMPLE_LINES = [
  {
    context: 'Opening Greeting & Disclosure',
    hindi:
      'नमस्ते! Dociscan Demo Hospital में आपका स्वागत है। मैं AI असिस्टेंट बोल रही हूँ, और क्वालिटी के लिए यह कॉल रिकॉर्ड हो सकती है। बताइए, मैं आपकी क्या मदद कर सकती हूँ?',
    englishGloss: 'Greeting with hospital name + upfront AI & recording disclosure.',
  },
  {
    context: 'Polite Retry on Unclear Audio',
    hindi: 'मैं आपका नंबर सुन नहीं पाई, कृपया दोबारा बता दीजिए।',
    englishGloss: 'Hard gate on 10-digit mobile numbers—never guesses or saves unclear digits.',
  },
  {
    context: 'Spoken Confirmation Summary',
    hindi:
      'जी, कन्फर्म कर लेते हैं—रमेश वर्मा, उम्र 42 साल, नंबर 98765 43210, पेट दर्द के लिए Dr. Rohan Kulkarni से आज दोपहर 12 बजे। क्या मैं यह अपॉइंटमेंट बुक कर दूँ?',
    englishGloss: 'Reads back every field once and saves to the database only after the caller says yes.',
  },
];

export const ADMIN_SAMPLE_APPOINTMENTS: SampleAppointment[] = [
  {
    appointmentId: '20261217-01-006',
    patientName: 'Ramesh Verma',
    age: 42,
    phone: '98765 43210',
    problem: 'पेट दर्द (Stomach pain)',
    doctor: 'Dr. Rohan Kulkarni',
    slot: 'Today · 12:00 PM',
    status: 'Confirmed',
  },
  {
    appointmentId: '20261217-01-005',
    patientName: 'Sunita Devi',
    age: 34,
    phone: '94120 88142',
    problem: 'बुखार और कमजोरी',
    doctor: 'Dr. Meera Deshmukh',
    slot: 'Today · 11:30 AM',
    status: 'Confirmed',
  },
  {
    appointmentId: '20261217-03-004',
    patientName: 'Aarav Mishra',
    age: 19,
    phone: '97580 31029',
    problem: 'दांत दर्द (Toothache)',
    doctor: 'Dr. Priya Sharma',
    slot: 'Today · 05:00 PM',
    status: 'Rescheduled',
  },
  {
    appointmentId: '20261217-01-003',
    patientName: 'Mohit Saxena',
    age: 51,
    phone: '98370 55419',
    problem: 'Regular BP checkup',
    doctor: 'Dr. Meera Deshmukh',
    slot: 'Tomorrow · 10:30 AM',
    status: 'Confirmed',
  },
];

export const ADMIN_SAMPLE_CALL_LOGS: SampleCallLog[] = [
  {
    id: 'CALL-8421',
    caller: '+91 98765 43210',
    duration: '01:48',
    language: 'Hindi',
    outcome: 'Booked 20261217-01-006',
    snippet: 'Caller reported पेट दर्द → matched Gastroenterology → confirmed 12:00 PM.',
  },
  {
    id: 'CALL-8420',
    caller: '+91 94120 88142',
    duration: '01:32',
    language: 'Hindi',
    outcome: 'Booked 20261217-01-005',
    snippet: 'Digit-by-digit phone check passed on first attempt → booked Dr. Deshmukh.',
  },
  {
    id: 'CALL-8419',
    caller: '+91 97580 31029',
    duration: '01:14',
    language: 'Indian English',
    outcome: 'Rescheduled 20261217-03-004',
    snippet: 'Switched to Indian English on caller greeting → moved slot from 11 AM to 5 PM.',
  },
];

export const DOCISCAN_WHATSAPP_NUMBER = '919410460640';

export const FINAL_CTA_WHATSAPP_MESSAGE =
  'Namaste Dociscan, main apne hospital ke liye AI receptionist ke baare mein jaankari chahta hoon. Kripya 3-day free demo shuru karne mein madad karein.';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${DOCISCAN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Small Clinic',
    subtitle: 'Up to 30 calls/day',
    priceSubtext: 'Price WhatsApp par confirm hoga',
    ctaLabel: 'Check Your Price on WhatsApp',
    whatsappMessage:
      'Namaste Dociscan, main Small Clinic plan (30 calls/day) ki price jaanna chahta hoon. Kripya price aur 3-day free demo ki jaankari dein.',
    features: [
      '24×7 Hindi + Indian English voice agent',
      'Automated booking, reschedule & cancellation',
      'Unique Appointment IDs + call transcripts',
      'Dedicated clinic admin panel & database',
    ],
  },
  {
    name: 'Hospital',
    subtitle: 'Up to 50 calls/day',
    priceSubtext: 'Price WhatsApp par confirm hoga',
    ctaLabel: 'Check Your Price on WhatsApp',
    whatsappMessage:
      'Namaste Dociscan, main Hospital plan (50 calls/day) ki price jaanna chahta hoon. Kripya price aur 3-day free demo ki jaankari dein.',
    popular: true,
    features: [
      'Multi-department symptom-to-doctor routing',
      'Nearest alternative doctor suggestion logic',
      'Live admin panel for appointments & call logs',
      'Priority WhatsApp & phone onboarding support',
    ],
  },
  {
    name: 'Large Hospital',
    subtitle: 'Up to 100 calls/day',
    priceSubtext: 'Price WhatsApp par confirm hoga',
    ctaLabel: 'Check Your Price on WhatsApp',
    whatsappMessage:
      'Namaste Dociscan, main Large Hospital plan (100 calls/day) ki price jaanna chahta hoon. Kripya price aur 3-day free demo ki jaankari dein.',
    features: [
      'High-concurrency OPD & after-hours coverage',
      'Custom doctor schedules & holiday rules',
      'Full call recording & transcript archive',
      'Expandable concurrent channels on demand',
    ],
  },
  {
    name: 'Custom / Enterprise',
    subtitle: 'Try your own customization, built around your enterprise.',
    priceSubtext: 'Customization ke hisaab se price WhatsApp par confirm hoga',
    ctaLabel: 'Check Your Price — Custom Plan',
    whatsappMessage:
      'Namaste Dociscan, main apne hospital ke liye custom pricing chahta hoon. Kripya mere hospital ki zaroorat ke hisaab se plan aur price batayein.',
    features: [
      'Custom call volume, channels & doctor setup',
      'Custom reports, timings & holiday rules',
      'Talk directly with Dociscan to design your plan',
    ],
  },
];

export const NUMBER_SETUP_REQUIREMENTS = [
  'Hospital GST or Udyam certificate',
  'One authorised employee for online KYC (takes a few minutes)',
  'A signed authorisation letter with the hospital’s seal (Dociscan provides the blank letter format)',
];

export const NUMBER_OPTIONS: NumberOption[] = [
  {
    provider: 'Plivo',
    pricing: '₹200/month + ₹0.38/minute (+ 18% GST)',
    setup: 'Pay only for calls used',
    notes: 'Scalable virtual hospital number with pay-as-you-go call minutes.',
  },
  {
    provider: 'Edesy',
    pricing: '₹2,498/month + GST flat (₹499 number + ₹1,999 channel)',
    setup: 'No per-minute charge',
    notes: 'Predictable monthly flat rate; handles one call at a time per channel.',
  },
  {
    provider: 'BSNL WINGS',
    pricing: '₹1,099 + tax one-time for 1 year',
    setup: 'Unlimited India calling, no monthly charge',
    notes: 'Best for testing; supports one call at a time.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does it speak Hindi?',
    answer:
      'Yes, it speaks natural, polite Hindi by default and switches smoothly to simple Indian English whenever the caller speaks English or asks for it.',
  },
  {
    question: 'Will patients know it is AI?',
    answer:
      'Yes. In its opening greeting, Dociscan introduces itself with your hospital’s name and clearly discloses once that it is an AI assistant and that the call may be recorded.',
  },
  {
    question: 'What if the AI cannot hear the patient?',
    answer:
      'It politely asks again in Hindi ("मैं आपका नंबर सुन नहीं पाई, कृपया दोबारा बता दीजिए।"). Unclear numbers or unconfirmed bookings are never guessed or saved.',
  },
  {
    question: 'Does the hospital need new hardware?',
    answer:
      'No new hardware is required—only your hospital’s cloud phone number and any standard browser to view the live admin panel.',
  },
  {
    question: 'Can it handle many calls?',
    answer:
      'Yes. Standard plans cover 30 to 100 calls per day, and additional concurrent phone channels can be added anytime as your OPD volume grows.',
  },
  {
    question: 'Is patient data safe?',
    answer:
      'Yes. Each hospital gets its own separate, isolated database—bookings, call recordings, and transcripts stay strictly with your hospital.',
  },
];
