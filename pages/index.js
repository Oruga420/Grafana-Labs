import Head from "next/head";
import { Fredoka, Nunito } from "next/font/google";
import { useCallback, useMemo } from "react";
import WebglCanvas from "../components/WebglCanvas";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const bodyFont = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const resume = {
  name: "Alejandro De La Mora",
  role: "AI Solutions Architect",
  contact: [
    { label: "Phone", value: "+1 437 243 3693" },
    { label: "Email", value: "alex@seshwithfriends.org" },
    { label: "LinkedIn", value: "https://www.linkedin.com/in/amorac/" },
    { label: "Website", value: "http://www.eloruga.com" },
    { label: "GitHub", value: "https://github.com/Oruga420" },
  ],
  summary:
    "AI Solutions Architect with a pragmatic focus on shipping reliable, auditable GenAI systems. Extensive experience designing architecture for over 120 production GenAI applications and defining evaluation patterns that ensure safety and consistency. Proven track record at Assent saving over 20,000 man-hours ($1M+) annually by implementing agentic workflows and establishing governance frameworks. Passionate about observability, open-source collaboration, and building tooling that bridges the gap between experimental LLM usage and rigorous production standards.",
  expertise: [
    "GenAI Evaluation Frameworks",
    "LLM Architecture",
    "RAG",
    "Agentic Workflows",
    "Prompt Engineering",
    "Model Context Protocol (MCP)",
    "Google Cloud Platform",
    "AWS",
    "Vercel",
    "Next.js",
    "Python",
    "Salesforce (Agentforce, Automation)",
    "Zapier",
    "CI/CD",
    "Agile/Scrum",
    "QA Engineering",
  ],
  experience: [
    {
      role: "AI Solutions Architect",
      company: "Assent",
      period: "February 2025 - Present",
      location: "Canada (Remote)",
      bullets: [
        "Architected auditable GenAI systems within a regulated compliance platform, utilizing OpenAI, Anthropic, and Gemini models with live RAG and agentic workflows.",
        "Key Metric: Saved the company over 20,000 man-hours (approx. $1M value) in one year by replacing manual tasks with custom GenAI automations and MCP tools.",
        "Increased internal AI adoption from 47% to 97% by building reliable, low-friction internal tools and establishing clear governance/evaluation documentation.",
        "Designed evaluation patterns to ensure agents operate safely within business constraints, moving projects from prototype to production without losing control of security or quality.",
      ],
    },
    {
      role: "AI Solutions Architect",
      company: "Sesh ƒ, Ai Solutions",
      period: "November 2021 - Present",
      location: "Toronto, Ontario",
      bullets: [
        "Designed the architecture for over 120 GenAI applications and 90+ chatbots currently in production across 30+ clients.",
        "Developed and shipped custom evaluation and automation workflows, helping small businesses integrate GenAI into their daily operations.",
        "Lead a community of 100+ members, providing tutorials and open office hours on extrapolating AI tech into practical tasks, aligning with open-source knowledge sharing values.",
        "Implemented full-stack solutions using Next.js, GCP, AWS, and Vercel to ensure scalable and observable AI deployments.",
      ],
    },
    {
      role: "Salesforce Consultant (AI & Agentforce Focus)",
      company: "Online Business Systems",
      period: "June 2024 - November 2024",
      location: "Toronto, Ontario",
      bullets: [
        "Led implementation of Salesforce Agentforce, configuring AI assistants and defining safe data access protocols.",
        "Established reusable patterns for prompt engineering and action definitions to ensure AI agents fit seamlessly into existing business workflows.",
        "Bridged the gap between technical implementation and business requirements, ensuring AI outputs were verifiable and actionable.",
      ],
    },
    {
      role: "Salesforce Manager",
      company: "Globalization Partners",
      period: "November 2018 - November 2023",
      location: "Ontario, Canada",
      bullets: [
        "Pioneered early GenAI initiatives, including 'GIA' (internal chatbot), establishing the foundation for AI-assisted development and governance.",
        "Managed a large-scale Salesforce org with 1,000+ licenses, integrating complex data models and automation strategies.",
        "Transitioned from Project Management to technical leadership, ensuring rigorous delivery standards and system stability during rapid scaling.",
      ],
    },
    {
      role: "Project Manager",
      company: "Amstar DMC",
      period: "May 2016 - November 2018",
      location: "Guadalajara, Mexico",
      bullets: [
        "Managed complex web and integration projects with budgets up to $700k USD, coordinating teams of up to 18 people.",
        "Laid the groundwork for multi-system architecture understanding, essential for later complex AI integrations.",
      ],
    },
    {
      role: "QA/PMP",
      company: "HCL Technologies",
      period: "August 2013 - May 2016",
      location: "Guadalajara, Mexico",
      bullets: [
        "Built a strong foundation in quality assurance, regression testing, and structured delivery—core skills applied today in evaluating LLM outputs.",
      ],
    },
  ],
  education: [
    {
      degree: "Ingenieria en Sistemas (Systems Engineering)",
      school: "Universidad Marista de MAcrida",
      years: "2004 - 2007",
    },
  ],
};

