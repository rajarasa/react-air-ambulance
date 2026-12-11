// All copy and entities preserved from reactairambulance.com + structured slugs for multi-page routes.
export const PHONE_DISPLAY = '+91 9849994108'
export const PHONE_TEL = 'tel:+919849994108'
export const WHATSAPP =
  'https://wa.me/919849994108?text=Hi%20REACT%20Air%20Ambulance%2C%20I%20need%20assistance%20with%20medical%20air%20transport.%20Please%20contact%20me.'
export const EMAIL = 'ops@reactairambulance.com'
export const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

export const HERO = {
  badge: 'REACT AIR AMBULANCE INTERNATIONAL',
  title: 'When Every Second Counts, We REACT',
  sub: 'Doctor-led medical transfers across borders — connecting USA, UK, UAE, Europe & Asia worldwide 24/7.',
  roles: ['Flying Doctors', 'Critical Care Physicians', 'Flight Paramedics', 'ECMO Specialists', 'Neonatal Transport'],
  stats: [
    { k: '24/7', v: 'Operations Active' },
    { k: '18 Min', v: 'Medical Triage' },
    { k: '1,800+', v: 'Missions Completed' },
    { k: '25+', v: 'Countries Covered' },
  ],
  marquee: [
    'International Repatriation',
    'Doctor-Led Missions',
    'Bed-to-Bed Transfer',
    'Flying ICU Standard',
    'USA · UK · UAE ↔ India',
    '24/7 Medical Command',
    'Commercial Stretcher & Escort',
    'ECMO Capable',
    'Neonatal Transport',
    'No Hidden Charges',
  ],
}

export const ABOUT = {
  eyebrow: 'About REACT',
  title: 'Connecting Lives Across Continents',
  p1: 'REACT Air Ambulance stands at the forefront of global aeromedical transport — where clinical excellence meets aviation precision.',
  p2: 'Doctor-led, ICU-equipped, and available 24/7 — we deliver hospital-grade critical care from takeoff to bedside, anywhere in India or internationally.',
  bullets: [
    'Rapid air evacuations & critical care transfers',
    'Seasoned intensivists, paramedics & aviation experts',
    'ICU-grade life support, monitoring & pharmaceutical backup',
    'Organ retrieval, neonatal & ECMO transport',
  ],
  stats: [
    { k: 'Global', v: 'Reach & Coverage' },
    { k: '24/7', v: 'Operations Centre' },
    { k: 'Elite', v: 'Medical Crews' },
  ],
  image: 'about-connecting-lives.jpg',
}

export const LEADERS = [
  {
    initials: 'NR',
    photo: 'dr-founder.jpg',
    role: 'Founder',
    name: 'Dr. Neel Rohith Reddy',
    title: 'Founder & Medical Director',
    summary:
      'MBBS, FEM (RLA-UK), MEM (SEMI) · Prehospital Emergency Consultant & Aeromedical Intensivist with over a decade of critical care transport experience across India and internationally.',
    bio: "As an Emergency Physician, I have had the privilege of caring for patients and supporting families during some of the most difficult moments of their lives. Through my experience in aeromedical transport and critical care transfers, I have witnessed how crucial timely access to the right medical care can be — and how overwhelming it is for families when a loved one needs urgent transportation.\n\nREACT was founded with a simple purpose: to bridge this gap by providing safe, dependable, and medically coordinated patient transportation services. We believe that families deserve more than just a transfer service — they deserve reassurance, clear communication, and a team they can trust during life's most critical moments.\n\nEvery mission we undertake is guided by compassion, clinical excellence, and an unwavering commitment to patient safety. We treat every patient with the same dignity, respect, and care that we would want for our own loved ones. When every second counts, we REACT.",
    quote:
      'Every mission we undertake is guided by compassion, clinical excellence, and an unwavering commitment to patient safety — because we treat every patient with the same care we would want for our own loved ones.',
    certs: ['MBBS', 'FEM · RLA-UK', 'MEM · SEMI'],
    tags: [
      'Prehospital Emergency Medicine',
      'Aeromedical Intensivist',
      'Critical Care Transport',
      'Retrieval Medicine',
    ],
  },
]
export const LEADERS_QUOTE = '"Every patient deserves coordinated, physician-led care from bedside to destination."'

export type DoctorProfile = {
  initials: string
  photo: string
  name: string
  title: string
  exp: string
  location?: string
  summary: string
  bio: string
  certs: string[]
  tags: string[]
}

