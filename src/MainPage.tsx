import React, { useState } from 'react';
import { BookOpen, Users, MessageCircle, Stethoscope, Route, ClipboardCheck, HelpCircle, Settings, FileText, Shield, GraduationCap, ChevronRight, ChevronLeft, Check, Lock, Award, Sparkles, X, RotateCcw, AlertCircle, Edit3, Save } from 'lucide-react';

/*
 * =============================================
 * HOW TO ADD LOOM VIDEOS TO ANY SECTION:
 * =============================================
 * 
 * 1. Record your video on Loom
 * 2. Copy the share URL (e.g., https://www.loom.com/share/abc123xyz)
 * 3. Add a "loomUrl" property to any section object:
 *
 * EXAMPLE:
 * { 
 *   title: "Who We Are", 
 *   loomUrl: "https://www.loom.com/share/abc123xyz",  // <-- Add this line
 *   content: `Your content here...` 
 * }
 *
 * If loomUrl is present → video displays above the content
 * If loomUrl is absent → section shows content only (no placeholder)
 * =============================================
 */

const colors = {
  cream: '#efece7',
  sage: '#cbcfc0',
  gold: '#dec195',
  white: '#ffffff',
  mist: '#cdd5d8',
  charcoal: '#3a3839'
};

const module1 = {
  id: 1, title: "Welcome to Nina Ross", subtitle: "Foundation & Philosophy", icon: BookOpen, duration: "15 min",
  sections: [
    { title: "Who We Are", content: `Nina Ross operates as two interconnected practices under one roof:\n\n**Nina Ross Hair Therapy** — Atlanta's premier hair restoration practice specializing in advanced regenerative treatments for hair loss conditions, with deep expertise in textured hair and conditions like CCCA and traction alopecia.\n\n**Nina Ross Functional Medicine** — A holistic functional medicine practice addressing chronic health conditions including hormonal imbalances, weight loss resistance, autoimmune conditions, PCOS, thyroid dysfunction, diabetes, and the root causes of hair loss.\n\nBoth practices share a common philosophy: finding and fixing root causes rather than just managing symptoms.\n\n**Location:** 8735 Dunwoody Place, Atlanta, GA 30350\n\nThis is not a med spa. This is not a beauty salon. This is not quick-fix healthcare. What we do here is root-cause work. Period.` },
    { title: "Meet Dr. Nina Ross", content: `Dr. Nina Ross is a Ph.D. in Functional Medicine, Double Board-Certified Trichologist, and Board-Certified Doctor of Holistic Health who has turned personal tragedy into purpose.\n\nAfter losing both parents and several family members at a young age, she made it her life's mission to uncover the root causes of disease—especially the conditions that traditional medicine dismisses or mismanages.\n\n**Credentials:**\n• Ph.D. in Functional Medicine — Kingdom College of Natural Health\n• Board Certified Doctor of Holistic Health — ANMCB\n• Board Certified Trichologist — World Trichology Society (Double Certification)\n• Master Cosmetologist\n• National Provider Identification (NPI) — #1164884078\n• Esteemed Member — Institute of Functional Medicine\n• Esteemed Member — Academy of Anti-Aging Medicine` },
    { title: "What Makes Us Different", content: `**Root Cause Resolution:** We don't manage symptoms indefinitely—we investigate WHY problems are happening and fix the underlying causes.\n\n**Everything Is Connected:** Hair loss, weight gain, fatigue, brain fog, hormonal issues—these aren't separate problems. They're all downstream effects of imbalances in the body's systems.\n\n**"Normal" Isn't Optimal:** Lab reference ranges are based on the general population, including sick people. We look for optimal function, not just absence of disease.\n\n**Personalized Protocols:** Every person is unique. Cookie-cutter approaches don't work. We create customized treatment plans based on individual testing and presentation.\n\n**Internal Health = External Results:** You can't fix hair from the outside if the inside is broken. You can't lose weight sustainably if your hormones are fighting you. We treat the whole system.` },
    { title: "Who We Serve", content: `**Hair Therapy Clients:** Men and women experiencing hair loss or thinning, with particular expertise in conditions affecting textured hair such as CCCA, traction alopecia, and scarring alopecias. Many clients have been dismissed by conventional dermatologists or have tried products that didn't work.\n\n**Functional Medicine Clients:** Adults dealing with chronic health conditions that conventional medicine hasn't solved—hormonal imbalances, stubborn weight, autoimmune issues, thyroid dysfunction, fatigue, brain fog, and more.\n\n**Peptide-Assisted Weight Loss Clients:** Men and women who have tried everything—the diets, the supplements, the exercise programs—and still can't lose weight or keep it off.` },
    { title: "Key Terminology", content: `**CCCA** — Central Centrifugal Cicatricial Alopecia. Progressive scarring hair loss starting at the crown.\n\n**Traction Alopecia** — Hair loss caused by prolonged tension from tight hairstyles.\n\n**PRP** — Platelet-Rich Plasma. Concentrated blood platelets used for regenerative treatments.\n\n**Exosomes** — Nano-sized cellular messengers containing growth factors and regenerative signals.\n\n**BHRT** — Bioidentical Hormone Replacement Therapy.\n\n**GLP-1** — Glucagon-like peptide-1. Class of medications used for weight loss.\n\n**Tirzepatide** — Most advanced GLP-1 medication, activates both GLP-1 and GIP receptors.` },
    { title: "The Nina Ross Standard", content: `Every interaction at Nina Ross should accomplish three things:\n\n**1. Warmth** — The client feels genuinely welcomed and cared for\n\n**2. Clarity** — They know what's happening, what to expect, and aren't left guessing\n\n**3. Efficiency** — Things move smoothly without unnecessary delays or confusion\n\nCustomer service here is premium, calm, and grounded. No pressure. No gaslighting. No scare tactics. We never rush people into decisions. We guide them with clarity and confidence.\n\nAsk questions. Take ownership. Respect the standard.` }
  ],
  quiz: [
    { question: "What is the core philosophy that both Nina Ross practices share?", options: ["Managing symptoms with medication", "Finding and fixing root causes", "Providing quick-fix solutions", "Following insurance protocols"], correct: 1, explanation: "Both practices share the philosophy of finding and fixing root causes rather than just managing symptoms." },
    { question: "What does CCCA stand for?", options: ["Central Cranial Cosmetic Alopecia", "Chronic Centrifugal Care Approach", "Central Centrifugal Cicatricial Alopecia", "Clinical Crown Care Assessment"], correct: 2, explanation: "CCCA stands for Central Centrifugal Cicatricial Alopecia, a progressive scarring hair loss starting at the crown." },
    { question: "What are the three things every interaction should accomplish?", options: ["Speed, Sales, Success", "Warmth, Clarity, Efficiency", "Diagnosis, Treatment, Payment", "Greeting, Booking, Follow-up"], correct: 1, explanation: "Every interaction should accomplish Warmth, Clarity, and Efficiency." },
    { question: "Dr. Nina Ross holds how many board certifications in trichology?", options: ["One", "Two (Double Certification)", "Three", "Four"], correct: 1, explanation: "Dr. Nina Ross is a Double Board-Certified Trichologist." },
    { question: "What type of practice is Nina Ross NOT?", options: ["A functional medicine practice", "A hair therapy clinic", "A med spa or beauty salon", "A root-cause focused practice"], correct: 2, explanation: "Nina Ross is explicitly NOT a med spa or beauty salon—it's a root-cause focused healthcare practice." }
  ]
};

const module2 = {
  id: 2, title: "Your Team", subtitle: "Structure & Collaboration", icon: Users, duration: "12 min",
  sections: [
    { title: "Team Structure Overview", content: `**Dr. Nina Ross** — Founder, Lead Physician\n• Oversees all patient care\n• Designs treatment protocols\n• Conducts evaluations and key consultations\n• Reviews all lab results\n• Makes medication decisions\n\n**COO** — Chief Operating Officer\n• Handles billing issues when escalated\n• Oversees operations and team management\n• Reports directly from Operations Manager\n\n**Operations Manager** — Front Desk Command Central\n• First face clients see\n• Controls the calendar and scheduling\n• Processes payments (Clover)\n• Manages inventory (Bubble)\n• Communication hub for the team` },
    { title: "Clinical & Support Roles", content: `**Client Experience Manager (CEM)**\n• NOT a desk role—constantly in motion\n• Greets first-time clients in treatment rooms\n• Conducts satisfaction check-ins\n• Handles Healthie messaging (24-hour response)\n• Resolves issues before they reach Dr. Nina\n• Records all interactions via Fireflies.ai\n\n**IV Technician**\n• Administers IV infusions\n• PRP therapy (phlebotomy required)\n• Microneedling, Red Light, Low Laser Therapy\n• Weight loss peptide injections\n• 3D body scans for weight loss clients\n\n**Treatment Technician**\n• Same treatments as IV Tech (except IV infusions)\n• Hair therapy treatments\n• Vitamin injections\n• Weight loss appointments\n\n**Shipping Clerk**\n• Processes orders through Shopify\n• Coordinates with CEM on shipments` },
    { title: "Collaboration Principles", content: `**Team-First Atmosphere**\nEven though you have specific clients on your calendar, we all look out for each other. If another tech is tied up and their next client can be seated, you are required to step in and assist that client. No "that's not my client" mentality.\n\n**Communication Flow**\n• Slack is our primary internal communication tool\n• Monitor for client check-ins, missed calls, and escalations\n• Respond to every Slack notification—none go unacknowledged\n\n**Escalation Chain**\n1. Try to resolve issues yourself first\n2. Escalate to Client Experience Manager for client concerns\n3. Escalate to COO for billing issues\n4. Dr. Nina ONLY when clinical expertise is required AND client requests` }
  ],
  quiz: [
    { question: "Who is the 'communication hub' of the office?", options: ["Dr. Nina", "Client Experience Manager", "Operations Manager", "IV Technician"], correct: 2, explanation: "The Operations Manager is the communication hub—everything flows through the front desk." },
    { question: "What is the CEM's role described as?", options: ["A desk role focused on paperwork", "NOT a desk role—constantly in motion", "A clinical treatment position", "A scheduling coordinator"], correct: 1, explanation: "The CEM role is explicitly NOT a desk role—they should be constantly in motion throughout the office." },
    { question: "Who handles billing issues when escalated?", options: ["Dr. Nina", "Operations Manager", "COO", "Client Experience Manager"], correct: 2, explanation: "Billing issues are escalated to the COO for resolution." },
    { question: "What recording tool does the CEM use for all client interactions?", options: ["Healthie", "Acuity", "Fireflies.ai", "Slack"], correct: 2, explanation: "The CEM must record all client interactions via Fireflies.ai (Otter)." },
    { question: "What is the correct attitude about helping clients not on your calendar?", options: ["That's not my client, not my responsibility", "Help if you're available—team-first atmosphere", "Only help if directly asked by management", "Refer them to Operations Manager"], correct: 1, explanation: "We maintain a team-first atmosphere—if a client needs help and you're available, you help." }
  ]
};

