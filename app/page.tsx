import Image from "next/image"
import { ArrowDown, ArrowUpRight, GitPullRequest, Layers, Mail, MapPin, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

const email = "forrest.weigel@gmail.com"
const navigation = [
  ["Leadership", "leadership"], ["Work", "projects"], ["Experience", "experience"],
  ["Design", "creative"], ["Contact", "contact"],
]

const leadership = [
  {
    Icon: Layers, title: "Leading delivery",
    text: "I designed the architecture for a data collection platform, divided the work among four other developers and tracked progress against milestones.",
  },
  {
    Icon: Users, title: "Growing engineers",
    text: "I helped interview four junior developers. I now meet with each of them weekly, review their code and approve changes.",
  },
  {
    Icon: GitPullRequest, title: "Improving releases",
    text: "I introduced a branching workflow and automated code scanning, quality checks, builds, semantic versioning and deployments in GitLab.",
  },
]

const projects = [
  {
    role: "Architecture and team lead",
    title: "One interface for multiple data sources",
    problem: "Each source delivered data in a different format.",
    decision: "I defined a common format and a transformation step for each source. I split implementation across our five-person team.",
    result: "Users could review incoming data from every source in the same interface.",
  },
  {
    role: "Engineering practices",
    title: "Quality checks built into delivery",
    problem: "Developers committed changes directly to the main branch.",
    decision: "I moved development to separate branches and configured GitLab to check code and automate releases.",
    result: "The pipeline ran scans and quality checks, built each release, assigned a version and deployed it.",
  },
]

const experience = [
  ["Senior Engineer", "I lead frontend development, turn user requirements into engineering tasks and demonstrate software to senior stakeholders."],
  ["Freelance development", "I build websites and content management tools that let clients update their own pages."],
  ["Delta Air Lines", "I worked in business analysis and full-stack development for Delta Vacations, translating business needs into software."],
  ["Education", "Bachelor’s degree in Computer Science"],
]

const skills = [
  ["Interface design", "Figma, Adobe Creative Suite, Tailwind CSS"],
  ["Application development", "React, TypeScript, JavaScript, Next.js, Node.js"],
  ["Data and scripting", "SQL, Oracle, MongoDB, Python"],
  ["Delivery", "GitLab CI/CD, automated quality checks, semantic versioning"],
]

const sites = [
  ["Hope Forest CMS", "I built a content management system so staff could update pages and events.", "hopeforest", "hopeforestnd.com"],
  ["Armada Community", "I built a community project hub for tracking work and collaborating on projects.", "armada", "armada.community"],
  ["Trinity Bend Solutions", "I built the company website to introduce its services to prospective clients.", "TBSI", "trinitybend.com"],
  ["Weigel’s Global", "I built a Ghost blog for publishing articles and videos.", "weigelsglobal", "weigelsglobal.com"],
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
      <header id="hero">
        <div className="wrap masthead">
          <a href="#hero" className="brand" aria-label="Forrest Weigel home">
            <Image src="/logo.svg" width={29} height={38} alt="Forrest Weigel monogram" />
            Forrest Weigel
          </a>
          <NavigationMenu aria-label="Main">
            <NavigationMenuList>
              {navigation.map(([label, id]) => (
                <NavigationMenuItem key={id}>
                  <Button
                    asChild
                    variant={id === "contact" ? "outline" : "ghost"}
                    size="sm"
                    className="max-md:px-1 max-md:text-xs"
                  >
                    <NavigationMenuLink href={`#${id}`}>{label}</NavigationMenuLink>
                  </Button>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>
      <main>
        <section className="wrap intro">
          <div className="portrait">
            <Image priority src="/headshot.jpg" alt="Portrait of Forrest Weigel" width={720} height={1080} sizes="(max-width: 700px) 88px, 360px" />
          </div>
          <div className="bio">
            <h1>Forrest Weigel</h1>
            <p className="role">Senior Engineer <span>·</span> Technical Leadership &amp; Product Design</p>
            <p className="summary">I design applications that make complex data easier to use. I led a five-person development team and now mentor four junior engineers in weekly one-on-ones.</p>
            <p className="location"><MapPin size={17} aria-hidden />Open to roles across Florida and remote US teams.</p>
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
          <h2>Selected work</h2>
          <div className="pair">
            {projects.map(({ role, title, problem, decision, result }) => (
              <Card key={title}>
                <CardHeader>
                  <div><Badge variant="secondary">{role}</Badge></div>
                  <CardTitle><h3>{title}</h3></CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{problem} {decision}</p>
                  <p className="result"><strong>Result</strong> {result}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        <section id="experience" className="tint">
          <div className="wrap pair">
            <div id="about">
              <h2>Experience</h2>
              {experience.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
            </div>
            <div>
              <h2>Skills</h2>
              {skills.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
            </div>
          </div>
        </section>
        <section id="creative" className="wrap">
          <h2>Design &amp; public work</h2>
          <div className="sites">
            {sites.map(([title, text, image, domain]) => (
              <article key={domain}>
                <Image src={`/sites/${image}.png`} width={2880} height={1556} sizes="(max-width: 540px) 92vw, (max-width: 960px) 45vw, 270px" alt={`${title} homepage`} />
                <h3><a href={`https://www.${domain}/`}>{title} <ArrowUpRight size={17} aria-hidden /></a></h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h3 id="logos">Logo design</h3>
          <div className="gallery">
            {logos.map(({ name, image }) => (
              <Image key={name} src={image} alt={`${name} logo`} width={120} height={120} sizes="120px" />
            ))}
          </div>
        </section>
        <section id="contact">
          <div className="wrap">
            <h2>Let’s talk</h2>
            <p>Looking for a technical lead who can own delivery and mentor engineers?</p>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </section>
      </main>
      <footer className="wrap">© {new Date().getFullYear()} Forrest Weigel</footer>
    </>
  )
}
