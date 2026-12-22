import { RESUME_DATA } from "@/data/resume-data";
import { getCurrentRole } from "@/lib/resume";
import type { ResumeData } from "@/lib/types";

export function generateResumeStructuredData(data: ResumeData = RESUME_DATA) {
  const {
    name,
    about,
    avatar,
    siteUrl,
    personalWebsiteUrl,
    contact,
    work,
    education,
    skills,
    locale,
  } = data;
  const currentRole = getCurrentRole(work);
  const pageUrl =
    locale === "zh" ? `${siteUrl.replace(/\/$/, "")}/zh` : siteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    name: `${name} - Professional Resume`,
    description: `Professional resume and portfolio of ${name}, ${about}`,
    url: pageUrl,
    mainEntity: {
      "@type": "Person",
      name,
      description: about,
      url: pageUrl,
      image: new URL(avatar.src, siteUrl).href,
      sameAs: [
        ...(personalWebsiteUrl ? [personalWebsiteUrl] : []),
        ...contact.social.map(({ url }) => url),
      ],
      jobTitle: currentRole?.title,
      worksFor: currentRole && {
        "@type": "Organization",
        name: currentRole.company,
        url: currentRole.link,
      },
      alumniOf: education.map(({ school }) => ({
        "@type": "EducationalOrganization",
        name: school,
      })),
      knowsAbout: skills,
    },
  };
}