const module3 = {
  id: 3, title: "How We Communicate", subtitle: "Standards & De-escalation", icon: MessageCircle, duration: "18 min",
  sections: [
    { title: "Communication Philosophy", content: `Customer service here is premium, calm, and grounded.\n\n**Core Principles:**\n• Validate first—acknowledge their frustration or concern before explaining anything\n• Never diagnose on calls—medical advice comes from Dr. Nina\n• We're guides, not salespeople—help them find the right solution\n• Education is empowerment—the more they understand, the better decisions they make\n• Always steer toward an evaluation—personalized answers come from personalized assessment\n\n**The "We" Language**\nTake ownership—use "we" when speaking about the company's decisions, not "they" or "the office"\n✅ "We should have communicated that better"\n❌ "They didn't tell you that"` },
    { title: "Phone Standards", content: `**Prospective Client Calls**\nWhen potential clients call, it's your job to thoroughly explain how wonderful our evaluation process is. Be enthusiastic and knowledgeable—you are selling them on the first step of their journey.\n\n**One Call Resolution (CRITICAL)**\nWe ALWAYS strive for one call resolution:\n• No "I'll have someone call you back"\n• No "Let me leave a message for Dr. Nina"\n• Solve the issue then and there every time it's possible\n\n**The 60-Second Hold Rule**\nIf you need to put a client on hold:\n• Let them know why and give an estimated time\n• Check back in every 60 seconds to reassure them\n• Never leave someone on hold wondering if they've been forgotten\n\n**Phone Booking Mandate**\nNever send a potential client away to "book online later." Book them. Take their payment. Get them on the calendar while on the phone.` },
    { title: "Written Communication (Healthie)", content: `**The 24-Hour Rule**\nRegardless of outcome or complexity, every Healthie message receives a reply within 24 business hours. No exceptions.\n\n**Response Approach:**\n• Lead with empathy, close with clarity\n• De-escalate immediately—never let a frustrated client stay frustrated\n• Every client should leave every interaction with a smile\n• Document and notate EACH interaction in the client's record\n\n**Goal:** Resolve issues without the client needing to speak with Dr. Nina. Your job is to handle concerns before they escalate.` },
    { title: "The 'Never Say No' Philosophy", content: `**This is a customer nurturing role.** Going above and beyond to make someone's day better is baked into the bread of this position.\n\nWe never say no. We never let a client leave a call feeling unsatisfied. We solve problems, we reassure, we make people feel taken care of.\n\n**Evaluations are the lifeblood of our entire operation.** Every evaluation is the start of someone's transformation—treat it with that level of importance.\n\n**What This Means:**\n• Find solutions, not excuses\n• If something seems impossible, find who CAN make it happen\n• Make the client feel heard and valued regardless of outcome` },
    { title: "De-escalation Techniques", content: `**Empathy First & Taking Ownership**\nIf a client raises ANY concern about our service or their progress, your immediate response is empathy and apology:\n\n• Lead with: "I'm so sorry you're experiencing this" or "I completely understand your frustration"\n• Do NOT get defensive, make excuses, or minimize their concern\n• Always assure the client that Dr. Nina and the Clinical Management team have their best interests at heart\n\n**Objection Handling Examples:**\n\n"I need to think about it."\n→ "Totally understand. What specifically would you want to think through? Maybe I can help clarify right now."\n\n"It's too expensive."\n→ "I hear you. Let me ask—how much have you already spent trying to figure this out? Most people find they save money by addressing the root cause."\n\n"How do I know this will work?"\n→ "Great question. Dr. Ross has helped thousands of patients with situations just like yours. The evaluation gives you a chance to meet with her directly."` },
    { title: "What NOT to Say", content: `**Never Say These Things:**\n\n❌ "That's not my department"\n❌ "I don't know" (without offering to find out)\n❌ "They didn't tell you that" (use "we" language)\n❌ "That's a Dr. Nina question" or "I'm new here"\n❌ "Let me have someone call you back"\n❌ "You'll need to book online"\n\n**Instead, Say:**\n\n✅ "Let me find out for you right now"\n✅ "That's a great question—let me get you the exact answer"\n✅ "We should have communicated that better"\n✅ "I can help you with that"\n✅ "Let me book that for you while we're on the phone"` }
  ],
  quiz: [
    { question: "What is the 'One Call Resolution' standard?", options: ["Return calls within one hour", "Solve issues on the spot—no callbacks", "Transfer to Dr. Nina immediately", "Schedule a follow-up call"], correct: 1, explanation: "One Call Resolution means solving issues then and there—no 'I'll have someone call you back.'" },
    { question: "How often should you check back with a client on hold?", options: ["Every 30 seconds", "Every 60 seconds", "Every 2 minutes", "Only when you have an answer"], correct: 1, explanation: "Check back every 60 seconds to reassure clients you're still working on their issue." },
    { question: "What is the response time requirement for Healthie messages?", options: ["Same day", "Within 24 business hours", "Within 48 hours", "Within one week"], correct: 1, explanation: "Every Healthie message must receive a reply within 24 business hours—no exceptions." },
    { question: "When a client says 'I need to think about it,' what's the best response?", options: ["Say 'Okay, call us when you're ready'", "Ask what specifically they want to think through", "Transfer them to Dr. Nina", "Send them information to review"], correct: 1, explanation: "Ask what specifically they want to think through—you may be able to clarify and help them decide." },
    { question: "What language should you use when discussing company decisions?", options: ["'They' or 'the office' decided", "'I personally think'", "'We' language—take ownership", "'Dr. Nina said'"], correct: 2, explanation: "Use 'we' language to take ownership. Say 'We should have communicated that better' not 'They didn't tell you.'" }
  ]
};

export { colors, module1, module2, module3 };