export const DOCTORS: DoctorProfile[] = [
  {
    initials: 'SA',
    photo: 'dr-sujender.jpg',
    name: 'Dr. Sujender Rao Arepally',
    title: 'Senior Consultant Emergency Medicine & Lead Flying Physician',
    exp: '15+ Years Experience',
    summary:
      'Senior Emergency Physician with 15+ years of experience, including 10+ years in Emergency Medicine and critical care retrieval. Led international and domestic air ambulance transfers across continents.',
    bio: 'Dr. Sujender Rao Arepally is an experienced Emergency Medicine Physician with over 15 years of clinical experience, including more than 10 years in emergency medicine, critical care, and pre-hospital emergency services. He has extensive expertise in managing trauma, medical, surgical, pediatric, and cardiac emergencies, with a strong focus on rapid assessment, resuscitation, and evidence-based emergency care.\n\nHe has significant experience in air ambulance and retrieval medicine, having coordinated and accompanied numerous international and domestic transfers of critically ill patients. His expertise includes advanced critical care transport, ventilator management, hemodynamic stabilization, and ensuring safe continuity of care during long-distance fixed-wing and ground ambulance missions. He also served as a physician with Norwegian Cruise Line (NCL), independently managing medical emergencies, trauma, critical care stabilization, and medical evacuations in remote maritime environments.\n\nDr. Arepally is deeply committed to medical education and has trained numerous doctors, nurses, and healthcare professionals in emergency medicine and resuscitation. He is a certified Basic Life Support (BLS) and Advanced Cardiovascular Life Support (ACLS) Instructor, as well as an Advanced Trauma Life Support (ATLS) Provider and Pediatric Advanced Life Support (PALS) Provider. Recognized for his calm leadership, sound clinical judgment, and ability to perform under pressure, he brings expertise across hospital emergency departments, pre-hospital systems, aeromedical retrieval, and maritime medicine.',
    certs: ['ACLS Instructor', 'BLS Instructor', 'ATLS Provider', 'PALS Provider'],
    tags: [
      'International Air Retrieval',
      'Maritime Medicine',
      'Ventilator Management',
      'Advanced Airway',
      'Hemodynamic Stabilization',
      'Trauma Resuscitation',
      'Critical Care Transport',
      'Medical Education',
    ],
  },
  {
    initials: 'HK',
    photo: 'dr-harikishor.jpg',
    name: 'Dr. Hari Kishore',
    title: 'Consultant – Emergency Medicine',
    exp: '13+ Years Experience',
    location: 'Nassau, Bahamas Islands 🇧🇸',
    summary:
      'Emergency Physician with 13+ years of experience in trauma care, ACLS, advanced airway management, POCUS, and aeromedical retrieval across high-acuity emergency settings.',
    bio: 'Dr. Hari Kishore, MBBS, is a dedicated Emergency Physician with more than 13 years of experience in providing comprehensive emergency and critical care services. He has extensive experience in the assessment, stabilization, and management of critically ill and injured patients presenting with complex medical, surgical, and trauma-related emergencies.\n\nHis clinical practice encompasses trauma care, Advanced Cardiac Life Support (ACLS), advanced airway management, mechanical ventilation, point-of-care ultrasound (POCUS), procedural sedation, hemodynamic stabilization, and the management of patients in shock. He is also skilled in the retrieval and safe transfer of critically ill patients through ground and aeromedical transport, ensuring continuity of care throughout the transfer process.\n\nDr. Hari Kishore believes in delivering prompt, evidence-based, and patient-centered emergency care. His commitment to clinical excellence, teamwork, and patient safety enables him to provide high-quality care in fast-paced high-acuity emergency settings while maintaining the highest professional standards.',
    certs: ['MBBS'],
    tags: [
      'Emergency Medicine',
      'Trauma Care',
      'Advanced Cardiac Life Support (ACLS)',
      'Advanced Airway Management',
      'Mechanical Ventilation',
      'Point-of-Care Ultrasound (POCUS)',
      'Procedural Sedation',
      'Hemodynamic Stabilization',
      'Shock Management',
      'Ground & Aeromedical Retrieval',
      'Critical Care Transport',
    ],
  },
  {
    initials: 'RV',
    photo: 'dr-rahul.jpg',
    name: 'Dr. Rahul Vantaku',
    title: 'Pediatric Emergency Physician',
    exp: '15+ Years Experience',
    summary:
      'Pediatric Emergency Physician specializing in critically ill children and trauma. Known for rapid assessment, systematic approach, and calm leadership in high-pressure environments.',
    bio: 'Dr. Rahul Vantaku is a dedicated Pediatric Emergency Physician with specialized expertise in managing critically ill children and pediatric trauma. He brings a calm, systematic approach to the most high-pressure clinical environments, ensuring rapid and accurate assessment of every young patient.\n\nHis clinical strengths lie in pediatric resuscitation, critical care transport of children, trauma management, and advanced airway management tailored to pediatric anatomy. Dr. Rahul is known for his child-centered care philosophy — treating each patient with precision and empathy while maintaining clear communication with families during emergencies.\n\nAs part of the REACT air ambulance medical team, Dr. Rahul ensures that pediatric patients receive the highest standard of in-flight critical care, from initial stabilization through safe delivery to definitive care facilities.',
    certs: [],
    tags: [
      'Pediatric Emergency',
      'Critical Care',
      'Trauma Management',
      'Rapid Assessment',
      'Pediatric Resuscitation',
      'Advanced Airway (Pediatric)',
      'Critical Care Transport',
    ],
  },
  {
    initials: 'ST',
    photo: 'dr-thameez.jpg',
    name: 'Dr. Syed Thameez',
    title: 'Pediatric Emergency & ECMO Specialist',
    exp: '15+ Years Experience',
    summary:
      'Decisive Pediatric Emergency Physician and ECMO Specialist known for managing critically ill children and trauma cases with speed, precision, and calm under pressure.',
    bio: "In pediatric emergencies, every second counts. Dr. Syed Thameez is known for his decisive clinical approach to critically ill children and trauma cases, managing emergencies with speed, precision, and responsibility.\n\nHis strength lies in rapid assessment, sound clinical judgment, and timely intervention. Dr. Thameez follows a focused, systematic approach to emergency pediatric care, ensuring that every child receives prompt evaluation and evidence-based treatment.\n\nAs a Pediatric ECMO specialist, he has expertise in managing children with severe heart and lung failure who require advanced life support. His experience with Extracorporeal Membrane Oxygenation (ECMO) enables him to provide highly specialised care for the most critically ill pediatric patients while coordinating seamlessly with multidisciplinary intensive care teams. He is widely trusted for staying calm under pressure while acting swiftly when a child's condition demands it — every child is closely monitored and treated promptly, with every decision driven by clinical evidence and compassionate care.",
    certs: [],
    tags: [
      'Pediatric ECMO',
      'Pediatric Emergency Medicine',
      'Trauma Resuscitation',
      'Advanced Airway (Pediatric)',
      'Rapid Clinical Assessment',
      'Multidisciplinary ICU Coordination',
      'Critical Care Transport',
    ],
  },
  {
    initials: 'TS',
    photo: 'dr-tejasai.jpg',
    name: 'Dr. Tejasai',
    title: 'Emergency Physician',
    exp: '6+ Years Experience',
    summary:
      'Emergency Physician specializing in Emergency Medicine, Critical Care, and Transport Medicine across medical, surgical, and traumatic emergencies.',
    bio: 'Dr. Tejasai is an experienced Emergency Physician with more than 6 years of expertise in Emergency Medicine, Critical Care, and Transport Medicine. He has managed a broad spectrum of life-threatening medical, surgical, and traumatic emergencies, with a strong emphasis on rapid decision-making and evidence-based critical care.\n\nHis clinical expertise includes advanced cardiac life support (ACLS), trauma resuscitation, advanced airway management, mechanical ventilation, bedside ultrasound, procedural sedation, shock management, and the safe transport of critically ill patients. Passionate about delivering excellence in emergency care, Dr. Tejasai is committed to ensuring the highest standards of patient safety, clinical excellence, and continuity of care during aeromedical evacuations and inter-facility transfers.',
    certs: ['ACLS'],
    tags: [
      'Advanced Airway',
      'Mechanical Ventilation',
      'Bedside Ultrasound',
      'Trauma Resuscitation',
      'Shock Management',
    ],
  },
  {
    initials: 'AK',
    photo: 'dr-ashok.jpg',
    name: 'Dr. Ashok Kumar Surampalli',
    title: 'Emergency Physician',
    exp: '5+ Years Experience',
    summary:
      'Dedicated Emergency Physician experienced in adult and paediatric emergencies, trauma, and critically ill patients across tertiary centres and aeromedical transport.',
    bio: 'Dr. Ashok Kumar Surampalli is a dedicated Emergency Physician with over 5 years of experience in Emergency Medicine and Critical Care across leading tertiary care centres and aeromedical transport. He is experienced in the comprehensive assessment, stabilisation, and management of adult and paediatric emergencies, trauma, and critically ill patients in high-acuity settings.\n\nHis clinical expertise spans advanced airway management and rapid sequence intubation (RSI), point-of-care ultrasound (POCUS), mechanical ventilation, trauma resuscitation, procedural sedation, central venous catheter insertion, arterial line cannulation, and advanced cardiac life support. He has extensive experience in aeromedical transport and the inter-facility transfer of critically ill patients, ensuring continuity of care and patient safety throughout every mission.\n\nDr. Ashok is committed to multidisciplinary emergency and critical care coordination, bringing precision, composure, and evidence-based practice to every case — from ground stabilisation to in-flight critical care.',
    certs: ['MBBS', 'Fellowship EM'],
    tags: [
      'Adult & Paediatric Emergency Medicine',
      'Critical Care Management',
      'Trauma Resuscitation',
      'Advanced Airway & RSI',
      'POCUS',
      'Procedural Sedation & Analgesia',
      'Central Line Insertion',
      'Arterial Line Cannulation',
      'Mechanical Ventilation',
      'Advanced Cardiac Resuscitation',
      'Aero Medical Transport',
      'Inter-facility Critical Care Transfer',
      'Multidisciplinary Care Coordination',
    ],
  },
  {
    initials: 'HK',
    photo: 'dr-harikrishna.jpg',
    name: 'Dr. Hari Krishna Reddy',
    title: 'Emergency Physician & Former Head of ED',
    exp: '5+ Years Experience',
    summary:
      'Former Team Lead and Head of Emergency Department experienced in multidisciplinary resuscitation and inter-facility critical care and aeromedical transfers.',
    bio: 'Dr. Hari Krishna Reddy is an experienced Emergency Physician with over 5 years of expertise in Emergency Medicine, Critical Care, and Transport Medicine. As a former Team Lead and Head of the Emergency Department, he has led multidisciplinary teams in managing a broad spectrum of medical, surgical, pediatric, and traumatic emergencies, with a strong emphasis on rapid decision-making, evidence-based resuscitation, and high-quality patient care.\n\nHis clinical expertise includes advanced cardiac life support (ACLS), trauma resuscitation, advanced airway management, mechanical ventilation, point-of-care ultrasound (POCUS), procedural sedation, shock management, and the stabilization and safe transfer of critically ill patients. He has extensive experience coordinating inter-facility transfers, ensuring seamless continuity of care, and maintaining the highest standards of patient safety during critical care transport.\n\nWith a passion for emergency and retrieval medicine, Dr. Hari Krishna Reddy is committed to clinical excellence, effective team leadership, and delivering safe, timely, and compassionate care during aeromedical evacuations and ground critical care transfers.',
    certs: ['ACLS'],
    tags: [
      'POCUS',
      'Advanced Airway',
      'Mechanical Ventilation',
      'Trauma Resuscitation',
      'Critical Care Transport',
    ],
  },
  {
    initials: 'OS',
    photo: 'dr-omsagar.jpg',
    name: 'Dr. Om Sagar',
    title: 'Emergency Physician',
    exp: '5+ Years Experience',
    summary:
      'Experienced Emergency Physician managing life-threatening emergencies with rapid decision-making and evidence-based critical care transport.',
    bio: 'Dr. Om Sagar is an experienced Emergency Physician with more than 5 years of expertise in Emergency Medicine, Critical Care, and Transport Medicine. He has managed a broad spectrum of life-threatening medical, surgical, and traumatic emergencies, with a strong emphasis on rapid decision-making and evidence-based critical care.\n\nHis clinical expertise includes advanced cardiac life support (ACLS), trauma resuscitation, advanced airway management, mechanical ventilation, bedside ultrasound, procedural sedation, shock management, and the safe transport of critically ill patients. Passionate about delivering excellence in emergency care, Dr. Om Sagar is committed to ensuring the highest standards of patient safety, clinical excellence, and continuity of care during aeromedical evacuations and inter-facility transfers.',
    certs: ['ACLS'],
    tags: [
      'Trauma Resuscitation',
      'Advanced Airway',
      'Mechanical Ventilation',
      'Bedside Ultrasound',
      'Procedural Sedation',
      'Shock Management',
      'Critical Care Transport',
    ],
  },
  {
    initials: 'KA',
    photo: 'dr-aravind.jpg',
    name: 'Dr. Koppela Aravind Reddy',
    title: 'Emergency & Critical Care Physician',
    exp: '5+ Years Experience',
    summary:
      'Emergency and Critical Care Physician proficient in rapid assessment, resuscitation, RSI, POCUS, and safe air & ground critical care retrieval.',
    bio: 'Dr. Koppela Aravind Reddy is an Emergency and Critical Care Physician with over 5 years of clinical experience in Emergency Medicine, Critical Care, and the transport of critically ill patients. He has extensive expertise in the rapid assessment, resuscitation, stabilization, and management of medical, cardiac, trauma, pediatric, and surgical emergencies in high-acuity emergency and intensive care settings.\n\nHe is proficient in advanced airway management, rapid sequence intubation (RSI), mechanical ventilation, point-of-care ultrasound (POCUS), Advanced Cardiac Life Support (ACLS), trauma resuscitation, procedural sedation, hemodynamic monitoring, and the management of critically ill patients requiring advanced life support. He is experienced in coordinating and escorting critically ill patients during ground and air ambulance transfers, ensuring safe transport, continuity of critical care, and seamless communication throughout retrieval.\n\nPassionate about emergency retrieval medicine and aeromedical services, Dr. Aravind Reddy is committed to delivering safe, timely, evidence-based, and compassionate care while maintaining the highest standards of patient safety during critical care transport and aeromedical evacuations.',
    certs: ['ACLS'],
    tags: [
      'Advanced Airway Management',
      'Rapid Sequence Intubation (RSI)',
      'Mechanical Ventilation',
      'POCUS',
      'Trauma Resuscitation',
      'Procedural Sedation',
      'Hemodynamic Monitoring',
      'Critical Care Transport',
      'Ground & Air Retrieval',
    ],
  },
]

export const LEGAL = {
  initials: 'IR',
  photo: 'advisor-rohit.jpg',
  name: 'Isaac Rohit Satyavarapu',
  title: 'Aviation Attorney & Legal Counsel',
  summary:
    'Aviation Attorney based in India specializing in DGCA regulatory compliance, AOC/NSOP establishment, aircraft acquisition & leasing, aviation contracts, and operational risk management for air ambulance operators across India and internationally.',
  bio: 'Aviation Attorney based in India specializing in aviation law, regulatory compliance, and policy advisory for airlines, business aviation operators, helicopter services, air ambulance operators, aircraft owners, and aviation investors.\n\nHis practice covers DGCA regulatory compliance, AOC/NSOP establishment, aircraft acquisition, financing and leasing, aircraft registration and deregistration, aviation contracts, employment law for flight and ground crew, accident and incident legal support, and operational risk management. He also advises on charter agreements, wet and dry leasing, MRO, airport and ground handling contracts, and the establishment of aviation businesses in India.\n\nWith a strong understanding of Indian and international aviation regulations, Isaac provides practical legal and strategic solutions that help clients operate efficiently while maintaining full regulatory compliance.',
  certs: ['Aviation Regulatory & Policy', 'Business Aviation Advisor'],
  tags: [
    'DGCA Compliance',
    'AOC / NSOP',
    'Aircraft Acquisition & Leasing',
    'Aviation Contracts',
    'Operational Risk Management',
    'Charter Agreements',
    'MRO Contracts',
  ],
}

export const HOSPITALS = [
  { name: 'Apollo Hospitals', logo: 'logo-apollo.png' },
  { name: 'Yashoda Hospitals', logo: '' },
  { name: 'KIMS Hyderabad', logo: 'logo-kims.png' },
  { name: 'AIG Hospitals', logo: 'logo-aig.png' },
  { name: 'Medicover Hospitals', logo: 'logo-medicover.png' },
  { name: 'Care Hospitals', logo: 'logo-care.png' },
  { name: 'Continental Hospitals', logo: 'logo-continental.png' },
  { name: 'Lux Hospitals', logo: 'logo-lux.png' },
]

export type Service = {
  n: string
  slug: string
  group: 'Air Ambulance' | 'Specialized Care' | 'Emergency Response'
  icon: string
  title: string
  text: string
  extended: string[]
  bullets: string[]
  indications: string[]
  image: string
}

