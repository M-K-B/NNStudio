import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, ArrowUp, ArrowLeft, ArrowRight, X, Menu, Globe, Expand, Moon, Sun, Wallet, Activity, Dumbbell, Apple } from 'lucide-react'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/latin-500.css'
import Demo from './Demos'
import { studioHost, budgetHost, budgetPages } from './site.js'
import './style.css'
import './showcase.css'

const projects = [
  {
    slug: 'rightbudget', icon: Wallet,
    faq: [
      ['What does “safe to spend” mean?', 'It’s the money available after setting aside upcoming bills. The home screen divides it into a daily amount until payday.'],
      ['Why does my lender show a different payoff date?', 'The demo uses equal monthly payments and a fixed rate. Daily interest, fees, payment dates and new spending can all change the result.'],
    ],
    name: 'RightBudget', category: 'Personal finance', platform: 'iOS',
    intro: 'What can you spend before payday?',
    description: 'RightBudget sets aside upcoming bills and shows what you can safely spend each day. Explore spending by category, check the bills calendar and compare how different repayments change your debt-free date.',
    stack: 'Swift · SwiftUI · Charts',
    screens: [['budget-home', 'Safe to spend'], ['budget-spending', 'Spending breakdown'], ['budget-bills', 'Bills calendar'], ['budget-debt', 'Debt projection']],
  },
  {
    slug: 'hutano', icon: Activity,
    faq: [
      ['Where can I find an earlier run?', 'Open Log and filter by Runs for the session history. Open Routes to review saved GPS traces.'],
      ['Where do strength sessions come from?', 'Workouts logged in Lift Log appear in Hutano. Check that you’re signed into the same account in both apps.'],
    ],
    connection: 'Review your walks, runs and strength sessions together in the weekly journal.',
    name: 'Hutano', category: 'Health & fitness', platform: 'Cross-platform',
    intro: 'From the gym to the running trail, one training journal.',
    description: 'Follow weekly distance and daily steps, revisit saved GPS routes and see runs, walks and rides in one activity log. Strength sessions from Lift Log appear alongside them, down to the sets and reps.',
    stack: 'React Native · Expo · TypeScript · Mapbox',
    screens: [['hut-today', 'Distance and steps'], ['hut-routes', 'Saved GPS routes'], ['hut-activity', 'Activity history'], ['hut-workout', 'Gym sessions']],
  },
  {
    slug: 'lift-log', icon: Dumbbell,
    faq: [
      ['Is the bar included in the target weight?', 'Yes. Select the weight of your empty bar, then set the total you want to lift. The result lists the plates for one side, not the whole bar.'],
      ['How do I repeat a session?', 'Open History, choose a completed workout and select Repeat this session. For a regular schedule, use Saved to find your routines.'],
    ],
    connection: 'Record your sets in Lift Log. The session also appears in Hutano’s activity history.',
    name: 'Lift Log', category: 'Strength training', platform: 'Cross-platform',
    intro: 'Know what to load and what you lifted last time.',
    description: 'Choose your target weight to see which plates go on each side of the bar. Save your routines, record each set and compare your estimated max and personal records across sessions.',
    stack: 'React Native · TypeScript · Expo · Convex',
    screens: [['lift-plates', 'Plate calculator'], ['lift-progress', 'Strength progress'], ['lift-recap', 'Session recap'], ['lift-history', 'Workout history'], ['lift-saved', 'Saved routines']],
  },
  {
    slug: 'cal-note', icon: Apple,
    faq: [
      ['How do I adjust a portion?', 'In the demo, use the plus and minus buttons beside each food. Each step changes the portion by 50 g and recalculates the meal totals.'],
      ['Why don’t the calories exactly match the macros?', 'The demo rounds the displayed grams and uses approximate values for each food. Brands and cooking methods can change the numbers.'],
    ],
    connection: 'Log meals and compare your weekly intake with your nutrition goals.',
    name: 'Cal Note', category: 'Nutrition', platform: 'Cross-platform',
    intro: 'See how today’s meals fit into your week.',
    description: 'Build a meal from recent foods, adjust portions and check the calories and macros before logging it. Compare daily intake with your budget over the last seven or thirty days.',
    stack: 'React Native · TypeScript · Expo · Convex',
    screens: [['cal-today', 'Daily nutrition'], ['cal-trends', 'Intake trends'], ['cal-food', 'Meal logging']],
  },
]
const image = (project, i) => `${import.meta.env.BASE_URL}${project.screens[i][0]}.webp`
const email = 'contact@nebsnovastudio.com'
const isBudget = location.hostname === budgetHost || import.meta.env.MODE === 'rightbudget'
const budgetPath = location.pathname.replace(/\/+$/, '') || '/'
const appLink = project => {
  if (project.slug === 'rightbudget') {
    if (isBudget) return ''
    if ([studioHost, `www.${studioHost}`].includes(location.hostname)) return `https://${budgetHost}`
  }
  return `#/apps/${project.slug}`
}
const budget = projects.find(project => project.slug === 'rightbudget')

