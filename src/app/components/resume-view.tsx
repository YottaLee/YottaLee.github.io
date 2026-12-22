import type React from "react";
import { CommandMenu } from "@/components/command-menu";
import { getContactLinks, getSections, type SectionKey } from "@/lib/resume";
import { generateResumeStructuredData } from "@/lib/structured-data";
import type { ResumeData } from "@/lib/types";
import { Education } from "./education";
import { Header } from "./header";
import { Projects } from "./projects";
import { Skills } from "./skills";
import { Summary } from "./summary";
import { WorkExperience } from "./work-experience";

interface ResumeViewProps {
  data: ResumeData;
}

export function ResumeView({ data }: ResumeViewProps) {
  const structuredData = generateResumeStructuredData(data);
  const commandMenuLinks = getContactLinks(data).filter(
    ({ icon }) => icon !== "mail" && icon !== "phone"
  );
  const { sectionTitles, ui } = data;

  const content: Record<SectionKey, React.ReactNode> = {
    summary: <Summary summary={data.summary} title={sectionTitles.summary} />,
    work: (
      <WorkExperience
        work={data.work}
        title={sectionTitles.work}
        presentLabel={ui.present}
      />
    ),
    education: (
      <Education
        education={data.education}
        title={sectionTitles.education}
        presentLabel={ui.present}
      />
    ),
    skills: <Skills skills={data.skills} title={sectionTitles.skills} />,
    projects: (
      <Projects projects={data.projects} title={sectionTitles.projects} />
    ),
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <main
        className="container relative mx-auto scroll-my-12 overflow-auto p-4 print:p-0 md:p-16"
        id="main-content"
      >
        <section
          className="mx-auto w-full max-w-2xl space-y-8 print:max-w-none print:space-y-3"
          aria-label="Resume Content"
        >
          <div className="animate-fade-in" style={{ animationDelay: "0ms" }}>
            <Header data={data} />
          </div>

          {getSections(data).map((key, index) => (
            <div
              key={key}
              className="animate-fade-in"
              style={{ animationDelay: `${(index + 1) * 75}ms` }}
            >
              {content[key]}
            </div>
          ))}
        </section>

        <CommandMenu
          links={commandMenuLinks}
          email={data.contact.email}
          locale={data.locale}
          ui={ui}
        />
      </main>
    </>
  );
}
