// UAE version of the France page: the text that differs from the India version (index.html).
//
// scripts/build-regions.mjs copies index.html to ae.html and swaps each
// [India text, UAE text] pair below (every occurrence). The UAE page is at /ae:
// netlify.toml sends visitors in the UAE there from /, unless they chose the
// India page with the switch in the footer or the phone menu. India and every
// other country get index.html at /.
//
// When you edit a sentence on the page that appears in the left column here,
// update the left column too, or the UAE page keeps the old India wording.
// The build log lists any India text it could no longer find ("[region] ...").
//
// UAE facts, from Campus France UAE (uae.campusfrance.org), checked 22 Dec 2026:
// - UAE residents use Études en France with their Emirates ID and passport.
// - 2027-28 deadlines: 15 Jan 2027 for first-year bachelor's at public
//   universities (DAP) and for architecture schools; 26 Feb 2027 for master's,
//   private universities and 2nd/3rd-year bachelor's. Applications opened 1 Oct 2026.
// - After admission: pre-consular file on Études en France (4-7 working days),
//   an in-person meeting with Campus France UAE, then the France-Visas form and
//   the file at VFS Global in Abu Dhabi (walk-ins accepted for long-stay student
//   visas; about 3-4 weeks). Start at least 2 months before departure.
// - Eiffel Excellence scholars are exempt from the pre-consular and visa
//   processing fees (they still pay the VFS service charge).
// - UAE nationals can visit France for short stays without a Schengen visa.
// The 24-month post-study stay and the 5-year alumni Schengen visa depend on
// nationality (Indian passport holders), not on where the student lives.

const DEADLINE_IN = 'Deadlines depend on your programme route: Campus France India lists 15 January 2027 as the registration deadline for applicable DAP and Hors DAP routes, while non-connected institutions set their own calendars. Start early so we verify your exact route and cutoff.';
const DEADLINE_AE = 'Campus France UAE lists 15 January 2027 as the deadline for first-year bachelor’s at public universities (DAP) and 26 February 2027 for master’s and most other routes; some institutions outside the platform set their own calendars. Start early so we confirm your exact route and cutoff.';