function Star({ className = '' }) {
  return <svg className={className} viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
    <path d="M40 0 44 31 64 16 49 36 80 40 49 44 64 64 44 49 40 80 36 49 16 64 31 44 0 40 31 36 16 16 36 31Z"/>
  </svg>
}

function ThemeSwitch() {
  const toggle = () => {
    const root = document.documentElement
    const current = root.style.colorScheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = current === 'dark' ? 'light' : 'dark'
    root.style.colorScheme = next
    try { localStorage.setItem('nns-theme', next) } catch {}
  }
  return <button className="theme" aria-label="Toggle light and dark mode" onClick={toggle}>
    <Moon size={19}/><Sun size={20}/>
  </button>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header id="top" onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    <div className="wrap bar" onClick={e => e.target.closest('a') && setOpen(false)}>
      <a className="brand" href="#top" aria-label="Nebs Nova Studio home"><img src={`${import.meta.env.BASE_URL}compass.png`} alt=""/>NNS</a>
      <nav className={open ? 'open' : ''} id="navigation">
        <a href="#work">Apps</a><a href="#studio">Studio</a><a href="#contact">Contact</a>
      </nav>
      <ThemeSwitch/>
      <a className="pill dark" href="#contact">Start a project <ArrowUpRight/></a>
      <button className="menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}

function Phone({ project, index = 0 }) {
  return <div className={`phone ${project.name.replace(' ', '')}`}>
    <img src={image(project, index)} alt={`${project.name}: ${project.screens[index][1]}`} />
  </div>
}

function Hero() {
  const [featured, setFeatured] = useState(projects[0])
  return <section className="hero wrap">
    <div className="copy">
      <div className="label location"><Globe size={17}/> Independent mobile studio <span>/</span> London</div>
      <h1>Nebs Nova<br/>Studio<span>.</span></h1>
      <p>We design, build and ship mobile apps.<br/>From the first sketch to the App Store.</p>
      <div className="actions">
        <a className="pill sage" href="#work">Explore apps <ArrowDown/></a>
        <a className="pill outline" href={`${appLink(featured)}/demo`}>Try {featured.name} <ArrowUpRight/></a>
      </div>
    </div>
    <div className="showcase">
      <a className={`scene ${featured.slug}`} key={featured.slug} href={appLink(featured)} aria-label={`Explore ${featured.name}`}>
        <div className="sun"/>
        <div className="orbit"/><div className="orbit second"/>
        <Star className="spark one"/><Star className="spark two"/><Star className="spark three"/>
        <Phone project={featured} index={1}/>
        <Phone project={featured}/>
      </a>
      <div className="picker" role="group" aria-label="Preview an app">
        {projects.map(app => <button key={app.slug} aria-pressed={featured === app} onClick={() => setFeatured(app)}>
          <app.icon size={16}/>{app.name}
        </button>)}
      </div>
    </div>
  </section>
}

function ProjectDetail({ project, initialIndex = 0, page = false }) {
  const touchStart = useRef(null)
  const [index, setIndex] = useState(initialIndex)
  const count = project.screens.length
  const move = step => setIndex(i => (i + step + count) % count)
  const Title = page ? 'h1' : 'h2'
  return <div className={`detail ${project.name.replace(' ', '')}`} onKeyDown={e => {
    if (e.key === 'ArrowRight') move(1)
    if (e.key === 'ArrowLeft') move(-1)
  }}>
      <div className="gallery">
        <a className="expand" href={image(project,index)} target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab"><Expand size={16}/> Full size</a>
        <div className="screen"
          onTouchStart={e => { touchStart.current = e.touches.length === 1 ? e.touches[0] : null }}
          onTouchEnd={e => {
            if (!touchStart.current) return
            const dx = e.changedTouches[0].clientX - touchStart.current.clientX
            const dy = e.changedTouches[0].clientY - touchStart.current.clientY
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1)
            touchStart.current = null
          }}>
          <img src={image(project, index)} alt={project.screens[index][1]}/>
        </div>
        <div className="controls">
          <button className="circle" aria-label="Previous screenshot" onClick={() => move(-1)}><ArrowLeft/></button>
          <span aria-live="polite">{index+1}/{count} &nbsp; {project.screens[index][1]}</span>
          <button className="circle" aria-label="Next screenshot" onClick={() => move(1)}><ArrowRight/></button>
        </div>
      </div>
      <div className="story">
        <div className="label">{project.category} / {project.platform}</div>
        <Title id="project-name">{project.name}<span>.</span></Title>
        <h3>{project.intro}</h3>
        <p>{project.description}</p>
        {page ? <>
          <div className="features" role="group" aria-label="Choose a screenshot">
            {project.screens.map(([id, label], i) => <button key={id} aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>)}
          </div>
          <div className="links">
            <a className="pill dark" href={`${appLink(project)}/demo`}>Try the demo <ArrowDown/></a>
            <a href={`${appLink(project)}/support`}>App support <ArrowUpRight size={16}/></a>
          </div>
        </> : <a className="pill dark explore" href={appLink(project)}>Explore {project.name} <ArrowUpRight/></a>}
      </div>
    </div>
}