const module4 = {
  id: 4, title: "Services & Treatments", subtitle: "What We Offer", icon: Stethoscope, duration: "25 min",
  sections: [
    { title: "Hair Therapy Services Overview", content: `Nina Ross Hair Therapy is a specialized hair restoration practice using advanced regenerative medicine and functional medicine principles.\n\n**Conditions We Treat:**\n\n**CCCA (Central Centrifugal Cicatricial Alopecia)**\n• Progressive scarring alopecia starting at the crown\n• Common in women with textured hair\n• Early intervention is critical—scarred follicles cannot regrow\n\n**Traction Alopecia**\n• Hair loss from prolonged tension (tight braids, weaves, extensions)\n• Affects hairline and temples\n• Reversible if caught early before permanent scarring\n\n**Other Conditions:**\n• Androgenetic Alopecia (hereditary pattern loss)\n• Telogen Effluvium (stress-related shedding)\n• Alopecia Areata (autoimmune patchy loss)\n• Chemical Damage\n• Postpartum Hair Loss\n• General Thinning` },
    { title: "The Restorative Therapy Protocol", content: `Our comprehensive, signature approach to hair restoration attacks hair loss from every angle.\n\n**The Protocol Includes:**\n\n1. **Comprehensive Evaluation & Testing**\n• Detailed scalp and hair examination\n• Health history review\n• Lab work (hormones, nutrients, inflammation, thyroid)\n• Root cause analysis\n\n2. **Customized Treatment Plan**\n• PRP therapy sessions\n• Exosome treatments\n• Growth factor applications\n• Microneedling or RF microneedling\n• Red light therapy\n• At-home care protocols\n• Supplement recommendations\n\n3. **Staged Treatment Approach**\n• Phase 1 (Months 1-3): Intensive follicle stimulation\n• Phase 2 (Months 4-6): Growth activation and strengthening\n• Phase 3 (Months 6-12): Optimization and maintenance\n\n**Program Duration:** Typically 5-12 months\n**Session Frequency:** Every 4-6 weeks during active treatment` },
    { title: "Treatment Modalities Explained", content: `**PRP (Platelet-Rich Plasma) Therapy**\nUses patient's own blood platelets to stimulate hair follicles. Blood is drawn, spun to concentrate platelets, then injected into the scalp.\n\n**Exosome Therapy**\nAdvanced treatment using cellular messengers (nano-sized vesicles) to signal follicles to regenerate. More potent than PRP alone.\n\n**Growth Factor Therapy**\nConcentrated growth factors applied to activate dormant follicles and extend the anagen (growth) phase.\n\n**Microneedling**\nControlled micro-injury to stimulate healing response and enhance product absorption by 400-500%.\n\n**RF (Radiofrequency) Microneedling**\nCombines microneedling with RF energy for deeper tissue stimulation, reaching follicle stem cells.\n\n**Red Light Therapy (Low-Level Laser)**\nSpecific wavelengths increase circulation, reduce inflammation, and energize follicles at cellular level.` },
    { title: "Functional Medicine Services", content: `**What We Address:**\n\n**Hormonal Imbalances**\n• Perimenopause/menopause symptoms\n• PCOS, estrogen dominance, low progesterone\n• Low testosterone (men and women)\n• Thyroid dysfunction, adrenal fatigue\n\n**Thyroid Dysfunction**\nWe run COMPREHENSIVE panels (not just TSH):\n• TSH, Free T3, Free T4\n• Reverse T3\n• Thyroid antibodies (TPO, TG)\n\n**Weight Loss Resistance**\nRoot causes we investigate:\n• Insulin resistance, thyroid dysfunction\n• Cortisol dysregulation\n• Leptin resistance, gut microbiome imbalance\n• Chronic inflammation, toxin accumulation\n\n**Autoimmune Conditions**\nHashimoto's, rheumatoid arthritis, lupus, MS, IBD, psoriasis, chronic fatigue, fibromyalgia\n\n**Chronic Fatigue & Brain Fog**\nInvestigating thyroid, adrenal, mitochondrial dysfunction, nutrient deficiencies, chronic infections, toxic burden` },
    { title: "BHRT, Peptides & IV Therapy", content: `**Bioidentical Hormone Replacement Therapy (BHRT)**\nHormones molecularly identical to what the body produces—not synthetic.\n• Estrogen, Progesterone, Testosterone\n• DHEA, Pregnenolone\n• Delivery: creams, troches, capsules, injections\n\n**Peptide Therapy**\nShort amino acid chains signaling specific body functions:\n• Semaglutide/Tirzepatide — GLP-1 weight loss\n• PT-141 — Libido enhancement\n• NAD+ — Cellular energy and anti-aging\n• Sermorelin — Growth hormone support\n• BPC-157 — Tissue healing and gut repair\n\n**IV Nutrient Therapy**\nDirect bloodstream delivery for maximum absorption:\n• Myers' Cocktail — Energy, immunity, wellness\n• NAD+ — Anti-aging, brain function\n• Glutathione — Detoxification, skin health\n• Immune Boost — Cold/flu support\n• Athletic Performance — Recovery, hydration\n\n**Injectable Push Therapies:**\nB12, Lipotropic (fat-burning), Vitamin D, Biotin, Tri-Immune boost, Glutathione` },
    { title: "Peptide-Assisted Weight Loss Program", content: `**Why We Use Tirzepatide**\nThe most advanced GLP-1 option available:\n• Activates BOTH GLP-1 and GIP receptors (others only activate one)\n• Clinical studies show 22.5% average body weight loss (vs. 12-15% with Semaglutide alone)\n• Better appetite regulation, reduced cravings\n\n**This Is NOT Just Getting a Shot**\nOur comprehensive program includes:\n• Advanced lab testing to identify metabolic blockers\n• Hormone optimization\n• Additional peptide therapy for enhanced results\n• IV nutrient support\n• Red light therapy for metabolism\n• Gut health restoration\n• Nutritional coaching\n• 3D body scan progress tracking\n\n**Program Investment:** $500-1000 monthly, 4-12 month commitment\n**Getting Started:** $99 Starter Session (3D body scan + assessment)` },
    { title: "Insurance & Payment", content: `**We Do NOT Take Insurance**\nThis is a STRENGTH, not a weakness:\n\n• Insurance limits care—they decide what's "allowed"\n• We get freedom to use multiple treatment methods\n• Our labs are far more advanced than insurance typically covers\n• We spend 60-90 minutes per patient (not 7-minute rush jobs)\n\n**How to Explain to Clients:**\n"Since we attack [condition] from a holistic approach, you'll need the freedom to access multiple treatment methods—we do that outside of insurance companies since they sometimes try to control what treatments you're allowed to choose."\n\n**Payment Options:**\n• HSA/FSA often can be used\n• Financing available (Cherry, Affirm, CareCredit)\n• Payment plans available\n\n**Evaluation Pricing:**\n• Hair Therapy Evaluation: $99\n• Functional Medicine Evaluation: $149\n• Weight Loss Starter Session: $99` }
  ],
  quiz: [
    { question: "Why is early intervention critical for CCCA?", options: ["It's more affordable early on", "Scarred follicles cannot regrow hair", "Insurance covers early treatment", "Dr. Nina prefers early cases"], correct: 1, explanation: "CCCA causes permanent follicle destruction through scarring. Once scarred, follicles cannot regrow hair." },
    { question: "What makes Tirzepatide superior to Semaglutide for weight loss?", options: ["It's cheaper", "It activates BOTH GLP-1 and GIP receptors", "It requires fewer injections", "It has no side effects"], correct: 1, explanation: "Tirzepatide activates both GLP-1 and GIP receptors, resulting in approximately 22.5% body weight loss vs. 12-15% with Semaglutide." },
    { question: "How much can microneedling enhance product absorption?", options: ["50-100%", "100-200%", "200-300%", "400-500%"], correct: 3, explanation: "Microneedling enhances absorption of growth factors and topicals by 400-500%." },
    { question: "Why doesn't Nina Ross take insurance?", options: ["They don't qualify for insurance billing", "Insurance limits care and treatment options", "It's too much paperwork", "Dr. Nina doesn't believe in insurance"], correct: 1, explanation: "Insurance limits care by controlling what treatments are 'allowed.' Cash-pay gives freedom to provide comprehensive, personalized care." },
    { question: "What is the typical duration of the Hair Therapy Restorative Program?", options: ["1-2 months", "3-4 months", "5-12 months", "2+ years"], correct: 2, explanation: "The program typically runs 5-12 months depending on condition and response to treatment." }
  ]
};

const module5 = {
  id: 5, title: "The Client Journey", subtitle: "From Inquiry to Graduation", icon: Route, duration: "20 min",
  sections: [
    { title: "Hair Therapy Journey Overview", content: `**Step 1: Discovery**\nClient discovers Nina Ross through website, social media, or referral.\n\n**Step 2: Evaluation Booking ($99)**\n• Client books Hair Therapy Evaluation\n• Completes intake form with hair loss questions\n• Uploads photos of current condition\n• Payment collected at booking\n\n**For Phone Bookings (CRITICAL):**\n• Request email address during the call\n• Send booking link via email WHILE ON THE PHONE\n• Confirm they received it\n• Stay on until they complete booking\n• This ensures intake is collected and payment processed\n\n**Step 3: Evaluation Appointment (30-45 min)**\n• Dr. Ross reviews intake and photos\n• Comprehensive scalp/hair examination\n• Health history discussion\n• Condition diagnosis and explanation\n• Treatment options presented\n• Investment and timeline discussed\n\n**Availability:** Monday-Thursday, 10:00 AM - 5:00 PM` },
    { title: "Enrollment & Onboarding", content: `**If Client Enrolls:**\n\n1. **Process Payment** — Take payment immediately\n\n2. **Update Status** — Change from "Evaluation Client" to "Hair Therapy Client" in Healthie\n\n3. **Send Onboarding Package (via Healthie):**\n• Welcome video from Dr. Ross\n• Required documents (waivers, payment agreements)\n• Anti-Inflammatory Guide eBook\n• Lab requisition form\n\n4. **Schedule Treatments (in Acuity):**\n• Schedule 8-treatment package\n• Space appointments 6 weeks apart\n• Add note to each: "Visit 1 of 8", "Visit 2 of 8", etc.\n\n5. **Provide Supplements:**\n• Give client 90-day supply of personalized supplements\n\n**If Client Doesn't Enroll:**\n• Added to follow-up email sequence\n• Receives additional information and encouragement\n• Offered opportunity to schedule when ready` },
    { title: "Active Treatment Phase", content: `**Treatment Schedule:**\n• Sessions every 4-6 weeks\n• Each session 45-90 minutes depending on treatments\n• Progress photos taken at EVERY visit\n• Protocol adjustments made as needed\n\n**Milestone Check-Ins:**\n• Success Coach meeting at FIRST appointment\n• Mid-program check-in\n• End-of-program assessment (around treatment 10)\n\n**Expected Timeline for Results:**\n\n**Weeks 1-4:**\n• Scalp feels healthier\n• Reduced shedding may be noticed\n• Improved scalp texture\n\n**Months 2-3:**\n• New hair growth beginning (fine vellus hairs)\n• Existing hair appears stronger\n• Noticeable reduction in active shedding\n\n**Months 4-6:**\n• Visible new growth\n• Increased hair density\n• Thicker, stronger hair overall\n\n**Months 6-12:**\n• Continued growth and thickening\n• Optimization of results\n• Transition to maintenance phase` },
    { title: "Graduation & Maintenance", content: `**Graduation Criteria:**\nA client graduates when BOTH conditions are met:\n1. They have exhausted appointments included in their program\n2. They have achieved satisfactory progress\n\n**Graduation Process:**\n• This is a CELEBRATION—treat it as such!\n• Present client with graduation kit\n• Review their transformation journey\n• Take final progress photos\n\n**If Client Expresses Concern:**\nIf they're worried about maintaining progress, introduce ongoing functional health programs as an option. This is a SOFT SELL, not a hard close—ensure they know support is available.\n\n**Maintenance Planning:**\n• Customized at-home maintenance routine created\n• Maintenance visit schedule established (typically every 3-6 months)\n• Ongoing supplement recommendations\n• Lifestyle guidance for sustained results` },
    { title: "Functional Medicine & Weight Loss Journeys", content: `**Functional Medicine Journey:**\n\n1. **Evaluation ($149)** — 60-90 minutes\n• Comprehensive health history review\n• Current symptoms and concerns\n• Previous treatments that haven't worked\n• Initial assessment and likely root causes\n\n2. **Lab Testing**\n• Comprehensive labs ordered (more extensive than standard)\n• Patient completes at Quest or LabCorp\n• Results reviewed by Dr. Ross\n\n3. **Treatment Plan Presentation**\n• Lab results explained in detail\n• Root causes identified\n• Personalized protocol created\n• Timeline and investment presented\n\n---\n\n**Weight Loss Journey:**\n\n1. **15-Minute Consultation Call** — Qualify, answer questions, schedule Starter Session\n\n2. **$99 Starter Session**\n• 3D body scan (wear tight-fitting clothes like gym clothes)\n• Measurements and baseline data\n• Program explanation and assessment\n• Enrollment if appropriate\n\n3. **Active Program**\n• Regular check-ins and monitoring\n• Medication management\n• Progress tracking with 3D scans at EVERY appointment` }
  ],
  quiz: [
    { question: "What should you do when booking a client over the phone?", options: ["Tell them to book online later", "Send the link and hang up", "Send the link and stay on until they complete booking", "Schedule a callback to take payment"], correct: 2, explanation: "Send the booking link while on the phone, confirm they received it, and stay on until they complete the booking and payment." },
    { question: "How far apart should Hair Therapy treatment appointments be scheduled?", options: ["2 weeks", "4 weeks", "6 weeks", "8 weeks"], correct: 2, explanation: "Treatments should be scheduled 6 weeks apart for optimal results." },
    { question: "What are the TWO conditions required for client graduation?", options: ["Paid in full AND happy with results", "Completed appointments AND satisfactory progress", "6 months passed AND visible growth", "Dr. Nina approval AND client request"], correct: 1, explanation: "Graduation requires both: (1) exhausted program appointments AND (2) achieved satisfactory progress." },
    { question: "When do clients typically see visible new growth?", options: ["Weeks 1-4", "Months 2-3", "Months 4-6", "After 12 months"], correct: 2, explanation: "Visible new growth and increased density typically become noticeable in months 4-6." },
    { question: "What scan is required at EVERY weight loss appointment?", options: ["MRI scan", "Blood test", "3D body scan", "Scalp analysis"], correct: 2, explanation: "A 3D body scan must be conducted at every weight loss appointment to track progress." }
  ]
};