export const SERVICES: Service[] = [
  {
    n: '01',
    slug: 'dedicated-air-ambulance',
    group: 'Air Ambulance',
    icon: 'plane',
    title: 'Dedicated Air Ambulance',
    text: 'Our aircraft function as flying ICUs equipped with ventilators, cardiac monitors, infusion pumps, suction devices, and emergency medications. Staffed by critical care physicians, flight paramedics, and specialized nurses.',
    extended: [
      'Configured exclusively as a pressurized flying Intensive Care Unit, our fixed-wing fleet bridges acute hospital beds across India and neighboring regions with zero commercial airline delays.',
      'Each mission deploys a senior emergency physician and critical care flight nurse carrying portable blood gas analysis, invasive arterial monitoring, and redundant medical oxygen reserves.',
    ],
    bullets: ['ICU-configured fixed-wing aircraft', 'Ventilators & cardiac monitoring', '24/7 emergency activation'],
    indications: ['Ventilator-dependent ICU patients', 'Acute stroke & neurosurgical emergencies', 'Post-cardiac arrest & cardiogenic shock', 'Polytrauma & spinal immobilization'],
    image: 'dedicated-ambulance.jpg',
  },
  {
    n: '02',
    slug: 'international-patient-transfer-repatriation',
    group: 'Air Ambulance',
    icon: 'globe',
    title: 'International Patient Transfer & Repatriation',
    text: 'Facilitates safe movement of patients across borders. REACT manages medical clearances, airline coordination, immigration documentation, ground ambulance arrangements, and hospital liaison.',
    extended: [
      'Cross-border medical repatriation demands seamless coordination between treating intensivists abroad, receiving hospitals in India, airport tarmac clearances, and diplomatic/visa authorities.',
      'REACT assigns a single dedicated flight operations physician to oversee every stage from bedside clinical evaluation to final ward handover.',
    ],
    bullets: ['Global medical repatriation', 'Visa & documentation assistance', 'Bedside-to-bedside coordination'],
    indications: ['International travellers falling ill abroad', 'Cross-border tertiary oncology & transplant referrals', 'Long-haul ICU repatriation to India', 'Embassy & travel insurance medical evacuations'],
    image: 'intl-transfer.jpg',
  },
  {
    n: '03',
    slug: 'commercial-airline-stretcher-transfer',
    group: 'Air Ambulance',
    icon: 'bed',
    title: 'Commercial Airline Stretcher Transfer',
    text: 'For medically stable patients requiring continuous monitoring. Up to 70–80% lower cost than dedicated air ambulance. We coordinate airline medical approvals, stretcher installations, oxygen requirements, and onboard medical teams.',
    extended: [
      'Approved stretcher modules are installed inside the cabin of scheduled wide-body commercial airliners, enclosed by medical privacy curtains and equipped with aviation-certified portable ICU hardware.',
      'Ideal for international long-haul sectors where the patient requires continuous supine positioning, supplemental O₂, and physician monitoring at a fraction of private jet charter cost.',
    ],
    bullets: ['70–80% lower cost than air ambulance', 'Long-haul international transfers', 'Continuous medical supervision'],
    indications: ['Stable post-operative surgical recovery', 'Orthopedic & spinal traction patients', 'Stroke rehabilitation repatriations', 'Long-distance oxygen-dependent transfers'],
    image: 'stretcher-transfer.jpg',
  },
  {
    n: '04',
    slug: 'business-class-medical-escort',
    group: 'Air Ambulance',
    icon: 'stethoscope',
    title: 'Business Class Medical Escort',
    text: 'For patients who are medically stable but require professional medical supervision. Travel in Business Class accompanied by experienced medical professionals who monitor, administer medications, and manage oxygen therapy.',
    extended: [
      'Designed for patients able to sit upright during takeoff and landing who still need continuous vitals surveillance, medication titration, and airport tarmac mobility assistance.',
      'Our flight physician or critical care nurse handles MEDIF airline clearances, FAA/DGCA-approved portable oxygen concentrators, and wheelchair-to-bed continuity.',
    ],
    bullets: ['Post-surgical & oncology patients', 'Elderly travellers & oxygen support', 'Long-distance international travel'],
    indications: ['Post-angioplasty & cardiac recovery', 'Elderly patients with cognitive or mobility risk', 'Oncology patients travelling for specialist care', 'Stable neurological follow-up transfers'],
    image: 'business-class-escort.jpg',
  },
  {
    n: '05',
    slug: 'planned-air-transfer',
    group: 'Air Ambulance',
    icon: 'plane',
    title: 'Planned Air Transfer',
    text: 'Scheduled inter-hospital or cross-country critical care transfers tailored around surgical slots, transplant appointments, and family readiness with transparent pre-flight clinical clearance.',
    extended: [
      'When a patient requires transfer to a quaternary referral centre for scheduled cardiac surgery, neuro-intervention, or oncology protocol, REACT plans aircraft positioning, ground ambulances, and receiving ICU bed confirmation in advance.',
    ],
    bullets: ['Pre-scheduled surgical & ICU slot alignment', 'Full bedside clinical summary review', 'Transparent itemized flight quotation'],
    indications: ['Elective tertiary cardiac or neurosurgery', 'Inter-city specialty center step-up', 'Rehabilitation facility transfers'],
    image: 'airborne-critical-care.jpg',
  },
  {
    n: '06',
    slug: 'bed-to-bed-patient-transfer',
    group: 'Air Ambulance',
    icon: 'bed',
    title: 'Bed-to-Bed Patient Transfer',
    text: 'Complete end-to-end continuum of care: ALS ground ambulance at origin, tarmac ramp-side transfer, in-flight ICU care, and direct handover inside the receiving hospital ward.',
    extended: [
      'Families never have to coordinate separate ground ambulance vendors, airport security passes, or hospital admissions. One REACT flight command team stays with the patient from the originating ICU bed until the receiving intensivist assumes care.',
    ],
    bullets: ['Originating ICU pickup & tarmac clearance', 'Zero gap in monitoring or IV therapy', 'Direct physician-to-physician handover'],
    indications: ['High-dependency ICU transfers', 'Multi-organ monitoring continuity', 'Elderly & complex care relocations'],
    image: 'bed-to-bed-transfer.jpg',
  },
  {
    n: '07',
    slug: 'charter-air-ambulance-services',
    group: 'Air Ambulance',
    icon: 'plane',
    title: 'Charter Air Ambulance Services',
    text: 'On-demand private medical jet and turboprop charters with zero broker markup, giving families and hospitals direct access to our ICU-configured fleet.',
    extended: [
      'Direct fleet dispatch ensures rapid flight plan filing, flexible departure windows, and cabin configuration matched to patient acuity and accompanying family members.',
    ],
    bullets: ['Own fleet & direct operator dispatch', 'Custom cabin & family seating options', 'Rapid domestic & cross-border flight permits'],
    indications: ['Time-critical executive & VIP repatriations', 'Remote tier-2/tier-3 airstrip access', 'Multi-family accompanied medical flights'],
    image: 'landing-2.jpg',
  },
  {
    n: '08',
    slug: 'ecmo-initiation-airlift',
    group: 'Specialized Care',
    icon: 'heart',
    title: 'ECMO Initiation & Airlift',
    text: 'Specializes in initiation, stabilization, and transport of patients requiring ECMO support. Teams include intensivists, perfusionists, ECMO specialists, and critical care transport personnel.',
    extended: [
      'Our mobile ECMO retrieval team travels to the referring ICU to cannulate and stabilize patients in refractory cardiac or respiratory failure before transporting them safely under full extracorporeal support.',
    ],
    bullets: ['Severe respiratory & cardiac failure', 'Lung transplantation candidates', 'Portable ECMO circuit on board'],
    indications: ['Severe ARDS & refractory hypoxemia', 'Bridge to heart/lung transplantation', 'Post-cardiotomy cardiogenic shock'],
    image: 'equip-ecmo.jpg',
  },
  {
    n: '09',
    slug: 'neonatal-pediatric-air-ambulance',
    group: 'Specialized Care',
    icon: 'baby',
    title: 'Neonatal & Pediatric Air Ambulance',
    text: 'Dedicated neonatal and pediatric transport staffed by professionals trained in neonatal intensive care. Transport incubators, neonatal ventilators, specialized monitoring, and temperature-controlled environments.',
    extended: [
      'Led by pediatric emergency physicians and NICU-trained flight nurses using aviation-certified transport incubators, precision thermal regulation, and neonatal high-frequency/conventional ventilation.',
    ],
    bullets: ['NICU & premature infant transport', 'Pediatric ICU transfers', 'Congenital heart disease transport'],
    indications: ['Extreme prematurity & RDS', 'Duct-dependent congenital heart defects', 'Pediatric neurotrauma & status epilepticus'],
    image: 'neonatal-pediatric.jpg',
  },
  {
    n: '10',
    slug: 'vital-organ-transportation',
    group: 'Specialized Care',
    icon: 'package',
    title: 'Vital Organ Transportation',
    text: 'Rapid and secure transportation of organs, tissues, blood products, and transplant teams. Priority mission planning, regulatory compliance, temperature-controlled handling, and precise timing to maximize organ viability.',
    extended: [
      'Every minute of cold ischemia time matters. REACT coordinates priority ATC clearances, green-corridor tarmac transfers, and dedicated surgical team airlift across India.',
    ],
    bullets: ['Heart, Lung, Liver & Kidney transport', 'Transplant team airlift', 'Cold-chain integrity guaranteed'],
    indications: ['Heart & lung transplant retrievals', 'Liver & renal cadaveric organ airlift', 'Time-critical surgical retrieval teams'],
    image: 'landing-2.jpg',
  },
  {
    n: '11',
    slug: 'high-risk-obstetric-transfers',
    group: 'Specialized Care',
    icon: 'heart',
    title: 'High Risk Obstetric Transfers',
    text: 'Specialized maternal-fetal air evacuation for complex pregnancies requiring immediate access to tertiary obstetric ICUs and Level-III NICU facilities.',
    extended: [
      'Combines continuous fetal/maternal hemodynamic surveillance, magnesium sulfate/tocolytic infusion precision, and pressurized low-altitude cabin profiles when clinically indicated.',
    ],
    bullets: ['Pre-eclampsia & eclampsia stabilization', 'Placenta accreta & obstetric hemorrhage', 'Simultaneous NICU & maternal readiness'],
    indications: ['Severe pre-eclampsia / HELLP syndrome', 'Preterm labor requiring Level-III NICU', 'High-risk cardiac disease in pregnancy'],
    image: 'specialist-crew.jpg',
  },
  {
    n: '12',
    slug: 'hems-helicopter-emergency-medical-services',
    group: 'Emergency Response',
    icon: 'helicopter',
    title: 'HEMS – Helicopter Emergency Medical Services',
    text: 'Rapid access to advanced medical care in time-critical situations. Enables patient evacuation from accident scenes, remote locations, islands, mountainous terrain, and congested urban areas.',
    extended: [
      'Bypassing highway gridlock and remote terrain barriers, REACT HEMS deploys twin-engine medical helicopters directly to helipads, highway landing zones, and industrial sites.',
    ],
    bullets: ['Road traffic & trauma accidents', 'Remote area & industrial retrievals', 'Inter-hospital critical care transfers'],
    indications: ['Golden-hour polytrauma & head injury', 'Offshore, mining & industrial emergencies', 'Hospital helipad-to-helipad transfers'],
    image: 'landing-4.jpg',
  },
  {
    n: '13',
    slug: 'trauma-emergency-response',
    group: 'Emergency Response',
    icon: 'radio',
    title: 'Trauma Emergency Response',
    text: 'Immediate aeromedical trauma resuscitation and rapid evacuation led by ATLS-certified emergency physicians equipped for hemorrhage control, airway rescue, and damage-control stabilization.',
    extended: [
      'Equipped with rapid-infusion systems, point-of-care ultrasound (POCUS), pelvic binders, and emergency surgical airway kits to stabilize severely injured patients prior to definitive trauma center arrival.',
    ],
    bullets: ['ATLS-certified flying trauma physicians', 'Bedside POCUS & advanced airway RSI', 'Direct trauma bay handover'],
    indications: ['Severe road traffic & industrial trauma', 'Pelvic, thoracic & neuro-trauma', 'Thermal & mass-casualty burns'],
    image: 'airborne-critical-care-new.jpg',
  },
  {
    n: '14',
    slug: 'disaster-response-medical-command-center',
    group: 'Emergency Response',
    icon: 'radio',
    title: 'Disaster Response & Medical Command Center',
    text: 'Dedicated command center coordinating large-scale emergency medical operations during natural disasters, humanitarian crises, mass casualty incidents, and public health emergencies. Integrates medical operations, aviation logistics, communication systems, field response teams, and government coordination.',
    extended: [
      'Our 24/7 Medical Command Center orchestrates multi-aircraft humanitarian evacuations, field triage deployments, and interagency coordination with civil aviation and disaster relief authorities.',
    ],
    bullets: ['Mass casualty management', 'Humanitarian airlift operations', 'Emergency operations coordination'],
    indications: ['Natural disaster medical evacuations', 'Corporate & industrial mass casualty response', 'Remote humanitarian crisis airlifts'],
    image: 'disaster-command-center.jpg',
  },
]