function ProjectDialog({ close, ...detail }) {
  const dialog = useRef(null)
  useEffect(() => { dialog.current.showModal() }, [])
  return <dialog ref={dialog} aria-labelledby="project-name" onClose={close}
    onClick={e => e.target === dialog.current && dialog.current.close()}>
    <ProjectDetail {...detail}/>
    <button className="circle close" aria-label="Close project" onClick={() => dialog.current.close()}><X/></button>
  </dialog>
}

function AppCard({ project, select }) {
  const [index, setIndex] = useState(0)
  const count = project.screens.length
  const move = step => setIndex(i => (i + step + count) % count)
  return <article className={`card ${project.name.replace(' ', '')}`} aria-label={project.name}>
    <div className="pitch">
      <span className="app-icon"><project.icon/></span>
      <div className="label">{project.category} / {project.platform}</div>
      <h3><a href={appLink(project)}>{project.name}</a></h3>
      <p>{project.intro}</p>
      <div className="links">
        <a className="pill dark" href={appLink(project)}>Explore app <ArrowUpRight/></a>
        <a href={`${appLink(project)}/demo`}>Try demo <ArrowRight size={16}/></a>
      </div>
    </div>
    <div className="previews">
    <div className="pair">
      {[index, (index + 1) % count].map(i =>
        <button key={i} onClick={() => select({project, initialIndex: i})} aria-haspopup="dialog">
          <Phone project={project} index={i}/>
        </button>
      )}
    </div>
    <div className="controls">
      <button className="circle" aria-label={`Previous ${project.name} screen`} onClick={() => move(-1)}><ArrowLeft/></button>
      <span aria-live="polite">{index + 1}/{count} &nbsp; {project.screens[index][1]}</span>
      <button className="circle" aria-label={`Next ${project.name} screen`} onClick={() => move(1)}><ArrowRight/></button>
    </div>
    </div>
  </article>
}

function Work() {
  const [selected, select] = useState(null)
  return <section id="work" className="wrap">
    <div className="heading"><h2>Our mobile apps<span>.</span></h2><span className="label">[ 01 — 04 ]</span></div>
    <div className="cards">
      {projects.map(project => <AppCard key={project.name} project={project} select={select}/>)}
    </div>
    {selected && <ProjectDialog {...selected} close={() => select(null)}/>}
  </section>
}

function Fitness({ current }) {
  return <section className="fitness wrap">
    <div className="label">Fitness & nutrition</div>
    <h2>One week, three apps<span>.</span></h2>
    <div className="companions">
      {projects.filter(app => app.connection).map(app =>
        <a className={app.name.replace(' ', '')} key={app.slug} href={appLink(app)} aria-current={app === current ? 'page' : undefined}
          onClick={app === current ? () => window.scrollTo({top: 0}) : undefined}>
          <app.icon size={28}/>
          <h3>{app.name} {app === current ? <small>Current app</small> : <ArrowUpRight size={20}/>}</h3>
          <p>{app.connection}</p>
        </a>
      )}
    </div>
  </section>
}