const module6 = {
  id: 6, title: "The Evaluation", subtitle: "Our Most Critical Touchpoint", icon: ClipboardCheck, duration: "15 min",
  sections: [
    { title: "Why Evaluations Matter", content: `**"Evaluations are the lifeblood of our entire operation."**\n\nEvery evaluation is the start of someone's transformation—treat it with that level of importance.\n\nThe evaluation is where:\n• We build trust with potential clients\n• Dr. Nina assesses the specific condition\n• Personalized recommendations are made\n• The client decides to begin their journey\n\n**Never send a potential client away to "book online later."**\n\nBook them. Take their payment. Get them on the calendar.\n\n**Pricing:**\n• Hair Therapy Evaluation: $99\n• Functional Medicine Evaluation: $149\n• Weight Loss Starter Session: $99\n\n**Availability:** Monday-Thursday, 10:00 AM - 5:00 PM` },
    { title: "Explaining Evaluations to Prospects", content: `**What Happens During the Evaluation:**\n\n"During your evaluation, Dr. Ross will personally assess your condition in detail. She'll review your health history, examine your [scalp/labs/body composition], and discuss what's actually causing your [hair loss/symptoms/weight resistance].\n\nThen she'll explain exactly what's happening, what treatment options are available, and what kind of results you can realistically expect. You'll leave with a clear understanding and a personalized recommendation.\n\nIt's a [30-45/60-90] minute consultation—not a quick appointment. Dr. Ross takes her time to really understand your situation."\n\n**Key Points to Emphasize:**\n• Personalized—not cookie-cutter\n• Dr. Ross personally conducts it\n• They'll leave with a clear plan\n• No pressure to decide immediately\n• This is the first step to real answers` },
    { title: "The Phone Booking Mandate", content: `**CRITICAL: Never Let a Prospect Hang Up Without Booking**\n\nWhen someone calls interested in an evaluation:\n\n**Step 1:** Build rapport and answer their questions\n\n**Step 2:** Ask for their email address\n"Let me send you the booking link right now while we're on the phone."\n\n**Step 3:** Send the Acuity link via email\n\n**Step 4:** Confirm receipt\n"Did you get that email? Great, go ahead and open it."\n\n**Step 5:** Stay on the phone while they complete booking\n"I'll stay on the line while you fill that out—let me know if you have any questions."\n\n**Step 6:** Confirm payment processed\n"Perfect, you're all set! You'll get a confirmation email with everything you need to do before your appointment."\n\n**Why This Matters:**\nIf you let them hang up to "book later," the conversion rate drops dramatically. Strike while they're engaged and ready.` }
  ],
  quiz: [
    { question: "What is described as 'the lifeblood of our entire operation'?", options: ["Treatment sessions", "Evaluations", "Follow-up appointments", "Product sales"], correct: 1, explanation: "Evaluations are the lifeblood of the operation—they're the start of every client's transformation." },
    { question: "What should you NEVER do when a prospect calls about booking?", options: ["Answer their questions", "Send a booking link", "Let them hang up to book later", "Take their email address"], correct: 2, explanation: "Never let a prospect hang up to 'book online later'—book them and take payment while on the phone." },
    { question: "What is the cost of a Hair Therapy Evaluation?", options: ["$49", "$99", "$149", "$199"], correct: 1, explanation: "Hair Therapy Evaluations are $99. Functional Medicine Evaluations are $149." }
  ]
};

const module7 = {
  id: 7, title: "FAQ Mastery", subtitle: "Answering with Confidence", icon: HelpCircle, duration: "20 min",
  sections: [
    { title: "The Confidence Principle", content: `**You Must Know Your Craft**\n\nYou are expected to have thorough knowledge of every treatment and service: what it does, how it works, why it's effective, and how it fits into our overall process.\n\nClients will ask questions. They will test you. They deserve clear, confident, eloquent answers.\n\n**Your ability to explain our treatments instills confidence that our process works—this directly impacts whether clients trust us and stay committed to their journey.**\n\n**What This Means:**\n• Study the treatments, understand the science\n• Know expected timelines and outcomes\n• If unclear on anything, ask Clinical Management BEFORE you're in front of a client\n• Never say "I don't know" without offering to find out\n• Never say "That's a Dr. Nina question"\n\n**You Represent the Company**\nWhen you are with a client, YOU are Nina Ross Functional Medicine. Take this role seriously.` },
    { title: "Hair Therapy FAQs", content: `**"How long until I see results?"**\n"Most patients begin seeing new growth around 2-3 months, with significant improvement by 4-6 months. Hair growth is gradual and requires patience. During your evaluation, Dr. Ross will give you a realistic timeline based on your specific condition."\n\n**"Is the treatment painful?"**\n"Most treatments involve minimal discomfort. We apply topical numbing when needed. Patients typically describe a mild tingling or pressure sensation—nothing most people can't handle."\n\n**"How many treatments will I need?"**\n"That depends on your condition and severity. Most protocols involve 3-6 initial treatments spaced 4-6 weeks apart, followed by maintenance. Dr. Ross will outline your customized plan during your evaluation."\n\n**"Can CCCA be cured?"**\n"CCCA can't be 'cured' in the traditional sense, but it absolutely can be stopped and managed. Early intervention can prevent further scarring and promote regrowth in areas without complete follicle loss. The sooner we see you, the more hair we can save."\n\n**"Will my traction alopecia grow back?"**\n"If caught early before permanent scarring, yes. Traction alopecia is reversible in early stages with treatment and removing tension on the hair. An evaluation will help us determine the extent of your condition."` },
    { title: "Functional Medicine FAQs", content: `**"What's the difference between functional medicine and regular medicine?"**\n"Conventional medicine focuses on diagnosing diseases and managing symptoms—often with medications. Functional medicine asks 'WHY is this happening?' and works to fix the root cause. We're not against medications when needed, but we want to actually solve the problem, not just manage it forever."\n\n**"Do you take insurance?"**\n"We're a cash-pay practice, which actually works in your favor. It allows us to spend the time needed with each patient and offer treatments insurance doesn't cover. The labs we run are far more comprehensive than what insurance typically approves. Many patients use HSA/FSA funds."\n\n**"What conditions do you treat?"**\n"We specialize in hormonal imbalances, thyroid issues, stubborn weight loss, autoimmune conditions, chronic fatigue, gut health, and pretty much any chronic condition where you haven't gotten answers from conventional medicine."\n\n**"How is this different from seeing my regular doctor?"**\n"Most doctors have 7-10 minutes per patient and rely on basic lab panels with wide reference ranges. We spend 60-90 minutes understanding your full picture, run comprehensive testing, and create personalized protocols. We look for optimal function, not just 'absence of disease.'"` },
    { title: "Weight Loss FAQs", content: `**"How much does the program cost?"**\n"Is there a specific monthly amount you're trying to stay under? Our program typically requires a 4-12 month commitment, with successful clients investing between $500-1000 monthly depending on their needs. We start with a $99 Starter Session to identify your unique needs."\n\n**"Do you take insurance?"**\n"Since we attack weight loss from a holistic approach, you'll need the freedom to access multiple treatment methods—we do that outside of insurance companies since they sometimes try to control what treatments you're allowed to choose. Even the labs we run are way more advanced than typical insurance covers. We do have great financing options though."\n\n**"Can you tell me more about the program?"**\n"Absolutely! Our peptide-assisted weight loss program was created by Dr. Nina Ross to address weight loss from a full-body approach. We use GLP-1 medications as a foundation, but then Dr. Nina built an entire program around it incorporating holistic health, nutrition, hormone balancing, and ongoing support. Would you benefit from a program like that?"\n\n**"Why Tirzepatide instead of Semaglutide/Ozempic?"**\n"Tirzepatide activates two weight loss pathways instead of just one. Clinical studies show nearly double the weight loss compared to Semaglutide—an average of 22.5% body weight loss. It's the most advanced option available."` },
    { title: "Handling Objections", content: `**"I need to think about it."**\n"Totally understand. What specifically would you want to think through? Maybe I can help clarify right now."\n\n**"It's too expensive."**\n"I hear you. Let me ask—how much have you already spent trying to figure this out? Between supplements, doctor visits, and treatments that didn't work? Most people find they actually save money by addressing the root cause rather than trying endless solutions."\n\n**"I want to check with my doctor first."**\n"Of course. Just know that most conventional doctors aren't trained in functional medicine, regenerative treatments, or the kind of comprehensive testing we do. But Dr. Nina can absolutely work alongside your doctor if that's helpful."\n\n**"How do I know this will work?"**\n"Great question. Dr. Ross has helped thousands of patients with situations just like yours. The evaluation gives you a chance to meet with her directly and see if this approach makes sense for your specific case. There's no pressure beyond that first step."\n\n**Remember:** We're guides, not salespeople. Help them find the right solution. If we're the right fit, they'll know. No pressure tactics.` }
  ],
  quiz: [
    { question: "When a client asks a question you don't know the answer to, what should you say?", options: ["'That's a Dr. Nina question'", "'I'm new here'", "'I don't know'", "'That's a great question—let me get you the exact answer'"], correct: 3, explanation: "Never deflect responsibility. Say you'll find out and follow up." },
    { question: "How should you respond to 'It's too expensive'?", options: ["Offer a discount immediately", "Ask how much they've already spent on solutions that didn't work", "Tell them to call back when they have money", "Agree that it is expensive"], correct: 1, explanation: "Help them see the value by asking about previous spending on ineffective solutions." },
    { question: "What's the average body weight loss with Tirzepatide according to clinical studies?", options: ["10%", "15%", "22.5%", "30%"], correct: 2, explanation: "Clinical studies show an average of 22.5% body weight loss with Tirzepatide." }
  ]
};