export const SERVICE_GROUPS: Service['group'][] = ['Air Ambulance', 'Specialized Care', 'Emergency Response']
export const SERVICE_CATEGORIES_OVERVIEW = [
  {
    num: '01',
    group: 'Air Ambulance' as const,
    headline: 'International & Domestic Air Medical Transport',
    highlights: ['Dedicated Air Ambulance', 'Commercial Airline Stretcher Transfer', 'Business Class Medical Escort'],
    description:
      'Complete physician-led international repatriation and domestic critical care flights — matched accurately to clinical acuity rather than selling unnecessary charter upgrades.',
  },
  {
    num: '02',
    group: 'Specialized Care' as const,
    headline: 'High-Acuity ICU, ECMO & Organ Missions',
    highlights: ['ECMO Initiation & Airlift', 'Neonatal & Pediatric', 'Vital Organ Transportation'],
    description:
      'Sub-specialty airborne critical care teams carrying mobile ECMO circuits, transport neonatal incubators, and organ-cold-chain coordination.',
  },
  {
    num: '03',
    group: 'Emergency Response' as const,
    headline: 'Rapid Rotorcraft & Command Activation',
    highlights: ['HEMS Helicopter Emergency Medical Services', 'Disaster Response & Medical Command'],
    description:
      'Immediate helicopter retrieval from trauma scenes and multi-agency emergency command coordination when ground corridors are compromised.',
  },
]

export const SERVICES_INTRO = {
  eyebrow: '3 Core Clinical Pillars · International & Domestic',
  title: 'Our Services',
  text: 'Organized across three clear pathways — Air Ambulance, Specialized Care, and Emergency Response — prioritizing international medical transfers alongside rapid India-wide coverage.',
  stats: [
    { k: '3', v: 'Core Pillars' },
    { k: '24/7', v: 'Physician Command' },
    { k: '25+', v: 'Global Corridors' },
  ],
}

export const OPS_GALLERY = {
  eyebrow: 'Operations In Frame',
  title: 'What We Do – Air Ambulance Services',
  text: 'From rooftop helipads to international airports — every critical care scenario, managed with precision.',
  items: [
    { label: 'Air Ambulance', sub: 'Rapid Deployment, Every Mission', image: 'landing-2.jpg' },
    { label: 'In-Flight ICU', sub: 'Airborne Critical Care', image: 'airborne-critical-care.jpg' },
    { label: 'Ground Transfer', sub: 'Bed-to-Bed Continuity', image: 'bed-to-bed-transfer.jpg' },
    { label: 'Medical Team', sub: 'Specialist Crew On Board', image: 'specialist-crew.jpg' },
    { label: '24/7 Operations', sub: 'Always Mission Ready', image: 'landing-4.jpg' },
  ],
}

export const EQUIPMENT_INTRO = {
  eyebrow: 'Flying ICU Standard',
  title: 'Advanced Pre-Hospital Medical Equipment',
  text: 'Every REACT mission carries hospital-grade critical care equipment — the same technology found in a top-tier ICU, now airborne and operational from the moment we arrive.',
  badges: ['DGCA Compatible', 'ICU Standard', 'Adult / Pediatric / Neonatal'],
  featured: {
    tag: 'FEATURED · RESPIRATORY',
    title: 'Portable Mechanical Ventilator',
    sub: 'Critical Care Transport · ICU-Grade',
    brands: 'Hamilton Medical · Dräger · Mindray',
    bullets: [
      'Adult, pediatric & neonatal ventilation modes',
      'Volume & pressure-controlled (VCV / PCV)',
      'Aviation-certified for pressurized cabins',
      'Continuous waveform display & alarm systems',
      'Compact, battery-operated, lightweight design',
    ],
    image: 'equip-ventilator.jpg',
  },
  devices: '47+',
  closing:
    'Every REACT Air Ambulance mission is staffed by experienced critical care physicians, flight paramedics, and intensive care nurses. Combined with advanced medical equipment, our aircraft function as a fully equipped flying intensive care unit (ICU) — ensuring uninterrupted, hospital-grade treatment from bedside to destination.',
}

export type EquipmentItem = {
  id: string
  cat: string
  name: string
  sub: string
  brand: string
  bullets: string[]
  image: string
  hotspot: { x: number; y: number; zone: string }
}

export const EQUIPMENT: EquipmentItem[] = [
  {
    id: 'ventilator',
    cat: 'Respiratory',
    name: 'ResMed Astral 150',
    sub: 'Mechanical Ventilator',
    brand: 'ResMed',
    bullets: ['Invasive & non-invasive ventilation', 'FiO₂ monitoring & real-time waveforms', 'CPAP, ACV, SIMV, PS, iVAPS modes', 'Lightweight 3.2 kg — aeromedical ready'],
    image: 'equip-ventilator.jpg',
    hotspot: { x: 31, y: 42, zone: '01 · Forward Airway & Ventilation Bay' },
  },
  {
    id: 'monitor',
    cat: 'Monitoring',
    name: 'Philips IntelliVue X3',
    sub: 'Transport Cardiac Monitor',
    brand: 'Philips',
    bullets: ['ECG, SpO₂, NIBP & respiration', 'Portable 1.4 kg — transport ready', 'Up to 5 hours battery life'],
    image: 'equip-cardiac-monitor.jpg',
    hotspot: { x: 42, y: 40, zone: '02 · Telemetry & Hemodynamic Wall' },
  },
  {
    id: 'pump',
    cat: 'Infusion',
    name: 'Agilia SP MC WiFi',
    sub: 'Syringe Infusion Pump',
    brand: 'Fresenius Kabi',
    bullets: ['Vasopressors, sedatives & inotropes', 'Precise infusion rates for critical drugs', 'Battery backup — uninterrupted infusion'],
    image: 'equip-syringe-pump.jpg',
    hotspot: { x: 56, y: 40, zone: '03 · Multi-Channel Vasopressor Rack' },
  },
  {
    id: 'corpuls',
    cat: 'Circulation',
    name: 'CORPULS 3',
    sub: 'Advanced Cardiac Defibrillator',
    brand: 'GS Elektromedizinische Geräte',
    bullets: ['ECG, SpO₂, NIBP, EtCO₂ & temp', 'AED, manual defibrillation & pacing', 'Wireless connectivity & data recording'],
    image: 'equip-corpuls.jpg',
    hotspot: { x: 70, y: 41, zone: '04 · Defibrillation & Pacing Bay' },
  },
  {
    id: 'suction',
    cat: 'Respiratory',
    name: 'Spencers Ambujet Portable Suction',
    sub: 'Airway Clearance System',
    brand: 'Spencer',
    bullets: ['Clears blood, vomitus & secretions', 'High-performance portable suction', 'Ground & air ambulance compatible'],
    image: 'equip-suction.jpg',
    hotspot: { x: 29, y: 58, zone: '05 · High-Flow O₂ & Suction Manifold' },
  },
  {
    id: 'ecmo',
    cat: 'Critical Care',
    name: 'Mobile ECMO System',
    sub: 'Extracorporeal Life Support',
    brand: 'Maquet · LivaNova',
    bullets: ['Heart & lung bypass during transport', 'Bridge to definitive ECMO centre', 'Multidisciplinary specialist team'],
    image: 'equip-ecmo.jpg',
    hotspot: { x: 49, y: 56, zone: '06 · Central Patient ICU Stretcher & ECMO Deck' },
  },
  {
    id: 'aed',
    cat: 'Circulation',
    name: 'Philips HeartStart FRX AED',
    sub: 'Automated External Defibrillator',
    brand: 'Philips',
    bullets: ['Rapid defibrillation for cardiac arrest', 'Smart rhythm analysis & voice guidance', 'Integrated CPR guidance'],
    image: 'equip-aed.jpg',
    hotspot: { x: 68, y: 56, zone: '07 · Flight Physician & Rapid Response Kit' },
  },
]

export const EXTRA_EQUIPMENT = [
  'Advanced Airway Devices (Adult & Pediatric): video laryngoscopes, supraglottic & ETT devices, emergency cric kits',
  'Portable Oxygen Concentrators (DGCA / FAA Approved): aviation-compatible, long-duration O₂ therapy',
]

export const WHY = {
  eyebrow: 'Why REACT',
  title: 'Why Choose REACT Air Ambulance?',
  text: 'Eight pillars that define our clinical, operational, and logistical commitment to every patient we carry.',
  items: [
    ['24/7 Global Operations', 'Round-the-clock command, dispatch, and clinical triage — no time zone stops our response.'],
    ['Emergency Medicine Specialists', 'Flight physicians with dual expertise in emergency medicine and critical care aviation.'],
    ['Critical Care Flight Teams', 'Physicians, nurses, and paramedics trained specifically for high-altitude critical care delivery.'],
    ['Bed-to-Bed Coordination', 'Seamless patient movement from originating hospital bed, through flight, to the receiving ward.'],
    ['Worldwide Medical Repatriation', 'Full documentation support, embassy coordination, and clinical oversight for international patient returns.'],
    ['Dedicated Air Ambulance Network', 'Our own exclusive fleet and operations — not third-party brokers or shared charters.'],
    ['Advanced ICU Equipment', 'Hospital-grade ventilators, monitors, defibrillators, and infusion pumps on every aircraft.'],
    ['Patient-Centered Care', 'Every clinical and logistical decision made with patient safety and outcome as the only priority.'],
  ] as [string, string][],
}

export const PROCESS = {
  eyebrow: 'Precision Response Protocol',
  title: 'From Your Call To Safe Handover',
  text: 'Four coordinated steps — from your first call to patient handover at the receiving hospital bed.',
  steps: [
    { step: 'Step 01', title: 'Emergency Call Received', text: 'Our 24/7 command centre triages your call, assesses patient condition, and activates the nearest aircraft — all within 60 seconds of connection.' },
    { step: 'Step 02', title: 'Aircraft & Medical Team Deployed', text: 'Nearest available aircraft scrambled with a condition-matched specialist crew — flight physician, nurse, and equipment configured for your patient.' },
    { step: 'Step 03', title: 'In-Flight ICU Critical Care', text: "Continuous hospital-grade monitoring, ventilation, and IV medication management throughout the flight — the aircraft is your patient's ICU." },
    { step: 'Step 04', title: 'Bed to Bed Hospital Handover', text: 'Patient transferred directly to the receiving hospital bed with a full vitals report, in-flight records, and direct clinical handover to the receiving team.' },
  ],
}

