"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BarChart3, Bell, BriefcaseBusiness, Building2,
  CalendarDays, CheckCircle2, ChevronDown, CircleHelp, ClipboardList,
  Clock3, HardHat, LayoutDashboard, Menu, MessageCircle, Plus, Search,
  Send, ShieldCheck, Users, Wrench, X, Zap
} from "lucide-react";
import styles from "./eagraco.module.css";

const services = [
  "Architectural drawings", "Blocks moulding & laying", "Building construction",
  "Renovations", "Carpentry works", "Painting", "Compound design",
  "P.O.P. installation", "Tiling", "Windows design", "Swimming pool construction",
  "Borehole drilling", "Plumbing works", "Pergola installation",
  "Home security systems", "Stone wall & floor installation",
  "Solar system installation", "Massive cold room construction"
];

const projects = [
  { name: "Adum Residence", type: "Residential", status: "In progress", progress: 72, budget: "GH₵ 480,000", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85" },
  { name: "Kumasi Office Complex", type: "Commercial", status: "On track", progress: 88, budget: "GH₵ 1.25M", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=85" },
  { name: "East Legon Villa", type: "Residential", status: "Planning", progress: 18, budget: "GH₵ 760,000", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85" },
  { name: "Industrial Cold Room", type: "Industrial", status: "In progress", progress: 54, budget: "GH₵ 920,000", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&q=85" },
];

const initialMessages = [
  { from: "assistant", text: "Good day! Welcome to EAGRACO Company Limited. I can help you explore our services, request a quotation or arrange a consultation. What would you like to do?" },
];

export default function EagracoDemoPage() {
  const [view, setView] = useState<"website" | "dashboard" | "assistant">("website");
  const [dashTab, setDashTab] = useState("Overview");
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState("");
  const [showQuote, setShowQuote] = useState(false);
  const [quoteName, setQuoteName] = useState("");
  const [quotePhone, setQuotePhone] = useState("");
  const [quoteService, setQuoteService] = useState("Building construction");
  const [quoteDetails, setQuoteDetails] = useState("");

  const filteredProjects = useMemo(
    () => projects.filter((p) => (p.name + p.type + p.status).toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  function notify(text: string) {
    setToast(text);
    window.setTimeout(() => setToast(""), 3200);
  }

  function submitQuote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!quoteName.trim() || !quotePhone.trim()) {
      notify("Please add your name and phone number.");
      return;
    }
    notify("Demo enquiry captured. No message has been sent to EAGRACO.");
    setShowQuote(false);
    setQuoteName("");
    setQuotePhone("");
    setQuoteDetails("");
  }

  function sendMessage(text = message) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((old) => [...old, { from: "user", text: clean }]);
    setMessage("");
    const lower = clean.toLowerCase();
    let reply = "Thank you for contacting EAGRACO. A team member would review your requirements and follow up. This is a demonstration, so no live enquiry has been transmitted.";
    if (lower.includes("solar")) reply = "EAGRACO lists solar system installation among its services. To prepare an accurate response, please share your location, property type and estimated energy needs. A technical team member would confirm the specifications.";
    else if (lower.includes("borehole")) reply = "EAGRACO offers borehole drilling. Please share the project location, property type and whether a site assessment has been completed. A team member would then advise on the next step.";
    else if (lower.includes("quote") || lower.includes("quotation") || lower.includes("price")) reply = "I can help capture a quotation request. Please use the Request a Quote form and provide your contact details and a short project description. Final pricing is subject to assessment.";
    else if (lower.includes("service")) reply = "EAGRACO's services include building construction, architectural drawings, renovations, carpentry, tiling, plumbing, borehole drilling, solar installation, swimming pools and more. Which service are you interested in?";
    setTimeout(() => setMessages((old) => [...old, { from: "assistant", text: reply }]), 450);
  }

  return (
    <main className={styles.shell}>
      <div className={styles.demoBar}>
        <span><span className={styles.liveDot} /> MOSH DIGITAL STUDIOS · PRIVATE CLIENT DEMONSTRATION</span>
        <span>Prototype environment · Sample information only</span>
      </div>

      <header className={styles.header}>
        <a className={styles.brand} href="#home" onClick={() => setView("website")}>
          <span className={styles.brandMark}><HardHat size={23} /></span>
          <span><strong>EAGRACO</strong><small>COMPANY LIMITED</small></span>
        </a>
        <nav className={styles.nav}>
          <a href="#services" onClick={() => setView("website")}>Services</a>
          <a href="#projects" onClick={() => setView("website")}>Projects</a>
          <a href="#about" onClick={() => setView("website")}>About us</a>
          <a href="#contact" onClick={() => setView("website")}>Contact</a>
          <button className={styles.navLink} onClick={() => setView("dashboard")}>Management demo</button>
        </nav>
        <button className={styles.headerCta} onClick={() => { setView("website"); setShowQuote(true); }}>Request a quote <ArrowUpRight size={16} /></button>
        <button className={styles.mobileMenu} onClick={() => setView(view === "website" ? "dashboard" : "website")} aria-label="Switch view"><Menu /></button>
      </header>

      <div className={styles.switcher}>
        <span>DEMO WORKSPACE</span>
        <div className={styles.switchButtons}>
          <button className={view === "website" ? styles.activeSwitch : ""} onClick={() => setView("website")}><Building2 size={15}/> Website</button>
          <button className={view === "dashboard" ? styles.activeSwitch : ""} onClick={() => setView("dashboard")}><LayoutDashboard size={15}/> Management dashboard</button>
          <button className={view === "assistant" ? styles.activeSwitch : ""} onClick={() => setView("assistant")}><MessageCircle size={15}/> WhatsApp assistant</button>
        </div>
      </div>

      {view === "website" && (
        <>
          <section className={styles.hero} id="home">
            <div className={styles.heroImage} />
            <div className={styles.heroShade} />
            <div className={styles.heroContent}>
              <div className={styles.eyebrow}><span /> ENGINEERING · CONSTRUCTION · PROJECT DELIVERY</div>
              <h1>Building modern spaces.<br/><em>Creating lasting value.</em></h1>
              <p>From concept to completion, EAGRACO delivers construction and engineering solutions shaped around quality, safety and precision.</p>
              <div className={styles.heroActions}>
                <button className={styles.primaryButton} onClick={() => setShowQuote(true)}>Start your project <ArrowRight size={17}/></button>
                <a className={styles.ghostButton} href="#projects">Explore our work <ArrowUpRight size={16}/></a>
              </div>
              <div className={styles.heroProof}>
                <span><ShieldCheck size={17}/> Quality-led delivery</span>
                <span><Clock3 size={17}/> Project-focused</span>
                <span><Users size={17}/> Client partnership</span>
              </div>
            </div>
            <div className={styles.heroNote}><span>01 / 03</span><strong>Built around your vision.</strong><small>Illustrative company website concept</small></div>
          </section>

          <section className={styles.trustStrip}>
            <div><ShieldCheck/><strong>Quality workmanship</strong><small>Attention to detail</small></div>
            <div><Zap/><strong>Innovative solutions</strong><small>Modern methods</small></div>
            <div><HardHat/><strong>Safety first</strong><small>Responsible delivery</small></div>
            <div><Clock3/><strong>Project discipline</strong><small>Clear milestones</small></div>
          </section>

          <section className={styles.section} id="about">
            <div className={styles.sectionIntro}>
              <div className={styles.eyebrowDark}>WHO WE ARE</div>
              <h2>Engineering your future<br/><em>with precision.</em></h2>
            </div>
            <div className={styles.aboutCopy}>
              <p className={styles.lead}>EAGRACO Company Limited is presented as a multidisciplinary engineering and construction company serving residential, commercial and industrial needs.</p>
              <p>This demonstration shows how the company can communicate its capabilities through a clear digital experience — helping prospective clients understand services, view project work and make an enquiry.</p>
              <button className={styles.textButton} onClick={() => setShowQuote(true)}>Discuss a project <ArrowRight size={16}/></button>
            </div>
          </section>

          <section className={styles.servicesSection} id="services">
            <div className={styles.sectionHeading}>
              <div><div className={styles.eyebrowDark}>WHAT WE DO</div><h2>Solutions for every <em>build.</em></h2></div>
              <p>Explore the range of construction and engineering services shown in the EAGRACO company profile.</p>
            </div>
            <div className={styles.serviceGrid}>
              {services.map((service, i) => (
                <button className={styles.serviceCard} key={service} onClick={() => { setQuoteService(service); setShowQuote(true); }}>
                  <span className={styles.serviceNo}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.serviceIcon}><Wrench size={18}/></span>
                  <strong>{service}</strong>
                  <ArrowUpRight size={16} className={styles.serviceArrow}/>
                </button>
              ))}
            </div>
          </section>

          <section className={styles.projectSection} id="projects">
            <div className={styles.sectionHeading}>
              <div><div className={styles.eyebrowLight}>SELECTED WORK · SAMPLE GALLERY</div><h2>Projects that speak<br/><em>for themselves.</em></h2></div>
              <p>Illustrative project cards show how EAGRACO's real completed and ongoing work can be presented once approved photographs and project details are supplied.</p>
            </div>
            <div className={styles.projectGallery}>
              {projects.slice(0,3).map((p, i) => <article className={styles.galleryCard} key={p.name}>
                <div className={styles.galleryImage} style={{backgroundImage: `url(${p.image})`}}><span>0{i+1} / PROJECT CONCEPT</span></div>
                <div className={styles.galleryCaption}><div><small>{p.type.toUpperCase()}</small><h3>{p.name}</h3></div><ArrowUpRight/></div>
              </article>)}
            </div>
          </section>

          <section className={styles.ctaBand}>
            <div><div className={styles.eyebrowLight}>HAVE A PROJECT IN MIND?</div><h2>Let's build something<br/><em>that lasts.</em></h2></div>
            <button className={styles.lightButton} onClick={() => setShowQuote(true)}>Request a consultation <ArrowUpRight size={17}/></button>
          </section>

          <section className={styles.contactSection} id="contact">
            <div><div className={styles.eyebrowDark}>CONTACT EAGRACO</div><h2>Let's talk about<br/><em>your next project.</em></h2><p>Use the published company contact details below. For a quotation, include your project location and a short description of the work required.</p></div>
            <div className={styles.contactDetails}>
              <a href="tel:+233322499798"><span>CALL</span><strong>0322 499 798</strong></a>
              <a href="tel:+233273384137"><span>CALL</span><strong>0273 384 137</strong></a>
              <a href="https://wa.me/233591485069" target="_blank" rel="noreferrer"><span>WHATSAPP</span><strong>0591 485 069 <ArrowUpRight size={15}/></strong></a>
              <a href="https://www.eagraco.com" target="_blank" rel="noreferrer"><span>WEBSITE</span><strong>www.eagraco.com <ArrowUpRight size={15}/></strong></a>
              <div className={styles.addressLine}><span>KUMASI</span><strong>P.O. Box KS 15262 · GPS: AK-612-1457 · Kumasi Adum</strong></div>
              <div className={styles.addressLine}><span>ACCRA</span><strong>Asafomame Serwah Plaza · Spintex Road, Batsona</strong></div>
            </div>
          </section>
          <footer className={styles.footer}>
            <div className={styles.footerBrand}><span className={styles.brandMark}><HardHat size={23}/></span><div><strong>EAGRACO</strong><small>COMPANY LIMITED</small></div></div>
            <p>Engineering your future with precision.</p>
            <div className={styles.footerMeta}><span>Corporate website concept</span><span>Built by MOSH Digital Studios · Prototype</span></div>
          </footer>
        </>
      )}

      {view === "dashboard" && (
        <section className={styles.dashboard}>
          <aside className={styles.sidebar}>
            <div className={styles.sideLabel}>WORKSPACE</div>
            {["Overview", "Projects", "Quotations", "Customers"].map((tab) => <button key={tab} onClick={() => setDashTab(tab)} className={dashTab === tab ? styles.sideActive : ""}>{tab === "Overview" ? <BarChart3/> : tab === "Projects" ? <BriefcaseBusiness/> : tab === "Quotations" ? <ClipboardList/> : <Users/>}{tab}</button>)}
            <div className={styles.sideLabel}>SYSTEM</div>
            <button onClick={() => notify("Settings are illustrative in this prototype.")}><Wrench/> Settings</button>
            <div className={styles.sideFoot}><span className={styles.avatar}>EA</span><div><strong>EAGRACO Admin</strong><small>Demo workspace</small></div></div>
          </aside>
          <div className={styles.dashMain}>
            <div className={styles.dashTop}><div><div className={styles.eyebrowDark}>MANAGEMENT WORKSPACE / DEMO</div><h2>{dashTab === "Overview" ? "Good afternoon, Management" : dashTab}</h2><p>Here is a snapshot of your business activity.</p></div><div className={styles.dashActions}><span className={styles.datePill}><CalendarDays size={15}/> 19 Dec 2026</span><button className={styles.iconButton} onClick={() => notify("No new notifications in this demo.")}><Bell size={17}/></button></div></div>
            {dashTab === "Overview" && <>
              <div className={styles.metricGrid}>
                <div className={styles.metricCard}><span>ACTIVE PROJECTS</span><strong>08</strong><small className={styles.metricGood}>+2 this quarter</small><BriefcaseBusiness/></div>
                <div className={styles.metricCard}><span>OPEN QUOTATIONS</span><strong>14</strong><small>GH₵ 2.4M pipeline value</small><ClipboardList/></div>
                <div className={styles.metricCard}><span>NEW ENQUIRIES</span><strong>26</strong><small className={styles.metricGood}>+18% this month</small><Users/></div>
                <div className={styles.metricCard}><span>ON-TIME DELIVERY</span><strong>92%</strong><small>Illustrative performance</small><Clock3/></div>
              </div>
              <div className={styles.dashColumns}>
                <div className={styles.panel}><div className={styles.panelHead}><div><h3>Project portfolio</h3><p>Progress across selected projects</p></div><button onClick={() => setDashTab("Projects")}>View all <ArrowUpRight size={14}/></button></div>
                  {projects.slice(0,3).map((p) => <div className={styles.projectRow} key={p.name}><div className={styles.projectThumb} style={{backgroundImage:`url(${p.image})`}}/><div className={styles.projectInfo}><strong>{p.name}</strong><small>{p.type} · {p.status}</small><div className={styles.progressTrack}><span style={{width:p.progress+"%"}}/></div></div><b>{p.progress}%</b></div>)}
                </div>
                <div className={styles.panel}><div className={styles.panelHead}><div><h3>Recent activity</h3><p>Latest workspace updates</p></div></div>
                  <div className={styles.activity}><span className={styles.activityIcon}><Users/></span><div><strong>New customer enquiry</strong><small>Residential construction · 10:42 AM</small></div></div>
                  <div className={styles.activity}><span className={styles.activityIcon}><ClipboardList/></span><div><strong>Quotation prepared</strong><small>Solar installation · Yesterday</small></div></div>
                  <div className={styles.activity}><span className={styles.activityIcon}><CheckCircle2/></span><div><strong>Milestone completed</strong><small>Adum Residence · 17 Dec</small></div></div>
                  <div className={styles.activity}><span className={styles.activityIcon}><CalendarDays/></span><div><strong>Site inspection scheduled</strong><small>Kumasi Office Complex · 22 Dec</small></div></div>
                </div>
              </div>
            </>}
            {dashTab === "Projects" && <div className={styles.panel}><div className={styles.panelHead}><div><h3>Project register</h3><p>Illustrative project records — replace with EAGRACO's verified data.</p></div><button onClick={() => notify("New project creation is a prototype interaction.")}><Plus size={14}/> Add project</button></div><div className={styles.searchBox}><Search size={16}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search projects..." /></div><div className={styles.tableWrap}><table><thead><tr><th>PROJECT</th><th>TYPE</th><th>STATUS</th><th>PROGRESS</th><th>EST. BUDGET</th></tr></thead><tbody>{filteredProjects.map(p=><tr key={p.name}><td><strong>{p.name}</strong></td><td>{p.type}</td><td><span className={styles.statusPill}>{p.status}</span></td><td>{p.progress}%</td><td>{p.budget}</td></tr>)}</tbody></table></div></div>}
            {dashTab === "Quotations" && <div className={styles.panel}><div className={styles.panelHead}><div><h3>Quotation pipeline</h3><p>Sample sales opportunities and their current stages.</p></div><button onClick={() => notify("Quotation creation is a prototype interaction.")}><Plus size={14}/> New quotation</button></div><div className={styles.tableWrap}><table><thead><tr><th>REFERENCE</th><th>CUSTOMER</th><th>SERVICE</th><th>VALUE</th><th>STAGE</th></tr></thead><tbody><tr><td>QT-026</td><td>Akua Mensah</td><td>Residential build</td><td>GH₵ 380,000</td><td><span className={styles.statusPill}>Review</span></td></tr><tr><td>QT-025</td><td>Northgate Ltd.</td><td>Solar installation</td><td>GH₵ 145,000</td><td><span className={styles.statusPill}>Sent</span></td></tr><tr><td>QT-024</td><td>Kwame Osei</td><td>Borehole drilling</td><td>GH₵ 28,000</td><td><span className={styles.statusPill}>Follow-up</span></td></tr></tbody></table></div></div>}
            {dashTab === "Customers" && <div className={styles.panel}><div className={styles.panelHead}><div><h3>Customer directory</h3><p>Sample contacts for demonstration only.</p></div><button onClick={() => notify("Customer creation is a prototype interaction.")}><Plus size={14}/> Add customer</button></div><div className={styles.tableWrap}><table><thead><tr><th>CUSTOMER</th><th>CONTACT</th><th>INTEREST</th><th>LAST ACTIVITY</th></tr></thead><tbody><tr><td><strong>Akua Mensah</strong></td><td>024 XXX XXXX</td><td>Residential construction</td><td>Today</td></tr><tr><td><strong>Northgate Ltd.</strong></td><td>020 XXX XXXX</td><td>Solar installation</td><td>Yesterday</td></tr><tr><td><strong>Kwame Osei</strong></td><td>055 XXX XXXX</td><td>Borehole drilling</td><td>17 Dec 2026</td></tr></tbody></table></div></div>}
            <div className={styles.demoNotice}><CircleHelp size={16}/><span><strong>Prototype data:</strong> All figures, customers, project names and activities are illustrative. No live EAGRACO records are connected.</span></div>
          </div>
        </section>
      )}

      {view === "assistant" && (
        <section className={styles.assistantPage}>
          <div className={styles.assistantIntro}><div className={styles.eyebrowDark}>CUSTOMER ENGAGEMENT · DEMO</div><h2>Meet the EAGRACO<br/><em>WhatsApp assistant.</em></h2><p>A sample customer conversation showing how enquiries can be captured, organized and routed to the right team.</p><div className={styles.assistantBenefits}><span><CheckCircle2/> Service information</span><span><CheckCircle2/> Enquiry capture</span><span><CheckCircle2/> Human handover</span></div></div>
          <div className={styles.phone}>
            <div className={styles.phoneHeader}><div className={styles.phoneAvatar}><HardHat/></div><div><strong>EAGRACO Company Limited</strong><small><span/> Demo assistant · not connected to WhatsApp</small></div><ChevronDown/></div>
            <div className={styles.chatArea}>
              <div className={styles.chatDay}>TODAY</div>
              {messages.map((m,i)=><div key={i} className={m.from === "user" ? styles.userBubble : styles.botBubble}>{m.text}<small>{m.from === "user" ? "You · " : "EAGRACO Assistant · "}12:{String(10+i).padStart(2,"0")}</small></div>)}
              <div className={styles.quickReplies}><span>TRY A QUESTION</span>{["What services do you offer?","I need a solar quotation","I need borehole drilling"].map(q=><button key={q} onClick={()=>sendMessage(q)}>{q}</button>)}</div>
            </div>
            <form className={styles.chatComposer} onSubmit={(e)=>{e.preventDefault();sendMessage();}}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Type a message..." /><button type="submit" aria-label="Send message"><Send size={18}/></button></form>
          </div>
        </section>
      )}

      {showQuote && <div className={styles.modalBackdrop} onClick={()=>setShowQuote(false)}><div className={styles.quoteModal} onClick={e=>e.stopPropagation()}><button className={styles.modalClose} onClick={()=>setShowQuote(false)}><X/></button><div className={styles.eyebrowDark}>LET'S DISCUSS YOUR PROJECT</div><h2>Request a <em>quotation.</em></h2><p>Share a few details and the EAGRACO team can review your request. This form is a local demonstration only.</p><form onSubmit={submitQuote}><label>Full name<input value={quoteName} onChange={e=>setQuoteName(e.target.value)} placeholder="Your name" required/></label><label>Phone / WhatsApp<input value={quotePhone} onChange={e=>setQuotePhone(e.target.value)} placeholder="e.g. 024 XXX XXXX" required/></label><label>Service required<select value={quoteService} onChange={e=>setQuoteService(e.target.value)}>{services.map(s=><option key={s}>{s}</option>)}</select></label><label>Project details<textarea value={quoteDetails} onChange={e=>setQuoteDetails(e.target.value)} placeholder="Briefly describe your project..." rows={3}/></label><button type="submit" className={styles.primaryButton}>Submit demo enquiry <ArrowRight size={16}/></button></form></div></div>}
      {toast && <div className={styles.toast}><CheckCircle2 size={17}/>{toast}</div>}
      <div className={styles.prototypeFoot}>DEMONSTRATION ONLY · SAMPLE DATA · NOT AN OPERATIONAL EAGRACO SYSTEM</div>
    </main>
  );
}
