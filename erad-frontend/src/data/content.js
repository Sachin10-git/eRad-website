// All editable marketing copy lives here. There is no CMS/admin panel —
// content changes are made by editing this file and redeploying.

export const company = {
  name: 'eRad Solutions Tele Radiology Services Pvt Ltd',
  shortName: 'eRad Solutions',
  email: 'eradsolutionsteleradiology@gmail.com',
  phones: ['+91 89711 73201', '+91 93419 98774', '+91 96114 21113'],
  address: 'B.R. Complex, 22/18, Ground Floor, 1st Cross, 1st Main, 2nd Block, Nandini Layout, Bangalore – 560096',
};

export const services = [
  {
    id: 'emergency-stat-reporting',
    title: '24/7 Emergency & STAT Reporting',
    description:
      'Priority coverage for time-critical cases, with dedicated night reporting shifts for after-hours coverage.',
  },
  {
    id: 'subspecialty-interpretation',
    title: 'Subspecialty Interpretations',
    description:
      'Neuroradiology, musculoskeletal, cardiac and oncology imaging, plus dedicated mammography reporting.',
  },
  {
    id: 'second-opinion',
    title: 'On-Demand Second Opinions',
    description:
      'Expert review for complex or high-stakes imaging cases, backed by peer review and quality assurance audits.',
  },
  {
    id: 'general-inquiry',
    title: 'Direct Physician Communication',
    description:
      'Real-time dialogue between reporting radiologists and your referring doctors, with institution-branded report formatting.',
  },
];

export const whyChooseUs = [
  { title: 'MD-qualified radiologists', description: 'Subspecialty-trained reporting team from nationally and internationally recognised institutions.' },
  { title: 'Advanced PACS technology', description: 'Secure, fast image transmission and report delivery across all modalities.' },
  { title: 'No software charges', description: 'Full service access with no platform or IT licensing costs.' },
  { title: '24/7 coverage', description: 'Uninterrupted reporting including emergencies, STAT cases and night shifts.' },
  { title: 'Rapid turnaround', description: 'Structured workflows ensuring priority attention for urgent cases.' },
  { title: 'Full regulatory compliance', description: 'Adherence to applicable data protection and healthcare regulations.' },
];

export const testimonials = [
  {
    quote:
      'eRad Solutions has transformed how we manage radiology reporting. Their turnaround time, diagnostic accuracy and responsiveness have made them an invaluable part of our diagnostic workflow.',
    attribution: 'A Leading Diagnostic Centre, Bangalore',
  },
];

export const serviceOptions = [
  { value: 'emergency-stat-reporting', label: '24/7 Emergency & STAT Reporting' },
  { value: 'subspecialty-interpretation', label: 'Subspecialty Interpretations' },
  { value: 'mammography-reporting', label: 'Mammography Reporting' },
  { value: 'second-opinion', label: 'On-Demand Second Opinion' },
  { value: 'general-inquiry', label: 'General Inquiry' },
];

export const referralOptions = [
  { value: 'search', label: 'Search engine' },
  { value: 'referral', label: 'Referral from a colleague' },
  { value: 'event', label: 'Event or conference' },
  { value: 'social', label: 'Social media' },
  { value: 'other', label: 'Other' },
];