export type Aircraft = {
  name: string
  cat: string
  catSub: string
  range: string
  speed: string
  km: number | null
  text: string
  equipment: string[]
  image: string
}
export const FLEET_INTRO = {
  eyebrow: 'Clinical Flying ICU Configurations',
  title: 'Hospital-Grade Airborne Capabilities',
  text: 'Five medically certified cabin configurations tailored to acuity, transfer range, and clinical crew — focused on intensive care delivery rather than flight hardware.',
}
export const FLEET: Aircraft[] = [
  {
    name: 'Regional ICU Configuration',
    cat: 'Domestic & Short-Haul',
    catSub: 'Short-runway & inter-state ICU transfers across India',
    range: 'Up to 3,000 km',
    speed: '535 km/h',
    km: 3000,
    text: 'Pressurized regional flying ICU configuration engineered to access domestic and Tier-2 runways with complete ventilator, cardiac monitoring, and critical drug support.',
    equipment: ['ICU-Grade Ventilator', '12-Lead Cardiac Monitor & Defibrillator', 'Dual IV Infusion Pumps', 'Portable O₂ Cylinders', 'Suction Unit & Advanced Airway Kit', 'Point-of-Care Blood Analyser', 'Neonatal Incubator (on request)'],
    image: 'landing-2.jpg',
  },
  {
    name: 'Rapid Trauma Transfer Module',
    cat: 'Domestic Rapid Response',
    catSub: 'Agile inter-city critical care & smaller airstrip access',
    range: 'Up to 1,600 km',
    speed: '460 km/h',
    km: 1600,
    text: 'Compact critical care cabin built for fast regional evacuations from Tier-2 airports, pairing a flight physician and critical care nurse with portable life support.',
    equipment: ['Portable ICU Ventilator', 'Cardiac Monitor & Defibrillator', 'IV Infusion Pump', 'Pulse Oximetry & Capnography', 'Medical Oxygen Supply', 'Advanced Trauma Kit', 'Emergency Drug Kit'],
    image: 'flying-icu-standard.jpg',
  },
  {
    name: 'Medium-Range Jet ICU Suite',
    cat: 'International & Cross-Border',
    catSub: 'High-speed India ↔ Middle East & Southeast Asia transfers',
    range: 'Up to 3,700 km',
    speed: '850 km/h',
    km: 3700,
    text: 'Pressurized jet flying ICU cabin configured for time-critical international transfers connecting Indian tertiary hubs with UAE, Qatar, Oman, and Singapore.',
    equipment: ['Advanced ICU Ventilator', 'Multi-Parameter Monitor', 'Defibrillator + 12-Lead ECG', 'Dual IV & Syringe Pumps', 'Pressurised Medical O₂', 'Portable Suction Unit', 'Full Emergency Drug Kit'],
    image: 'dedicated-ambulance.jpg',
  },
  {
    name: 'Extended-Range Critical Care Cabin',
    cat: 'International Multi-Specialist',
    catSub: 'Spacious twin-aisle medical workspace for complex acuity',
    range: 'Up to 5,000 km',
    speed: '830 km/h',
    km: 5000,
    text: 'Extended-range pressurized ICU interior providing dedicated space for two-physician teams, transport neonatal incubators, and prolonged multi-organ support.',
    equipment: ['ICU Ventilator (Hamilton T1)', 'Multi-Parameter Monitor', 'Defibrillator + 12-Lead ECG', 'Triple IV & Syringe Pumps', 'Pressurised Medical O₂', 'Neonatal Incubator (on request)', 'Point-of-Care Blood Gas Analyser'],
    image: 'dedicated-ambulance.jpg',
  },
  {
    name: 'Transcontinental Repatriation ICU',
    cat: 'Intercontinental Global',
    catSub: 'Non-stop ultra-long-range global medical repatriation',
    range: 'Ultra-long range',
    speed: '925 km/h',
    km: null,
    text: 'Ultra-long-range widebody-cabin flying ICU setup for uninterrupted intercontinental repatriations between North America, UK/Europe, Australia, and India — including ECMO missions.',
    equipment: ['Advanced ICU Ventilator (Hamilton T1)', 'Multi-Parameter Bedside Monitor', 'Defibrillator + 12-Lead ECG', 'Quad IV & Syringe Pumps', 'Pressurised High-Flow O₂', 'Neonatal Incubator (on request)', 'ECMO-Capable Configuration'],
    image: 'airborne-critical-care.jpg',
  },
]

export const COVERAGE = {
  eyebrow: 'Operations Network',
  title: 'Global Air Ambulance & Medical Evacuation Network',
  text: 'Doctor-led ICU transport across major global repatriation corridors and 30+ Indian medical hubs.',
  stats: [
    { k: '40+', v: 'Global & India Hubs' },
    { k: '1,800+', v: 'Successful Missions' },
    { k: '24/7', v: 'Physician Command' },
  ],
  regions: ['United States', 'United Kingdom', 'UAE & Middle East', 'Europe', 'Singapore & APAC', 'Canada', 'Australia', 'India'],
}

export type LocationEntry = {
  slug: string
  city: string
  title: string
  category: 'Domestic' | 'International'
  airport: string
  lat: number
  lon: number
  responseTime: string
  summary: string
  hospitals: string[]
}

