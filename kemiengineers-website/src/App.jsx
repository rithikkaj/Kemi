import { useMemo, useState } from 'react'
import {
  Zap,
  HardHat,
  ShieldCheck,
  Users,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Check,
  Building2,
  Settings2,
  Cable,
  Wrench,
  ThermometerSun,
  Droplets,
  Waves,
  LayoutGrid,
  ClipboardCheck,
  TrendingUp,
  CheckCircle2,
  Building,
  Factory,
  GraduationCap,
  Home,
  Cpu,
  Globe,
  Heart
} from 'lucide-react'

// Import generated assets for high-fidelity rendering
import electricalPanelImg from './assets/electrical_panel_room.png'
import hvacChillersImg from './assets/hvac_chillers_roof.png'
import transformerYardImg from './assets/transformer_yard.png'

const socials = [
  { label: 'Mobile', icon: Phone, value: '+91 99763 49753' },
  { label: 'Email', icon: Mail, value: 'sakthivel@kemiengineers.com' },
  {
    label: 'Address',
    icon: MapPin,
    value: 'No.11, First Floor, Kamraj Salai, Gandhi Nagar, Kolathur, Chennai, Tamil Nadu',
  },
]

const sections = [
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Our Services' },
  { id: 'industries', label: 'Industries We Serve' },
  { id: 'why', label: 'Why Choose Us' },
  { id: 'process', label: 'Methodology' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact Us' },
]

// Custom Vector Logo Component to match the brochure logo exactly
export function Logo({ className = "h-11", dark = false }) {
  return (
    <div className="flex items-center gap-3">
      {/* Circle Emblem with Lightning Bolt Cutout mask */}
      <svg viewBox="0 0 100 100" className={`${className} flex-shrink-0`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <mask id="kemi-logo-mask">
            {/* White parts of the mask are transparently visible */}
            <rect width="100" height="100" fill="white" />
            {/* The lightning bolt cutout in black */}
            <path
              d="M 52 10 L 33 50 L 47 50 L 38 90 L 67 46 L 51 46 Z"
              fill="black"
            />
          </mask>
        </defs>
        <g mask="url(#kemi-logo-mask)">
          {/* Left arc of the circle (Charcoal in light mode, white in dark/footer mode) */}
          <path d="M 50 10 A 40 40 0 0 0 50 90 Z" fill={dark ? "#ffffff" : "#1a1d20"} />
          {/* Right arc of the circle (Brand Orange) */}
          <path d="M 50 10 A 40 40 0 0 1 50 90 Z" fill="#eb5424" />
        </g>
      </svg>
      
      {/* Brand Text Stack */}
      <div className="leading-none flex flex-col justify-center select-none">
        <span className={`text-[19px] font-[900] tracking-tight ${dark ? 'text-white' : 'text-kemicharcoal-900'}`}>KEMI</span>
        <span className="text-[19px] font-[900] tracking-tight text-kemiprimary-500 mt-[1px]">ENGINEERS</span>
        <span className={`text-[7px] font-bold tracking-[0.14em] mt-1 whitespace-nowrap ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          MEP & ELECTRICAL TURNKEY SOLUTIONS
        </span>
      </div>
    </div>
  )
}

function Nav({ onNav }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
        <div className="rounded-2xl border border-slate-200/50 bg-white/85 backdrop-blur-md shadow-soft">
          <div className="flex items-center justify-between px-5 py-3">
            
            {/* Logo */}
            <a href="#" className="hover:opacity-90 transition-opacity" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <Logo className="h-10" />
            </a>

            {/* Desktop Nav links */}
            <nav className="hidden items-center gap-7 lg:flex">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNav?.(s.id)
                  }}
                  className="text-[14px] font-semibold text-slate-600 transition-colors hover:text-kemiprimary-500"
                >
                  {s.label}
                </a>
              ))}
            </nav>

            {/* Action CTA Button */}
            <div className="hidden items-center gap-2 lg:flex">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onNav?.('contact')
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-kemiprimary-500 to-kemiprimary-600 hover:from-kemiprimary-600 hover:to-kemiprimary-700 px-5 py-2.5 text-xs font-bold text-white shadow-soft transition-all duration-300 hover:shadow-highlight hover:-translate-y-[1px]"
              >
                Get a Quote <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Mobile Menu button */}
            <button
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100 lg:hidden transition-colors"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
            >
              <LayoutGrid className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Navigation Panel */}
          {open && (
            <div className="border-t border-slate-100 px-5 pb-5 pt-3 lg:hidden">
              <div className="flex flex-col gap-2.5">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(false)
                      onNav?.(s.id)
                    }}
                    className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-kemiprimary-500 transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    onNav?.('contact')
                  }}
                  className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-kemiprimary-500 py-3 text-sm font-bold text-white shadow-soft"
                >
                  Get a Quote <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function SectionHeading({ kicker, title, desc, centered = false }) {
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''} mb-12`}>
      {kicker && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-kemiprimary-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-kemiprimary-600 mb-4 border border-kemiprimary-100/50">
          {kicker}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-kemicharcoal-900 sm:text-4xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-lg text-slate-500 font-medium leading-relaxed">{desc}</p>}
    </div>
  )
}

export default function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [status, setStatus] = useState({ type: 'idle', msg: '' })

  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 100
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const servicesElectrical = useMemo(
    () => [
      'HT & LT Electrical Installations',
      'Transformer Supply & Installation',
      'HT Panels / RMU / RMG Panels',
      'PCC & MCC Panels',
      'APFC Panels',
      'DG Synchronization Panels',
      'Cable Laying & Termination Works',
      'Earthing & Lightning Protection',
      'Street Lighting Systems',
      'Indoor & Outdoor Electrification',
    ],
    [],
  )

  const servicesMEP = useMemo(
    () => [
      'HVAC Systems (Heating & Cooling)',
      'Central Air Conditioning & Ducting',
      'Ventilation & Exhaust Systems',
      'Fire Fighting & Sprinkler Systems',
      'Fire Alarm & Safety Compliance',
      'Plumbing & Drainage Solutions',
      'Water Supply & Sewage Networks',
      'Mechanical Utility Piping Works',
      'Industrial Mechanical Installations',
    ],
    [],
  )

  const servicesTurnkey = useMemo(
    () => [
      'Detailed Engineering & Feasibility Design',
      'High-quality Procurement & Vendor Sourcing',
      'Testing & Pre-Commissioning Support',
      'Comprehensive Project Management Office',
      'Annual Maintenance Contracts (AMC)',
      'Site Supervision & Compliance Checks',
      'Lifecycle Upgrades & Modifications',
    ],
    [],
  )

  const industries = useMemo(
    () => [
      { name: 'Hospitals & Healthcare', desc: 'Surgical theaters, ICU critical panels, cleanroom filtration systems, UPS backup.', icon: Heart },
      { name: 'Commercial Buildings', desc: 'Multi-story corporate offices, malls, showrooms, and retail towers MEP planning.', icon: Building },
      { name: 'Industrial Plants', desc: 'Heavy manufacturing plants, chemical units, warehouse storage, production line power.', icon: Factory },
      { name: 'Educational Institutions', desc: 'Large universities, colleges, laboratories, server centers, and lecture halls.', icon: GraduationCap },
      { name: 'Residential Projects', desc: 'High-rise apartment societies, gated villa townships, backup utilities grid.', icon: Home },
      { name: 'IT Parks & Tech Hubs', desc: 'Tier 3/4 data facilities, large-scale air cooling HVAC, redundant power stations.', icon: Cpu },
    ],
    [],
  )

  const whyChoose = useMemo(
    () => [
      { title: 'Experienced Engineering Team', desc: 'Staffed by certified MEP professionals and electrical project engineers.' },
      { title: 'Quality Assured Execution', desc: 'Adhering strictly to national/international engineering codes and standards.' },
      { title: 'On-Time Project Delivery', desc: 'Rigorous project planning, staging milestones, and timely site handovers.' },
      { title: 'Safety-Oriented Work Culture', desc: 'ZERO-accident protocol with standard protective gears, earthing checks, and live tests.' },
      { title: 'Customized Engineering Solutions', desc: 'Designs tailored specifically to optimize operational footprint and client utility billings.' },
      { title: 'Strong Technical Support', desc: 'Fast client updates, round-the-clock emergency support, and post-commissioning maintenance.' },
    ],
    [],
  )

  const executionSteps = useMemo(
    () => [
      { step: '01', title: 'Requirement Analysis', desc: 'Understanding utility demands, site layouts, architectural plans, and grid specifications.' },
      { step: '02', title: 'Design & Planning', desc: 'Developing schematic drawings, electrical layout plans, and custom mechanical layouts.' },
      { step: '03', title: 'Procurement & Supply', desc: 'Sourcing components from trusted OEMs with certificates of compliance and testing.' },
      { step: '04', title: 'Installation & Execution', desc: 'Safe construction and deployment led by on-site project supervisors and site managers.' },
      { step: '05', title: 'Testing & Commissioning', desc: 'Comprehensive loop tests, load runs, insulation checks, and official handovers.' },
      { step: '06', title: 'Maintenance & Support', desc: 'Annual preventive support (AMC) and emergency assistance to guarantee run-times.' },
    ],
    [],
  )

  const capabilitiesList = useMemo(
    () => [
      { title: 'HT & LT Electrical Infrastructure', icon: Cable, desc: 'High-tension and low-tension installations, main switchboards, cabling works, and power routing networks.' },
      { title: 'Hospital Electrical Systems', icon: ShieldCheck, desc: 'Critical supply lines, backup panels, medical gas interfaces, and sterile environment HVAC layout.' },
      { title: 'Industrial Electrification', icon: Factory, desc: 'Factory floor machinery power layout, heavy busbar trunkings, control desks, and utility motors routing.' },
      { title: 'Transformer Yard Works', icon: Zap, desc: 'Outdoor power sub-stations, transformer erections, safety fencing, gravel yards, and protective relays.' },
      { title: 'DG Power Backup Systems', icon: ThermometerSun, desc: 'Diesel generator erections, synchronizing grids, exhaust ducts, and automatic mains failure (AMF) panels.' },
      { title: 'Panel Manufacturing & Installation', icon: Settings2, desc: 'Custom distribution boards, APFC panel assemblies, MCC systems, and custom controller wiring.' },
      { title: 'Utility & MEP Projects', icon: Waves, desc: 'Comprehensive execution covering piping, HVAC ducts, firefighting hydrants, and building drainage.' },
    ],
    [],
  )

  const submit = (e) => {
    e.preventDefault()
    const emailOk = /.+@.+\..+/.test(form.email.trim())
    const phoneOk = form.phone.trim().length >= 8

    if (!form.name.trim()) {
      setStatus({ type: 'error', msg: 'Please enter your name.' })
      return
    }
    if (!emailOk) {
      setStatus({ type: 'error', msg: 'Please enter a valid email address.' })
      return
    }
    if (!phoneOk) {
      setStatus({ type: 'error', msg: 'Please enter a valid phone number.' })
      return
    }
    if (!form.message.trim()) {
      setStatus({ type: 'error', msg: 'Please tell us about your project requirements.' })
      return
    }

    setStatus({ type: 'success', msg: 'Inquiry submitted successfully. Our engineering team will contact you shortly.' })
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-[#fafbfc] text-[#334155]">
      {/* Decorative Brand Orange Glow Background Effect */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[650px] bg-[radial-gradient(closest-side_at_15%_10%,rgba(235,84,36,0.1),transparent_65%),radial-gradient(closest-side_at_85%_25%,rgba(249,115,22,0.06),transparent_50%)]" />

      {/* Header & Sticky Nav */}
      <Nav onNav={scrollToId} />

      <main className="relative">
        
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-gradient-to-b from-orange-50/20 via-white to-[#fafbfc]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              
              {/* Hero text */}
              <div className="lg:col-span-6 text-left">
                <span className="inline-flex items-center gap-2 rounded-full bg-kemiprimary-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-kemiprimary-600 border border-kemiprimary-100/50 mb-6">
                  <span className="flex h-2 w-2 rounded-full bg-kemiprimary-500 animate-pulse" />
                  MEP & Electrical Turnkey Solutions
                </span>

                <h1 className="text-4xl font-extrabold tracking-tight text-kemicharcoal-900 sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
                  Engineering Excellence Through <span className="text-kemiprimary-500 font-[900]">Quality & Commitment</span>
                </h1>

                <p className="max-w-2xl text-lg text-slate-500 font-medium leading-relaxed mb-8">
                  KEMI Engineers delivers reliable, efficient, and innovative electrical installations and mechanical utility systems. From initial engineering drawings through procurement, commissioning, and support.
                </p>

                {/* Badges in Hero */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {['Substations & Transformers', 'HVAC Ducting', 'Fire Safety', 'AMC Services'].map((x) => (
                    <span
                      key={x}
                      className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
                    >
                      {x}
                    </span>
                  ))}
                </div>

                {/* Hero CTAs */}
                <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId('contact')
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-kemiprimary-500 to-kemiprimary-600 px-7 py-3.5 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:shadow-highlight hover:-translate-y-[1px]"
                  >
                    Discuss Your Project <ArrowRight className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId('services')
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all duration-300"
                  >
                    Our Scope
                  </a>
                </div>
              </div>

              {/* Hero Visual Collage */}
              <div className="lg:col-span-6 relative mt-6 lg:mt-0">
                <div className="relative mx-auto max-w-[500px] lg:max-w-none">
                  {/* Main Image */}
                  <div className="overflow-hidden rounded-3xl border-4 border-white shadow-2xl bg-slate-100 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                    <img 
                      src={electricalPanelImg} 
                      alt="Industrial Electrical Panels" 
                      className="h-80 w-full object-cover sm:h-96"
                    />
                  </div>
                  
                  {/* Overlapping Badged Image 1 */}
                  <div className="absolute -bottom-8 -left-8 hidden sm:block w-52 overflow-hidden rounded-2xl border-4 border-white shadow-xl bg-slate-100 hover:scale-105 transition-transform duration-300">
                    <img 
                      src={hvacChillersImg} 
                      alt="HVAC Chillers on Roof" 
                      className="h-32 w-full object-cover"
                    />
                    <div className="bg-slate-900/80 backdrop-blur-sm p-2 text-center text-[10px] font-bold text-white uppercase tracking-wider absolute bottom-0 inset-x-0">
                      HVAC & Utility
                    </div>
                  </div>

                  {/* Overlapping Badged Image 2 */}
                  <div className="absolute -top-6 -right-6 hidden sm:block w-48 overflow-hidden rounded-2xl border-4 border-white shadow-xl bg-slate-100 hover:scale-105 transition-transform duration-300">
                    <img 
                      src={transformerYardImg} 
                      alt="Electrical Substation Yard" 
                      className="h-28 w-full object-cover"
                    />
                    <div className="bg-kemiprimary-500/90 backdrop-blur-sm p-1.5 text-center text-[9px] font-bold text-white uppercase tracking-wider absolute bottom-0 inset-x-0">
                      HT / LT Substation
                    </div>
                  </div>
                </div>

                {/* Decorative glows */}
                <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-kemiprimary-500/10 blur-2xl" />
                <div className="pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full bg-orange-400/10 blur-2xl" />
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT US SECTION */}
        <section id="about" className="py-20 bg-white border-y border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              
              {/* About Text Box matching flyer styling */}
              <div className="lg:col-span-5 bg-gradient-to-br from-kemicharcoal-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
                {/* Visual strip divider in Orange */}
                <div className="absolute top-0 left-0 w-2 h-full bg-kemiprimary-500" />
                
                <span className="text-kemiprimary-400 text-xs font-bold uppercase tracking-widest block mb-3 pl-2">
                  ABOUT US
                </span>
                
                <h3 className="text-2xl font-extrabold tracking-tight text-white mb-5 pl-2 leading-snug">
                  MEP & Electrical Turnkey Engineering Solutions
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-5 pl-2">
                  KEMI Engineers is a professionally managed engineering firm specializing in MEP and Electrical Turnkey Solutions. We provide services across industrial, commercial, healthcare, and infrastructure projects.
                </p>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 pl-2">
                  With a solid commitment towards quality, safety, innovation, and timely execution, our engineering team manages the complete lifecycle—from draft blueprints to commissioning.
                </p>

                <blockquote className="border-l-4 border-kemiprimary-500 pl-4 py-1.5 italic text-slate-200 text-sm font-medium bg-white/5 rounded-r-xl">
                  &ldquo;Engineering Excellence Through Quality & Commitment&rdquo;
                </blockquote>
              </div>

              {/* Core Values / Graphic */}
              <div className="lg:col-span-7 text-left">
                <SectionHeading
                  kicker="Core Values"
                  title="Building Reliable Engineering Infrastructure"
                  desc="Our workflow incorporates international standards, high-quality materials, and a focus on workspace safety."
                />

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { val: 'Quality First Approach', d: 'Strict adherence to design codes.' },
                    { val: 'Safety-Oriented Execution', desc: 'Zerorisk construction guidelines.' },
                    { val: 'Customer-Centric Service', d: 'Clear updates and client alignments.' },
                    { val: 'Innovation & Technical Excellence', d: 'Modern equipment and system sizing.' },
                    { val: 'Timely Project Completion', d: 'Onschedule milestone validation.' },
                    { val: 'Long-Term Client Relationships', d: 'Post-delivery audits and AMC assistance.' },
                  ].map((x, idx) => (
                    <div key={idx} className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:shadow-sm">
                      <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-kemiprimary-100 text-kemiprimary-600 mt-0.5">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-800">{x.val}</div>
                        <div className="text-xs text-slate-400 mt-1">{x.d || x.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-20 bg-[#fafbfc]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              kicker="OUR SERVICES"
              title="MEP & Electrical Solutions, Delivered as Turnkey Work"
              desc="Complete engineering execution under one roof—designed to support modern industries, infrastructure, healthcare, and commercial projects."
              centered={true}
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              
              {/* Electrical Services */}
              <div className="flex flex-col bg-white rounded-3xl border border-slate-200/60 p-7 shadow-soft hover:shadow-md transition-shadow duration-300 relative overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-500 to-kemiprimary-500" />
                <div className="flex items-center gap-4.5 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100/60 text-kemiprimary-600 group-hover:scale-105 transition-transform">
                    <Zap className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Electrical Services</h3>
                </div>

                <div className="flex-grow space-y-3 mb-8">
                  {servicesElectrical.map((s, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-kemiprimary-500" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* MEP Services */}
              <div className="flex flex-col bg-white rounded-3xl border border-slate-200/60 p-7 shadow-soft hover:shadow-md transition-shadow duration-300 relative overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-kemiprimary-500 to-rose-500" />
                <div className="flex items-center gap-4.5 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100/60 text-kemiprimary-600 group-hover:scale-105 transition-transform">
                    <Droplets className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">MEP Services</h3>
                </div>

                <div className="flex-grow space-y-3 mb-8">
                  {servicesMEP.map((s, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-kemiprimary-500" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Turnkey Solutions */}
              <div className="flex flex-col bg-white rounded-3xl border border-slate-200/60 p-7 shadow-soft hover:shadow-md transition-shadow duration-300 relative overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-400 to-amber-400" />
                <div className="flex items-center gap-4.5 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100/60 text-kemiprimary-600 group-hover:scale-105 transition-transform">
                    <ClipboardCheck className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Turnkey Solutions</h3>
                </div>

                <div className="flex-grow space-y-3 mb-8">
                  {servicesTurnkey.map((s, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-kemiprimary-500" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick Process Callout bar */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-6 md:grid-cols-4">
                {[
                  { icon: Settings2, title: 'Design & Engineering' },
                  { icon: Wrench, title: 'Procurement & Supply' },
                  { icon: ShieldCheck, title: 'Installation & Execution' },
                  { icon: CheckCircle2, title: 'Testing & Commissioning' },
                ].map((x, idx) => (
                  <div key={idx} className="flex items-center gap-4.5 md:flex-col md:text-center md:items-center">
                    <div className="rounded-xl bg-kemiprimary-50/80 border border-kemiprimary-100/40 p-3 text-kemiprimary-600">
                      <x.icon className="h-5 w-5" />
                    </div>
                    <div className="text-sm font-bold text-slate-800">{x.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRIES WE SERVE SECTION */}
        <section id="industries" className="py-20 bg-white border-t border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              kicker="INDUSTRIES WE SERVE"
              title="Delivering Solutions Across Diverse Sectors"
              desc="We adapt our designs to meet specific vertical requirements, from clinical filtration to high-load factory runs."
              centered={true}
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((ind, idx) => {
                const Icon = ind.icon
                return (
                  <div key={idx} className="flex gap-4.5 rounded-3xl border border-slate-100 bg-[#fdfdfd] p-6 shadow-soft hover:shadow-highlight hover:-translate-y-1 hover:border-kemiprimary-200/50 transition-all duration-300 text-left">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 mt-1">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-kemicharcoal-900">{ind.name}</h3>
                      <p className="mt-2 text-xs text-slate-500 leading-relaxed font-medium">{ind.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* WHY KEMI ENGINEERS & CHECKLIST */}
        <section id="why" className="py-20 bg-[#fafbfc] border-y border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              
              {/* Image Column */}
              <div className="lg:col-span-6 relative">
                <div className="overflow-hidden rounded-3xl shadow-xl bg-slate-100 border-4 border-white">
                  <img 
                    src={transformerYardImg} 
                    alt="Transformer Substation Yard" 
                    className="w-full h-[400px] object-cover"
                  />
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -right-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-lg text-left max-w-xs hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-kemiprimary-50 p-2.5 text-kemiprimary-600">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Project Quality</div>
                      <div className="text-sm font-extrabold text-slate-800 mt-0.5">100% Code Compliance</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text/List Column */}
              <div className="lg:col-span-6 text-left">
                <SectionHeading
                  kicker="WHY KEMI ENGINEERS?"
                  title="Engineering Expertise You Can Trust"
                  desc="We deploy trained teams and partner with certified manufacturers to guarantee maximum lifetime reliability."
                />

                <div className="mt-8 space-y-4">
                  {whyChoose.map((item, idx) => (
                    <div key={idx} className="flex gap-3 bg-white rounded-2xl p-4 border border-slate-200/50 shadow-soft hover:shadow-sm transition-shadow duration-300">
                      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-kemiprimary-100 text-kemiprimary-600 mt-0.5">
                        <Check className="h-4 w-4 stroke-[3]" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TIMELINE / METHODOLOGY SECTION */}
        <section id="process" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              kicker="OUR METHODOLOGY"
              title="A Structured Process for Reliable Outcomes"
              desc="Clear staging milestones that keep quality checks, logistics, safety, and delivery timelines aligned."
              centered={true}
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {executionSteps.map((step, idx) => (
                <div key={idx} className="bg-slate-50/50 rounded-3xl border border-slate-100 p-6 relative overflow-hidden group hover:bg-white hover:shadow-soft hover:border-slate-200/60 transition-all duration-300 text-left">
                  {/* Decorative step index marker */}
                  <div className="text-4xl font-extrabold text-slate-200 group-hover:text-kemiprimary-100 transition-colors absolute top-4 right-6 select-none font-mono">
                    {step.step}
                  </div>
                  
                  <span className="inline-block rounded-xl bg-kemiprimary-50 px-2.5 py-1 text-xs font-bold text-kemiprimary-600 border border-kemiprimary-100/40 mb-4 uppercase">
                    Stage {step.step}
                  </span>

                  <h3 className="text-base font-bold text-kemicharcoal-900 group-hover:text-kemiprimary-500 transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="mt-2.5 text-xs text-slate-500 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HORIZONTAL SPECTRUM OF ORANGE CARDS (MISSION / VISION / STRENGTHS) */}
        <section className="py-16 bg-[#fafbfc] border-y border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              
              {/* Mission */}
              <div className="bg-[#fffcf7] border border-orange-200/40 rounded-3xl p-8 shadow-soft text-left relative overflow-hidden hover:shadow-md transition-shadow">
                <span className="text-kemiprimary-500 text-xs font-bold uppercase tracking-widest block mb-4">
                  OUR MISSION
                </span>
                <p className="text-slate-700 text-base font-semibold leading-relaxed">
                  To deliver reliable, efficient, and innovative engineering solutions with superior quality, compliance, and customer satisfaction across industrial sectors.
                </p>
                <div className="absolute bottom-4 right-4 text-orange-200/30">
                  <Globe className="h-16 w-16 stroke-[1.5]" />
                </div>
              </div>

              {/* Vision */}
              <div className="bg-[#fff9f1] border border-orange-200/60 rounded-3xl p-8 shadow-soft text-left relative overflow-hidden hover:shadow-md transition-shadow">
                <span className="text-kemiprimary-600 text-xs font-bold uppercase tracking-widest block mb-4">
                  OUR VISION
                </span>
                <p className="text-slate-700 text-base font-semibold leading-relaxed">
                  To become a trusted, nationwide leader in MEP and Electrical Turnkey Engineering Services, partnering with clients for reliable and safe infrastructure buildouts.
                </p>
                <div className="absolute bottom-4 right-4 text-orange-200/30">
                  <CheckCircle2 className="h-16 w-16 stroke-[1.5]" />
                </div>
              </div>

              {/* Strengths (High contrast Orange block matching brochure focus) */}
              <div className="bg-kemiprimary-500 text-white rounded-3xl p-8 shadow-highlight text-left relative overflow-hidden hover:shadow-lg transition-shadow">
                <span className="text-orange-100 text-xs font-bold uppercase tracking-widest block mb-4">
                  OUR STRENGTHS
                </span>
                <div className="space-y-2.5 relative z-10">
                  {[
                    'Skilled Technical Workforce',
                    'Advanced Engineering Practices',
                    'Strong Vendor & Client Network',
                    'End-to-End Project Execution',
                    'Professional Project Management',
                  ].map((x) => (
                    <div key={x} className="flex items-center gap-2.5 text-sm font-semibold text-white/95">
                      <Check className="h-4.5 w-4.5 flex-shrink-0 stroke-[3.5] text-white" />
                      <span>{x}</span>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-2 right-2 text-white/10">
                  <ShieldCheck className="h-24 w-24 stroke-[1]" />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CAPABILITIES / MAJOR WORKS SECTION (Icon Row layout from flyer) */}
        <section id="capabilities" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              kicker="MAJOR WORKS & CAPABILITIES"
              title="Engineering Expertise Across Core Systems"
              desc="A complete inventory of works we engineer, commission, and inspect for compliance."
              centered={true}
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {capabilitiesList.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="bg-slate-50/30 hover:bg-white rounded-2xl p-5 border border-slate-100 hover:border-slate-200 hover:shadow-soft transition-all duration-300 text-left flex flex-col justify-between group">
                    <div>
                      <div className="rounded-xl bg-slate-100 text-slate-700 p-3 w-fit mb-4 group-hover:bg-kemiprimary-50 group-hover:text-kemiprimary-600 transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-800 leading-snug">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-2 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CONTACT US & FORM SECTION */}
        <section id="contact" className="py-20 bg-[#fafbfc] border-t border-slate-200/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              kicker="CONTACT US"
              title="Let’s Discuss Your Project"
              desc="Whether you need a new substation setup, HVAC ducting, AMC services, or turnkey project delivery—we are here to help."
              centered={true}
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-12 items-stretch">
              
              {/* Contact Info Block */}
              <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-soft text-left flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-bold text-kemicharcoal-900 mb-6">Contact Details</h4>
                  
                  <div className="space-y-6">
                    {socials.map((s, idx) => {
                      const Icon = s.icon
                      return (
                        <div key={idx} className="flex items-start gap-4">
                          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-kemiprimary-50 border border-kemiprimary-100/40 text-kemiprimary-600">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">{s.label}</div>
                            <div className="mt-1 text-sm font-semibold text-slate-700 leading-relaxed">
                              {s.value}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-10 rounded-2xl border border-slate-100 bg-slate-50 p-4 border-l-4 border-l-kemiprimary-500">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">KEMI Engineers</div>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed font-semibold">
                    Powering infrastructure and manufacturing facilities with safety-oriented MEP solutions.
                  </p>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-soft text-left">
                <h4 className="text-lg font-bold text-kemicharcoal-900 mb-2">Inquiry Form</h4>
                <p className="text-xs text-slate-400 font-medium mb-6">
                  Submit your site details and specifications. An engineering lead will review it and reply.
                </p>

                <form onSubmit={submit} className="space-y-5">
                  {status.msg && (
                    <div
                      className={`rounded-2xl border px-4.5 py-3 text-sm font-semibold ${
                        status.type === 'success'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-rose-200 bg-rose-50 text-rose-800'
                      }`}
                    >
                      {status.msg}
                    </div>
                  )}

                  <div className="grid gap-4.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Full Name</span>
                      <input
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm outline-none transition-all focus:border-kemiprimary-400 focus:bg-white focus:ring-4 focus:ring-kemiprimary-500/10 placeholder:text-slate-400 font-semibold"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your name"
                        type="text"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email Address</span>
                      <input
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm outline-none transition-all focus:border-kemiprimary-400 focus:bg-white focus:ring-4 focus:ring-kemiprimary-500/10 placeholder:text-slate-400 font-semibold"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="name@company.com"
                        type="email"
                      />
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Mobile Number</span>
                      <input
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm outline-none transition-all focus:border-kemiprimary-400 focus:bg-white focus:ring-4 focus:ring-kemiprimary-500/10 placeholder:text-slate-400 font-semibold"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        placeholder="Contact number"
                        type="tel"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Project Scope & Details</span>
                    <textarea
                      className="mt-1.5 min-h-[120px] w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm outline-none transition-all focus:border-kemiprimary-400 focus:bg-white focus:ring-4 focus:ring-kemiprimary-500/10 placeholder:text-slate-400 font-semibold"
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder="List details of HT/LT, HVAC sizing, timeline, site location..."
                    />
                  </label>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
                    <p className="text-[11px] text-slate-400 font-medium">
                      By submitting, you agree to be contacted by Kemi Engineers.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-kemiprimary-500 to-kemiprimary-600 hover:from-kemiprimary-600 hover:to-kemiprimary-700 px-7 py-3 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:shadow-highlight hover:-translate-y-[1px]"
                    >
                      Submit Inquiry <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-200 bg-gradient-to-br from-kemicharcoal-900 to-slate-900 text-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start justify-between gap-8 pb-10 border-b border-white/5">
              
              {/* Logo / Tagline */}
              <div>
                <Logo className="h-10" dark={true} />
                <p className="mt-4 text-xs text-slate-400 max-w-sm leading-relaxed font-medium">
                  KEMI Engineers - MEP & Electrical Turnkey Solutions. Providing engineering design, testing, installation, and preventative maintenance across India.
                </p>
              </div>

              {/* Navigation column */}
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId(s.id)
                    }}
                    className="text-xs font-bold text-slate-300 hover:text-white transition-colors uppercase tracking-wider"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
              <div className="text-xs text-slate-400 font-medium">
                © {new Date().getFullYear()} KEMI Engineers. All rights reserved.
              </div>
              <div className="text-xs text-slate-400 font-medium">
                Engineering Excellence Through Quality & Commitment
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