export { module4, module5, module6, module7 };

const module8 = {
  id: 8, title: "Tools & Systems", subtitle: "Platforms We Use", icon: Settings, duration: "18 min",
  sections: [
    { title: "Healthie - Client Records", content: `**What It Is:** Our Electronic Health Record (EHR) and client communication platform.\n\n**Primary Uses:**\n• Client records and intake verification\n• Lab status tracking\n• Progress photos storage\n• Client messaging (THE primary communication channel)\n• Document storage (waivers, agreements)\n• Sending onboarding packages\n\n**The 24-Hour Rule:**\nEvery Healthie message receives a reply within 24 business hours. No exceptions.\n\n**Client Status Labels:**\n• "Evaluation Client" — Before enrollment\n• "Hair Therapy Client" — After enrollment\n• "Functional Medicine Client"\n• "Weight Loss Client"\n\n**Documentation Standard:**\n• Document ALL treatments same-day\n• Record client responses to treatments\n• Note any adverse reactions or concerns\n• Log all client communications\n• Never let charting pile up` },
    { title: "Acuity - Scheduling", content: `**What It Is:** Our appointment scheduling system.\n\n**Who Owns It:** Operations Manager has complete calendar control.\n\n**Critical Rules:**\n\n**8 Client Maximum per Tech per Day**\nStrict limit—do not exceed under any circumstances. Balance load across techs.\n\n**Booking Discretion:**\nDo NOT offer clients choice of technician or specific time unless they explicitly request it. You assign based on:\n• Ensuring top-notch service\n• Maintaining smooth office flow\n• Balancing technician workloads\n\n**Appointment Labels:**\nAdd labels to flag important info for the team:\n• "No Labs"\n• "Take Payment"\n• "First Visit"\n• "Visit 3 of 8"\n\n**Weekly New Client Prep:**\nEvery week, pull all clients with initial appointments in next 7 days:\n• Check Healthie for completed intake\n• Verify labs completed\n• Contact if incomplete` },
    { title: "Slack - Team Communication", content: `**What It Is:** Our real-time internal communication platform.\n\n**Critical Channels to Monitor:**\n\n**Client Check-Ins:**\nWhen client checks in on front tablet, automated Slack notification goes to team.\n• If room available: React with 👍, then get client immediately\n• If no room: Reply with wait time ("10 minutes for room for Khadijah")\n\n**Missed Calls:**\nMonitor for missed call announcements—follow up promptly.\n\n**Text Messages:**\nOur AI helper handles first-pass responses. When human needed, it's pushed to Slack. You are responsible for picking these up.\n\n**Escalations:**\nClient issues go to CEM via Slack immediately—not end of day.\n\n**First-Time Client Alerts:**\nTechs alert Operations Manager via Slack when first-time client is seated.\n\n**Golden Rule:**\nDo NOT leave Slack messages unacknowledged—every notification needs a response.` },
    { title: "Clover, Bubble & Shopify", content: `**Clover - Payment Processing**\n• Process all payments accurately\n• Handle invoicing and payment questions\n• Ensure all transactions recorded properly\n• Operations Manager primary user\n\n**Bubble - Inventory Management**\n\nWhat You Track:\n• Supplements\n• Treatment supplies\n• Office supplies\n\nSaturday Supply Check:\n• Ask each tech individually (not group message) about low supplies\n• Use feedback to inform reordering\n\nReordering:\n• Submit through Bubble Inventory Manager\n• Triggers automatic Slack notification to Clinical Team and COO\n• Flag items BEFORE they run out\n\n**Shopify - Shipping & Orders**\n\nWhen client needs treatment mailed:\n1. CEM enters order into Shopify\n2. Messages Shipping Clerk via Slack\n3. Confirms items in stock\n4. Communicates timeline to client\n\nWeight loss treatments: Different process—prepared by IV Tech and shipped directly from office.` },
    { title: "Recording & Scanning Tools", content: `**Fireflies.ai (Otter) - Interaction Recording**\n\nCEM Requirement: Every client meeting/interaction MUST be recorded via Fireflies.ai. No exceptions—this is for quality assurance and training purposes.\n\n**3D Body Scanner - Weight Loss Tracking**\n\nUsed For:\n• Baseline measurements at Starter Session\n• Progress tracking at EVERY weight loss appointment\n• Body composition analysis\n• Visual progress documentation\n\nClient Prep: Instruct to wear tight-fitting clothes (like gym clothes) for accurate scanning.\n\n**Trichoscopy - Scalp Imaging**\n\nUsed during evaluations to:\n• Determine if follicles are dormant or permanently damaged\n• Assess hair density and miniaturization\n• Document baseline scalp condition\n• Track treatment progress` }
  ],
  quiz: [
    { question: "What is the maximum number of clients per technician per day?", options: ["6", "8", "10", "12"], correct: 1, explanation: "Strict limit of 8 clients per day maximum on each technician's calendar—no exceptions." },
    { question: "What should you do when you see a client check-in notification on Slack?", options: ["Wait for someone else to respond", "React with 👍 if room available, or reply with wait time", "Ignore it—that's not your job", "Call the client's name from the front desk"], correct: 1, explanation: "React with 👍 and get client if room available, OR reply with estimated wait time if not." },
    { question: "What tool must the CEM use to record ALL client interactions?", options: ["Healthie", "Acuity", "Fireflies.ai", "Slack"], correct: 2, explanation: "Every CEM client interaction must be recorded via Fireflies.ai (Otter)—no exceptions." },
    { question: "When should inventory items be flagged for reorder?", options: ["When they run out", "Before they run out", "At the end of each month", "When a client requests them"], correct: 1, explanation: "Flag items BEFORE they run out—never let the clinic be caught without essentials." }
  ]
};

const module9 = {
  id: 9, title: "Role-Specific Procedures", subtitle: "Your Daily Workflows", icon: FileText, duration: "25 min",
  sections: [
    { title: "Operations Manager Procedures", content: `**Daily Opening:**\n• Ensure front desk and lobby are clean and welcoming\n• Review day's calendar for any flags or special notes\n• Check Slack for overnight missed calls/messages\n\n**Throughout the Day:**\n• Greet every client warmly upon arrival\n• Monitor front tablet for check-ins\n• Process payments accurately (Clover)\n• Handle all phone calls—one call resolution\n• Follow the 60-second hold rule\n• Book evaluations AND take payment on phone\n\n**Calendar Management:**\n• Maximum 8 clients per tech per day\n• You assign times and techs—client doesn't choose unless they explicitly request\n• Add labels to appointments\n• Handle reschedules and cancellations\n\n**Weekly Tasks:**\n• Review all initial appointments for next 7 days\n• Verify intake and labs completed in Healthie\n• Contact clients with incomplete paperwork\n• Saturday: Individual supply check with each tech\n\n**End of Day:**\n• Review clients emailed about booking\n• Follow up on those who haven't booked` },
    { title: "Client Experience Manager Procedures", content: `**First-Time Client Greeting:**\n• Monitor Slack for tech notifications when first-time client seated\n• Proactively go into room to greet (don't wait to be asked)\n• Explain process, how follow-ups work, how to reach you\n• Invite them to message you directly in Healthie\n• Target: Under 5 minutes (warm but efficient)\n\n**Satisfaction Check-Ins:**\n• Go into appointments for brief check-ins\n• Use standard question list\n• Listen for concerns—address immediately\n• Celebrate progress and wins\n\n**Weight Loss Specific:**\n• Ask about struggles and successes since last visit\n• Celebrate wins enthusiastically\n• Flag significant struggles to clinical team\n\n**Healthie Messaging:**\n• Check and respond DAILY\n• 24-hour response rule—no exceptions\n• Resolve without client needing Dr. Nina\n• Document EACH interaction\n\n**Recording Requirement:**\nEvery client interaction recorded via Fireflies.ai—no exceptions.\n\n**Shipping Coordination:**\n• Enter orders into Shopify\n• Alert Shipping Clerk via Slack\n• Track weight loss refills proactively—initiate BEFORE they run out` },
    { title: "IV Tech & Treatment Tech Procedures", content: `**Client Arrival:**\n\nWhen Slack notification appears:\n• Room available: React 👍, get client immediately\n• No room: Reply with wait time\n• NEVER leave notifications unacknowledged\n\n**Bringing Client Back:**\n• Call by name warmly—we know who they are\n• ✅ "Khadijah, come on back with me!"\n• ❌ "Khadijah?" (robotic, uncertain)\n• Smile, eye contact, engage warmly\n• First-time clients: Alert Operations Manager via Slack when seated\n\n**Pre-Appointment Prep (Restorative Therapy):**\n• Before each day, review treatment calendar\n• Pull up most recent photos in Healthie for each client\n• Review progress history\n• During treatment: Note any scalp changes\n• Document observations in Healthie\n\n**Treatments Administered:**\n• PRP therapy (phlebotomy required for IV Tech)\n• Microneedling\n• Red Light Therapy\n• Low Laser Therapy\n• IV infusions (IV Tech only)\n• Vitamin injections\n• Weight loss peptide injections\n• 3D body scan (required EVERY weight loss visit)` }
  ],
  quiz: [
    { question: "How long should the CEM's first-time client greeting take?", options: ["Under 5 minutes", "10-15 minutes", "As long as needed", "30 seconds"], correct: 0, explanation: "Target interaction time is under 5 minutes—warm but efficient." },
    { question: "When should Operations Manager do the individual supply check with techs?", options: ["Monday", "Wednesday", "Friday", "Saturday"], correct: 3, explanation: "Every Saturday, ask each tech individually (not group message) about low supplies." },
    { question: "What should techs do when a first-time client is seated?", options: ["Start treatment immediately", "Alert Operations Manager via Slack", "Wait for CEM to arrive", "Call Dr. Nina"], correct: 1, explanation: "Alert Operations Manager via Slack when a first-time client is seated so they can come greet them." },
    { question: "What's wrong with saying 'Khadijah?' in an uncertain tone?", options: ["Nothing wrong with it", "It's robotic and unprofessional—we already know their name", "It's too informal", "Clients prefer formal greetings"], correct: 1, explanation: "Call clients by name warmly and confidently—we already know who they are from check-in." }
  ]
};