// 43 Dedicated Location Pages + Globe Focus Coordinates (30+ Pan-India Hubs + Global Corridors)
export const LOCATIONS: LocationEntry[] = [
  { slug: 'new-york', city: 'New York', title: 'USA & Canada to India Repatriation', category: 'International', airport: 'JFK / EWR · New York', lat: 40.7128, lon: -74.006, responseTime: '24–72 Hr Coordinated', summary: 'Transcontinental flying ICU and Business Class/Stretcher medical escort repatriations connecting North America to India.', hospitals: ['Mount Sinai', 'NYU Langone', 'NewYork-Presbyterian'] },
  { slug: 'london', city: 'London', title: 'UK & Europe to India Repatriation', category: 'International', airport: 'LHR / LGW · London', lat: 51.5072, lon: -0.1276, responseTime: '24–48 Hr Stretcher / Jet', summary: 'Full bed-to-bed international medical repatriation between the United Kingdom, Europe, and India with NHS/private ICU liaison.', hospitals: ['Royal Brompton', 'King’s College Hospital', 'St Thomas’ Hospital'] },
  { slug: 'dubai', city: 'Dubai', title: 'Dubai to India Air Ambulance', category: 'International', airport: 'DXB / DWC · Dubai', lat: 25.2048, lon: 55.2708, responseTime: '2–4 Hr Dispatch', summary: 'Rapid Middle East ↔ India medical evacuation via dedicated jet ICU or commercial airline medical stretcher.', hospitals: ['Cleveland Clinic Abu Dhabi', 'Rashid Hospital', 'American Hospital Dubai'] },
  { slug: 'singapore', city: 'Singapore', title: 'Singapore & APAC to India Air Ambulance', category: 'International', airport: 'SIN · Changi Intl', lat: 1.3521, lon: 103.8198, responseTime: '3–6 Hr Dispatch', summary: 'High-acuity ECMO, transplant, and ICU medical flights connecting Singapore and Southeast Asia with Indian clinical centres.', hospitals: ['Mount Elizabeth', 'Singapore General', 'NUH Singapore'] },
  { slug: 'toronto', city: 'Toronto', title: 'Toronto & Canada to India Medical Flight', category: 'International', airport: 'YYZ · Toronto Pearson', lat: 43.6532, lon: -79.3832, responseTime: '24–72 Hr Coordinated', summary: 'Doctor-led commercial airline stretcher and long-range flying ICU medical repatriations from Canada to India.', hospitals: ['Toronto General', 'Mount Sinai Toronto', 'Sunnybrook'] },
  { slug: 'frankfurt', city: 'Frankfurt', title: 'Germany & EU to India Air Ambulance', category: 'International', airport: 'FRA · Frankfurt Intl', lat: 50.1109, lon: 8.6821, responseTime: '6–12 Hr Dispatch', summary: 'Cross-border European intensive care air transfers, ECMO flights, and medical escort repatriations to India.', hospitals: ['Charité Berlin', 'University Hospital Frankfurt', 'LMU Munich'] },
  { slug: 'zurich', city: 'Zurich', title: 'Zurich & Switzerland to India Repatriation', category: 'International', airport: 'ZRH · Zurich Intl', lat: 47.3769, lon: 8.5417, responseTime: '8–14 Hr Dispatch', summary: 'Dedicated critical care repatriation and alpine trauma evacuation transfers linking Switzerland with Indian quaternary centers.', hospitals: ['University Hospital Zurich', 'Hirslanden Clinic', 'Geneva University Hospital'] },
  { slug: 'riyadh', city: 'Riyadh', title: 'Saudi Arabia to India Air Ambulance', category: 'International', airport: 'RUH · King Khalid Intl', lat: 24.7136, lon: 46.6753, responseTime: '3–5 Hr Dispatch', summary: '24/7 physician-escorted air evacuations and commercial airline stretchers from Riyadh and Jeddah to India.', hospitals: ['King Faisal Specialist', 'King Saud Medical City', 'Dr. Sulaiman Al Habib'] },
  { slug: 'doha', city: 'Doha', title: 'Doha & Qatar to India Air Ambulance', category: 'International', airport: 'DOH · Hamad Intl', lat: 25.2854, lon: 51.531, responseTime: '3–5 Hr Dispatch', summary: 'Bed-to-bed ICU evacuations and medical escorts connecting Doha hospitals directly with receiving ICUs across India.', hospitals: ['Hamad Medical Corporation', 'Al Wakrah Hospital', 'Sidra Medicine'] },
  { slug: 'abu-dhabi', city: 'Abu Dhabi', title: 'Abu Dhabi to India Air Ambulance', category: 'International', airport: 'AUH · Zayed Intl', lat: 24.4539, lon: 54.3773, responseTime: '2–4 Hr Dispatch', summary: 'Rapid UAE critical care air transfers and international stretcher missions from Abu Dhabi to major Indian hubs.', hospitals: ['Cleveland Clinic Abu Dhabi', 'Sheikh Khalifa Medical City', 'Burjeel Medical City'] },
  { slug: 'bangkok', city: 'Bangkok', title: 'Bangkok & Thailand to India Medical Transfer', category: 'International', airport: 'BKK · Suvarnabhumi Intl', lat: 13.7563, lon: 100.5018, responseTime: '4–6 Hr Dispatch', summary: 'Doctor-accompanied flying ICU and airline medical stretcher transfers across Southeast Asia and India.', hospitals: ['Bumrungrad International', 'Bangkok Hospital', 'Samitivej Hospital'] },
  { slug: 'sydney', city: 'Sydney', title: 'Australia to India Medical Repatriation', category: 'International', airport: 'SYD · Sydney Kingsford Smith', lat: -33.8688, lon: 151.2093, responseTime: '24–72 Hr Coordinated', summary: 'Assisted medical escorts and airline stretcher repatriations bridging Australian tertiary centers and India.', hospitals: ['Royal Prince Alfred', 'St Vincent’s Sydney', 'Royal North Shore'] },
  { slug: 'hyderabad', city: 'Hyderabad', title: 'Air Ambulance in Hyderabad', category: 'Domestic', airport: 'HYD · Rajiv Gandhi Intl', lat: 17.385, lon: 78.4867, responseTime: '18 Min Command', summary: 'Primary REACT Flight Command & ICU dispatch hub serving Telangana, Andhra Pradesh, and pan-India retrievals with direct coordination to Apollo, KIMS, AIG, Yashoda, Care, and Continental Hospitals.', hospitals: ['Apollo Jubilee Hills', 'AIG Hospitals', 'KIMS Secunderabad', 'Yashoda Hospitals'] },
  { slug: 'delhi', city: 'Delhi', title: 'Air Ambulance in Delhi', category: 'Domestic', airport: 'DEL · Indira Gandhi Intl', lat: 28.6139, lon: 77.209, responseTime: '20 Min Triage', summary: '24/7 fixed-wing and HEMS critical care air evacuations from Delhi NCR to leading quaternary centers across India and international destinations.', hospitals: ['AIIMS New Delhi', 'Medanta Gurugram', 'Fortis Escorts', 'Apollo Indraprastha'] },
  { slug: 'mumbai', city: 'Mumbai', title: 'Air Ambulance in Mumbai', category: 'Domestic', airport: 'BOM · Chhatrapati Shivaji Intl', lat: 19.076, lon: 72.8777, responseTime: '22 Min Triage', summary: 'Dedicated flying ICU aircraft and commercial medical stretchers operating via Mumbai General Aviation Terminal for rapid cardiac, neuro, and international repatriation.', hospitals: ['Kokilaben Hospital', 'Lilavati Hospital', 'Nanavati Max', 'Breach Candy'] },
  { slug: 'bangalore', city: 'Bangalore', title: 'Air Ambulance in Bangalore', category: 'Domestic', airport: 'BLR / HAL · Bengaluru', lat: 12.9716, lon: 77.5946, responseTime: '20 Min Triage', summary: 'Rapid ICU transfers, neonatal incubators, and organ retrieval airlifts connecting Bengaluru tertiary cardiac and transplant hubs across South India.', hospitals: ['Narayana Health City', 'Manipal Hospital', 'Aster CMI', 'Apollo Bannerghatta'] },
  { slug: 'chennai', city: 'Chennai', title: 'Air Ambulance in Chennai', category: 'Domestic', airport: 'MAA · Chennai Intl', lat: 13.0827, lon: 80.2707, responseTime: '20 Min Triage', summary: 'Specialized ECMO airlifts, heart-lung transplant retrievals, and critical care flights serving Chennai’s premier quaternary transplant hospitals.', hospitals: ['MGM Healthcare', 'Apollo Greams Road', 'MIOT International', 'Kauvery Hospital'] },
  { slug: 'kolkata', city: 'Kolkata', title: 'Air Ambulance in Kolkata', category: 'Domestic', airport: 'CCU · Netaji Subhas Intl', lat: 22.5726, lon: 88.3639, responseTime: '25 Min Triage', summary: 'Doctor-led air evacuations serving West Bengal and Eastern India with seamless bed-to-bed transfers to Hyderabad, Delhi, Chennai, and Mumbai.', hospitals: ['Apollo Multispeciality', 'Medica Superspecialty', 'RN Tagore Hospital', 'AMRI Dhakuria'] },
  { slug: 'ahmedabad', city: 'Ahmedabad', title: 'Air Ambulance in Ahmedabad', category: 'Domestic', airport: 'AMD · Sardar Vallabhbhai Patel', lat: 23.0225, lon: 72.5714, responseTime: '22 Min Triage', summary: '24/7 flying ICU evacuations connecting Gujarat’s cardiac and multi-organ centers with Mumbai, Delhi, Hyderabad, and international hubs.', hospitals: ['CIMS Hospital', 'Sterling Hospital', 'Apollo Ahmedabad', 'UN Mehta Cardiac'] },
  { slug: 'pune', city: 'Pune', title: 'Air Ambulance in Pune', category: 'Domestic', airport: 'PNQ · Pune Intl Airport', lat: 18.5204, lon: 73.8567, responseTime: '22 Min Triage', summary: 'Dedicated air ambulance transfers, neuro-trauma retrievals, and bedside-to-bedside ICU evacuations across Western Maharashtra.', hospitals: ['Ruby Hall Clinic', 'Sahyadri Hospitals', 'Jehangir Hospital', 'Deenanath Mangeshkar'] },
  { slug: 'jaipur', city: 'Jaipur', title: 'Air Ambulance in Jaipur', category: 'Domestic', airport: 'JAI · Jaipur Intl Airport', lat: 26.9124, lon: 75.7873, responseTime: '25 Min Triage', summary: 'Fast-response flying ICU teams serving Rajasthan for cardiac, neurosurgical, and international repatriation flights.', hospitals: ['Eternal Heart Care', 'Fortis Escorts Jaipur', 'Narayana Multispeciality', 'SMS Hospital'] },
  { slug: 'lucknow', city: 'Lucknow', title: 'Air Ambulance in Lucknow', category: 'Domestic', airport: 'LKO · Chaudhary Charan Singh', lat: 26.8467, lon: 80.9462, responseTime: '25 Min Triage', summary: 'Central & Eastern Uttar Pradesh medical evacuation gateway linking SGPGI and Medanta referrals directly to Delhi NCR and metropolitan hubs.', hospitals: ['SGPGI Lucknow', 'Medanta Lucknow', 'Apollo Medics', 'Max Super Speciality'] },
  { slug: 'chandigarh', city: 'Chandigarh', title: 'Air Ambulance in Chandigarh', category: 'Domestic', airport: 'IXC · Shaheed Bhagat Singh', lat: 30.7333, lon: 76.7794, responseTime: '24 Min Triage', summary: 'Northern India and Himalayan trauma retrieval hub serving Punjab, Haryana, Himachal Pradesh, and PGIMER referrals.', hospitals: ['PGIMER Chandigarh', 'Fortis Mohali', 'Max Super Speciality'] },
  { slug: 'kochi', city: 'Kochi', title: 'Air Ambulance in Kochi', category: 'Domestic', airport: 'COK · Cochin Intl', lat: 9.9312, lon: 76.2673, responseTime: '25 Min Triage', summary: 'Critical care fixed-wing transfers and international repatriation coordination across Kerala and the Gulf corridor.', hospitals: ['Aster Medcity', 'Amrita Hospital', 'Rajagiri Hospital', 'Lakeshore Hospital'] },
  { slug: 'trivandrum', city: 'Trivandrum', title: 'Air Ambulance in Trivandrum', category: 'Domestic', airport: 'TRV · Thiruvananthapuram', lat: 8.5241, lon: 76.9366, responseTime: '25 Min Triage', summary: '24/7 emergency ICU air transfers and commercial stretcher repatriations from southern Kerala.', hospitals: ['KIMS Health', 'Sree Chitra Tirunal', 'Ananthapuri Hospital'] },
  { slug: 'madurai', city: 'Madurai', title: 'Air Ambulance in Madurai', category: 'Domestic', airport: 'IXM · Madurai Airport', lat: 9.9252, lon: 78.1198, responseTime: '30 Min Triage', summary: 'Short-runway evacuations connecting Madurai and southern Tamil Nadu with Chennai, Hyderabad, and Bengaluru ICUs.', hospitals: ['Meenakshi Mission', 'Apollo Madurai', 'Velammal Medical'] },
  { slug: 'coimbatore', city: 'Coimbatore', title: 'Air Ambulance in Coimbatore', category: 'Domestic', airport: 'CJB · Coimbatore Intl', lat: 11.0168, lon: 76.9558, responseTime: '25 Min Triage', summary: 'Doctor-led critical care flights and trauma transfers from western Tamil Nadu to national tertiary centers.', hospitals: ['KMCH Coimbatore', 'PSG Hospitals', 'Ganga Hospital'] },
  { slug: 'patna', city: 'Patna', title: 'Air Ambulance in Patna', category: 'Domestic', airport: 'PAT · Jay Prakash Narayan', lat: 25.5941, lon: 85.1376, responseTime: '25 Min Triage', summary: 'Dedicated regional flying ICU evacuations from Bihar directly to Delhi NCR, Hyderabad, Kolkata, and Mumbai hospitals.', hospitals: ['AIIMS Patna', 'Paras HMRI', 'Medanta Patna'] },
  { slug: 'ranchi', city: 'Ranchi', title: 'Air Ambulance in Ranchi', category: 'Domestic', airport: 'IXR · Birsa Munda Airport', lat: 23.3441, lon: 85.3096, responseTime: '28 Min Triage', summary: 'Rapid trauma, cardiac, and industrial critical care air evacuations across Jharkhand.', hospitals: ['Medica Ranchi', 'RIMS Ranchi', 'Raj Hospitals'] },
  { slug: 'guwahati', city: 'Guwahati', title: 'Air Ambulance in Guwahati', category: 'Domestic', airport: 'GAU · Lokpriya Gopinath', lat: 26.1445, lon: 91.7362, responseTime: '30 Min Triage', summary: 'Northeast India gateway for critical care air ambulance transfers to metropolitan super-specialty centers.', hospitals: ['Apollo Guwahati', 'GNRC Hospitals', 'Narayana Superspeciality'] },
  { slug: 'raipur', city: 'Raipur', title: 'Air Ambulance in Raipur', category: 'Domestic', airport: 'RPR · Swami Vivekananda', lat: 21.2514, lon: 81.6296, responseTime: '25 Min Triage', summary: 'Fast-response flying ICU teams serving Chhattisgarh industrial and trauma referrals.', hospitals: ['AIIMS Raipur', 'NH MMI Narayana', 'Ramkrishna Care'] },
  { slug: 'bhubaneswar', city: 'Bhubaneswar', title: 'Air Ambulance in Bhubaneswar', category: 'Domestic', airport: 'BBI · Biju Patnaik Intl', lat: 20.2961, lon: 85.8245, responseTime: '25 Min Triage', summary: 'Dedicated Odisha coastal medical evacuation flights linking AIIMS and Apollo Bhubaneswar with quaternary national centers.', hospitals: ['Apollo Bhubaneswar', 'KIMS Bhubaneswar', 'AIIMS Bhubaneswar'] },
  { slug: 'visakhapatnam', city: 'Visakhapatnam', title: 'Air Ambulance in Visakhapatnam', category: 'Domestic', airport: 'VTZ · Visakhapatnam Airport', lat: 17.6868, lon: 83.2185, responseTime: '22 Min Triage', summary: 'Rapid coastal Andhra Pradesh air ambulance dispatches to Hyderabad, Chennai, Bengaluru, and Delhi ICUs.', hospitals: ['KIMS Icon', 'Apollo Health City Vizag', 'SevenHills Hospital'] },
  { slug: 'vijayawada', city: 'Vijayawada', title: 'Air Ambulance in Vijayawada', category: 'Domestic', airport: 'VGA · Vijayawada Intl', lat: 16.5062, lon: 80.648, responseTime: '22 Min Triage', summary: 'Short-sector emergency aeromedical transfers connecting Krishna–Guntur tertiary hospitals to Hyderabad and Chennai.', hospitals: ['Ramesh Hospitals', 'Manipal Vijayawada', 'Kamineni Hospitals'] },
  { slug: 'indore', city: 'Indore', title: 'Air Ambulance in Indore', category: 'Domestic', airport: 'IDR · Devi Ahilya Bai Holkar', lat: 22.7196, lon: 75.8577, responseTime: '25 Min Triage', summary: 'Malwa & Central India flying ICU transfers for trauma, cardiac arrest, and organ retrieval logistics.', hospitals: ['Bombay Hospital Indore', 'Apollo Rajshree', 'Medanta Indore'] },
  { slug: 'bhopal', city: 'Bhopal', title: 'Air Ambulance in Bhopal', category: 'Domestic', airport: 'BHO · Raja Bhoj Airport', lat: 23.2599, lon: 77.4126, responseTime: '25 Min Triage', summary: 'Doctor-led critical care air ambulance transfers across Madhya Pradesh to Delhi NCR, Mumbai, and Hyderabad.', hospitals: ['AIIMS Bhopal', 'Bansal Hospital', 'Chirayu Medical'] },
  { slug: 'nagpur', city: 'Nagpur', title: 'Air Ambulance in Nagpur', category: 'Domestic', airport: 'NAG · Dr. Babasaheb Ambedkar', lat: 21.1458, lon: 79.0882, responseTime: '24 Min Triage', summary: 'Central India zero-mile hub enabling rapid fuel-stop and direct Vidarbha trauma/ICU patient evacuations.', hospitals: ['KIMS-Kingsway', 'Wockhardt Nagpur', 'AIIMS Nagpur'] },
  { slug: 'varanasi', city: 'Varanasi', title: 'Air Ambulance in Varanasi', category: 'Domestic', airport: 'VNS · Lal Bahadur Shastri', lat: 25.3176, lon: 82.9739, responseTime: '28 Min Triage', summary: 'Purvanchal emergency air evacuation service connecting BHU and Varanasi hospitals with Delhi NCR and Kolkata.', hospitals: ['BHU Trauma Centre', 'Apex Hospital', 'Heritage Hospital'] },
  { slug: 'srinagar', city: 'Srinagar', title: 'Air Ambulance in Srinagar', category: 'Domestic', airport: 'SXR · Sheikh ul-Alam Intl', lat: 34.0837, lon: 74.7973, responseTime: '30 Min Triage', summary: 'All-weather mountain region critical care evacuations connecting Kashmir Valley with Delhi NCR and Chandigarh.', hospitals: ['SKIMS Soura', 'SMHS Hospital', 'Paras Srinagar'] },
  { slug: 'goa', city: 'Goa', title: 'Air Ambulance in Goa', category: 'Domestic', airport: 'GOI / GOX · Goa', lat: 15.2993, lon: 74.124, responseTime: '24 Min Triage', summary: 'Domestic trauma transfers and international tourist medical repatriations from Goa to Mumbai, Bangalore, Europe, and UK.', hospitals: ['Manipal Goa', 'Victor Hospital', 'Goa Medical College'] },
  { slug: 'dehradun', city: 'Dehradun', title: 'Air Ambulance in Dehradun', category: 'Domestic', airport: 'DED · Jolly Grant Airport', lat: 30.3165, lon: 78.0322, responseTime: '26 Min Triage', summary: 'Uttarakhand & Garhwal HEMS mountain rescue and fixed-wing critical care transfers to AIIMS Rishikesh & Delhi.', hospitals: ['Max Dehradun', 'AIIMS Rishikesh', 'Synergy Institute'] },
  { slug: 'surat', city: 'Surat', title: 'Air Ambulance in Surat', category: 'Domestic', airport: 'STV · Surat Intl Airport', lat: 21.1702, lon: 72.8311, responseTime: '24 Min Triage', summary: 'South Gujarat industrial & organ retrieval airlifts serving Surat super-specialty cardiac and trauma facilities.', hospitals: ['Kiran Hospital', 'Sunshine Global', 'Mahavir Cardiac'] },
]

