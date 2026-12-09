import WorkTimeline from "../../components/WorkTimeline";
import { experiences } from "../../data/experience";
import { assetPath } from "../../lib/assetPath";

export const metadata = {
  title: "Portfolio - About",
  description: "About Grethna Chavez Toledo, her experience, education, and skills.",
};

export default function About() {
  return (
    <main className="page">
      <section className="hero">
        <img className="avatar" src={assetPath("/me.png")} alt="Grethna Chavez Toledo" />
        <h1 className="hero-title">About me</h1>
        <p className="hero-subtitle">Business Intelligence student with supply chain and operations experience.</p>
      </section>

      <div className="about-grid">
        <img className="about-photo" src={assetPath("/me.png")} alt="Grethna Chavez Toledo" />
        <div className="about-body">
          <p>
            I am Grethna Chavez Toledo, a Business Intelligence student with experience in supply chain, operations, administration, reporting, and customer insights. I use analysis, leadership, and cross-functional coordination to turn operational information into practical improvements.
          </p>
          <p>
            My technical toolkit includes SQL, Python, Excel, Power BI, Tableau, Visual Studio, AWS, GitHub, GitLab, data management, AI tools, and prompt design. I am especially interested in improving inventory management and logistics efficiency.
          </p>
          <p>
            I am completing an Associate of Applied Science in Business Intelligence Engineering at Ensign College. I also hold degrees in Applied Business Management and Administration and International Business.
          </p>
          <p>
            I am fluent in Spanish and English, and I value clear communication, careful documentation, and data-informed teamwork.
          </p>
        </div>
      </div>

      <h2 className="section-title">Experience</h2>
      <WorkTimeline experiences={experiences} />

      <section className="about-body mt-12">
        <h2 className="section-title">Education</h2>
        <p><strong>Ensign College</strong> - Associate of Applied Science, Business Intelligence Engineering (2026)</p>
        <p><strong>Brigham Young University - Idaho</strong> - Associate of Applied Science, Applied Business Management (2023)</p>
        <p><strong>Peruvian University of Applied Sciences</strong> - Bachelor&apos;s, Administration and International Business (2020)</p>

        <h2 className="section-title mt-10">Certifications and service</h2>
        <p>Leadership and personal development through Cumorah Academy in the Czech Republic.</p>
        <p>Advanced academic writing and speaking English through BYU&apos;s English Language Center.</p>
        <p>Full-time volunteer representative for The Church of Jesus Christ of Latter-day Saints in Santiago, Chile (2014-2016).</p>
      </section>
    </main>
  );
}
