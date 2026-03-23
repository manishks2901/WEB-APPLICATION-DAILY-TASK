export const SYLLABUS_DATA = {
  'PRELIMS SYLLABUS': {
    title: 'UPSC PRELIMS SYLLABUS 2026-2027',
    papers: [
      {
        name: 'General Studies Paper I',
        purpose: 'To assess the candidates on their knowledge and familiarity with a variety of issues.',
        topics: [
          { heading: 'Current Events', detail: 'Of national and international significance, events, issues, and developments.' },
          { heading: 'History', detail: 'Ancient, Medieval, and Modern Indian history.' },
          { heading: 'Geography', detail: 'Physical, Human, and Economic Geography of India and the World.' },
          { heading: 'Polity', detail: 'Indian constitution, rules, and politics.' },
          { heading: 'Economy', detail: 'Fundamental notions of economics, government plans, as well as regulations.' },
          { heading: 'Environment', detail: 'Ecology, biodiversity, climate change, and so forth.' },
          { heading: 'Science & Technology', detail: 'Advances in science and technology, advancements, and their applications.' },
          { heading: 'General Knowledge', detail: 'Random information that is important.' },
        ]
      },
      {
        name: 'General Studies Paper II (CSAT)',
        purpose: 'A qualifying paper that measures the ability and reasoning of the candidates.',
        topics: [
          { heading: 'Comprehension', detail: 'Possession of a skill to grasp and evaluate passages.' },
          { heading: 'Logical Reasoning', detail: 'Critical, analytical, and deductive reasoning.' },
          { heading: 'Quantitative Aptitude', detail: 'Fundamental mathematics, numerical skills, and ability to interpret data.' },
        ]
      }
    ]
  },

  'MAINS SYLLABUS': {
    title: 'UPSC MAINS SYLLABUS 2026-2027 — SUBJECT WISE & MICRO TOPICS',
    markScheme: [
      { paper: 'Paper-A', subject: 'Indian Language (Qualifying)', marks: 300 },
      { paper: 'Paper-B', subject: 'English (Qualifying)', marks: 300 },
      { paper: 'Paper-I', subject: 'Essay', marks: 250 },
      { paper: 'Paper-II', subject: 'GS-I (Heritage, Culture, History, Geography)', marks: 250 },
      { paper: 'Paper-III', subject: 'GS-II (Governance, Polity, Social Justice, IR)', marks: 250 },
      { paper: 'Paper-IV', subject: 'GS-III (Tech, Economy, Environment, Security)', marks: 250 },
      { paper: 'Paper-V', subject: 'GS-IV (Ethics, Integrity, Aptitude)', marks: 250 },
      { paper: 'Paper-VI', subject: 'Optional Subject – Paper I', marks: 250 },
      { paper: 'Paper-VII', subject: 'Optional Subject – Paper II', marks: 250 },
    ],
    papers: [
      {
        name: 'Qualifying Paper I – Indian Language (300 Marks)',
        purpose: 'Nature: Qualifying only (marks not counted for ranking; passing is mandatory). Standard: Matriculation level.',
        topics: [
          { heading: 'Comprehension', detail: 'Comprehension of given passages.' },
          { heading: 'Precis Writing', detail: 'Summarization and concise writing.' },
          { heading: 'Usage and Vocabulary', detail: 'Assessment of language usage and vocabulary knowledge.' },
          { heading: 'Short Essay', detail: 'Short essay writing in the selected Indian language.' },
          { heading: 'Translation', detail: 'English to Indian Language and vice versa.' },
        ]
      },
      {
        name: 'Qualifying Paper II – English (300 Marks)',
        purpose: 'To assess the candidate\'s ability to understand serious prose and express ideas clearly in English.',
        topics: [
          { heading: 'Comprehension', detail: 'Comprehension of given passages.' },
          { heading: 'Precis Writing', detail: 'Summarization skills.' },
          { heading: 'Usage and Vocabulary', detail: 'English language usage and vocabulary.' },
          { heading: 'Short Essay', detail: 'Short essay writing in English.' },
        ]
      },
      {
        name: 'Essay Paper (Paper-I) — 250 Marks',
        purpose: 'Candidates may write essays on multiple topics. Credit given for effective and exact expression.',
        topics: [
          { heading: 'Essay Writing', detail: 'Keep closely to the subject, arrange ideas in orderly fashion, write concisely. Credit for effective and exact expression.' },
        ]
      },
      {
        name: 'GS Paper I (Paper-II) — Indian Heritage & Culture, History, Geography, Society — 250 Marks',
        purpose: 'Covers History, Geography, Indian Society and Culture.',
        topics: [
          { heading: 'HISTORY', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Indian Culture', detail: 'Salient aspects of Art Forms, Literature, and Architecture from ancient to modern times.' },
          { heading: 'Micro: Art & Architecture', detail: 'Mauryan, Gupta, Chola, Mughal, Rajput architecture; Temple styles (Nagara, Dravida, Vesara); Buddhist, Jain art; Cave architecture (Ajanta, Ellora, Elephanta); Indo-Islamic architecture; Colonial architecture.' },
          { heading: 'Micro: Literature', detail: 'Vedic literature; Sangam literature; Bhakti & Sufi movements in literature; Persian & Urdu contributions; Modern Indian literature developments.' },
          { heading: 'Modern Indian History', detail: 'From about the middle of the eighteenth century until the present — significant events, personalities, issues.' },
          { heading: 'Micro: British Rule', detail: 'Advent of Europeans; Battle of Plassey & Buxar; Subsidiary Alliance & Doctrine of Lapse; Economic impact of British Rule — Drain of Wealth, Deindustrialization; Land Revenue Systems (Permanent Settlement, Ryotwari, Mahalwari).' },
          { heading: 'Micro: Socio-Religious Reform', detail: 'Brahmo Samaj, Arya Samaj, Ramakrishna Mission, Theosophical Society, Aligarh Movement; Sati abolition, Widow remarriage, Caste reform movements.' },
          { heading: 'Freedom Struggle', detail: 'Its various stages and important contributors/contributions from different parts of the country.' },
          { heading: 'Micro: Freedom Struggle Phases', detail: 'Moderate Phase (1885-1905); Extremist Phase; Swadeshi Movement; Home Rule Movement; Non-Cooperation Movement; Civil Disobedience; Quit India Movement; Revolutionary movements; INA; Role of women, tribals, peasants in freedom struggle.' },
          { heading: 'Post-Independence', detail: 'Consolidation and Reorganization within the country.' },
          { heading: 'Micro: Post-Independence', detail: 'Integration of Princely States; SRC & linguistic reorganization; Nehruvian era policies; Green Revolution; White Revolution; Emergency 1975; Economic liberalization 1991.' },
          { heading: 'World History', detail: 'Events from 18th century: Industrial Revolution, World Wars, Redrawal of National Boundaries, Colonization, Decolonization, political philosophies — Communism, Capitalism, Socialism — their forms and effects.' },
          { heading: 'Micro: World History', detail: 'French Revolution; American Revolution; Unification of Italy & Germany; Russian Revolution; Chinese Revolution; Cold War; Decolonization of Asia & Africa; Apartheid; Arab Spring.' },

          { heading: 'INDIAN SOCIETY', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Indian Society', detail: 'Salient features, Diversity of India.' },
          { heading: 'Micro: Social Structure', detail: 'Caste system — origin, features, changes; Tribal communities; Religious diversity; Linguistic diversity; Regional variations; Joint family system; Changing family structures.' },
          { heading: 'Women & Population', detail: 'Role of Women and Women\'s Organization, Population and Associated Issues, Poverty, Urbanization, their problems and remedies.' },
          { heading: 'Micro: Women Issues', detail: 'Gender inequality; Women empowerment schemes; Domestic violence; Workplace harassment; Female foeticide; Women in politics; Self-Help Groups (SHGs).' },
          { heading: 'Micro: Population Issues', detail: 'Demographic dividend; Ageing population; Migration (rural-urban); Urbanization challenges — slums, infrastructure, pollution; Population policy.' },
          { heading: 'Globalization', detail: 'Effects of Globalization on Indian Society.' },
          { heading: 'Micro: Globalization', detail: 'Cultural homogenization vs heterogenization; Impact on agriculture; MNCs and labor; Brain drain/gain; Digital divide; Westernization vs modernization.' },
          { heading: 'Social Empowerment', detail: 'Communalism, Regionalism & Secularism.' },
          { heading: 'Micro: Social Issues', detail: 'Communal riots — causes, prevention; Language politics; Sub-nationalism; Secularism — Indian vs Western model; Reservation policy debates; Casteism in modern India.' },

          { heading: 'GEOGRAPHY', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Physical Geography', detail: 'Salient features of the World\'s Physical Geography.' },
          { heading: 'Micro: Physical Geography', detail: 'Geomorphology — plate tectonics, volcanism, weathering, erosion; Climatology — pressure belts, wind systems, monsoons, jet streams; Oceanography — currents, tides, coral reefs; Biogeography — soil types, biomes, ecosystem.' },
          { heading: 'Natural Resources', detail: 'Distribution of Key Natural Resources across the world (including South Asia and the Indian sub-continent); factors responsible for the location of primary, secondary, and tertiary sector industries.' },
          { heading: 'Micro: Resources & Industry', detail: 'Energy resources — coal, petroleum, nuclear, renewable; Mineral distribution — iron ore, bauxite, mica; Water resources; Agricultural resources; Industrial location theories — Weber, Losch; Special Economic Zones.' },
          { heading: 'Geophysical Phenomena', detail: 'Earthquakes, Tsunami, Volcanic activity, Cyclones; geographical features and their location — changes in critical features (including water-bodies and ice-caps) and in flora and fauna.' },
          { heading: 'Micro: Geophysical', detail: 'Earthquake zones of India; Tsunami warning systems; Types of volcanoes; Tropical & extratropical cyclones; Glacial retreat; Sea level rise; Desertification; Changes in biodiversity hotspots.' },
        ]
      },
      {
        name: 'GS Paper II (Paper-III) — Governance, Constitution, Polity, Social Justice, IR — 250 Marks',
        purpose: 'Covers Polity, Governance, Social Justice, and International Relations.',
        topics: [
          { heading: 'POLITY & GOVERNANCE', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Indian Constitution', detail: 'Historical underpinnings, evolution, features, amendments, significant provisions and basic structure.' },
          { heading: 'Micro: Constitutional History', detail: 'Regulating Act 1773; Pitt\'s India Act 1784; Charter Acts; Indian Councils Acts; Morley-Minto; Montagu-Chelmsford; GoI Act 1935; Constituent Assembly debates; Preamble; Fundamental Rights vs DPSPs vs Fundamental Duties.' },
          { heading: 'Micro: Basic Structure', detail: 'Kesavananda Bharati case; Minerva Mills; Judicial review; Separation of powers; Secularism; Federalism; Rule of law; Parliamentary democracy.' },
          { heading: 'Federal Structure', detail: 'Functions and responsibilities of the Union and the States, issues and challenges pertaining to federal structure, devolution of powers and finances up to local levels and challenges therein.' },
          { heading: 'Micro: Federalism', detail: 'Centre-State relations — legislative, administrative, financial; Inter-State Council; Finance Commission; GST Council; Cooperative vs competitive federalism; Role of Governor; President\'s Rule (Article 356); 73rd & 74th Amendments — Panchayati Raj & Municipalities.' },
          { heading: 'Separation of Powers', detail: 'Between various organs, dispute redressal mechanisms and institutions.' },
          { heading: 'Micro: Judiciary', detail: 'Supreme Court — original, appellate, advisory jurisdictions; High Courts; Subordinate courts; Judicial activism; PIL; Collegium system; Tribunals — NCLT, NGT, CAT; Alternative Dispute Resolution — Lok Adalat, arbitration, mediation.' },
          { heading: 'Constitutional Comparison', detail: 'Comparison of the Indian constitutional scheme with that of other countries.' },
          { heading: 'Parliament & Legislatures', detail: 'Structure, functioning, conduct of business, powers & privileges and issues arising out of these.' },
          { heading: 'Micro: Parliament', detail: 'Rajya Sabha vs Lok Sabha; Anti-defection law; Question Hour, Zero Hour; Parliamentary committees; Money Bill vs Finance Bill; Ordinance making power; Role of Speaker; Parliamentary privileges.' },
          { heading: 'Executive & Judiciary', detail: 'Structure, organization and functioning of the Executive and the Judiciary — Ministries and Departments; pressure groups and formal/informal associations and their role in the Polity.' },
          { heading: 'Micro: Executive', detail: 'PM & Council of Ministers; Cabinet committees; PMO; Civil services — role, challenges, reforms; Pressure groups — business, trade unions, agrarian, professional bodies.' },
          { heading: 'People\'s Representation', detail: 'Salient features of the Representation of People\'s Act.' },
          { heading: 'Micro: Elections', detail: 'Election Commission — composition, powers; Electoral reforms — NOTA, VVPAT, One Nation One Election debate; Model Code of Conduct; Political party registration & recognition; Criminalization of politics.' },
          { heading: 'Constitutional Bodies', detail: 'Appointment to various Constitutional posts, powers, functions and responsibilities of various Constitutional Bodies.' },
          { heading: 'Micro: Constitutional Bodies', detail: 'CAG; UPSC & State PSCs; Finance Commission; Election Commission; National Commissions (SC, ST, Women, Minorities, Backward Classes); Attorney General; Advocate General.' },
          { heading: 'Statutory & Quasi-judicial Bodies', detail: 'Statutory, regulatory and various quasi-judicial bodies.' },
          { heading: 'Micro: Statutory Bodies', detail: 'NHRC; CIC; Lokpal & Lokayuktas; CBI; NIA; NITI Aayog; RBI; SEBI; TRAI; CCI; FSSAI.' },

          { heading: 'SOCIAL JUSTICE', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Government Policies', detail: 'Government policies and interventions for development in various sectors and issues arising out of their design and implementation.' },
          { heading: 'Micro: Welfare Policies', detail: 'Education — NEP 2020, Samagra Shiksha; Health — Ayushman Bharat, NHM; Labor — Code on Wages, Social Security Code; Housing — PMAY; Skill development — Skill India, MUDRA; Digital India.' },
          { heading: 'Development Processes', detail: 'Role of NGOs, SHGs, various groups, donors, charities, stakeholders.' },
          { heading: 'Welfare Schemes', detail: 'For vulnerable sections by the Centre and States; performance, mechanisms, laws, institutions and bodies constituted for protection and betterment of these vulnerable sections.' },
          { heading: 'Micro: Vulnerable Sections', detail: 'SC/ST (Prevention of Atrocities) Act; PCPNDT Act; POCSO Act; Transgender Persons Act; Rights of PwD Act; Senior Citizens Act; MGNREGA; PDS; ICDS; Mid-Day Meal.' },
          { heading: 'Social Sector Issues', detail: 'Issues relating to development and management of Social Sector/Services relating to Health, Education, Human Resources.' },
          { heading: 'Poverty & Hunger', detail: 'Issues relating to poverty and hunger.' },
          { heading: 'Micro: Poverty', detail: 'Poverty estimation — Tendulkar, Rangarajan; Multi-dimensional Poverty Index; Food security — National Food Security Act; Right to Food; Hunger index; Nutrition — POSHAN Abhiyaan.' },
          { heading: 'Governance', detail: 'Important aspects of governance, transparency and accountability, e-governance — applications, models, successes, limitations, and potential; citizens charters, transparency & accountability and institutional and other measures.' },
          { heading: 'Micro: E-Governance', detail: 'e-Governance pillars; Digital India Mission; Aadhaar & JAM Trinity; UMANG, DigiLocker, GeM; RTI Act; Citizens\' Charter; Social Audit; Whistleblower Protection.' },
          { heading: 'Civil Services', detail: 'Role of civil services in a democracy.' },

          { heading: 'INTERNATIONAL RELATIONS', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Neighborhood Relations', detail: 'India and its neighborhood — relations.' },
          { heading: 'Micro: Neighbors', detail: 'India-China — border disputes, LAC, BRI; India-Pakistan — Kashmir, terrorism, Indus Waters; India-Nepal — open border, hydropower; India-Sri Lanka — fishermen issue, Tamil question; India-Bangladesh — water sharing, NRC, migration; India-Myanmar — Act East, insurgency; India-Bhutan — Doklam, hydropower.' },
          { heading: 'Bilateral & Global Groupings', detail: 'Bilateral, regional and global groupings and agreements involving India and/or affecting India\'s interests.' },
          { heading: 'Micro: Groupings', detail: 'SAARC; BIMSTEC; QUAD; SCO; ASEAN; BRICS; G20; G7; Indian Ocean Rim Association; RCEP; CPTPP; Nuclear agreements — NSG, CTBT, NPT; Climate agreements — Paris, COP.' },
          { heading: 'Global Policies', detail: 'Effect of policies and politics of developed and developing countries on India\'s interests, Indian diaspora.' },
          { heading: 'International Institutions', detail: 'Important International institutions, agencies and fora — their structure, mandate.' },
          { heading: 'Micro: International Orgs', detail: 'UN system — UNGA, UNSC (reform debate), ICJ, ICC; IMF & World Bank — quota reforms; WTO — dispute settlement, Doha round; WHO; UNESCO; ILO; UNHCR; INTERPOL; FATF.' },
        ]
      },
      {
        name: 'GS Paper III (Paper-IV) — Technology, Economy, Environment, Security — 250 Marks',
        purpose: 'Covers Economy, Agriculture, Science & Tech, Environment, Internal Security.',
        topics: [
          { heading: 'ECONOMY', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Indian Economy', detail: 'Issues relating to planning, mobilization of resources, growth, development and employment.' },
          { heading: 'Micro: Economic Planning', detail: 'Planning Commission to NITI Aayog; Five Year Plans legacy; Resource mobilization — tax & non-tax revenue; FDI & FII; Disinvestment; GDP, GNP, NNP concepts; Unemployment types — structural, frictional, disguised; Demographic dividend.' },
          { heading: 'Inclusive Growth', detail: 'Inclusive growth and issues arising from it.' },
          { heading: 'Micro: Inclusive Growth', detail: 'Financial inclusion — Jan Dhan, PM Mudra; Microfinance & SHGs; Regional disparities; Rural-urban divide; Gig economy; Labor reforms; Social security for unorganized sector.' },
          { heading: 'Government Budgeting', detail: 'Government Budgeting processes and key components.' },
          { heading: 'Micro: Budgeting', detail: 'Revenue & Capital budget; Fiscal deficit, Revenue deficit, Primary deficit; FRBM Act; Off-budget borrowings; Fiscal federalism; GST; Direct vs Indirect taxes; Laffer curve; Tax-to-GDP ratio.' },
          { heading: 'Agriculture', detail: 'Major crops — cropping patterns in various parts of the country; different types of irrigation and irrigation systems; storage, transport and marketing of agricultural produce and issues and related constraints; e-technology in the aid of farmers.' },
          { heading: 'Micro: Agriculture', detail: 'Kharif, Rabi, Zaid crops; Cropping intensity; Drip & sprinkler irrigation; Canal & well irrigation; Cold chain infrastructure; eNAM; PM-KISAN; Soil Health Card; Agri-export policy; Contract farming; Organic farming.' },
          { heading: 'Farm Subsidies & PDS', detail: 'Issues related to direct and indirect farm subsidies and minimum support prices; Public Distribution System — objectives, functioning, limitations, revamping; issues of buffer stocks and food security; Technology Missions; economics of animal-rearing.' },
          { heading: 'Micro: PDS & Food Security', detail: 'MSP recommendation (CACP); PM-AASHA; Buffer stock norms; FCI operations; One Nation One Ration Card; NFSA; Targeted PDS vs Universal PDS; White Revolution (Operation Flood); Blue Revolution; National Livestock Mission.' },
          { heading: 'Food Processing', detail: 'Food processing and related industries in India — scope, significance, location, upstream and downstream requirements, supply chain management.' },
          { heading: 'Land Reforms', detail: 'Land reforms in India.' },
          { heading: 'Micro: Land Reforms', detail: 'Zamindari abolition; Tenancy reforms; Land ceiling; Consolidation of holdings; Computerization of land records; SVAMITVA scheme; Land acquisition — LARR Act 2013.' },
          { heading: 'Liberalization', detail: 'Effects of liberalization on the economy, changes in industrial policy and their effects on industrial growth.' },
          { heading: 'Micro: Industrial Policy', detail: 'LPG reforms 1991; New Industrial Policy; Make in India; PLI scheme; Startup India; Ease of Doing Business; MSME sector; Industrial corridors — DMIC, CBIC; SEZs.' },
          { heading: 'Infrastructure', detail: 'Energy, Ports, Roads, Airports, Railways etc.' },
          { heading: 'Micro: Infrastructure', detail: 'National Infrastructure Pipeline; PM Gati Shakti; Bharatmala, Sagarmala; UDAN scheme; Dedicated Freight Corridors; Smart Cities; Renewable energy targets; National Solar Mission; Hydrogen Mission; Nuclear power plants.' },
          { heading: 'Investment Models', detail: 'Various investment models and frameworks.' },
          { heading: 'Micro: Investment', detail: 'PPP models — BOT, BOOT, DBFOT; Sovereign Wealth Funds; National Investment Fund; InvITs & REITs; Asset monetization pipeline; Development Finance Institutions (DFI); NIIF.' },

          { heading: 'SCIENCE & TECHNOLOGY', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'S&T Developments', detail: 'Science and Technology — developments and their applications and effects in everyday life.' },
          { heading: 'Achievements of Indians in S&T', detail: 'Indigenization of technology and developing new technology.' },
          { heading: 'Micro: Indian S&T', detail: 'ISRO — Chandrayaan, Mangalyaan, Gaganyaan, PSLV/GSLV; DRDO — missile programs, ASAT; DAE — nuclear power, thorium cycle; CSIR labs; Supercomputing — PARAM; Indigenous vaccine development; Tejas, INS Vikrant.' },
          { heading: 'IT, Space, Nano, Bio-tech', detail: 'Awareness in fields of IT, Space, Computers, Robotics, Nano-technology, Bio-technology and issues relating to Intellectual Property Rights.' },
          { heading: 'Micro: Emerging Tech', detail: 'AI & Machine Learning applications; Blockchain & cryptocurrency; Quantum computing; 5G & 6G; IoT; 3D printing; Gene editing (CRISPR); GM crops; Stem cells; Synthetic biology; IPR — patents, copyrights, GI tags, trade secrets; TRIPS agreement.' },

          { heading: 'ENVIRONMENT & ECOLOGY', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Conservation & Pollution', detail: 'Conservation, environmental pollution and degradation, environmental impact assessment.' },
          { heading: 'Micro: Environment', detail: 'Biodiversity hotspots; IUCN Red List; Wildlife Protection Act; Forest Conservation Act; National Parks & Sanctuaries; Wetlands (Ramsar); Man & Biosphere reserves; Air Pollution — NCAP, GRAP; Water pollution — Namami Gange; Solid waste — SWM Rules; EIA notification; NGT role; Carbon trading; REDD+; Climate finance.' },
          { heading: 'Disaster Management', detail: 'Disaster and disaster management.' },
          { heading: 'Micro: Disaster Mgmt', detail: 'NDMA, SDMA, DDMA; Sendai Framework; NDRF; Early warning systems; Flood management — FMIS; Cyclone preparedness; Earthquake resistant construction; Heat action plans; Nuclear & chemical disasters; Community-based DRR.' },

          { heading: 'INTERNAL SECURITY', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Extremism', detail: 'Linkages between development and spread of extremism.' },
          { heading: 'Micro: Left Wing Extremism', detail: 'LWE affected districts; SAMADHAN doctrine; Aspirational Districts Programme; Surrender & rehabilitation policies; Development deficit approach.' },
          { heading: 'External & Non-State Actors', detail: 'Role of external state and non-state actors in creating challenges to internal security.' },
          { heading: 'Micro: Non-State Actors', detail: 'Cross-border terrorism; Terror financing — FATF grey/black list; Hawala; Radicalization — online & offline; Lone wolf attacks; Proxy wars; ISIS & Al-Qaeda influence.' },
          { heading: 'Communication & Cyber Security', detail: 'Challenges through communication networks, role of media and social networking sites in internal security challenges, basics of cyber security; money-laundering and its prevention.' },
          { heading: 'Micro: Cyber Security', detail: 'CERT-In; National Cyber Security Policy; Data Protection Act; Social media regulation — IT Act Section 66A (struck down), IT Rules 2021; Deepfakes; Ransomware; PMLA — Prevention of Money Laundering Act; PMLA Enforcement — ED.' },
          { heading: 'Border Security', detail: 'Security challenges and their management in border areas — linkages of organized crime with terrorism.' },
          { heading: 'Micro: Border Security', detail: 'LOC, LAC, International Border management; Smart fencing — CIBMS; Riverine & coastal security; Drug trafficking routes; Smuggling — gold, arms, narcotics; Human trafficking; Naga insurgency; NE militancy.' },
          { heading: 'Security Forces', detail: 'Various security forces and agencies and their mandate.' },
          { heading: 'Micro: Security Forces', detail: 'Indian Army, Navy, Air Force; Paramilitary — BSF, CRPF, ITBP, SSB, CISF; CAPF; Intelligence — RAW, IB, NIA, NSG, SPG; Coast Guard; DIA; Multi-Agency Centre (MAC); NATGRID.' },
        ]
      },
      {
        name: 'GS Paper IV (Paper-V) — Ethics, Integrity & Aptitude — 250 Marks',
        purpose: 'Tests candidates\' attitude and approach to issues relating to integrity, probity in public life and problem-solving approach. May utilise case study approach.',
        topics: [
          { heading: 'ETHICS FOUNDATIONS', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Ethics & Human Interface', detail: 'Essence, determinants and consequences of Ethics in human actions; dimensions of ethics; ethics in private and public relationships. Human Values — lessons from the lives and teachings of great leaders, reformers and administrators; role of family, society and educational institutions in inculcating values.' },
          { heading: 'Micro: Ethics Basics', detail: 'Deontological vs Consequentialist vs Virtue Ethics; Applied ethics; Professional ethics; Bio-ethics; Environmental ethics; Ethical egoism vs altruism; Conscience; Ethics of care; Kohlberg\'s moral development stages.' },
          { heading: 'Micro: Great Leaders', detail: 'Mahatma Gandhi — ethics of non-violence, trusteeship; Ambedkar — social justice; Vivekananda — service; Kautilya — statecraft ethics; Buddha — Middle Path; Confucius; Aristotle — virtue ethics; Kant — categorical imperative; John Rawls — justice as fairness.' },
          { heading: 'Attitude', detail: 'Content, structure, function; its influence and relation with thought and behaviour; moral and political attitudes; social influence and persuasion.' },
          { heading: 'Micro: Attitude', detail: 'Cognitive, affective, behavioral components; Attitude formation — socialization, peer influence, media; Prejudice & stereotyping; Cognitive dissonance (Festinger); Persuasion techniques — central vs peripheral route (ELM); Bandwagon effect; Propaganda.' },
          { heading: 'Civil Service Values', detail: 'Aptitude and foundational values for Civil Service — integrity, impartiality and non-partisanship, objectivity, dedication to public service, empathy, tolerance and compassion towards the weaker-sections.' },
          { heading: 'Micro: Foundational Values', detail: 'Public interest vs personal interest; Conflict of interest; Nepotism & favoritism; Whistleblowing ethics; Accountability vs responsibility; Transparency; Fairness; Service before self; Duty-bound behavior.' },
          { heading: 'Emotional Intelligence', detail: 'Concepts, and their utilities and application in administration and governance.' },
          { heading: 'Micro: EI', detail: 'Daniel Goleman model — self-awareness, self-regulation, motivation, empathy, social skills; EQ vs IQ; Uses in leadership; Conflict resolution through EI; Stress management; Burnout prevention.' },

          { heading: 'THINKERS & GOVERNANCE', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Moral Thinkers', detail: 'Contributions of moral thinkers and philosophers from India and world.' },
          { heading: 'Micro: Indian Thinkers', detail: 'Gandhi — Satyagraha, Sarvodaya, trusteeship; Ambedkar — constitutionalism, annihilation of caste; Vivekananda — practical Vedanta; Tagore — humanism; Sri Aurobindo — integral yoga; Kautilya — Arthashastra; Thiruvalluvar — Thirukkural; Guru Nanak — equality.' },
          { heading: 'Micro: Western Thinkers', detail: 'Socrates — examined life; Plato — philosopher king; Aristotle — golden mean; Kant — categorical imperative; Bentham — utilitarianism; J.S. Mill — liberty; Rawls — veil of ignorance; Peter Singer — effective altruism; Martha Nussbaum — capabilities approach.' },
          { heading: 'Public Service Ethics', detail: 'Values and Ethics in Public administration: Status and problems; ethical concerns and dilemmas in government and private institutions; laws, rules, regulations and conscience as sources of ethical guidance; accountability and ethical governance; strengthening of ethical and moral values in governance; ethical issues in international relations and funding; corporate governance.' },
          { heading: 'Micro: Ethical Governance', detail: 'Second ARC recommendations; Nolan Committee principles; Code of ethics vs code of conduct; Corruption — systemic vs individual; Lokpal & Lokayukta; Whistleblowers Act; UNCAC; CSR & corporate ethics; Ethical dilemmas in public policy; Conflict of duty.' },
          { heading: 'Probity in Governance', detail: 'Concept of public service; Philosophical basis of governance and probity; Information sharing and transparency in government, Right to Information, Codes of Ethics, Codes of Conduct, Citizen\'s Charters, Work culture, Quality of service delivery, Utilization of public funds, challenges of corruption.' },
          { heading: 'Micro: Probity', detail: 'RTI Act 2005 — scope, exemptions, amendments; Citizen\'s Charter — origin, components, limitations; Social audit — MGNREGA audits; Vigilance mechanisms — CVC, CBI, Lokpal; Integrity pacts; e-Governance and transparency; Whistleblower protection; Public fund accountability — CAG audits.' },

          { heading: 'CASE STUDIES', detail: '─── SUBJECT BLOCK ───', isSectionHeader: true },
          { heading: 'Case Studies', detail: 'Case Studies on above issues — testing ethical reasoning, decision-making, and value-based judgment in real-life scenarios.' },
          { heading: 'Micro: Case Study Approach', detail: 'Identify stakeholders; List ethical issues; Apply ethical theories; Evaluate options; Justify decision; Consider consequences; Balance competing values; Use legal & policy framework; Show empathy & sensitivity; Structure answer logically.' },
        ]
      },
    ]
  },

  'OPTIONAL PAPER I': {
    title: 'OPTIONAL SUBJECT — PAPER I',
    papers: [
      {
        name: 'Optional Paper I (250 Marks)',
        purpose: 'Select your optional subject. You will add your specific syllabus here.',
        topics: []
      }
    ]
  },

  'OPTIONAL PAPER II': {
    title: 'OPTIONAL SUBJECT — PAPER II',
    papers: [
      {
        name: 'Optional Paper II (250 Marks)',
        purpose: 'Select your optional subject. You will add your specific syllabus here.',
        topics: []
      }
    ]
  }
};