export const AE = [
  // ---------- head ----------
  ['<title>Study in France from India &amp; UAE (2027) | Campus France, VLS-TS Visa &amp; Grandes Écoles — Tutee Connect</title>',
   '<title>Study in France from the UAE (2027) | Campus France UAE, VLS-TS Visa &amp; Grandes Écoles — Tutee Connect</title>'],
  ['content="Plan your 2027/2028 study in France with Tutee Connect (Chennai &amp; Dubai). Explore 1,700+ English-taught programmes, Études en France timelines, Eiffel &amp; Charpak scholarships, the 24-month post-study stay, and a free France profile review."',
   'content="Plan your 2027/2028 study in France from the UAE with Tutee Connect Dubai. Explore 1,700+ English-taught programmes, Campus France UAE and Études en France deadlines, Eiffel scholarships, post-study work options and a free France profile review."'],
  ['<meta property="og:locale" content="en_IN">', '<meta property="og:locale" content="en_AE">'],

  // ---------- structured data (kept identical to the visible text below) ----------
  // HowTo step 2 first: the general deadline swap below would otherwise take its second half
  ['and attend the short Campus France academic interview. Deadlines depend on your programme route: Campus France India lists 15 January 2027 as the registration deadline for applicable DAP and Hors DAP routes, while non-connected institutions set their own calendars. Start early so we verify your exact route and cutoff.',
   'and, once admitted, attend your in-person meeting with Campus France UAE. ' + DEADLINE_AE],
  ['"name":"How much does it cost to study in France for Indian students?"', '"name":"How much does it cost to study in France from the UAE?"'],
  [DEADLINE_IN, DEADLINE_AE],
  ['"name":"How long can Indian students stay in France after graduation?"', '"name":"How long can I stay in France after graduation?"'],
  ["Indian students who complete a master's-level degree in France can stay for 24 months on a post-study residence permit to find a job or start a business, double the standard 12 months, and can then switch to a salaried work permit or a multi-year Passeport Talent permit once they are hired in a qualifying role.",
   "Graduates of a master's-level degree in France can get a 12-month post-study residence permit to find a job or start a business, and Indian passport holders get 24 months. Once hired in a qualifying role, you can switch to a salaried work permit or a multi-year Passeport Talent permit."],
  ['"name":"What is the 5-year Schengen alumni visa for Indian graduates of French universities?"', '"name":"Do I need a visa to visit France again after I graduate?"'],
  ["Indian nationals who hold a French master's degree and studied in France for at least one semester can apply for a 5-year short-stay Schengen circulation visa, which lets them return to France and the Schengen area for visits, business trips or interviews, but it does not give the right to work there.",
   "UAE nationals can visit France for short stays without a Schengen visa. Indian passport holders with a French master's degree who studied in France for at least one semester can apply for a 5-year short-stay Schengen circulation visa for visits, business trips or interviews. Neither gives the right to work there."],
  ["Students heading to France can apply for the French government's Eiffel Excellence Scholarship, the Charpak Scholarship for Indian students, and institution-specific merit waivers, and can fund the rest with collateral or non-collateral education loans through Tutee Connect's 11 Indian banking and NBFC partners, including Credila, Avanse and ICICI Bank.",
   "Students heading to France can apply for the French government's Eiffel Excellence Scholarship and institution-specific merit waivers; Eiffel scholars in the UAE are also exempt from the Campus France and visa processing fees. For the rest, we compare education loans from international lenders and, for eligible Indian students, our Indian banking partners such as Credila, Avanse and ICICI Bank."],
  ['"name":"How to study in France from India or the UAE: admissions and student visa in 5 steps"', '"name":"How to study in France from the UAE: admissions and student visa in 5 steps"'],
  ['apply for the Eiffel, Charpak or university merit scholarships you qualify for', 'apply for the Eiffel or university merit scholarships you qualify for'],
  ['Complete the France-Visas application for the VLS-TS long-stay student visa, book your appointment at the visa centre (VFS Global in India), give your biometrics and submit your proof of funds.',
   'Complete the France-Visas application for the VLS-TS long-stay student visa and submit your file, biometrics and proof of funds at VFS Global in Abu Dhabi, where walk-ins are accepted for long-stay student visas.'],
  ['Collateral and non-collateral education loans through 11 Indian banking and NBFC partners, alongside Eiffel, Charpak and university scholarship applications.',
   'Education loan options for UAE residents, from international lenders to Indian banking partners for eligible Indian students, alongside Eiffel and university scholarship applications.'],

  // ---------- hero ----------
  ['<div><b>Chennai &amp; Dubai</b><span>Dedicated counsellors</span></div>', '<div><b>Dubai &amp; Chennai</b><span>Dedicated counsellors</span></div>'],

  // ---------- why France ----------
  ["and a 2-year post-study work pathway exclusively for Indian master's graduates.</p>", "and up to two years after your master’s to find work in France.</p>"],
  ['—with strong Indian student networks across Paris, Lyon, Lille, and Toulouse.</p>', ', with international student communities in every major city, from Paris and Lyon to Lille and Toulouse.</p>'],
  ['<div class="num" data-count="24" data-suffix=" months">24 months</div><h3>Time to find work</h3><p>Indian graduates with a master\'s degree can stay back for 2 years to look for a job or start a business.</p>',
   '<div class="num" data-count="24" data-prefix="12–" data-suffix=" months">12–24 months</div><h3>Time to find work</h3><p>After a French master’s you can stay 12 months to look for a job or start a business; Indian passport holders get 24 months.</p>'],

  // ---------- how it works (the step panel itself comes from fr-main.js) ----------
  ['<p class="lede">Deadlines depend on your programme route: Campus France India lists 15 January 2027 as the registration deadline for applicable DAP and Hors DAP routes. Click a step to see your exact roadmap.</p>',
   '<p class="lede">Campus France UAE’s 2027–28 deadlines: 15 January 2027 for first-year bachelor’s at public universities, 26 February 2027 for master’s and most other routes. Click a step to see your exact roadmap.</p>'],

  // ---------- what we do ----------
  ['<p class="lede">From our counselling offices in Chennai, India and Dubai, UAE, Tutee Connect guides you through Campus France and Études en France, your France-Visas VLS-TS student visa,',
   '<p class="lede">From our Dubai office, with our team in Chennai, Tutee Connect guides UAE residents through Campus France UAE and Études en France, your VLS-TS student visa at VFS Global Abu Dhabi,'],
  ['<span>Eiffel and Charpak applications, and loans through our partners.</span>', '<span>Eiffel and school scholarship applications, and loan options.</span>'],

  // ---------- funding ----------
  ['<p>Explore national awards such as the Eiffel Excellence Scholarship and the Charpak Scholarship for Indian students, alongside institution-specific merit waivers. We map the exact options your profile qualifies for before you apply.</p>',
   '<p>Explore national awards such as the Eiffel Excellence Scholarship, alongside institution-specific merit waivers. Eiffel scholars in the UAE also skip the Campus France and visa processing fees. We map the exact options your profile qualifies for before you apply.</p>'],
  ['<span>Eiffel Excellence</span><span>Charpak (India)</span><span>School scholarships</span>', '<span>Eiffel Excellence</span><span>School scholarships</span><span>Merit waivers</span>'],
  ['<p>Collateral and non-collateral education loans through our banking partners in India, covering your studies and living costs in France.</p><div class="pills"><span>Collateral</span><span>Non-collateral</span><span>Fast approvals</span></div>',
   '<p>Loan options for UAE residents: international student lenders, and our Indian banking partners for eligible Indian students. We compare what you qualify for.</p><div class="pills"><span>International lenders</span><span>Indian partners</span><span>Paperwork help</span></div>'],
  ['<p class="lede">Collateral and non-collateral loans from 11 trusted lenders in India. We compare offers and help with the paperwork.</p>',
   '<p class="lede">Indian and international lenders. Eligibility depends on your nationality and co-applicant, so we check which can fund you and help with the paperwork.</p>'],

  ['<p class="fc-sum">Eiffel Excellence, the Charpak Scholarship for Indian students and school merit waivers. Eiffel 2027 nominations close on 6 January 2027.</p>',
   '<p class="fc-sum">Eiffel Excellence and school merit waivers; Eiffel scholars skip the Campus France and visa processing fees. Nominations close on 6 January 2027.</p>'],
  ['<p class="fc-sum">Collateral and non-collateral loans through our 11 lending partners, for your studies and living costs.</p>',
   '<p class="fc-sum">International student lenders, and our Indian partners for eligible Indian students. We compare what you qualify for.</p>'],

  // ---------- pathway ----------
  ['It lasts 12 months and cannot be renewed. Indian graduates get 2 years.</p></li>', 'It lasts 12 months and cannot be renewed. Graduates with an Indian passport get 2 years.</p></li>'],
  ["<span><b>Exclusive for Indian Graduates:</b> Complete a French Master's (at least 1 semester in France) and qualify for a 5-year short-stay Schengen visa for future visits (non-work).</span>",
   "<span><b>Coming back later:</b> UAE nationals can visit France visa-free for short stays. With an Indian passport, a French Master's (at least 1 semester in France) qualifies you for a 5-year short-stay Schengen visa for future visits (non-work).</span>"],

  // ---------- at a glance ----------
  ['<div class="gl-tile"><b>24 mo</b><span>post-study stay (Indian master\'s)</span></div>', '<div class="gl-tile"><b>12–24 mo</b><span>post-study stay (24 with an Indian passport)</span></div>'],
  ['aria-label="Study in France Key Facts for Indian and International Students 2027"', 'aria-label="Study in France Key Facts for UAE Residents 2027"'],
  ['<td>Études en France (Campus France). ', '<td>Études en France (Campus France UAE). '],
  ['Eiffel Excellence Scholarship (2027 nominations close 6 Jan 2027), Charpak Scholarship (India), institution-specific merit waivers',
   'Eiffel Excellence Scholarship (2027 nominations close 6 Jan 2027; Eiffel scholars skip the Campus France UAE and visa processing fees), institution-specific merit waivers'],
  ['<td>VLS-TS (Long-Stay Student Visa) filed via France-Visas &amp; VFS Global after Campus France clearance</td>',
   '<td>VLS-TS (Long-Stay Student Visa): France-Visas form, then your file at VFS Global Abu Dhabi after Campus France UAE clearance (walk-ins accepted; about 3–4 weeks)</td>'],
  ['<th scope="row">Post-Study Stay (Indian Master&#x27;s)</th><td>24-month post-study stay-back pathway to work or start a business in France</td>',
   '<th scope="row">Post-Study Stay</th><td>12 months after a master&#x27;s-level degree to work or start a business in France; 24 months for Indian passport holders</td>'],
  ['<th scope="row">Indian Alumni Schengen Visa</th><td>5-year short-stay Schengen circulation visa for Indian Master&#x27;s graduates (min. 1 semester in France; non-work)</td>',
   '<th scope="row">Visiting Again Later</th><td>UAE nationals: short stays without a Schengen visa. Indian passport holders with a French Master&#x27;s (min. 1 semester in France): 5-year Schengen circulation visa (non-work)</td>'],

  // ---------- quick answers ----------
  ['<span>How much does it cost to study in France for Indian students?</span>', '<span>How much does it cost to study in France from the UAE?</span>'],
  ['<span>How long can Indian students stay in France after graduation?</span>', '<span>How long can I stay in France after graduation?</span>'],
  ['<p>Indian students who complete a master&#x27;s-level degree in France can stay for 24 months on a post-study residence permit to find a job or start a business, double the standard 12 months, and can then switch to a salaried work permit or a multi-year Passeport Talent permit once they are hired in a qualifying role.</p>',
   '<p>Graduates of a master&#x27;s-level degree in France can get a 12-month post-study residence permit to find a job or start a business, and Indian passport holders get 24 months. Once hired in a qualifying role, you can switch to a salaried work permit or a multi-year Passeport Talent permit.</p>'],
  ['<span>What is the 5-year Schengen alumni visa for Indian graduates of French universities?</span>', '<span>Do I need a visa to visit France again after I graduate?</span>'],
  ['<p>Indian nationals who hold a French master&#x27;s degree and studied in France for at least one semester can apply for a 5-year short-stay Schengen circulation visa, which lets them return to France and the Schengen area for visits, business trips or interviews, but it does not give the right to work there.</p>',
   '<p>UAE nationals can visit France for short stays without a Schengen visa. Indian passport holders with a French master&#x27;s degree who studied in France for at least one semester can apply for a 5-year short-stay Schengen circulation visa for visits, business trips or interviews. Neither gives the right to work there.</p>'],
  ['<p>Students heading to France can apply for the French government&#x27;s Eiffel Excellence Scholarship, the Charpak Scholarship for Indian students, and institution-specific merit waivers, and can fund the rest with collateral or non-collateral education loans through Tutee Connect&#x27;s 11 Indian banking and NBFC partners, including Credila, Avanse and ICICI Bank.</p>',
   '<p>Students heading to France can apply for the French government&#x27;s Eiffel Excellence Scholarship and institution-specific merit waivers; Eiffel scholars in the UAE are also exempt from the Campus France and visa processing fees. For the rest, we compare education loans from international lenders and, for eligible Indian students, our Indian banking partners such as Credila, Avanse and ICICI Bank.</p>'],

  // ---------- let's begin ----------
  ['<b id="jTitle">New Delhi to Paris</b>', '<b id="jTitle">Dubai to Paris</b>'],
  ['<input type="hidden" name="country_code" id="f-cc" value="+91">', '<input type="hidden" name="country_code" id="f-cc" value="+971">'],
  ['<input type="hidden" name="origin_city" id="f-origin" value="New Delhi">', '<input type="hidden" name="origin_city" id="f-origin" value="Dubai">'],

  // ---------- WhatsApp and contact: the Dubai number and office first ----------
  ['https://wa.me/917358364959', 'https://wa.me/971553799068'],
  ['rel="noopener">+91 73583 64959</a></span></li>', 'rel="noopener">+971 55 379 9068</a></span></li>'],
  ['<b>Available in</b><span>India &amp; UAE</span>', '<b>Available in</b><span>UAE &amp; India</span>'],
];

// Moves the second block in front of the first (used for the call lines and the offices).
export const AE_SWAPS = [
  ['<li><span class="c-ic">', '<small>Call (India)</small>', '<small>Call (UAE)</small>'],
  ['<li><span class="c-ic">', '<small>Chennai office</small>', '<small>Dubai office</small>'],
];