const module10 = {
  id: 10, title: "Documentation & Compliance", subtitle: "Records & Professional Standards", icon: Shield, duration: "15 min",
  sections: [
    { title: "Documentation Standards", content: `**The Same-Day Rule**\nAll treatment documentation must be completed same-day in Healthie. Do not let charting pile up.\n\n**What to Document:**\n• All treatments administered\n• Client responses to treatments\n• Any adverse reactions or concerns\n• Scalp/progress observations (Restorative Therapy)\n• All client communications\n• Escalations and resolutions\n\n**Photo Documentation:**\n• Progress photos at EVERY hair therapy visit\n• 3D scans at EVERY weight loss visit\n• Store in client's Healthie record\n• Use for progress tracking and protocol adjustments\n\n**Appointment Notes:**\n• Add labels in Acuity for critical info\n• Track visit numbers: "Visit 1 of 8"\n• Note any special requirements\n• Flag incomplete intake or labs` },
    { title: "Recording Requirements", content: `**CEM Recording Mandate**\nEvery client meeting/interaction MUST be recorded via Fireflies.ai.\n\n**No exceptions—this is for:**\n• Quality assurance\n• Training purposes\n• Protecting both client and company\n• Documentation of what was discussed\n\n**What Gets Recorded:**\n• First-time client greetings\n• Satisfaction check-ins\n• Graduation meetings\n• Issue resolution conversations\n• Any client interaction\n\n**Storage & Access:**\n• Recordings stored securely\n• Available for review by management\n• Used for training and improvement` },
    { title: "Professional Boundaries", content: `**Be Friendly, Not Friends**\nWe encourage warm, first-name basis, "customers are family" atmosphere. Build rapport, engage genuinely, make clients feel at home.\n\n**STRICT LIMITATIONS**\nThe following are strictly prohibited and are grounds for immediate dismissal:\n\n❌ Trading personal contact information with clients (phone numbers, social media, email, etc.)\n\n❌ Making recommendations related to:\n• Client's health\n• Hair styling\n• Travel\n• Eating habits\n• Any advice outside your defined role\n\n**If a client asks for recommendations in these areas:**\nKindly redirect them to speak with Dr. Nina or the appropriate team member.\n\n**Your job is to deliver excellent care within your scope—not to advise on matters outside of it.**` },
    { title: "HIPAA & Privacy Awareness", content: `**Basic HIPAA Principles:**\n\n• Client health information is confidential\n• Only discuss client details with team members who need to know\n• Never discuss clients by name in public areas\n• Keep computer screens private when displaying client info\n• Log out of systems when stepping away\n\n**Client Records:**\n• Access only records needed for your role\n• Don't share login credentials\n• Report any suspected breaches immediately\n\n**Communication Security:**\n• Use Healthie for client messaging—not personal phone/email\n• Don't photograph client information on personal devices\n• Secure all physical paperwork\n\n**When in Doubt:**\nAsk your supervisor before sharing any client information.` }
  ],
  quiz: [
    { question: "When must treatment documentation be completed?", options: ["Within a week", "Same-day", "Before the next appointment", "Whenever convenient"], correct: 1, explanation: "All treatment documentation must be completed same-day—do not let charting pile up." },
    { question: "What action is grounds for immediate dismissal?", options: ["Being late to work", "Trading personal contact information with clients", "Forgetting to document", "Taking a long lunch"], correct: 1, explanation: "Trading personal contact info (phone, social media, email) with clients is strictly prohibited and grounds for immediate dismissal." },
    { question: "Can Treatment Techs give clients advice about eating habits or hair styling?", options: ["Yes, if the client asks", "Yes, if it seems helpful", "No—redirect to Dr. Nina or appropriate team member", "Only if they're confident in their advice"], correct: 2, explanation: "Making recommendations about health, hair styling, travel, eating habits, or anything outside your defined role is prohibited. Redirect to appropriate team member." }
  ]
};

const module11 = {
  id: 11, title: "Continuing Education", subtitle: "Growth & Excellence", icon: GraduationCap, duration: "10 min",
  sections: [
    { title: "Ongoing Training Structure", content: `**Weekly Quality Assurance**\n• Review of recorded client interactions\n• Feedback on communication and service\n• Discussion of challenging situations\n• Best practice sharing\n\n**Bi-Weekly Team Refreshers**\n• Protocol updates and changes\n• New treatment information\n• FAQ practice sessions\n• Role-playing exercises\n\n**Monthly Team Meetings**\n• Performance reviews\n• Goal setting\n• Process improvements\n• Team building\n\n**Quarterly Assessments**\n• Skills evaluation\n• Knowledge testing\n• Certification maintenance\n• Growth planning\n\n**Your Responsibility:**\n• Come prepared to learn\n• Ask questions when unclear\n• Share what's working and what isn't\n• Take ownership of your development` },
    { title: "New Product & Protocol Training", content: `**When New Treatments Launch:**\n\nYou will receive:\n• Comprehensive training on the science\n• Practice sessions before client implementation\n• FAQ documentation\n• Talking points for client questions\n\n**Your Preparation:**\n• Study materials provided\n• Ask questions until confident\n• Practice explanations out loud\n• Never perform or discuss treatments you haven't been trained on\n\n**Protocol Updates:**\n• Communicated via team meetings and Slack\n• Updated documentation provided\n• Ask for clarification if anything is unclear\n• Implementation is mandatory once trained` },
    { title: "Success Metrics by Role", content: `**All Roles:**\n• Client satisfaction feedback\n• Same-day documentation completion\n• Slack responsiveness\n• Team collaboration rating\n\n**Operations Manager:**\n• Evaluation booking rate from calls\n• One-call resolution rate\n• Calendar accuracy\n• Inventory management (no stockouts)\n\n**Client Experience Manager:**\n• 24-hour Healthie response rate\n• Issue resolution without Dr. Nina\n• First-time client greeting completion\n• Recording compliance\n\n**IV Tech / Treatment Tech:**\n• Pre-appointment prep completion\n• Photo documentation at every visit\n• 3D scan completion (weight loss)\n• Equipment readiness\n\n**Your growth here depends on:**\n• Mastering your core responsibilities\n• Consistently meeting these metrics\n• Going above and beyond for clients\n• Being a reliable team member` }
  ],
  quiz: [
    { question: "How often are team refresher sessions held?", options: ["Daily", "Weekly", "Bi-weekly", "Monthly"], correct: 2, explanation: "Bi-weekly team refreshers cover protocol updates, new treatments, FAQ practice, and role-playing exercises." },
    { question: "What should you do if you're unclear about a new protocol?", options: ["Figure it out yourself", "Ask questions until you're confident", "Wait until you make a mistake to ask", "Avoid using the new protocol"], correct: 1, explanation: "Ask questions until you're confident—never perform or discuss treatments you haven't been fully trained on." },
    { question: "What is the CEM's key metric for Healthie messages?", options: ["Same-day response", "24-hour response rate", "Weekly summary", "No metric specified"], correct: 1, explanation: "The CEM's key metric is 24-hour Healthie response rate—every message within 24 business hours." }
  ]
};

export { module8, module9, module10, module11 };

