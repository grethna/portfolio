import Link from "next/link";
import ArticleCard from "../components/ArticleCard";
import CurrentFocusWidget from "../components/CurrentFocusWidget";
import WorkWidget from "../components/WorkWidget";
import SkillsWidget from "../components/SkillsWidget";
import {experiences} from "../data/experience";
import { assetPath } from "../lib/assetPath";


export const metadata = {
  title: "Portfolio - Home",
  description: "Home page of my portfolio.",
};

const articles = [
  {
    date: "2021",
    dateTime: "2021",
    title: "Deligreth delivery app prototype",
    content:
      "I designed a delivery-app prototype for Deligreth with route mapping and coordinated order flows to make local deliveries easier to organize.",
    link: "/projects",
  },
  {
    date: "2018–2021",
    dateTime: "2018/2021",
    title: "Sanatu supplier partnerships",
    content:
      "I built supplier partnerships through the Sanatu and Deligreth project, connecting the business side of the work with practical delivery operations.",
    link: "/projects",
  },
];



const skills = [
  { name: "Python & SQL", icon: "/javascript.png", proficiency: 80 },
  { name: "Power BI & Tableau", icon: "/css3.png", proficiency: 80 },
  { name: "Excel & data analysis", icon: "/html5.png", proficiency: 90 },
  { name: "AWS, GitHub & GitLab", icon: "/gt.png", proficiency: 75 },
];

export default function Home() {
  return (
    <main className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-12 px-5 pb-16 pt-3 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:px-10">
      <section className="min-w-0" aria-labelledby="intro-title">
        <div className="mb-12 flex flex-col items-start">
          <img
            className="mb-5 h-14 w-14 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-800"
            src={assetPath("/me.png")}
            alt="Grethna Chavez Toledo"
            width="56"
            height="56"
          />
          <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Business Intelligence student
          </p>
          <h1
            id="intro-title"
            className="max-w-2xl text-left text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl"
          >
            Grethna Chavez Toledo
          </h1>
          <p className="mt-4 max-w-2xl text-left text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Business Intelligence candidate with experience in supply chain,
            operations, reporting, and data analysis. I use Excel, SQL, Python,
            Power BI, and Tableau to turn complex information into clear
            insights and improve inventory, logistics, and operational decisions.
          </p>
          <nav className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" aria-label="Profile links">
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://github.com/grethna" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://www.linkedin.com/in/grethna-chavez-toledo-53518245/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <Link className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="/about">
              About me
            </Link>
          </nav>
        </div>

        <section aria-labelledby="latest-title">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 id="latest-title" className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Latest
            </h2>
            <Link className="text-sm font-medium text-teal-700 transition hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200" href="/projects">
              View projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-white/10">
            {articles.map((article) => (
              <ArticleCard key={article.title} {...article} />
            ))}
          </div>
        </section>
      </section>

      <aside className="min-w-0 space-y-5" aria-label="Portfolio details">
        <CurrentFocusWidget
          title="What I’m doing"
          content="I’m studying Business Intelligence at Ensign College and developing my personal projects, Deligreth and Sanatu, with a focus on supplier partnerships, delivery planning, and data-informed operations."
          link="/projects"
        />
        <WorkWidget
          title="Work"
          content="Places where I have worked and learned."
          experiences={experiences}
        />
        <SkillsWidget
          title="Skills"
          content="Tools I use in coursework and personal projects."
          skills={skills}
        />
      </aside>
    </main>
  );
}
