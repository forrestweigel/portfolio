import Image from "next/image"
import {
  ArrowDown, ArrowUp, ArrowUpRight, ChartNoAxesCombined, Database, GitPullRequest,
  Layers, Mail, MapPin, PanelsTopLeft, SlidersHorizontal, Users, type LucideIcon,
} from "lucide-react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { LogoGallery } from "@/components/logo-gallery"
import { PortfolioMotion } from "@/components/portfolio-motion"
import { HeroLines } from "@/components/hero-lines"
import { MobileNavigation } from "@/components/mobile-navigation"

const email = "forrest.weigel@gmail.com"
const navigation = [
  ["Leadership", "leadership"], ["Work", "projects"], ["Experience", "experience"],
  ["Design", "creative"], ["Contact", "contact"],
] as const

const leadership = [
  {
    Icon: Layers, title: "Leading Delivery",
    text: "Turn business requirements into a technical plan, divide work across the team and track progress toward each milestone.",
  },
  {
    Icon: Users, title: "Mentoring Developers",
    text: "Interview junior developers and support their growth through weekly one-on-ones and code reviews.",
  },
  {
    Icon: GitPullRequest, title: "Improving Workflows",
    text: "Automate routine code checks, builds and deployments so developers have more time to build and improve features.",
  },
]

type Project = {
  title: string
  role: string
  description: string
  Icon: LucideIcon
  screenshot?: { src: string; alt: string }
}

const projects: Project[] = [
  {
    title: "Army Intelligence Application",
    Icon: PanelsTopLeft,
    role: "Lead Frontend Developer",
    description: "Designed the entire interface for reviewing intelligence information and led frontend development. Made the technical and design decisions that shaped how users navigate and interpret the data.",
  },
  {
    title: "Data Collection Software",
    Icon: Database,
    role: "Software Architect & Project Lead",
    description: "Designed a common data format so users could review multiple sources in one interface. Managed delivery, from creating and assigning tasks to coordinating tests and data collection events.",
  },
  {
    title: "Stalker Setup Application",
    Icon: SlidersHorizontal,
    role: "Application Architect",
    description: "Gathered requirements directly from users in the field and designed the application architecture from the ground up. The tool guides users through Stalker configuration.",
  },
  {
    title: "Delta Call Center Dashboard",
    Icon: ChartNoAxesCombined,
    role: "Cloud Migration Lead",
    description: "Led a multinational team moving all Delta Vacations internal tools to the cloud and migrating from Classic ASP to .NET. Redesigned personal dashboards so call center employees could review hours and track performance metrics in one place.",
  },
]

const experience = [
  {
    role: "Senior Engineer",
    company: "Trinity Bend Solutions Inc.",
    description: "Lead frontend development from design through delivery. Translate user feedback into engineering tasks and demonstrate new features to senior stakeholders.",
  },
  {
    role: "Freelance Developer",
    company: "Eldrx LLC",
    description: "Built websites and content management tools through my own company so clients could publish updates independently.",
  },
  {
    role: "Business Analysis & Full-Stack Development",
    company: "Delta Air Lines",
    description: "Translated business requirements into software for Delta Vacations. Built a dashboard for call center employees to track their hours and performance.",
  },
]

const skills = [
  ["Interface Design", "Figma, Adobe Creative Suite, Tailwind CSS"],
  ["Application Development", "React, TypeScript, JavaScript, Next.js, Node.js"],
  ["Data and Scripting", "SQL, Oracle, MongoDB, Python"],
  ["Delivery", "GitLab CI/CD, automated quality checks, semantic versioning"],
]

const sites = [
  ["Armada Community", "A shared workspace for community members to coordinate projects and track progress.", "armada", "armada.community"],
  ["Trinity Bend Solutions", "A company website introducing Trinity Bend’s software, AI analytics and cloud integration services.", "TBSI", "trinitybend.com"],
]

const logos: { name: string; image: string }[] = [
    { name: "Nite Train Pizza", image: "/logos/Nite Train.png" },
    { name: "Quill Notes", image: "/logos/Quill.png" },
    { name: "Armada Community", image: "/logos/Armada Community.png" },
    { name: "Studio X", image: "/logos/studio-x.png" },
    { name: "Boom Shroom", image: "/logos/Boom Shroom.png" },
    { name: "Star Forge", image: "/logos/Star Forge.png" },
    { name: "Pops Desk", image: "/logos/Pops Desk.png" },
    { name: "Sea Snail", image: "/logos/Sea Snail.png" },
    { name: "Armada Legacy", image: "/logos/Legacy.png" },
    { name: "Martinzi", image: "/logos/martinzi.png" },
    { name: "E's Bakery", image: "/logos/Es.png" },
    { name: "Armada Nexus", image: "/logos/Nexus.png" },
    { name: "Evolution Saloon", image: "/logos/EVO.png" },
    { name: "Karma Convenience Store", image: "/logos/Karma.png" },
]

