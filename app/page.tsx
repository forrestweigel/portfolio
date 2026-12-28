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
    text: "I turn requirements into a technical plan, divide the work across the team and track progress against milestones.",
  },
  {
    Icon: Users, title: "Mentoring developers",
    text: "I interview junior developers and mentor them through weekly one-on-ones and code reviews.",
  },
  {
    Icon: GitPullRequest, title: "Improving workflows",
    text: "I look for repetitive tasks the team can automate, from code checks to deployments, so developers can spend more time building software.",
  },
]

const projects = [
  {
    title: "Army Intelligence Application",
    topic: "Interface design",
    description: "How do you help people find the details they need without losing sight of the big picture?",
  },
  {
    title: "Data Collection Software",
    topic: "Architecture",
    description: "How can people review data in one interface when every source uses a different format?",
  },
  {
    title: "Stalker Setup Application",
    topic: "User experience",
    description: "How do you guide someone through setup without overwhelming them with choices?",
  },
]

const experience = [
  ["Senior Engineer", "I lead frontend development, work with users to understand their needs and demonstrate the software to stakeholders."],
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
            <p className="summary">I lead software teams, mentor developers and design applications that make complex data easier to use.</p>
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
          <p className="work-intro">These applications aren’t public, but I’m happy to talk through my work on each one.</p>
          <div className="project-grid">
            {projects.map(({ topic, title, description }) => (
              <Card key={title}>
                <CardHeader>
                  <div><Badge variant="secondary">{topic}</Badge></div>
                  <CardTitle><h3>{title}</h3></CardTitle>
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
            <p>Looking for someone to lead a software project or help your engineering team grow?</p>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </section>
      </main>
      <footer className="wrap">© {new Date().getFullYear()} Forrest Weigel</footer>
    </>
  )
}