export const LOCATION_CORRIDORS = [
  {
    id: 'india',
    label: 'India',
    heading: 'Air Ambulance Services In India',
    items: LOCATIONS.filter((l) => l.category === 'Domestic').map((l) => ({ title: l.title, slug: l.slug })),
  },
  {
    id: 'usa',
    label: 'USA to India',
    heading: 'USA & Canada ↔ India Repatriation',
    items: [
      { title: 'New York to India Air Ambulance', slug: 'new-york' },
      { title: 'Chicago to India Stretcher Transfer', slug: 'new-york' },
      { title: 'Houston to India ICU Repatriation', slug: 'new-york' },
      { title: 'Toronto to India Medical Flight', slug: 'new-york' },
    ],
  },
  {
    id: 'uk',
    label: 'UK to India',
    heading: 'United Kingdom & Europe ↔ India',
    items: [
      { title: 'London Heathrow to India Repatriation', slug: 'london' },
      { title: 'Manchester to India Medical Transfer', slug: 'london' },
      { title: 'Frankfurt to India ICU Flight', slug: 'london' },
      { title: 'Zurich to India Air Ambulance', slug: 'london' },
    ],
  },
  {
    id: 'me',
    label: 'Middle East to India',
    heading: 'Middle East & APAC ↔ India',
    items: [
      { title: 'Dubai to India Air Ambulance', slug: 'dubai' },
      { title: 'Abu Dhabi & Doha to India ICU', slug: 'dubai' },
      { title: 'Riyadh & Muscat to India Repatriation', slug: 'dubai' },
      { title: 'Singapore & APAC to India Airlift', slug: 'singapore' },
    ],
  },
]

const SERVICE_ALIASES: Record<string, string> = {
  'ecmo-transfers': 'ecmo-initiation-airlift',
  'international-repatriation': 'international-patient-transfer-repatriation',
  'airline-stretcher': 'commercial-airline-stretcher-transfer',
  'medical-escort': 'business-class-medical-escort',
  'organ-retrieval': 'vital-organ-transportation',
  'neonatal-transport': 'neonatal-pediatric-air-ambulance',
  'hems': 'hems-helicopter-emergency-medical-services',
  'disaster-management': 'disaster-response-medical-command-center',
}

export function findServiceBySlug(slug: string): Service {
  const canonical = SERVICE_ALIASES[slug] ?? slug
  return SERVICES.find((s) => s.slug === canonical) ?? SERVICES[0]
}

export function findLocationBySlug(slug: string): LocationEntry {
  const clean = slug.replace(/^air-ambulance-in-/, '')
  return LOCATIONS.find((l) => l.slug === slug || l.slug === clean) ?? LOCATIONS[0]
}

export const FAQ_CATS = ['All Questions', 'General', 'Medical Care', 'Air Ambulance', 'International', 'Pricing & Coordination']
export const FAQS: { q: string; a: string[]; cat: string }[] = [
  { cat: 'General', q: 'What is an Air Ambulance?', a: ['An air ambulance is a specially equipped aircraft designed to transport critically ill or injured patients who require continuous medical care while travelling. Unlike a standard passenger flight, an air ambulance functions as a flying intensive care unit (ICU), equipped with advanced medical devices such as ventilators, cardiac monitors, infusion pumps, oxygen delivery systems, suction equipment, defibrillators, and emergency medications.', 'Depending on the patient\'s condition, air medical transport may be provided using a Dedicated Air Ambulance, a Commercial Airline Medical Stretcher, or a Doctor-Led Medical Escort. At REACT Air Ambulance, every mission begins with a detailed medical assessment — our doctors review the patient\'s condition, coordinate with the treating hospital, and recommend the safest mode of transport.'] },
  { cat: 'General', q: 'Why choose REACT Air Ambulance?', a: ['REACT Air Ambulance is built around one principle — providing safe, doctor-led medical transport with complete peace of mind for patients and families. We coordinate every aspect of the journey, including medical assessment, flight planning, airline approvals, ICU equipment, ground ambulances, airport coordination, and communication with the receiving hospital.', 'Our experienced physicians and critical care paramedics remain with the patient throughout the transfer, ensuring uninterrupted monitoring and treatment. We believe every patient deserves personalised care rather than a one-size-fits-all approach, and our team recommends the most appropriate transport option based on the patient\'s condition, urgency, and budget.'] },
  { cat: 'Air Ambulance', q: 'What is the difference between a Dedicated Air Ambulance and a Commercial Airline Medical Stretcher?', a: ['A Dedicated Air Ambulance is a private aircraft configured as a flying ICU and is recommended for critically ill patients who require urgent transfer or advanced life support throughout the journey.', 'A Commercial Airline Medical Stretcher, on the other hand, is installed inside a scheduled commercial aircraft after airline approval. It offers continuous medical supervision at a significantly lower cost while remaining suitable for many stable patients who still require intensive monitoring.', 'REACT evaluates every case individually to determine the safest and most cost-effective option.'] },
  { cat: 'Air Ambulance', q: 'How does a Commercial Airline Medical Stretcher work?', a: ['Commercial Airline Medical Stretchers are specially approved systems installed in the rear section of selected commercial aircraft. Passenger seats are removed or folded to accommodate the stretcher, and privacy curtains are installed around the patient.', 'Our doctor-led medical team accompanies the patient with portable ICU equipment, monitors vital signs, administers medications, and responds immediately to any medical emergency. This service is ideal for international medical repatriation because it combines hospital-level care with the affordability of scheduled airline travel.'] },
  { cat: 'General', q: 'Who can travel by Air Ambulance?', a: ['Air ambulance transport is suitable for patients suffering from stroke, trauma, spinal injuries, cardiac disease, respiratory failure, neurological disorders, cancer, post-operative complications, organ transplant requirements, neonatal emergencies, pediatric illnesses, and many other conditions.', 'Patients requiring oxygen therapy, cardiac monitoring, or ventilator support may also be eligible after medical evaluation. Our physicians conduct a clinical assessment before every mission to confirm suitability and plan the safest transfer.'] },
  { cat: 'Medical Care', q: 'Can critically ill or ventilator-dependent patients travel safely?', a: ['Yes. Many critically ill patients can be transported safely when accompanied by an experienced critical care team using portable ventilators, advanced monitoring systems, oxygen therapy, infusion pumps, and emergency medications.', "Every mission is individually planned after reviewing the patient's clinical condition, ensuring appropriate equipment and personnel accompany the patient throughout the journey. REACT's medical directors assess each case before departure to confirm clinical stability for transport."] },
  { cat: 'International', q: 'What is International Medical Repatriation and how does REACT manage it?', a: ['International Medical Repatriation refers to the medically supervised transfer of a patient from one country to another for continued treatment or to return home. REACT manages the complete process, including medical assessment, airline clearances, travel planning, ground ambulances, immigration coordination when required, airport logistics, and communication with the receiving hospital.', 'Families receive a single point of contact from start to finish — no need to coordinate airlines, hospitals, and ground transport separately.'] },
  { cat: 'Air Ambulance', q: 'Do you provide complete Bed-to-Bed Patient Transfer Services?', a: ['Yes. REACT offers comprehensive Bed-to-Bed Patient Transfer Services. We arrange hospital pickup, ground ambulance transport, airport handling, flight coordination, medical escort, and transfer to the receiving hospital.', 'Our operations team manages every stage of the journey so families do not have to coordinate multiple agencies. A single operations coordinator is assigned to every case and remains reachable throughout the transfer.'] },
  { cat: 'Medical Care', q: 'What medical equipment and personnel accompany the patient?', a: ['Depending on the patient\'s needs, REACT deploys emergency physicians, critical care specialists, flight paramedics, nurses, and respiratory therapists.', 'Equipment may include ventilators, multiparameter cardiac monitors, defibrillators, syringe pumps, suction machines, oxygen cylinders, airway devices, and emergency medications — allowing ICU-level care throughout the transfer. Specialist equipment such as neonatal incubators, ECMO circuits, or portable ultrasound is added based on the clinical requirement.'] },
  { cat: 'Medical Care', q: 'How quickly can REACT arrange an emergency medical transfer?', a: ["Transfer timelines depend on the patient's condition, airline approvals, aircraft availability, visas, and destination. Commercial stretcher transfers are often organised within 24–72 hours, while dedicated air ambulance missions may be arranged much sooner for emergencies.", 'Our operations team works 24×7 to expedite urgent cases. Contact us immediately with the patient\'s details and we will begin coordination within minutes of your call.'] },
  { cat: 'International', q: 'Which countries does REACT Air Ambulance serve?', a: ['REACT coordinates patient transfers throughout India and internationally. We frequently assist patients travelling between India and the United States, Canada, the United Kingdom, Europe, the Middle East, Australia, Southeast Asia, and many other destinations through our global coordination network.'] },
  { cat: 'General', q: 'Can family members accompany the patient during transport?', a: ['In many cases, yes. Subject to airline policies, aircraft configuration, and seat availability, one or more family members can accompany the patient. Our coordinators guide families through documentation, travel arrangements, and any special requirements before departure.'] },
  { cat: 'Pricing & Coordination', q: 'How much does an Air Ambulance or Commercial Airline Medical Stretcher cost?', a: ["Costs vary depending on the patient's medical condition, travel distance, medical configuration, clinical personnel, equipment required, airport charges, and ground ambulance services. Commercial Airline Medical Stretchers and Business Class Medical Escorts are generally much more economical than Dedicated Air Ambulances.", 'REACT provides transparent, customised quotations after reviewing the patient\'s medical records. There are no hidden charges — every cost is explained directly by our medical coordinator before arrangements begin.'] },
  { cat: 'Pricing & Coordination', q: 'How do I coordinate a patient transfer with REACT Air Ambulance?', a: ["Coordination is straightforward and physician-guided. Contact our team by Call or WhatsApp and share the patient's medical summary, current location, destination hospital, and recent clinical reports.", 'Our physicians review the case, recommend the safest transfer mode (Commercial Medical Escort, Airline Stretcher, or Dedicated Flying ICU), explain every step, and issue an itemized quote for direct verification — rather than automated online flight booking.'] },
  { cat: 'Pricing & Coordination', q: 'Why do families, hospitals, and insurance providers trust REACT Air Ambulance?', a: ["REACT is committed to clinical excellence, transparent communication, and compassionate patient care. Our doctor-led approach, ICU-grade equipment, complete bed-to-bed coordination, international experience, and 24×7 emergency support enable us to deliver safe and seamless medical transport.", "Every mission is individually planned to meet the patient's unique needs — because at REACT, we believe every journey deserves the highest standard of care."] },
]

