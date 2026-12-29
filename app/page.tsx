import Image from "next/image"
import {
  ArrowDown, ArrowUp, ArrowUpRight, CodeXml, GitPullRequest, GraduationCap, ShieldCheck,
  Layers, Mail, MapPin, Users,
} from "lucide-react"
import { ProjectCards } from "@/components/project-cards"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Card, CardHeader } from "@/components/ui/card"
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
    text: "Turn business requirements into a technical plan, divide work across the team, and track progress toward each milestone.",
  },
  {
    Icon: Users, title: "Mentoring Developers",
    text: "Interview junior developers and support their growth through weekly one-on-ones and code reviews.",
  },
  {
    Icon: GitPullRequest, title: "Improving Workflows",
    text: "Automate routine code checks, builds, and deployments so developers have more time to build and improve features.",
  },
]

const experience = [
  {
    role: "Senior Engineer",
    company: "Trinity Bend Solutions Inc.",
    description: "Lead frontend design and architecture for Army intelligence software. Turn feedback from the field into engineering tasks and demonstrate new features to senior stakeholders.",
  },
  {
    role: "Freelance Developer",
    company: "Eldrx LLC",
    description: "Built websites and content management tools through my own company so clients could publish updates independently.",
  },
  {
    role: "Business Analyst and Developer",
    company: "Delta Air Lines",
    description: "Led a multinational team migrating Delta Vacations’ internal tools to the cloud and moving Classic ASP applications to .NET. Redesigned the dashboard employees use to track hours and performance.",
  },
]

const skills = [
  ["Interface Design", "Figma, Adobe Creative Suite, and Tailwind CSS"],
  ["Application Development", "React, TypeScript, JavaScript, Next.js, and Node.js"],
  ["Data and Scripting", "SQL, Oracle, MongoDB, and Python"],
  ["Delivery", "GitLab CI/CD, automated quality checks, and semantic versioning"],
]

const sites = [
  ["Archive", "An illustrated guide to setup and rules for a Magic: The Gathering Commander variant.", "archive", "playarchivemtg.com"],
  ["Trinity Bend Solutions", "Software, AI analytics, and cloud services for a defense technology company.", "TBSI", "www.trinitybend.com"],
]

const logos = [
  { name: "Nite Train Pizza", image: "/logos/Nite Train.png", featured: true },
  { name: "Quill Notes", image: "/logos/Quill.png" },
  { name: "Star Forge", image: "/logos/Star Forge.png" },
  { name: "Studio X", image: "/logos/studio-x.png" },
  { name: "Sea Snail", image: "/logos/Sea Snail.png" },
  { name: "Armada Community", image: "/logos/Armada Community.png" },
  { name: "E's Bakery", image: "/logos/Es.png" },
  { name: "Evolution Saloon", image: "/logos/EVO.png" },
  { name: "Martinzi", image: "/logos/martinzi.png" },
  { name: "Boom Shroom", image: "/logos/Boom Shroom.png" },
  { name: "Armada Nexus", image: "/logos/Nexus.png" },
  { name: "Pops Desk", image: "/logos/Pops Desk.png" },
  { name: "Karma Convenience Store", image: "/logos/Karma.png" },
  { name: "Armada Legacy", image: "/logos/Legacy.png", featured: true },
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
          <NavigationMenu aria-label="Main" className="desktop-nav max-md:hidden">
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
              <span>Software Engineer</span> <span aria-hidden>•</span> Technical Leader <span aria-hidden>•</span> Product Designer
            </p>
            <p className="summary">I lead software teams, mentor developers, and design applications that make complex data easier to use.</p>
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
          <p className="work-intro">Explore the design and engineering decisions behind four private applications. All visuals are illustrative.</p>
          <ProjectCards />
        </section>
        <section id="experience" className="tint">
          <div className="wrap pair">
            <div id="about">
              <h2>Experience</h2>
              <ol className="timeline">
                {experience.map(({ role, company, description }) => (
                  <li key={company}>
                    <h3>{role}</h3>
                    <p className="company">{company}</p>
                    <p>{description}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div id="qualifications">
              <h2>Qualifications</h2>
              <h3><ShieldCheck size={22} aria-hidden />Security Clearance</h3>
              <ul>
                <li className="font-semibold">Active Top Secret · SCI eligible</li>
              </ul>
              <Separator />
              <h3><GraduationCap size={22} aria-hidden />Education</h3>
              <ul>
                <li>Master’s coursework in Computer Science <span>Georgia Tech</span></li>
                <li>Bachelor’s degree in Computer Science <span>Minot State University</span></li>
              </ul>
              <Separator />
              <h3><CodeXml size={22} aria-hidden />Technical Skills</h3>
              <ul className="skills">
                {skills.map(([category, tools]) => (
                  <li key={category}><strong>{category}</strong> {tools}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section id="creative" className="wrap">
          <h2>Web Design</h2>
          <div className="sites">
            {sites.map(([title, text, image, domain]) => (
              <a key={domain} href={`https://${domain}/`} aria-label={`Visit ${title}`}>
                <Card>
                  <div className="site-preview">
                    <Image src={`/sites/${image}.png`} width={2880} height={1556} sizes="(max-width: 760px) 77vw, (max-width: 1260px) 38vw, 473px" alt={`${title} homepage`} />
                  </div>
                  <CardHeader>
                    <div className="site-domain">{domain.replace(/^www\./, "")}<ArrowUpRight size={24} aria-hidden /></div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </CardHeader>
                </Card>
              </a>
            ))}
          </div>
          <h2 id="logos">Logo Design</h2>
          <LogoGallery logos={logos} />
        </section>
      </main>
      <footer id="contact" className="tint">
        <div className="wrap">
          <div className="contact-row">
            <div>
              <h2>Let’s Talk<span>.</span></h2>
              <p>Open to engineering leadership roles, remote work, and relocation.</p>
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