const NinaRossTrainingPlatform = () => {
  const moduleData = [module1, module2, module3, module4, module5, module6, module7, module8, module9, module10, module11];
  
  type ModuleType = any;
  type ModuleProgress = Record<number, { sectionsRead: number[]; quizScore: number | null; completed: boolean; unlocked: boolean }>;
  
  const [currentView, setCurrentView] = useState<'dashboard' | 'module'>('dashboard');
  const [currentModule, setCurrentModule] = useState<ModuleType | null>(null);
  const [currentSection, setCurrentSection] = useState<number>(0);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [adminMode, setAdminMode] = useState<boolean>(false);
  const [editingVideo, setEditingVideo] = useState<string | null>(null);
  const [videoUrlInput, setVideoUrlInput] = useState<string>('');
  
  
  const [videoUrls, setVideoUrls] = useState<Record<string, string>>(() => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return {} as Record<string, string>;
      const saved = window.localStorage.getItem('nrVideoUrls');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {} as Record<string, string>;
    }
  });
  
  const saveVideoUrl = (moduleId: number, sectionIndex: number) => {
    const key = `${moduleId}-${sectionIndex}`;
    const newUrls = { ...videoUrls, [key]: videoUrlInput };
    if (!videoUrlInput) delete newUrls[key];
    setVideoUrls(newUrls);
    localStorage.setItem('nrVideoUrls', JSON.stringify(newUrls));
    setEditingVideo(null);
    setVideoUrlInput('');
  };
  
  const getVideoUrl = (moduleId: number, sectionIndex: number) => videoUrls[`${moduleId}-${sectionIndex}`];
  
  const [progress, setProgress] = useState<ModuleProgress>(() => {
    try {
      const initial: ModuleProgress = {};
      moduleData.forEach((m: any, i: number) => {
        initial[m.id] = { sectionsRead: [], quizScore: null, completed: false, unlocked: i === 0 };
      });
      return initial;
    } catch (e) {
      return {} as ModuleProgress;
    }
  });

  const getOverallProgress = () => {
    const completed = Object.values(progress).filter(p => p && p.completed).length;
    return Math.round((completed / moduleData.length) * 100);
  };

  const handleStartModule = (moduleId: number) => {
    if (!progress[moduleId] || !progress[moduleId].unlocked) return;
    setCurrentModule(moduleData.find((m: any) => m.id === moduleId) || null);
    setCurrentSection(0);
    setShowQuiz(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setCurrentView('module');
  };

  const handleMarkSectionComplete = () => {
    if (!currentModule) return;
    const newProgress = { ...progress };
    if (!newProgress[currentModule.id].sectionsRead.includes(currentSection)) {
      newProgress[currentModule.id].sectionsRead.push(currentSection);
    }
    setProgress(newProgress);
    
    if (currentSection < currentModule.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handleQuizAnswer = (qIndex: number, aIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers({ ...quizAnswers, [qIndex]: aIndex });
  };

  const handleSubmitQuiz = () => {
    if (!currentModule) return;
    const quiz = currentModule.quiz;
    let correct = 0;
    quiz.forEach((q: any, i: number) => { if (quizAnswers[i] === q.correct) correct++; });
    const score = Math.round((correct / quiz.length) * 100);
    
    const newProgress = { ...progress };
    newProgress[currentModule.id].quizScore = score;
    
    if (score >= 80) {
      newProgress[currentModule.id].completed = true;
      const nextModule = moduleData.find(m => m.id === currentModule.id + 1);
      if (nextModule) newProgress[nextModule.id].unlocked = true;
    }
    setProgress(newProgress);
    setQuizSubmitted(true);
  };

  const handleRetakeQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setCurrentModule(null);
    setCurrentSection(0);
    setShowQuiz(false);
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} style={{ fontWeight: '600', color: colors.charcoal, marginTop: '16px', marginBottom: '8px' }}>{line.replace(/\*\*/g, '')}</p>;
      }
      if (line.startsWith('**')) {
        const parts = line.split('**');
        return <p key={i} style={{ marginBottom: '8px', lineHeight: '1.7' }}><strong>{parts[1]}</strong>{parts[2]}</p>;
      }
      if (line.startsWith('•') || line.startsWith('✅') || line.startsWith('❌')) {
        return <p key={i} style={{ marginLeft: '16px', marginBottom: '6px', lineHeight: '1.6' }}>{line}</p>;
      }
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} style={{ marginBottom: '8px', lineHeight: '1.7' }}>{line}</p>;
    });
  };

  // Styles
  const styles: any = {
    container: { minHeight: '100vh', background: `linear-gradient(135deg, ${colors.cream} 0%, ${colors.white} 50%, ${colors.mist}22 100%)`, fontFamily: "'Cormorant Garamond', Georgia, serif" },
    header: { background: colors.white, borderBottom: `1px solid ${colors.sage}40`, padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
    logo: { fontSize: '28px', fontWeight: '600', color: colors.charcoal, letterSpacing: '1px' },
    logoSub: { fontSize: '12px', color: colors.sage, letterSpacing: '3px', textTransform: 'uppercase', marginTop: '2px' },
    main: { maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' },
    hero: { textAlign: 'center', marginBottom: '50px' },
    heroTitle: { fontSize: '42px', color: colors.charcoal, marginBottom: '16px', fontWeight: '500' },
    heroSubtitle: { fontSize: '18px', color: '#666', marginBottom: '30px' },
    progressBar: { width: '300px', height: '8px', background: colors.mist, borderRadius: '4px', margin: '0 auto 20px', overflow: 'hidden' },
    progressFill: (pct: number) => ({ width: `${pct}%`, height: '100%', background: `linear-gradient(90deg, ${colors.sage}, ${colors.gold})`, transition: 'width 0.5s ease' }),
    moduleGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' },
    moduleCard: (unlocked: boolean, completed: boolean) => ({ background: colors.white, borderRadius: '16px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: `1px solid ${completed ? colors.sage : unlocked ? colors.gold + '40' : colors.mist}`, opacity: unlocked ? 1 : 0.6, cursor: unlocked ? 'pointer' : 'not-allowed', transition: 'all 0.3s ease', position: 'relative' }),
    moduleNum: { fontSize: '12px', color: colors.gold, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' },
    moduleTitle: { fontSize: '22px', color: colors.charcoal, marginBottom: '6px', fontWeight: '600' },
    moduleSub: { fontSize: '14px', color: '#888', marginBottom: '16px' },
    moduleInfo: { display: 'flex', gap: '16px', fontSize: '13px', color: '#666' },
    badge: (completed: boolean) => ({ position: 'absolute', top: '16px', right: '16px', width: '28px', height: '28px', borderRadius: '50%', background: completed ? colors.sage : colors.mist, display: 'flex', alignItems: 'center', justifyContent: 'center' }),
    btn: (primary: boolean) => ({ padding: '14px 32px', borderRadius: '8px', background: primary ? colors.gold : colors.white, color: primary ? colors.charcoal : '#666', fontSize: '15px', fontWeight: '500', cursor: 'pointer', fontFamily: 'inherit', border: primary ? 'none' : `1px solid ${colors.mist}` }),
    sectionNav: { background: colors.white, padding: '24px', borderRadius: '12px', marginBottom: '24px' },
    sectionList: { display: 'flex', flexDirection: 'column', gap: '8px' },
    sectionItem: (active: boolean, read: boolean) => ({ padding: '12px 16px', borderRadius: '8px', background: active ? colors.gold + '20' : read ? colors.sage + '15' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: active ? colors.charcoal : '#666' }),
    contentCard: { background: colors.white, borderRadius: '16px', padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' },
    mediaPlaceholder: { background: colors.cream, borderRadius: '12px', padding: '40px', textAlign: 'center', marginBottom: '30px', border: `2px dashed ${colors.sage}40` },
    quizOption: (selected: boolean, correct: boolean, submitted: boolean) => ({ padding: '16px 20px', borderRadius: '10px', border: `2px solid ${submitted ? (correct ? colors.sage : selected ? '#e57373' : colors.mist) : selected ? colors.gold : colors.mist}`, background: submitted ? (correct ? colors.sage + '15' : selected ? '#ffebee' : colors.white) : selected ? colors.gold + '10' : colors.white, cursor: submitted ? 'default' : 'pointer', marginBottom: '12px', transition: 'all 0.2s' }),
    certModal: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    certCard: { background: colors.white, borderRadius: '20px', padding: '60px', maxWidth: '600px', textAlign: 'center', position: 'relative', border: `4px solid ${colors.gold}` }
  };

  // Dashboard View
  if (currentView === 'dashboard') {
    const overallPct = getOverallProgress();
    const completedCount = Object.values(progress).filter(p => p.completed).length;
    
    return (
      <div style={styles.container}>
        <header style={styles.header}>
          <div>
            <div style={styles.logo}>Nina Ross</div>
            <div style={styles.logoSub}>Training Academy</div>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button style={{ ...styles.btn(adminMode), fontSize: '13px', padding: '10px 16px' }} onClick={() => setAdminMode(!adminMode)}>
              <Settings size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {adminMode ? 'Exit Admin' : 'Admin'}
            </button>
            {overallPct === 100 && (
              <button style={styles.btn(true)} onClick={() => setShowCertificate(true)}>
                <Award size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                View Certificate
              </button>
            )}
          </div>
        </header>
        
        <main style={styles.main}>
          <div style={styles.hero}>
            <h1 style={styles.heroTitle}>Welcome to Your Training Journey</h1>
            <p style={styles.heroSubtitle}>Complete all 11 modules to earn your certification</p>
            <div style={styles.progressBar}><div style={styles.progressFill(overallPct)} /></div>
            <p style={{ color: colors.charcoal, fontSize: '16px' }}><strong>{overallPct}%</strong> Complete • <strong>{completedCount}</strong> of {moduleData.length} Modules</p>
          </div>
          
          <div style={styles.moduleGrid}>
            {moduleData.map((mod: any) => {
              const p = progress[mod.id] || { sectionsRead: [], quizScore: null, completed: false, unlocked: false };
              const Icon = mod.icon;
              return (
                <div key={mod.id} style={styles.moduleCard(p.unlocked, p.completed)} onClick={() => handleStartModule(mod.id)}>
                  <div style={styles.badge(p.completed)}>
                    {p.completed ? <Check size={16} color={colors.white} /> : !p.unlocked ? <Lock size={14} color="#999" /> : <Icon size={16} color="#666" />}
                  </div>
                  <div style={styles.moduleNum}>Module {mod.id}</div>
                  <div style={styles.moduleTitle}>{mod.title}</div>
                  <div style={styles.moduleSub}>{mod.subtitle}</div>
                  <div style={styles.moduleInfo}>
                    <span>⏱ {mod.duration}</span>
                    <span>📄 {mod.sections.length} sections</span>
                    {p.quizScore !== null && <span>📊 {p.quizScore}%</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
        
        {showCertificate && (
          <div style={styles.certModal} onClick={() => setShowCertificate(false)}>
            <div style={styles.certCard} onClick={e => e.stopPropagation()}>
              <button onClick={() => setShowCertificate(false)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} /></button>
              <Sparkles size={48} color={colors.gold} style={{ marginBottom: '20px' }} />
              <h2 style={{ fontSize: '32px', color: colors.charcoal, marginBottom: '8px' }}>Certificate of Completion</h2>
              <div style={{ width: '60px', height: '2px', background: colors.gold, margin: '16px auto' }} />
              <p style={{ fontSize: '18px', color: '#666', marginBottom: '24px' }}>This certifies that</p>
              <p style={{ fontSize: '28px', color: colors.charcoal, fontWeight: '600', marginBottom: '24px' }}>________________</p>
              <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px', lineHeight: '1.6' }}>has successfully completed the<br /><strong>Nina Ross Training Academy Program</strong><br />demonstrating proficiency in all 11 modules</p>
              <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '40px' }}>
                <div><div style={{ borderTop: `1px solid ${colors.charcoal}`, width: '150px', marginBottom: '8px' }} /><span style={{ fontSize: '12px', color: '#888' }}>Date</span></div>
                <div><div style={{ borderTop: `1px solid ${colors.charcoal}`, width: '150px', marginBottom: '8px' }} /><span style={{ fontSize: '12px', color: '#888' }}>Dr. Nina Ross</span></div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Module View
  if (currentView === 'module' && currentModule) {
    const p = progress[currentModule.id];
    
    return (
      <div style={styles.container}>
        <header style={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={handleBackToDashboard} style={{ ...styles.btn(false), padding: '10px 16px' }}><ChevronLeft size={18} /> Back</button>
            <div>
              <div style={{ fontSize: '14px', color: colors.gold, letterSpacing: '1px' }}>MODULE {currentModule.id}</div>
              <div style={{ fontSize: '20px', color: colors.charcoal, fontWeight: '600' }}>{currentModule.title}</div>
            </div>
          </div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            {showQuiz ? 'Quiz' : `Section ${currentSection + 1} of ${currentModule.sections.length}`}
          </div>
        </header>
        
        <main style={{ ...styles.main, display: 'grid', gridTemplateColumns: '280px 1fr', gap: '30px', alignItems: 'start' }}>
          <div style={styles.sectionNav}>
            <h3 style={{ fontSize: '14px', color: colors.charcoal, marginBottom: '16px', letterSpacing: '1px', textTransform: 'uppercase' }}>Sections</h3>
            <div style={styles.sectionList}>
              {currentModule.sections.map((sec: any, i: number) => (
                <div key={i} style={styles.sectionItem(i === currentSection && !showQuiz, p.sectionsRead.includes(i))} onClick={() => { setCurrentSection(i); setShowQuiz(false); }}>
                  {p.sectionsRead.includes(i) ? <Check size={16} color={colors.sage} /> : <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: `2px solid ${colors.mist}` }} />}
                  <span>{sec.title}</span>
                </div>
              ))}
              <div style={{ ...styles.sectionItem(showQuiz, p.quizScore !== null && p.quizScore >= 80), marginTop: '16px', borderTop: `1px solid ${colors.mist}`, paddingTop: '16px' }} onClick={() => p.sectionsRead.length === currentModule.sections.length && setShowQuiz(true)}>
                {p.quizScore !== null && p.quizScore >= 80 ? <Check size={16} color={colors.sage} /> : <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: `2px solid ${colors.gold}` }} />}
                <span style={{ fontWeight: '500' }}>Final Quiz</span>
              </div>
            </div>
          </div>
          
          <div style={styles.contentCard}>
            {!showQuiz ? (
              <>
                {(() => {
                  const videoUrl = getVideoUrl(currentModule.id, currentSection);
                  const isEditing = editingVideo === `${currentModule.id}-${currentSection}`;
                  
                  if (adminMode && isEditing) {
                    return (
                      <div style={{ marginBottom: '30px', padding: '20px', background: colors.cream, borderRadius: '12px' }}>
                        <input
                          type="text"
                          placeholder="Paste Loom URL (e.g. https://www.loom.com/share/abc123)"
                          value={videoUrlInput}
                          onChange={(e) => setVideoUrlInput(e.target.value)}
                          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: `1px solid ${colors.mist}`, marginBottom: '12px', fontFamily: 'inherit' }}
                        />
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button style={styles.btn(true)} onClick={() => saveVideoUrl(currentModule.id, currentSection)}><Save size={14} style={{ marginRight: '6px' }} />Save</button>
                          <button style={styles.btn(false)} onClick={() => { setEditingVideo(null); setVideoUrlInput(''); }}>Cancel</button>
                        </div>
                      </div>
                    );
                  }
                  
                  if (videoUrl) {
                    return (
                      <div style={{ marginBottom: '30px', position: 'relative' }}>
                        {adminMode && (
                          <button onClick={() => { setEditingVideo(`${currentModule.id}-${currentSection}`); setVideoUrlInput(videoUrl); }} style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 10, background: colors.white, border: 'none', borderRadius: '8px', padding: '8px 12px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}><Edit3 size={14} /></button>
                        )}
                        <div style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
                          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                            <iframe src={videoUrl.replace('share', 'embed')} frameBorder="0" allowFullScreen style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
                          </div>
                        </div>
                      </div>
                    );
                  }
                  
                  if (adminMode) {
                    return (
                      <div style={{ marginBottom: '30px', padding: '30px', background: colors.cream, borderRadius: '12px', textAlign: 'center', border: `2px dashed ${colors.sage}` }}>
                        <button style={styles.btn(true)} onClick={() => { setEditingVideo(`${currentModule.id}-${currentSection}`); setVideoUrlInput(''); }}><Edit3 size={14} style={{ marginRight: '6px' }} />Add Video</button>
                      </div>
                    );
                  }
                  
                  return null;
                })()}
                
                <h2 style={{ fontSize: '28px', color: colors.charcoal, marginBottom: '24px' }}>{currentModule.sections[currentSection].title}</h2>
                <div style={{ color: '#444', fontSize: '16px' }}>
                  {renderContent(currentModule.sections[currentSection].content)}
                </div>
                
                <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button style={styles.btn(true)} onClick={handleMarkSectionComplete}>
                    {currentSection < currentModule.sections.length - 1 ? 'Mark Complete & Continue' : 'Complete & Take Quiz'} <ChevronRight size={18} style={{ verticalAlign: 'middle', marginLeft: '8px' }} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 style={{ fontSize: '28px', color: colors.charcoal, marginBottom: '8px' }}>Module {currentModule.id} Quiz</h2>
                <p style={{ color: '#666', marginBottom: '30px' }}>Score 80% or higher to complete this module</p>
                
                {quizSubmitted && (
                  <div style={{ background: (p.quizScore ?? 0) >= 80 ? colors.sage + '20' : '#ffebee', padding: '20px', borderRadius: '12px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {(p.quizScore ?? 0) >= 80 ? <Check size={24} color={colors.sage} /> : <AlertCircle size={24} color="#e57373" />}
                    <div>
                      <div style={{ fontWeight: '600', color: colors.charcoal }}>Score: {p.quizScore ?? 0}%</div>
                      <div style={{ fontSize: '14px', color: '#666' }}>{(p.quizScore ?? 0) >= 80 ? 'Congratulations! You passed.' : 'You need 80% to pass. Review and try again.'}</div>
                    </div>
                    {(p.quizScore ?? 0) < 80 && <button style={{ ...styles.btn(false), marginLeft: 'auto' }} onClick={handleRetakeQuiz}><RotateCcw size={16} style={{ marginRight: '8px' }} /> Retake</button>}
                  </div>
                )}
                
                {currentModule.quiz.map((q: any, qi: number) => (
                  <div key={qi} style={{ marginBottom: '30px' }}>
                    <p style={{ fontWeight: '600', color: colors.charcoal, marginBottom: '16px' }}>{qi + 1}. {q.question}</p>
                    {q.options.map((opt: any, oi: number) => (
                      <div key={oi} style={styles.quizOption(quizAnswers[qi] === oi, q.correct === oi, quizSubmitted)} onClick={() => handleQuizAnswer(qi, oi)}>
                        <span>{opt}</span>
                        {quizSubmitted && q.correct === oi && <Check size={18} color={colors.sage} style={{ marginLeft: 'auto' }} />}
                      </div>
                    ))}
                    {quizSubmitted && <p style={{ fontSize: '14px', color: '#666', fontStyle: 'italic', marginTop: '8px', padding: '12px', background: colors.cream, borderRadius: '8px' }}>{q.explanation}</p>}
                  </div>
                ))}
                
                {!quizSubmitted && (
                  <button style={{ ...styles.btn(true), width: '100%', marginTop: '20px' }} onClick={handleSubmitQuiz} disabled={Object.keys(quizAnswers).length < currentModule.quiz.length}>
                    Submit Quiz
                  </button>
                )}
                
                {quizSubmitted && (p.quizScore ?? 0) >= 80 && (
                  <button style={{ ...styles.btn(true), width: '100%', marginTop: '20px' }} onClick={handleBackToDashboard}>
                    Continue to Next Module <ChevronRight size={18} style={{ verticalAlign: 'middle' }} />
                  </button>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    );
  }

  return null;
};


export default NinaRossTrainingPlatform;
  