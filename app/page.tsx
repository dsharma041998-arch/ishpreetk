 "use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Mail, Phone, MapPin,
  Linkedin, Download, Sparkles, Activity, BriefcaseBusiness, GraduationCap,
  BarChart3, Compass, ChevronDown, CheckCircle2, Send, Command, Sun, Moon,
  MousePointer2, Layers3, Workflow, Users, TrendingUp, MessageCircle, ExternalLink
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell
} from "recharts";

const nav = ["About", "Experience", "Expertise", "Journey", "Analytics Lab", "Projects", "Certificates", "Contact"];
const skills = {
  "Customer experience": ["Customer Experience Management", "Customer Relationship Management", "Customer Satisfaction", "Premium Client Servicing", "Customer Journey Understanding", "Complaint Handling", "Service Quality Management", "Customer Retention Fundamentals"],
  "Travel & operations": ["Travel Operations", "Reservation Management", "Itinerary Management", "Cancellation Management", "Special Assistance Coordination", "Travel Partner Coordination", "End-to-End Case Management", "Policy & Compliance Awareness"],
  "Business & management": ["Stakeholder Management", "Cross-Functional Collaboration", "Business Communication", "Analytical Thinking", "Process Improvement", "Problem Solving", "Operational Efficiency", "Decision Making"],
  "Business analytics": ["Business Analytics", "Data Interpretation", "Business Intelligence", "Business Reporting", "Customer Experience Analytics", "Operational Performance Analysis", "Business Research", "KPI Understanding"],
  "Technical skills": ["Microsoft Excel", "Microsoft PowerPoint", "Microsoft Word", "CRM Systems", "Google Workspace", "AI Productivity Tools"],
  "Professional strengths": ["Communication", "Team Collaboration", "Adaptability", "Time Management", "Multitasking", "Conflict Resolution", "Critical Thinking", "Ownership & Accountability"]
};
const journey = [
  ["01", "Initial customer request", "Understand the traveller’s needs, preferences, constraints and urgency. Establish clear expectations from the first interaction.", "Listen · Clarify · Prioritise"],
  ["02", "Reservation management", "Coordinate booking and reservation requests while balancing availability, customer requirements and business policies.", "Review · Coordinate · Confirm"],
  ["03", "Itinerary modification", "Manage itinerary changes and special requirements with care, accuracy and proactive communication.", "Assess · Modify · Communicate"],
  ["04", "Issue resolution", "Take ownership of complex and time-sensitive concerns, identify the next best action and keep the customer informed.", "Investigate · Resolve · Follow up"],
  ["05", "Stakeholder coordination", "Work across internal teams and external travel partners to move requests forward and align on outcomes.", "Connect · Align · Escalate"],
  ["06", "Service delivery", "Close the loop with clear communication and attention to service quality, policy and customer expectations.", "Deliver · Validate · Close"],
  ["07", "Customer relationship", "Build trust through thoughtful follow-through, dependable communication and a consistent service mindset.", "Follow through · Learn · Retain"]
];
const trend = [
  { month: "Jan", resolved: 64, satisfaction: 71 }, { month: "Feb", resolved: 68, satisfaction: 74 },
  { month: "Mar", resolved: 66, satisfaction: 73 }, { month: "Apr", resolved: 76, satisfaction: 78 },
  { month: "May", resolved: 81, satisfaction: 82 }, { month: "Jun", resolved: 86, satisfaction: 85 }
];
const categories = [
  { name: "Reservations", value: 34 }, { name: "Changes", value: 28 },
  { name: "Cancellations", value: 18 }, { name: "Special requests", value: 20 }
];
const caseStudies = [
  { n: "01", type: "CUSTOMER EXPERIENCE", title: "Reading the signals behind customer feedback", desc: "A conceptual exploration of how feedback themes can reveal friction points across a premium service journey.", tags: ["Voice of customer", "Thematic analysis", "Recommendations"], detail: "Business problem: feedback is often collected but not consistently translated into operational action. Approach: organise illustrative feedback into themes, map themes to journey stages, and prioritise recurring friction points by customer impact and operational controllability. Expected output: a prioritised improvement backlog and a simple feedback-to-action framework." },
  { n: "02", type: "OPERATIONS DESIGN", title: "A clearer path from request to resolution", desc: "Mapping a travel request workflow to identify handoffs, dependencies and opportunities to simplify service delivery.", tags: ["Process mapping", "Workflow", "Service design"], detail: "Business problem: multi-step requests can involve several stakeholders and create avoidable waiting. Approach: map the current-state process, identify decision points and handoffs, then propose a streamlined future-state workflow. This is an independent conceptual exercise, not an employer implementation." },
  { n: "03", type: "BUSINESS ANALYTICS", title: "Understanding customer segments", desc: "A sample-data demonstration of how customer needs and request patterns can be grouped for better service planning.", tags: ["Segmentation", "Sample dataset", "Insights"], detail: "Business problem: a single service approach may not suit every customer need. Approach: use a clearly labelled synthetic dataset, explore request types and preferences, and create illustrative segments. Recommendations would be validated against real data before operational use." },
  { n: "04", type: "BUSINESS INTELLIGENCE", title: "A service performance dashboard", desc: "An interactive sample dashboard that brings operational indicators into one decision-making view.", tags: ["KPI design", "Dashboard", "Visualisation"], detail: "Business problem: service teams need a concise view of workload, status and trends. Approach: define example KPIs, model fictional monthly data, visualise trends and segment case mix. All figures in this portfolio dashboard are fictional demonstrations." },
  { n: "05", type: "PROCESS IMPROVEMENT", title: "Small process changes, better service flow", desc: "Exploring how process analysis can reduce unnecessary steps and improve clarity across service operations.", tags: ["Process analysis", "Root cause", "Efficiency"], detail: "Business problem: unclear ownership and repeated handoffs can slow service delivery. Approach: document steps, identify non-value-adding activity, examine root causes and recommend practical changes with measures to monitor. No quantified business impact is claimed." }
];


