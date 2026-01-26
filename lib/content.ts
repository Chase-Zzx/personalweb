export const content = {
  en: {
    name: "Zhexi Zhu",
    navbar: {
      about: "About",
      projects: "Projects",
      blog: "Blog",
    },
    intro: {
      role: "I am Zhexi Zhu, a senior Computer Science student at the University of Michigan. My passion lies in AI Agents and building innovative products that solve complex real-world problems.",
      tencent: "This summer at Tencent Advertising, I led the 0-to-1 build of two AI products. I developed 'Miaoxiaosi,' a conversational agent for ad creatives, designing its ReAct architecture and GraphRAG system to achieve 94% user satisfaction. I also engineered an 'Image-to-Video' pipeline using a multi-agent workflow (Director, Generation, Remix Agents), which solved the video asset shortage for merchants and drove over 3 million RMB in monthly ad spend.",
      xingtu: "Previously at Xingtubite, I built an Agentic RAG Q&A assistant for IT operations. I implemented multi-turn retrieval strategies that boosted accuracy by 32% and utilized RAFT fine-tuning to improve response quality by 40%, successfully deploying the solution to enterprise clients.",
      education: "I am currently pursuing my Bachelor's degree in Computer Science at the University of Michigan.",
    },
    projects: {
      title: "Personal Work",
      lecnotes: {
        description: "An AI-powered platform that transforms lecture slides into comprehensive study notes. Built with Next.js and integrated with LLM APIs for intelligent content analysis and professional formatting.",
        link: "Visit Site",
      },
      ad_generator: {
        description: "A Coze Skill that generates 30s+ professional product ad videos with one click. Features AI visual understanding, script generation, natural TTS, AI digital human avatar, and intelligent BGM matching.",
        link: "View Code",
      },
      role_label: "Full-Stack Developer",
      role_creator: "Developer",
    },
    blog: {
      title: "Recent Posts",
      read_all: "Read all posts",
      posts: [
        {
          title: "The \"Health Check\" of AI Products: How I Build Evaluation Systems",
          excerpt: "Fine-tuning and prompting are only 20% of the work. The real challenge lies in setting standards. A guide to building a data-driven evaluation system for RAG and Agents.",
          slug: "/blog/ai-product-evaluation",
        }
      ]
    },
    footer: {
      rights: "All rights reserved.",
    }
  },
  zh: {
    name: "朱哲兮",
    navbar: {
      about: "关于",
      projects: "项目",
      blog: "博客",
    },
    intro: {
      role: "我叫朱哲兮，目前是密歇根大学计算机科学专业的大四学生。我对 AI Agent 充满热情，致力于将前沿技术转化为具有实际价值的创新产品。",
      tencent: "今年暑期在腾讯广告担任 AI 产品经理期间，我负责了两款核心产品的从 0 到 1 构建。一是“妙小思智能 Agent”，我主导了其 ReAct 架构与 GraphRAG 标签体系的设计，帮助商家高效分析与制作广告素材，用户满意度达 94%。二是“图转视频”自动化链路，我设计了包含导演、生成、混剪的 Multi-Agent 工作流，解决了商家视频素材匮乏的问题，单月带动广告消耗增长超 300 万。",
      xingtu: "此前在星图比特，我负责构建了一款面向运维场景的 Agentic RAG 智能问答助手。针对行业痛点，我设计了多轮分级检索策略，将检索准确率提升了 32%，并通过 RAFT 微调等技术显著优化了模型回答质量，成功服务多家企业客户。",
      education: "我目前在密歇根大学攻读计算机科学本科学位。",
    },
    projects: {
      title: "个人作品",
      lecnotes: {
        description: "一个由AI驱动的平台，可将讲座幻灯片转化为全面的学习笔记。基于Next.js构建，集成LLM API进行智能内容分析和专业排版。",
        link: "访问网站",
      },
      ad_generator: {
        description: "一键生成30秒以上专业广告视频的Coze Skill。具备智能视觉理解、AI脚本生成、自然语音合成、AI数字人口播及智能BGM匹配等功能。",
        link: "查看代码",
      },
      role_label: "全栈开发者",
      role_creator: "开发者",
    },
    blog: {
      title: "最新文章",
      read_all: "阅读所有文章",
      posts: [
        {
          title: "AI 产品的「体检」手记：我是如何构建评测体系的",
          excerpt: "微调和Prompt只占工作的20%，真正的挑战在于定标准。本文分享了如何为RAG和Agent构建数据驱动的评测体系。",
          slug: "/blog/ai-product-evaluation",
        }
      ]
    },
    footer: {
      rights: "保留所有权利。",
    }
  }
};