export default function Home() {
  const handleDownload = useCallback(async () => {
    const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
      import("html2canvas"),
      import("jspdf"),
    ]);

    const target = document.getElementById("resume-capture");
    if (!target) return;

    const canvas = await html2canvas(target, {
      scale: 1,
      backgroundColor: "#ffffff",
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.82);
    const pdf = new jsPDF("p", "pt", [canvas.width, canvas.height]);
    pdf.addImage(imgData, "JPEG", 0, 0, canvas.width, canvas.height);
    pdf.save("alejandro-de-la-mora.pdf");
  }, []);

  const expertiseRows = useMemo(
    () =>
      resume.expertise.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      )),
    []
  );

  return (
    <>
      <Head>
        <title>{`${resume.name} | ${resume.role}`}</title>
        <meta name="description" content={resume.summary} />
      </Head>
      <main className={bodyFont.className}>
        <div id="resume-capture">
          <div className="page-shell">
            <button className="pdf-button" onClick={handleDownload}>
              Download PDF
            </button>

            <section className="hero">
              <div className="webgl-wrap">
                <WebglCanvas />
              </div>
              <div className="hero-content">
                <div className="header-row">
                  <div className="name-block">
                    <div className={`role-chip ${headingFont.className}`}>
                      {resume.role}
                    </div>
                    <h1 className={headingFont.className}>{resume.name}</h1>
                  </div>
                </div>

                <div className="summary-grid">
                  <div className="summary-card">
                    <h2>Professional Summary</h2>
                    <p>{resume.summary}</p>
                  </div>
                  <div className="contact-card">
                    <h3>Contact</h3>
                    <ul className="contact-list">
                      {resume.contact.map((item) => (
                        <li key={item.label}>
                          <strong>{item.label}:</strong>{" "}
                          {item.value.startsWith("http") ? (
                            <a
                              href={item.value}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="section">
              <h2 className={headingFont.className}>Areas of Expertise</h2>
              <div className="tag-list">{expertiseRows}</div>
            </section>

            <section className="section">
              <h2 className={headingFont.className}>Work Experience</h2>
              <div className="experience-list">
                {resume.experience.map((role) => (
                  <article className="experience-card" key={`${role.company}-${role.role}`}>
                    <div className="experience-header">
                      <span className="role">{role.role}</span>
                      <span className="company">| {role.company}</span>
                      <div className="meta">
                        <span>{role.location}</span>
                        <span>{role.period}</span>
                      </div>
                    </div>
                    <ul>
                      {role.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="section">
              <h2 className={headingFont.className}>Education</h2>
              <div className="education-grid">
                {resume.education.map((edu) => (
                  <div className="edu-card" key={edu.school}>
                    <h3>{edu.degree}</h3>
                    <p>{edu.school}</p>
                    <p>{edu.years}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
