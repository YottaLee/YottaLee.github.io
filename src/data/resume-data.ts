import type { ResumeData, SectionTitles } from "@/lib/types";
import avatar from "./avatar.jpg";

/**
 * Shared profile links & contact info across both English (/) and Chinese (/zh) views.
 * Update your email, phone, social links, and avatar (`src/data/avatar.jpg`) once here.
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://yottalee.github.io";

const SHARED_CONTACT: Pick<
  ResumeData,
  "avatar" | "siteUrl" | "personalWebsiteUrl" | "contact"
> = {
  avatar,
  siteUrl: SITE_URL,
  contact: {
    email: "849299796@qq.com",
    tel: "",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/YottaLee",
        icon: "github",
      },
      // Uncomment and fill in your profiles anytime:
      // { name: "Google Scholar", url: "https://scholar.google.com/citations?user=...", icon: "scholar" },
      // { name: "Hugging Face", url: "https://huggingface.co/YottaLee", icon: "huggingface" },
      // { name: "LinkedIn", url: "https://www.linkedin.com/in/...", icon: "linkedin" },
      // { name: "X", url: "https://x.com/...", icon: "x" },
    ],
  },
};

export const SECTION_TITLES: SectionTitles = {
  summary: "About",
  work: "Work Experience",
  education: "Education",
  skills: "Skills",
  projects: "Side projects",
};

export const RESUME_DATA_EN: ResumeData = {
  ...SHARED_CONTACT,
  locale: "en",
  name: "Ning Li",
  location: "Providence, RI, United States, EST",
  locationLink: "https://www.google.com/maps/place/Providence,+RI",
  about:
    "AI & LLM Engineer building language models from scratch, agentic systems, and reliable ML infrastructure.",
  summary:
    "AI & Machine Learning Engineer at Brown University focusing on Large Language Model pre-training and post-training alignment, efficient inference serving, and production agentic workflows. Strong systems foundation spanning PyTorch/CUDA/Triton model engineering, multi-agent & RAG architectures, statistical evaluation, and distributed systems in Go.",
  education: [
    {
      school: "Brown University",
      degree: "Computer Science & Artificial Intelligence",
      start: "2025",
      end: null,
    },
  ],
  work: [
    {
      company: "Brown University",
      link: "https://www.brown.edu",
      badges: [
        "LLMs",
        "AI Agents",
        "PyTorch",
        "Post-Training",
        "Evaluation",
        "Python",
      ],
      title: "AI & LLM Research / Engineering",
      start: "2025",
      end: null,
      description:
        "Researching and building end-to-end language model training pipelines, multi-step agentic workflows, and automated statistical evaluation tools.",
      highlights: [
        "Implemented end-to-end Transformer LM pre-training, BPE tokenization, custom Triton attention kernels, and alignment workflows",
        "Developed multi-agent orchestration, tool-use evaluation harnesses, and grounded retrieval-augmented generation (RAG) pipelines",
        "Built statistical and forensic analysis algorithms to audit numerical reproducibility and data integrity across scientific artifacts",
      ],
    },
    {
      company: "Open Source & Systems Engineering",
      link: "https://github.com/YottaLee",
      badges: ["Go", "Python", "Distributed Systems", "KV Storage", "Java"],
      title: "Software & Machine Learning Systems Developer",
      start: "2020",
      end: "2025",
      description:
        "Designed distributed storage engines, high-concurrency backend services, and parallel computing benchmarks.",
      highlights: [
        "Engineered distributed key-value store (SKV-store) and lightweight relational storage engine (BumbleBase) in Go",
        "Benchmarked multi-threaded parallel sorting algorithms achieving significant speedup over sequential baselines",
      ],
    },
  ],
  skills: [
    "Python",
    "PyTorch",
    "LLM Pre-training & Post-Training (SFT / DPO / GRPO)",
    "vLLM / SGLang",
    "CUDA / Triton",
    "AI Agents (LangGraph / MCP)",
    "RAG & Dense Retrieval",
    "LLM Evaluation",
    "Go",
    "TypeScript",
    "Distributed Systems",
  ],
  projects: [
    {
      title: "SeedTrace",
      techStack: ["Python", "Statistical Forensics", "PRNG Analysis"],
      description:
        "Forensic detection of fixed-seed pseudorandom number streams across tables, spreadsheets, statistical files, vector plots, and scatter figures",
      link: "https://github.com/YottaLee/seedtrace",
    },
    {
      title: "CS336-LM",
      techStack: ["Python", "PyTorch", "Triton / CUDA", "Transformers"],
      description:
        "Large Language Model built from scratch: BPE tokenizer, Transformer architecture, custom kernels, distributed training, and alignment",
      link: "https://github.com/YottaLee/CS336",
    },
    {
      title: "SKV-Store",
      techStack: ["Go", "Distributed Systems", "Storage Engine"],
      description:
        "Lightweight high-concurrency key-value storage engine and distributed systems playground written in Go",
      link: "https://github.com/YottaLee/SKV-store",
    },
  ],
  sectionTitles: SECTION_TITLES,
  ui: {
    present: "Present",
    switchLangLabel: "中文",
    switchLangAria: "切换到中文简历",
    switchLangCommand: "Switch language to 中文",
    commandPlaceholder: "Type a command or search...",
    commandEmpty: "No results found.",
    commandActionsHeading: "Actions",
    commandLinksHeading: "Links",
    commandPrint: "Print / Save as PDF",
    commandCopyEmail: "Copy Email",
    commandHintPrefix: "Press",
    commandHintSuffix: "to open the command menu",
  },
};

export const RESUME_DATA_ZH: ResumeData = {
  ...SHARED_CONTACT,
  locale: "zh",
  name: "李宁",
  location: "美国 · 罗德岛州普罗维登斯 (Providence, RI)",
  locationLink: "https://www.google.com/maps/place/Providence,+RI",
  about:
    "AI / 大模型应用与算法工程师，专注于语言模型从零训练与对齐、智能体（Agent）系统及高性能机器学习基础设施。",
  summary:
    "就读于布朗大学（Brown University），专注于大语言模型预训练与后训练对齐（SFT / DPO / GRPO）、高效推理服务及生产级智能体（Multi-Agent & RAG）应用研发。兼具扎实的分布式系统工程功底（Go / Python）与深度学习底层实现能力（PyTorch / Triton / 量化评测）。",
  education: [
    {
      school: "布朗大学 (Brown University)",
      degree: "计算机科学与人工智能 (Computer Science & AI)",
      start: "2025",
      end: null,
    },
  ],
  work: [
    {
      company: "布朗大学 (Brown University)",
      link: "https://www.brown.edu",
      badges: [
        "LLMs",
        "AI Agents",
        "PyTorch",
        "Post-Training",
        "Evaluation",
        "Python",
      ],
      title: "AI 与大模型算法研发",
      start: "2025",
      end: null,
      description:
        "围绕大语言模型端到端训练对齐、多步工具调用智能体（Agent）工作流以及自动化统计评测工具开展研发。",
      highlights: [
        "从零实现完整大语言模型管线，涵盖 BPE 分词器、Transformer 架构、Triton 高性能算子、分布式训练及偏好对齐",
        "设计并构建多智能体协同编排、工具调用评测基准（Evaluation Harness）以及高精度检索增强生成（RAG）链路",
        "研发面向科研表格、统计文件与矢量图表的伪随机数流取证检测算法，实现自动化数据完整性审计",
      ],
    },
    {
      company: "开源与分布式系统研发",
      link: "https://github.com/YottaLee",
      badges: ["Go", "Python", "Distributed Systems", "KV Storage", "Java"],
      title: "软件与机器学习系统开发",
      start: "2020",
      end: "2025",
      description:
        "设计并实现分布式键值存储引擎、高并发后端服务与多线程并行计算基准测试。",
      highlights: [
        "使用 Go 从零构建高并发键值存储引擎（SKV-store）与轻量级数据库系统（BumbleBase）",
        "实现多线程并行快排、归并排序与秩排序算法，并完成相对串行基线的系统级吞吐与加速比评测",
      ],
    },
  ],
  skills: [
    "Python",
    "PyTorch",
    "大模型预训练与后训练 (SFT / DPO / GRPO)",
    "vLLM / SGLang",
    "CUDA / Triton",
    "智能体系统 (LangGraph / MCP)",
    "检索增强 (RAG & Reranking)",
    "大模型评测与数据取证",
    "Go",
    "TypeScript",
    "分布式系统",
  ],
  projects: [
    {
      title: "SeedTrace",
      techStack: ["Python", "统计取证", "PRNG 分析", "数据完整性"],
      description:
        "跨表格、电子表格、统计文件、矢量图与散点图的固定种子伪随机数流取证检测工具",
      link: "https://github.com/YottaLee/seedtrace",
    },
    {
      title: "CS336-LM",
      techStack: ["Python", "PyTorch", "Triton / CUDA", "Transformers"],
      description:
        "从零构建大语言模型：涵盖 BPE 分词器、Transformer 模型结构、算子优化、分布式训练与对齐全流程实现",
      link: "https://github.com/YottaLee/CS336",
    },
    {
      title: "SKV-Store",
      techStack: ["Go", "分布式存储", "Storage Engine"],
      description: "基于 Go 语言实现的轻量级高并发键值存储引擎与分布式系统实践",
      link: "https://github.com/YottaLee/SKV-store",
    },
  ],
  sectionTitles: {
    summary: "关于",
    work: "研发与工作经历",
    education: "教育背景",
    skills: "核心技能",
    projects: "开源与代表项目",
  },
  ui: {
    present: "至今",
    switchLangLabel: "EN",
    switchLangAria: "Switch to English CV",
    switchLangCommand: "切换语言为 English",
    commandPlaceholder: "输入命令或搜索链接...",
    commandEmpty: "未找到匹配项。",
    commandActionsHeading: "快捷操作",
    commandLinksHeading: "外部链接",
    commandPrint: "打印简历 / 导出 A4 PDF",
    commandCopyEmail: "复制邮箱地址",
    commandHintPrefix: "按",
    commandHintSuffix: "打开命令面板",
  },
};

export const RESUME_DATA = RESUME_DATA_EN;
