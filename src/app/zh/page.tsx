import type { Metadata } from "next";
import { ResumeView } from "@/app/components/resume-view";
import { RESUME_DATA_ZH } from "@/data/resume-data";
import { getPageTitle } from "@/lib/resume";

export const metadata: Metadata = {
  title: getPageTitle(RESUME_DATA_ZH),
  description: RESUME_DATA_ZH.about,
  openGraph: {
    type: "profile",
    locale: "zh_CN",
    url: "/zh",
    siteName: `${RESUME_DATA_ZH.name} - 个人简历`,
    title: getPageTitle(RESUME_DATA_ZH),
    description: RESUME_DATA_ZH.about,
  },
  alternates: {
    canonical: "/zh",
    languages: {
      en: "/",
      "zh-CN": "/zh",
    },
    types: { "text/markdown": "/zh.md" },
  },
};

export default function ResumePageZh() {
  return <ResumeView data={RESUME_DATA_ZH} />;
}