export const CONTACT = {
  eyebrow: 'Contact Us',
  title: "We're Here When It Matters",
  text: 'Whether it\'s a planned medical transfer or an urgent enquiry, our team responds within minutes — day or night.',
  badges: ['✓ DGCA Licensed', '✓ 24/7 Command Centre', '✓ Pan-India Coverage'],
  formTitle: 'Send Us a Message',
  formSub: 'For non-emergency queries, corporate tie-ups, hospital partnerships, and concierge travel planning.',
  enquiryTypes: ['Air Ambulance Transfer', 'Medical Repatriation', 'Corporate / Hospital Partnership', 'Event Medical Coverage', 'Concierge Medical Travel', 'Insurance Query', 'Other'],
  privacy: 'Your details are private and only shared with our medical team.',
  warning: `For life-threatening emergencies, do not use this form. Call ${PHONE_DISPLAY} immediately — our command centre is staffed 24/7/365.`,
  cta: { eyebrow: 'Available 24 / 7 / 365', title: 'Every Second Counts — Call Now', text: 'Have ready: patient location, condition & receiving hospital if known. We handle everything else.' },
}

export const TRANSFER_GALLERY = [
  {
    title: 'USA → Hyderabad Repatriation',
    tag: 'Commercial Stretcher · Critical Care Team',
    caption: 'Complete bed-to-bed post-stroke transfer coordinated from New York ICU to Hyderabad neurological centre with two REACT physicians.',
    image: 'intl-transfer.jpg',
  },
  {
    title: 'UAE → New Delhi Cardiac Transfer',
    tag: 'Dedicated Flying ICU',
    caption: 'Ventilator and dual-pressor cardiac evacuation executed from Dubai to NCR within 4 hours of family activation.',
    image: 'dedicated-ambulance.jpg',
  },
  {
    title: 'Neonatal & Pediatric Airlift',
    tag: 'Incubator & NICU Specialist Crew',
    caption: 'Pressurized transport incubator and pediatric intensivist team maintaining uninterrupted thermal and respiratory stability aloft.',
    image: 'neonatal-pediatric.jpg',
  },
  {
    title: 'Bedside-to-Bedside Handover',
    tag: 'Seamless Ground + Air Chain',
    caption: 'Zero gap in monitoring between originating ICU bed, tarmac ACLS ambulance, flight, and receiving trauma bay.',
    image: 'specialist-crew.jpg',
  },
]

export type TestimonialItem = {
  name: string
  role: string
  corridor: string
  service: string
  caseSummary: string
  outcome: string
  quote: string
}

export const PATIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Raghavendra Rao K.',
    role: 'Patient’s Son · Hyderabad',
    corridor: 'New York, USA → Hyderabad',
    service: 'Commercial Airline Stretcher & Physician Escort',
    caseSummary: 'Post-Stroke ICU Repatriation · Continuous Oxygen & Telemetry',
    outcome: '19-Hour Bed-to-Bed Handover',
    quote:
      'When my father suffered an ICU complication in New York, our family was overwhelmed by airline clearances and medical paperwork. REACT physicians spoke directly to his US doctors, handled every hospital and airport detail, and handed him over safely to Apollo Jubilee Hills without a single gap in care.',
  },
  {
    name: 'Amina Al-Mansoor & Family',
    role: 'Immediate Family · Dubai',
    corridor: 'Dubai, UAE → Chennai',
    service: 'Dedicated Flying ICU Transfer',
    caseSummary: 'Acute Cardiac Critical Care · Ventilator & Vasopressor Support',
    outcome: 'Dispatched Within 4 Hours',
    quote:
      'The speed and empathy of the REACT medical crew were extraordinary. We received hourly clinical updates from bedside in Dubai right until ICU admission in Chennai. There were no false sales promises — only calm, experienced physicians taking full responsibility.',
  },
  {
    name: 'Dr. Vikramaditya Nair',
    role: 'Referring Critical Care Consultant',
    corridor: 'Bangalore → New Delhi',
    service: 'ECMO & Critical Care Airlift',
    caseSummary: 'Severe ARDS Bridging Transfer · Multidisciplinary Crew',
    outcome: 'Zero Handover Variance',
    quote:
      'As a referring hospital clinician, handing over an unstable ventilated patient requires complete confidence in the retrieval team. REACT arrived with hospital-grade multiparameter monitoring, managed airway stability throughout ascent and descent, and delivered a crisp bedside handover.',
  },
  {
    name: 'Karthik Reddy M.',
    role: 'Patient’s Son · London & Hyderabad',
    corridor: 'London, UK → Hyderabad',
    service: 'Business Class Medical Escort',
    caseSummary: 'Post-Orthopaedic Surgery Transfer · Anticoagulation & Mobility Support',
    outcome: 'Direct Escort to Home Hospital',
    quote:
      'REACT evaluated my mother’s discharge records and honestly advised a Business Class Medical Escort instead of an unnecessary private charter. The accompanying emergency doctor cared for her continuously through the 9-hour flight and coordinated tarmac wheelchair/ambulance support seamlessly.',
  },
  {
    name: 'Ananya Subramanian',
    role: 'Mother · Chennai',
    corridor: 'Singapore → Chennai',
    service: 'Neonatal & Pediatric Air Ambulance',
    caseSummary: 'NICU Transport Incubator · Thermal & Respiratory Support',
    outcome: 'Safe NICU-to-NICU Transfer',
    quote:
      'Bringing a fragile newborn across borders felt terrifying until we spoke with REACT’s pediatric emergency physician. Seeing their transport incubator team take charge with warmth and precision gave our whole family strength.',
  },
  {
    name: 'Mohammed Tariq',
    role: 'Family Coordinator · Riyadh',
    corridor: 'Riyadh, Saudi Arabia → Kochi',
    service: 'Commercial Airline Stretcher Transfer',
    caseSummary: 'Neuro-Trauma Rehabilitation Repatriation',
    outcome: '2 AM WhatsApp Triage to Transfer',
    quote:
      'Their physician responded on WhatsApp within 15 minutes at 2 AM IST, reviewed CT scans immediately, coordinated clearances between Saudi and Indian ICU teams, and arranged both ground ambulances so we never had to chase separate agencies.',
  },
  {
    name: 'Harpreet Singh Gill',
    role: 'Son · Toronto',
    corridor: 'Toronto, Canada → New Delhi',
    service: 'Long-Haul Medical Escort & Repatriation',
    caseSummary: 'Post-Cardiac Event · Medication & Telemetry Oversight',
    outcome: 'Cleared & Escorted in 48 Hours',
    quote:
      'Every detail — from hospital-to-hospital doctor calls to oxygen clearances and immigration wheelchair priority — was handled transparently. Having a single medical coordinator available day and night removed months of stress for our family.',
  },
  {
    name: 'Sneha Deshmukh',
    role: 'Caregiver · Mumbai',
    corridor: 'Mumbai → Hyderabad',
    service: 'Dedicated Flying ICU Transfer',
    caseSummary: 'Post-Surgical Oncology Complication · Infusion Management',
    outcome: 'Tarmac-to-ICU Bed Continuity',
    quote:
      'Clear itemized costs were explained upfront by the coordinator with zero hidden charges, and the ICU ambulance met us directly on the tarmac. You feel surrounded by real critical-care doctors from start to finish.',
  },
]

export const FOOTER_SEO_CORRIDORS: { label: string; slug: string }[] = [
  { label: 'Air Ambulance USA to India', slug: 'new-york' },
  { label: 'Dubai to India Air Ambulance', slug: 'dubai' },
  { label: 'UK & Europe to India Repatriation', slug: 'london' },
  { label: 'Singapore to India Air Ambulance', slug: 'singapore' },
  { label: 'Bangalore to Delhi Air Ambulance', slug: 'bangalore' },
  { label: 'Air Ambulance in Hyderabad', slug: 'hyderabad' },
  { label: 'Air Ambulance in New Delhi', slug: 'delhi' },
  { label: 'Air Ambulance in Mumbai', slug: 'mumbai' },
  { label: 'Air Ambulance in Chennai', slug: 'chennai' },
  { label: 'Air Ambulance in Kolkata', slug: 'kolkata' },
]

export const FOOTER = {
  blurb: 'Doctor-led international medical repatriation & ICU air ambulance command connecting USA, UK, UAE & APAC with India.',
  tag: 'International & Domestic Air Medical Service',
  copyright: '© 2026 REACT Air Ambulance (NL Curantis International Pvt Ltd). All rights reserved.',
}