function Home() {
  return <>
      <Hero/>
      <Work/>
      <Fitness/>
      <section id="studio" className="wrap">
        <div>
          <div className="label">The studio / London, UK</div>
          <h2>One engineer,<br/>start to ship<span>.</span></h2>
          <p>At Nebs Nova Studio, the person who scopes your app is the person who builds it, tests it on a real device and answers your email when something breaks.</p>
          <p>Our own apps started with everyday problems: paying down debt and keeping track of training. Alongside those, we take on a small number of client projects.</p>
        </div>
        <figure>
          <img src={`${import.meta.env.BASE_URL}logo.jpg`} loading="lazy" alt="Nebula and Nova on the studio compass logo"/>
          <figcaption>Named after Nebula, a Cane Corso, and Nova, a Toy Poodle. Considerably smaller, equally in charge.</figcaption>
        </figure>
      </section>
  </>
}

function AppPage({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <>
    <section className={`app-page wrap ${project.name.replace(' ', '')}`}>
      <a className="back" href="#work"><ArrowLeft size={18}/> All apps</a>
      <ProjectDetail project={project} page/>
      <Demo project={project}/>
      <a href={appLink(next)} className="next">Next app: {next.name} <ArrowRight size={18}/></a>
    </section>
    {project.connection && <Fitness current={project}/>}
  </>
}

function Support({ project }) {
  const subject = encodeURIComponent(`${project.name} support`)
  return <section className={`support wrap ${project.name.replace(' ', '')}`}>
    <a className="back" href={appLink(project) || '/'}><ArrowLeft size={18}/> Back to {project.name}</a>
    <span className="app-icon"><project.icon/></span>
    <h1>{project.name} support<span>.</span></h1>
    {project.faq.map(([question, answer]) =>
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>
    )}
    <details><summary>Does the website demo save my changes?</summary>
      <p>No. The demo uses sample data and resets when you leave the app page. It doesn’t connect to an app account.</p>
    </details>
    <aside>
      <h3>Still need help?</h3>
      <p>Tell us your device, software version and what happened. Leave out passwords, account numbers and personal health details.</p>
      <a className="pill dark" href={`mailto:${email}?subject=${subject}`}>Email support <ArrowUpRight/></a>
    </aside>
  </section>
}

const homeTitle = document.title
function App() {
  const [hash, setHash] = useState(location.hash)
  const route = /^#\/apps\/([^/]+)(?:\/(support|demo))?$/.exec(hash)
  const project = projects.find(app => app.slug === route?.[1])
  const support = route?.[2] === 'support'
  useEffect(() => {
    const navigate = () => setHash(location.hash)
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useLayoutEffect(() => {
    document.title = project ? `${project.name}${support ? ' support' : ''} | Nebs Nova Studio` : homeTitle
    if (project && route[2] === 'demo') document.getElementById(hash.slice(1)).scrollIntoView({behavior:'instant'})
    else if (project) window.scrollTo({top: 0, behavior: 'instant'})
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, project, support])
  return <>
    <Header/>
    <main>
      {!project ? <Home/> : support ? <Support key={project.slug} project={project}/> : <AppPage key={project.slug} project={project}/>}
      <section id="contact"><div className="wrap">
        <div className="label">Contact</div>
        <h2>Got something worth building<span>?</span></h2>
        <a href={`mailto:${email}`}>{email} <ArrowUpRight/></a>
        <div className="support-links">App support
          {projects.map(app => <a key={app.slug} href={`${appLink(app)}/support`}>{app.name}</a>)}
        </div>
        <footer>© 2026 Nebs Nova Studio · London<a href="#top" aria-label="Back to top"><ArrowUp/></a></footer>
      </div></section>
    </main>
  </>
}

const notices = {
  '/privacy': {
    title: 'Privacy policy',
    intro: 'Last updated 14 December 2026. This policy explains how Nebs Nova Studio handles information in RightBudget for iOS, on this website and when you contact us.',
    sections: [
      ['Your finances stay on your device', 'RightBudget for iOS works without an account or a connection to your bank. It stores the income, payday, budgets, bills, transactions, debts, payments and preferences you enter on your device. The app uses these records to calculate spending limits, balances and payoff estimates. Nebs Nova Studio does not receive these records.'],
      ['Receipts and camera access', 'If you choose to scan a receipt, the app asks to use your camera. Apple’s Vision tools read the receipt on your device. A saved transaction can include a reduced-size receipt photo, merchant, items and amounts. No receipt is sent to us for processing.'],
      ['Reminders and permissions', 'Optional bill reminders and weekly summaries are scheduled on your device. Notifications may show financial amounts on the lock screen. You can change notification previews or revoke notification and camera permissions in iOS Settings.'],
      ['Sharing and backups', 'The app has no advertising or third-party analytics SDK and does not track you across apps. We do not sell your financial data. Exporting creates a CSV or JSON file on your device. You decide where to send it using the iOS share sheet. The destination’s privacy rules apply. Depending on your device settings, Apple or computer backups may include app data.'],
      ['Keeping and deleting records', 'You can edit or delete records in the app. In Settings, “Delete all receipt photos” removes images but keeps transaction details. “Delete everything and reset” removes budgets, bills, debts, transactions and receipt photos. It does not clear all preferences or previously created export files. To remove remaining local app files, delete the app rather than offloading it. Manage backups and copies you shared separately. We cannot recover records from your device.'],
      ['Website and calculator', 'The web demo runs in your browser. Calculator values are not submitted to us and reset on reload. If you change the theme, the website saves that choice in your browser. Clear site data to remove it. Cloudflare processes connection details such as your IP address to serve the website. When enabled, Cloudflare Web Analytics measures page visits and loading performance on the website, not activity inside the iOS app.'],
      ['Support and privacy requests', 'If you email us, we use your email address and message to respond. Do not send financial records, passwords or receipts. Contact us to ask about access, correction or deletion of your correspondence. You can also raise concerns with your local data protection authority, including the Information Commissioner’s Office in the UK.'],
    ],
  },
  '/terms': {
    title: 'Website terms',
    intro: 'This page covers the RightBudget website and demo, not the iOS app.',
    sections: [
      ['Estimates only', 'The calculator illustrates a fixed repayment schedule. It is not financial advice or a quote. Check your actual rates, fees and repayment schedule with your lender.'],
      ['Product previews', 'Screenshots use example data. Features and appearance may change before release.'],
    ],
  },
}

function BudgetSite() {
  const notice = Object.hasOwn(notices, budgetPath) ? notices[budgetPath] : null
  const support = budgetPath === '/support'
  const home = budgetPath === '/' || budgetPath === '/demo'
  const metadata = budgetPages[budgetPath]
  const title = metadata?.title || 'Page not found'
  useLayoutEffect(() => {
    document.title = `RightBudget | ${title}`
    document.querySelector('meta[name="description"]').content = metadata?.description || budget.description
    document.querySelector('link[rel="icon"]').href = '/rightbudget.svg'
    if (budgetPath === '/demo') document.getElementById('/apps/rightbudget/demo').scrollIntoView({behavior:'instant'})
  }, [title, metadata])
  return <div className="budget-site RightBudget">
    <header id="top"><div className="wrap bar">
      <a className="budget-brand" href="/"><img src="/rightbudget.svg" alt=""/>RightBudget</a>
      <ThemeSwitch/>
      <a href="/support" className="pill dark">Support <ArrowUpRight/></a>
    </div></header>
    <main>
      {home ? <div className="wrap app-page">
        <ProjectDetail project={budget} page/>
        <Demo project={budget}/>
      </div> : support ? <Support project={budget}/> : <section className="wrap support">
        <a className="back" href="/"><ArrowLeft size={18}/> Back to RightBudget</a>
        <h1>{title}<span>.</span></h1>
        {notice && <>
          <p>{notice.intro}</p>
          {notice.sections.map(([heading, text]) => <section key={heading}><h3>{heading}</h3><p>{text}</p></section>)}
          <a className="back" href={`mailto:${email}?subject=RightBudget`}>{email} <ArrowUpRight size={18}/></a>
        </>}
      </section>}
    </main>
    <footer className="wrap">
      <a href={import.meta.env.DEV ? 'http://127.0.0.1:5173/NNStudio/' : `https://${studioHost}/`}>
        <img src="/compass.png" alt=""/> Nebs Nova Studio
      </a>
      <a href="/demo">Calculator</a><a href="/support">Support</a>
      <a href="/privacy">Privacy policy</a><a href="/terms">Terms</a>
    </footer>
  </div>
}

createRoot(document.getElementById('root')).render(isBudget ? <BudgetSite/> : <App/>)