const certificates = [
  { title: "Business Analysis Foundations: Strategy Analysis", issuer: "LinkedIn Learning", date: "10 Oct 2026", category: "Business Analysis", skills: ["Strategic Analysis", "Business Analysis"], file: "business-analysis-foundations-strategy-analysis.pdf" },
  { title: "Requirements Elicitation for Business Analysis: Stakeholder Conversations", issuer: "LinkedIn Learning", date: "10 Oct 2026", category: "Business Analysis", skills: ["Requirements Gathering", "Business Analysis", "Stakeholder Engagement"], file: "requirements-elicitation-stakeholder-conversations.pdf" },
  { title: "Excel Essential Training (Microsoft 365)", issuer: "LinkedIn Learning", date: "10 Oct 2026", category: "Data & Analytics", skills: ["Microsoft Excel", "Microsoft Copilot"], file: "excel-essential-training-microsoft-365.pdf" },
  { title: "Excel 2016: Advanced Formulas and Functions", issuer: "LinkedIn Learning", date: "11 Oct 2026", category: "Data & Analytics", skills: ["Microsoft Excel"], file: "excel-advanced-formulas-functions.pdf" },
  { title: "Statistics Foundations 1: The Basics", issuer: "LinkedIn Learning", date: "10 Oct 2026", category: "Data & Analytics", skills: ["Statistics"], file: "statistics-foundations-the-basics.pdf" },
  { title: "Power BI Essential Training", issuer: "LinkedIn Learning", date: "11 Oct 2026", category: "Data & Analytics", skills: ["Business Intelligence", "Microsoft Power BI"], file: "power-bi-essential-training.pdf" },
  { title: "Power BI Data Visualization and Dashboard Tips, Tricks, and Techniques", issuer: "LinkedIn Learning", date: "12 Oct 2026", category: "Data & Analytics", skills: ["Dashboards", "Data Visualization", "Microsoft Power BI"], file: "power-bi-data-visualization-dashboard-techniques.pdf" },
  { title: "Introduction to Python: Learn How to Program Today with Python by Pearson", issuer: "LinkedIn Learning", date: "12 Oct 2026", category: "Data & Analytics", skills: ["Programming", "Python"], file: "introduction-to-python-pearson.pdf" },
  { title: "Python Data Analysis", issuer: "LinkedIn Learning", date: "12 Oct 2026", category: "Data & Analytics", skills: ["Data Analysis", "Statistical Data Analysis", "Python"], file: "python-data-analysis.pdf" },
  { title: "Information & Media Literacy", issuer: "Ernst & Young Associates LLP", date: "29 Nov 2026", category: "Digital & AI", skills: ["Information Literacy", "Media Literacy"], file: "information-media-literacy.pdf" },
  { title: "AI Powered Cybersecurity", issuer: "Ernst & Young Associates LLP", date: "28 Nov 2026", category: "Digital & AI", skills: ["AI Awareness", "Cybersecurity"], file: "ai-powered-cybersecurity.pdf" },
  { title: "Design Thinking & UX/UI Fundamentals", issuer: "Ernst & Young Associates LLP", date: "29 Nov 2026", category: "Digital & AI", skills: ["Design Thinking", "UX/UI Fundamentals"], file: "design-thinking-ux-ui-fundamentals.pdf" },
  { title: "Agentic AI", issuer: "Ernst & Young Associates LLP", date: "29 Nov 2026", category: "Digital & AI", skills: ["Agentic AI"], file: "agentic-ai.pdf" },
  { title: "AI in Creativity", issuer: "Ernst & Young Associates LLP", date: "28 Nov 2026", category: "Digital & AI", skills: ["AI Creativity"], file: "ai-in-creativity.pdf" },
  { title: "AI for Productivity", issuer: "Ernst & Young Associates LLP", date: "27 Nov 2026", category: "Digital & AI", skills: ["AI Productivity"], file: "ai-for-productivity.pdf" },
  { title: "Prompt Engineering for Study and Work", issuer: "Ernst & Young Associates LLP", date: "27 Nov 2026", category: "Digital & AI", skills: ["Prompt Engineering"], file: "prompt-engineering-study-work.pdf" },
  { title: "AI in Spreadsheets", issuer: "Ernst & Young Associates LLP", date: "27 Nov 2026", category: "Digital & AI", skills: ["AI in Spreadsheets"], file: "ai-in-spreadsheets.pdf" },
  { title: "Responsible AI and Ethics", issuer: "Ernst & Young Associates LLP", date: "30 Nov 2026", category: "Digital & AI", skills: ["Responsible AI", "AI Ethics"], file: "responsible-ai-ethics.pdf" },
  { title: "Entrepreneurship & Innovation", issuer: "Ernst & Young Associates LLP", date: "30 Nov 2026", category: "Business & Innovation", skills: ["Entrepreneurship", "Innovation"], duration: "2 hours", certificateNo: "HL28S223IR011", file: "entrepreneurship-innovation.pdf" },
  { title: "AI for Career Readiness", issuer: "Ernst & Young Associates LLP", date: "30 Nov 2026", category: "Digital & AI", skills: ["AI Awareness", "Career Readiness"], duration: "2 hours", certificateNo: "QRSBZPRG5EEH8", file: "ai-for-career-readiness.pdf" }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

export default function Home() {
  const [activeSkill, setActiveSkill] = useState("Customer experience");
  const [activeJourney, setActiveJourney] = useState(0);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [period, setPeriod] = useState("6 months");
  const [filter, setFilter] = useState("All requests");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        setCommandOpen(true);
      }
      if (event.key === "Escape") setCommandOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredCategories = useMemo(() => filter === "All requests" ? categories : categories.filter(c => c.name === filter), [filter]);
  const filteredTrend = period === "3 months" ? trend.slice(-3) : trend;
  const emailBody = `Hello Ishpreet,%0D%0A%0D%0A${encodeURIComponent(form.message)}%0D%0A%0D%0ARegards,%0D%0A${encodeURIComponent(form.name)}`;
  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) || !form.subject.trim() || !form.message.trim()) {
      setFormError("Please complete every field and enter a valid email address."); return;
    }
    setFormError(""); setSent(true);
    window.location.href = `mailto:ishpreetk27@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${emailBody}%0D%0A%0D%0AReply to: ${encodeURIComponent(form.email)}`;
  };

  return (
    <main className={dark ? "site dark" : "site"}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">IK</span><span>Ishpreet Kaur<small>PORTFOLIO / 2026</small></span></a>
        <nav className="desktop-nav">{nav.map(item => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</a>)}</nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <button className="command-btn" onClick={() => setCommandOpen(true)}><Command size={14}/> <span>Navigate</span><kbd>/</kbd></button>
          <button className="mobile-menu icon-btn" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-nav" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>{nav.map(item=><a onClick={()=>setMenuOpen(false)} key={item} href={`#${item.toLowerCase().replaceAll(" ","-")}`}>{item}<ArrowUpRight size={15}/></a>)}</motion.div>}</AnimatePresence>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> OPEN TO MEANINGFUL OPPORTUNITIES <span className="eyebrow-line"/></div>
          <Reveal><h1>Turning customer<br/><em>experiences</em> into<br/><span className="gradient-text">business insight.</span></h1></Reveal>
          <Reveal delay={.12}><p className="hero-lede">An experienced customer experience professional building an analytical future.</p></Reveal>
          <Reveal delay={.2}><p className="hero-sub">Ishpreet Kaur · MBA — Business Analytics · 3+ years in customer experience & premium travel operations.</p></Reveal>
          <Reveal delay={.28}><div className="hero-actions"><a className="button button-primary" href="#experience">Explore my journey <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Let’s connect <ArrowDownRight size={16}/></a></div></Reveal>
          <div className="hero-meta"><span><MapPin size={14}/> Jalandhar, Punjab, India</span><span><span className="meta-dot"/> Customer-first. Insight-led.</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="visual-orbit orbit-c"/>
          <div className="visual-core"><div className="core-grid"/><img className="core-photo" src="/ishpreet-profile-2026.jpg" alt="Ishpreet Kaur" /><div className="core-caption">PEOPLE <span>×</span> PROCESS <span>×</span> INSIGHT</div></div>
          <div className="float-chip chip-one"><Activity size={15}/><span>Experience intelligence<small>Human-centred thinking</small></span></div>
          <div className="float-chip chip-two"><BarChart3 size={15}/><span>Analytical mindset<small>Learning through data</small></span></div>
          <div className="float-chip chip-three"><Compass size={15}/><span>Operational clarity<small>From request to resolution</small></span></div>
          <div className="visual-index">FIG. 01 — PROFESSIONAL OVERVIEW</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/><span>01 / 07</span></div>
      </section>

      <section className="intro-band">
        <div className="section-wrap intro-grid"><p>THE THROUGH-LINE</p><h2>Strong business outcomes begin with understanding <span>people, processes, and possibilities.</span></h2><ArrowDownRight className="intro-arrow"/></div>
      </section>

      <section className="section-wrap section-pad" id="about">
        <SectionLabel>01 / ABOUT</SectionLabel>
        <div className="about-grid">
          <Reveal><div className="about-heading"><h2>Beyond customer service.<br/><span className="serif-italic">Into business intelligence.</span></h2><div className="portrait-placeholder portrait-photo"><div className="portrait-ring"/><img src="/ishpreet-profile-2026.jpg" alt="Ishpreet Kaur professional portrait" /><span>Ishpreet Kaur · PROFESSIONAL PROFILE</span></div></div></Reveal>
          <Reveal delay={.12}><div className="about-content"><p className="large-copy">I’m Ishpreet Kaur, an MBA student specializing in Business Analytics with more than three years of experience in customer experience and premium travel operations.</p><p>My professional journey has given me practical exposure to customer relationship management, operational coordination, complex case handling, and stakeholder communication.</p><p>As I continue developing my analytical capabilities, I am particularly interested in understanding how business intelligence and data-driven decision-making can improve customer experiences and operational performance.</p><p>I believe that strong business outcomes begin with understanding people, processes, and possibilities.</p>
            <div className="interest-list"><span>AREAS OF INTEREST</span>{["Business Analytics","Customer Experience","Business Intelligence","Operations Management","Process Improvement","Business Strategy"].map(x=><b key={x}>{x}<ArrowUpRight size={13}/></b>)}</div>
          </div></Reveal>
        </div>
        <div className="education-row">
          <div className="education-title"><GraduationCap/><span>EDUCATION</span></div>
          <div className="education-item"><span className="edu-year">PURSUING</span><h3>Master of Business Administration</h3><p>Business Analytics · Lovely Professional University</p></div>
          <div className="education-item"><span className="edu-year">UNDERGRADUATE</span><h3>Bachelor of Commerce</h3><p>Delhi University · School of Open Learning</p></div>
        </div>
      </section>

      <section className="section-wrap section-pad" id="experience">
        <SectionLabel>02 / EXPERIENCE</SectionLabel>
        <div className="section-heading-row"><div><h2>Experience built.<br/><span className="serif-italic">Perspective evolving.</span></h2></div><p className="section-aside">Over three years of navigating customer needs, travel operations and service delivery in a fast-paced international environment.</p></div>
        <div className="experience-card">
          <div className="experience-top"><div><span className="pill"><span className="live-dot"/> FEB 2023 — PRESENT</span><h3>Senior Customer Experience Executive</h3><p>Teleperformance India <span className="muted-separator">/</span> Apple Leisure Group (Client Account)</p></div><div className="experience-symbol"><BriefcaseBusiness size={27}/><span>01</span></div></div>
          <div className="experience-divider"/>
          <p className="experience-summary">Delivering premium customer experiences for international travelers through end-to-end travel request management, complex case resolution, stakeholder coordination, and proactive customer support.</p>
          <div className="responsibility-grid">{[
            ["01","Travel request management","Reservations, itinerary modifications, cancellations and special assistance."],
            ["02","Complex case resolution","Taking ownership of time-sensitive concerns and driving effective resolution."],
            ["03","Stakeholder coordination","Collaborating with internal teams and external travel partners."],
            ["04","Service quality","Maintaining service standards, compliance awareness and customer expectations."],
            ["05","Client relationships","Building trust through proactive communication and thoughtful follow-through."],
            ["06","Operational agility","Balancing multiple requests in a fast-paced, target-driven environment."]
          ].map(([n,t,d])=><div className="responsibility" key={n}><span>{n}</span><div><h4>{t}</h4><p>{d}</p></div><ArrowUpRight size={15}/></div>)}</div>
          <div className="experience-foot"><span>CORE THEMES</span><div>{["Customer ownership","Premium servicing","Travel operations","Cross-functional teamwork"].map(t=><b key={t}>{t}</b>)}</div></div>
        </div>
      </section>

      <section className="expertise-section" id="expertise">
        <div className="section-wrap section-pad"><SectionLabel>03 / EXPERTISE</SectionLabel>
          <div className="section-heading-row"><h2>A connected<br/><span className="serif-italic">skills universe.</span></h2><p className="section-aside">A blend of practical service experience, business capabilities and developing analytical competencies.</p></div>
          <div className="skills-layout"><div className="skill-tabs">{Object.keys(skills).map((s,i)=><button key={s} className={activeSkill===s?"active":""} onClick={()=>setActiveSkill(s)}><span>0{i+1}</span>{s}<ArrowUpRight size={15}/></button>)}</div>
            <div className="skill-field"><div className="skill-field-head"><span>CAPABILITY CLUSTER</span><span>{skills[activeSkill as keyof typeof skills].length.toString().padStart(2,"0")} SKILLS</span></div><AnimatePresence mode="wait"><motion.div key={activeSkill} className="skill-nodes" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.22}}>{skills[activeSkill as keyof typeof skills].map((s,i)=><motion.div whileHover={{y:-4,scale:1.025}} className={`skill-node node-${i%4}`} key={s}><span className="node-dot"/>{s}<ArrowUpRight size={12}/></motion.div>)}</motion.div></AnimatePresence>
              <div className="skill-note"><Sparkles size={15}/><p><b>Growing with intention.</b> Business analytics capabilities are developing through MBA learning and independent exploration; emerging tools are learning goals, not claimed proficiencies.</p></div>
            </div>
          </div>
          <div className="tools-strip"><div><span>TECHNICAL TOOLKIT</span><p>Tools used in everyday productivity and collaboration</p></div><div className="tool-pills">{["Microsoft Excel","PowerPoint","Word","CRM Systems","Google Workspace","AI Productivity Tools"].map(t=><b key={t}>{t}</b>)}</div></div>
          <div className="tools-strip emerging"><div><span>EMERGING ANALYTICAL TOOLS</span><p>Learning goals to deepen analytical practice</p></div><div className="tool-pills">{["Power BI","Tableau","SQL","Advanced Excel Analytics"].map(t=><b key={t}>{t}<span>LEARNING GOAL</span></b>)}</div></div>
        </div>
      </section>

      <section className="section-wrap section-pad" id="journey">
        <SectionLabel>04 / CUSTOMER JOURNEY</SectionLabel>
        <div className="section-heading-row"><h2>Every interaction<br/><span className="serif-italic">is a moment that matters.</span></h2><p className="section-aside">A premium travel customer journey, from the first request to a relationship built on trust.</p></div>
        <div className="journey-layout"><div className="journey-list">{journey.map((j,i)=><button key={j[0]} onClick={()=>setActiveJourney(i)} className={activeJourney===i?"journey-step selected":"journey-step"}><span className="journey-number">{j[0]}</span><span>{j[1]}</span><span className="journey-step-dot"/><ArrowUpRight size={15}/></button>)}</div>
          <div className="journey-detail"><div className="journey-detail-top"><span>JOURNEY TOUCHPOINT / {journey[activeJourney][0]}</span><Workflow size={20}/></div><div className="journey-big-number">{journey[activeJourney][0]}</div><h3>{journey[activeJourney][1]}</h3><p>{journey[activeJourney][2]}</p><div className="journey-tags">{journey[activeJourney][3].split(" · ").map(t=><b key={t}>{t}</b>)}</div><div className="journey-progress">{journey.map((j,i)=><button aria-label={`Show stage ${i+1}`} onClick={()=>setActiveJourney(i)} className={i<=activeJourney?"filled":""} key={j[0]}/>)}</div><div className="journey-next"><span>SELECT A STAGE TO EXPLORE</span><span>{String(activeJourney+1).padStart(2,"0")} / 07</span></div></div></div>
      </section>

      <section className="analytics-section" id="analytics-lab"><div className="section-wrap section-pad"><SectionLabel>05 / ANALYTICS LAB</SectionLabel>
        <div className="section-heading-row"><div><h2>Experience meets<br/><span className="serif-italic">intelligence.</span></h2></div><div className="section-aside"><span className="demo-label"><span className="live-dot"/> FICTIONAL DEMONSTRATION DATA</span><p>A sample command centre exploring how service data can support better operational decisions. These figures are illustrative only and are not employer performance results.</p></div></div>
        <div className="dashboard">
          <div className="dashboard-head"><div><span className="dashboard-kicker"><Activity size={14}/> SERVICE INTELLIGENCE / DEMO</span><h3>Customer experience overview</h3><p>Illustrative operational snapshot · 2026</p></div><div className="dashboard-controls"><select value={period} onChange={e=>setPeriod(e.target.value)} aria-label="Select date range"><option>6 months</option><option>3 months</option></select><span className="sample-badge">SAMPLE DATA</span></div></div>
          <div className="kpi-grid">{[{label:"Cases resolved",value:"1,284",change:"+8.2%",icon:<CheckCircle2/>},{label:"Illustrative satisfaction",value:"86.4%",change:"+3.1 pts",icon:<Users/>},{label:"Avg. resolution time",value:"4.8h",change:"−0.6h",icon:<Activity/>},{label:"Open case share",value:"12.6%",change:"−2.4 pts",icon:<TrendingUp/>}].map(k=><div className="kpi" key={k.label}><div className="kpi-top"><span>{k.label}</span>{k.icon}</div><strong>{k.value}</strong><small><ArrowUpRight size={12}/>{k.change} <span>vs. prior period</span></small></div>)}</div>
          <div className="charts-grid"><div className="chart-panel"><div className="chart-title"><div><h4>Service trend</h4><p>Illustrative resolution and satisfaction index</p></div><span className="chart-legend"><i/> Resolved <i className="cyan-dot"/> Satisfaction</span></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={filteredTrend} margin={{top:10,right:8,left:-22,bottom:0}}><defs><linearGradient id="blueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4263ff" stopOpacity={.2}/><stop offset="95%" stopColor="#4263ff" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#e9ebf0"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:"#9095a2",fontSize:11}}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#9095a2",fontSize:11}}/><Tooltip contentStyle={{border:"1px solid #e8eaf0",borderRadius:12,fontSize:12}}/><Area type="monotone" dataKey="resolved" stroke="#4263ff" strokeWidth={2.5} fill="url(#blueFill)"/><Area type="monotone" dataKey="satisfaction" stroke="#64c9d7" strokeWidth={2.5} fill="transparent"/></AreaChart></ResponsiveContainer></div></div>
            <div className="chart-panel"><div className="chart-title"><div><h4>Request mix</h4><p>Share by illustrative request category</p></div><select className="small-select" value={filter} onChange={e=>setFilter(e.target.value)}><option>All requests</option>{categories.map(c=><option key={c.name}>{c.name}</option>)}</select></div><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={filteredCategories} dataKey="value" nameKey="name" innerRadius={62} outerRadius={87} paddingAngle={4} stroke="none">{filteredCategories.map((c,i)=><Cell key={c.name} fill={["#4263ff","#70cbd7","#a8a5ff","#c9cedb"][i%4]}/>)}</Pie><Tooltip formatter={(v)=>`${v}%`}/></PieChart></ResponsiveContainer><div className="donut-center"><strong>{filter==="All requests"?"100%":`${filteredCategories[0]?.value ?? 0}%`}</strong><span>{filter==="All requests"?"REQUESTS":"CATEGORY SHARE"}</span></div></div><div className="category-legend">{filteredCategories.map((c,i)=><div key={c.name}><i style={{background:["#4263ff","#70cbd7","#a8a5ff","#c9cedb"][categories.indexOf(c)]}}/><span>{c.name}</span><b>{c.value}%</b></div>)}</div></div>
          </div>
          <div className="dashboard-foot"><span><span className="live-dot"/> INTERACTIVE SAMPLE ENVIRONMENT</span><span>All metrics are synthetic · For portfolio demonstration only</span></div>
        </div>
      </div></section>

      <section className="section-wrap section-pad" id="projects"><SectionLabel>06 / SELECTED WORK</SectionLabel>
        <div className="section-heading-row"><h2>Turning experience<br/><span className="serif-italic">into insights.</span></h2><p className="section-aside">Conceptual case studies and independent explorations that connect customer experience with analytical thinking.</p></div>
        <div className="project-list">{caseStudies.map((p,i)=><div className={`project-row ${activeProject===i?"expanded":""}`} key={p.n}><button className="project-trigger" onClick={()=>setActiveProject(activeProject===i?null:i)}><span className="project-number">{p.n}</span><span className="project-main"><small>{p.type} · CONCEPTUAL EXPLORATION</small><strong>{p.title}</strong><em>{p.desc}</em></span><span className="project-open">{activeProject===i?<X/>:<ArrowUpRight/>}</span></button><AnimatePresence>{activeProject===i&&<motion.div className="project-detail" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><p>{p.detail}</p><div>{p.tags.map(t=><b key={t}>{t}</b>)}</div><span>INDEPENDENT CONCEPT / NOT AN EMPLOYER PROJECT</span></motion.div>}</AnimatePresence></div>)}</div>
        <div className="project-disclaimer"><Sparkles size={16}/><p>These are proposed portfolio explorations, not confirmed completed client projects. Any future findings, datasets or tool claims will be added only when genuinely completed and validated.</p></div>
      </section>


      <section className="certificates-section" id="certificates"><div className="section-wrap section-pad"><SectionLabel>07 / CERTIFICATIONS & LEARNING</SectionLabel>
        <div className="section-heading-row"><div><h2>Learning that<br/><span className="serif-italic">keeps moving.</span></h2></div><div className="section-aside"><p>Course completions across business analysis, data analytics, productivity tools and emerging technologies.</p><span className="certificate-count">20 CERTIFICATES · 2 ISSUERS</span></div></div>
        <div className="certificate-list">{certificates.map((c,i)=><article className="certificate-list-card" key={c.title}><span className="certificate-list-number">{String(i+1).padStart(2,"0")}</span><div className="certificate-list-main"><span>{c.category.toUpperCase()} · {c.issuer.toUpperCase()}</span><h3>{c.title}</h3><div className="certificate-list-skills">{c.skills.map(skill=><b key={skill}>{skill}</b>)}</div><a className="certificate-download" href={`/certificates/${c.file}`} download><Download size={14}/> Download certificate <ArrowUpRight size={13}/></a></div><time>{c.date}</time></article>)}</div>
        <p className="certificate-note"><CheckCircle2 size={15}/> Certificate titles, issuers, dates and durations are transcribed from the uploaded certificates. Skills are concise portfolio tags inferred from the course titles where the certificate does not list specific skills. Duplicate copies were consolidated.</p>
      </div></section>

      <section className="languages-band"><div className="section-wrap languages-inner"><div><span>COMMUNICATION</span><h3>Connecting across<br/><i>cultures and contexts.</i></h3></div><div className="language-items">{["English","Hindi","Punjabi"].map((l,i)=><div key={l}><span>0{i+1}</span><b>{l}</b><ArrowUpRight size={16}/></div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap section-pad"><SectionLabel>08 / CONTACT</SectionLabel><div className="contact-heading"><h2>Let’s create better<br/><span className="serif-italic">experiences together.</span></h2><p>Interested in customer experience, business analytics, operations, or meaningful business opportunities? Let’s connect.</p></div>
        <div className="contact-grid"><div className="contact-info"><a href="mailto:ishpreetk27@gmail.com" className="contact-line"><span><Mail/></span><div><small>EMAIL</small><b>ishpreetk27@gmail.com</b></div><ArrowUpRight/></a><a href="tel:+917527894217" className="contact-line"><span><Phone/></span><div><small>PHONE</small><b>+91 7527894217</b></div><ArrowUpRight/></a><div className="contact-line"><span><MapPin/></span><div><small>LOCATION</small><b>Jalandhar, Punjab, India</b></div></div><div className="social-placeholder"><Linkedin size={18}/><div><b>LinkedIn profile</b><small>Add verified profile URL to activate</small></div><span className="coming-soon">LINK PENDING</span></div><a className="cv-note" href="/ishpreet-kaur-cv.pdf" download="Ishpreet-Kaur-CV.pdf"><Download size={17}/><p>Download CV<br/><span>Download Ishpreet’s latest CV in PDF format.</span></p><ArrowUpRight size={15}/></a></div>
          <form className="contact-form" onSubmit={submitContact}><div className="form-head"><div><span>START A CONVERSATION</span><h3>Send a message</h3></div><MessageCircle/></div><div className="form-row"><label>FULL NAME<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" required/></label><label>EMAIL ADDRESS<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" required/></label></div><label>SUBJECT<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="What would you like to discuss?" required/></label><label>MESSAGE<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message..." rows={4} required/></label>{formError&&<p className="form-error">{formError}</p>}{sent&&<p className="form-success">Your email app should open with the message prepared. If it doesn’t, email Ishpreet directly.</p>}<button className="button button-primary submit-button" type="submit">Prepare email <Send size={16}/></button><small className="form-footnote">This form uses your email application as a fallback. No message is stored on a server.</small></form>
        </div>
      </div></section>
      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">IK</span><span>Ishpreet Kaur<small>PORTFOLIO / 2026</small></span></a><p>Customer experience, with an analytical point of view.</p><a href="#home">BACK TO TOP <ArrowUpRight size={14}/></a><span>© 2026 Ishpreet Kaur</span></div></footer>

      <AnimatePresence>{commandOpen&&<motion.div className="command-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setCommandOpen(false)}><motion.div className="command-modal" initial={{opacity:0,y:12,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12}} onClick={e=>e.stopPropagation()}><div className="command-title"><Command/><span>QUICK NAVIGATION</span><kbd>ESC</kbd></div>{nav.map((n,i)=><a href={`#${n.toLowerCase().replaceAll(" ","-")}`} onClick={()=>setCommandOpen(false)} key={n}><span>0{i+1}</span>{n}<ArrowUpRight size={15}/></a>)}<p>Navigate the portfolio · Press / to open</p></motion.div></motion.div>}</AnimatePresence>
      <button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUpRight/></button>
    </main>
  );
}