export default function Portfolio() {
  return (
    <>
      <header>
        <PortfolioMotion />
        <div className="wrap masthead">
          <a href="#hero" className="brand" aria-label="Forrest Weigel home">
            <Image src="/logo.svg" width={29} height={38} alt="Forrest Weigel monogram" />
          </a>
          <MobileNavigation links={navigation} />
          <NavigationMenu aria-label="Main" className="desktop-nav hidden md:flex">
            <NavigationMenuList>
              {navigation.map(([label, id]) => (
                <NavigationMenuItem key={id}>
                  <Button
                    asChild
                    variant={id === "contact" ? "outline" : "ghost"}
                    size="sm"
                  >
                    <NavigationMenuLink href={`#${id}`}>{label}</NavigationMenuLink>
                  </Button>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <span className="nav-marker" aria-hidden hidden />
        </div>
      </header>
      <main>
        <section id="hero" className="wrap intro">
          <HeroLines />
          <div className="portrait">
            <Image priority src="/headshot.jpg" alt="Portrait of Forrest Weigel" width={720} height={1080} sizes="(max-width: 700px) 126px, 410px" />
          </div>
          <div className="bio">
            <h1>Forrest <span>Weigel</span></h1>
            <p className="role">
              <span>Senior Engineer</span> <span aria-hidden>•</span> Technical Leadership <span aria-hidden>•</span> Product Design
            </p>
            <p className="summary">I lead software teams, mentor developers and design applications that make complex data easier to use.</p>
            <p className="location"><MapPin size={17} aria-hidden />Open to remote work and relocation.</p>
            <div className="actions">
              <Button asChild size="lg"><a href="#projects">See my work <ArrowDown aria-hidden /></a></Button>
              <Button asChild size="lg" variant="outline"><a href={`mailto:${email}`}><Mail aria-hidden />Email Forrest</a></Button>
            </div>
          </div>
        </section>
        <section id="leadership" className="tint">
          <div className="wrap">
            <h2>Leadership</h2>
            <div className="columns">
              {leadership.map(({ Icon, title, text }) => (
                <article key={title}>
                  <Icon size={27} aria-hidden />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="projects" className="wrap">
          <h2>Application Projects</h2>
          <p className="work-intro">These applications are private. Ask me about the design and engineering decisions behind them.</p>
          <div className="project-grid">
            {projects.map(({ role, title, description, Icon, screenshot }) => (
              <Card key={title}>
                {screenshot ? (
                  <AspectRatio ratio={16 / 9}>
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes="(max-width: 700px) 89vw, (max-width: 1260px) 45vw, 550px"
                      className="rounded-t-lg object-contain"
                    />
                  </AspectRatio>
                ) : (
                  <div className="project-art" aria-hidden="true">
                    <Icon size={48} strokeWidth={1.5} />
                  </div>
                )}
                <CardHeader>
                  <CardTitle><h3>{title}</h3></CardTitle>
                  <p className="project-role">{role}</p>
                </CardHeader>
                <CardContent>
                  <p>{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        <section id="experience" className="tint">
          <div className="wrap pair">
            <div id="about">
              <h2>Experience</h2>
              {experience.map(({ role, company, description }) => (
                <div key={company}>
                  <h3>{role} · {company}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
            <div id="qualifications">
              <h2>Qualifications</h2>
              <h3>Security Clearance</h3>
              <ul>
                <li>Active Top Secret · SCI eligible</li>
              </ul>
              <h3>Education</h3>
              <ul>
                <li>Master’s coursework in Computer Science · Georgia Tech</li>
                <li>Bachelor’s degree in Computer Science · Minot State University</li>
              </ul>
              <h3>Technical Skills</h3>
              <ul>
                {skills.map(([category, tools]) => (
                  <li key={category}><strong>{category}</strong> · {tools}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section id="creative" className="wrap">
          <h2>Design &amp; Public Work</h2>
          <div className="sites">
            {sites.map(([title, text, image, domain]) => (
              <article key={domain}>
                <div className="site-preview">
                  <Image src={`/sites/${image}.png`} width={2880} height={1556} sizes="(max-width: 540px) 89vw, (max-width: 1260px) 45vw, 550px" alt={`${title} homepage`} />
                </div>
                <h3><a href={`https://www.${domain}/`}>{title} <ArrowUpRight size={17} aria-hidden /></a></h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h3 id="logos">Logo Design</h3>
          <LogoGallery logos={logos} />
        </section>
      </main>
      <footer id="contact" className="tint">
        <div className="wrap">
          <div className="contact-row">
            <div>
              <h2>Let’s Talk<span>.</span></h2>
              <p>Open to engineering leadership roles, remote work and relocation.</p>
            </div>
            <a className="contact-email" href={`mailto:${email}`}>
              {email} <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
          <Separator />
          <div className="footer-row">
            <p>
              <Image src="/logo.svg" width={22} height={29} alt="" />
              © {new Date().getFullYear()} Forrest Weigel
            </p>
            <Button asChild variant="ghost" size="sm">
              <a href="#hero">Back to top <ArrowUp aria-hidden /></a>
            </Button>
          </div>
        </div>
      </footer>
    </>
  )
}
