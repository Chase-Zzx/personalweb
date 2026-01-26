"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function BlogPost() {
  const { language } = useLanguage();

  if (language === 'zh') {
    return (
      <main className="min-h-screen bg-white text-gray-900 font-serif">
        <Navbar />
        
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          <header className="mb-12">
            <div className="text-sm text-gray-500 mb-4 font-sans uppercase tracking-wider">2026年1月25日</div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-heading leading-tight">
              AI 产品的「体检」手记：我是如何构建评测体系的
            </h1>
            <div className="flex items-center space-x-2 text-gray-600 text-sm font-sans">
              <span>朱哲兮</span>
              <span>•</span>
              <span>6 分钟阅读</span>
            </div>
          </header>

          <div className="prose prose-lg prose-gray max-w-none leading-relaxed">
            <p>
              最近在做 AI 应用优化时，常有一个很深的感触：微调模型和写 Prompt 往往只占了工作的 20%，剩下 80% 的精力，其实都花在了“定标准”上。
            </p>
            <p>
              不管是做 RAG、Agent 还是基础模型微调，我们常面临一个灵魂拷问：“这版改动，真的比上一版好吗？”
            </p>
            <p>
              如果没有一把客观的尺子，优化很容易变成“玄学”。今天想把自己在项目中摸索的一套评测流程梳理一下。这套方法论不仅是用来验收结果的，更是用来驱动开发的。
            </p>

            <h2 className="font-heading text-2xl font-bold mt-12 mb-6">一、 数据的“体感”：从构建一个好数据集开始</h2>
            <p>
              最开始做评测时，我也习惯找一些现成的 Case 跑一下。但很快发现，这种测试集的“失真”很严重。后来我们调整了策略，构建数据集时主要遵循了这几个原则：
            </p>
            <h3 className="font-heading text-xl font-bold mt-8 mb-4">1. 真实性与区分度</h3>
            <p>
              没有什么比真实的用户 query 更宝贵。早期的合成数据虽然能用，但很难覆盖真实场景中的模糊表达和脏数据。同时，我们在筛选数据时会刻意增加“难题”的比重。如果模型在测试集上全是 95 分，那这个测试集对优化是不敏感的，它需要有足够的区分度来暴露模型的边界。
            </p>
            <h3 className="font-heading text-xl font-bold mt-8 mb-4">2. 场景权重的分配</h3>
            <p>
              我们尝试过把所有数据混在一起测，结果发现长尾问题容易被淹没。现在的做法是把 Case 按场景分类（比如：高频的大众场景 vs 低频的小众场景），并根据业务重要性赋予权重。这样出来的分数，才能真实反映产品的“体感质量”。
            </p>
            <h3 className="font-heading text-xl font-bold mt-8 mb-4">3. Bad Case 的“举一反三”</h3>
            <p>
              这是一个很实用的技巧：每当我们在实际运行中发现一个 Bad Case，不会只修这一个。我们会把它当作一个信号，立刻去采集或构造一批类似的 Case 加入测试集。慢慢地，测试集就成了产品能力的护城河。
            </p>

            <h2 className="font-heading text-2xl font-bold mt-12 mb-6">二、 人工复核：那些省不掉的“笨功夫”</h2>
            <p>
              OpenAI 的 Greg Brockman 曾分享过一个观点，大意是人工检查数据是一件 ROI 极高的事情。这一点在实践中深有体会。
            </p>
            <p>
              在项目初期，我会强制自己肉眼看 100 个以上的 Case 运行结果，来建立对产品的真实体感。
            </p>
            <p>
              我在看的时候主要做一件事：<strong>聚类（Clustering）</strong>。
            </p>
            <p>
              AI 的错误往往不是随机的。如果错误看起来杂乱无章，通常是因为看得还不够多。当我们把 Bad Case 聚类后，往往会发现它们集中在某几个特定场景（比如“多意图识别失败”或“特定格式幻觉”）。一旦错误被归类，问题往往就解决了一半。通常看到不再出现新的错误类型时，我就会停止大规模人工查看，转入自动化阶段。
            </p>

            <h2 className="font-heading text-2xl font-bold mt-12 mb-6">三、 系统量化：核心是“一致性”</h2>
            <p>
              有了体感之后，下一步就是把体感转化为指标。
            </p>
            <p>
              在设计打分规则时，我们发现<strong>一致性比准确性更重要</strong>。无论是让人工标注，还是用 AI 打分，我们需要确保同样的输入输出，在不同时间评测的分数是稳定的。
            </p>
            <p>
              我们会针对不同场景设计具体的维度，比如针对用户的不同意图，我们希望得到不同样式的回答，回答的内容也会有不同的侧重，进而衍生出不同的打分标准。
            </p>

            <h2 className="font-heading text-2xl font-bold mt-12 mb-6">四、 拒绝黑盒：组件级评测</h2>
            <p>
              在做 AI Agent 或 RAG 这种复杂系统时，最容易踩的坑是只做端到端的测试。
            </p>
            <p>
              只看最终结果，有时候会掩盖很多问题。比如回答错了，到底是“文档没找对”，还是“模型没读懂”？为了搞清楚这一点，我们需要所有日志可见，并进行分段评测：
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li><strong>RAG 场景：</strong> 我们会把检索和生成拆开测。检索模块看准确率和召回率，生成模块看幻觉率。</li>
              <li><strong>Agent 场景：</strong> 重点看工具调用的中间过程。参数传对了吗？调用轮次是否冗余？</li>
            </ul>
            <p>
              只有理解了每个组件的输入输出，才能真正做到“评测驱动开发”。
            </p>

            <h2 className="font-heading text-2xl font-bold mt-12 mb-6">写在最后</h2>
            <p>
              其实，评测的过程，本质上就是我们对产品认知不断加深的过程。
            </p>
            <p>
              先通过人工分析建立体感，再通过高质量数据集固化标准，最后通过组件级监控定位问题。当这套数据飞轮转起来的时候，产品的迭代方向自然就清晰了。
            </p>
          </div>
        </article>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 font-serif">
      <Navbar />
      
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <header className="mb-12">
          <div className="text-sm text-gray-500 mb-4 font-sans uppercase tracking-wider">January 25, 2026</div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-heading leading-tight">
            The "Health Check" of AI Products: How I Build Evaluation Systems
          </h1>
          <div className="flex items-center space-x-2 text-gray-600 text-sm font-sans">
            <span>By Zhexi Zhu</span>
            <span>•</span>
            <span>6 min read</span>
          </div>
        </header>

        <div className="prose prose-lg prose-gray max-w-none leading-relaxed">
          <p>
            Recently, while optimizing AI applications, I've come to a realization: fine-tuning models and writing prompts often only account for 20% of the work. The remaining 80% of the effort is actually spent on "setting standards."
          </p>
          <p>
            Whether building RAG, Agents, or fine-tuning foundation models, we often face a soul-searching question: "Is this version really better than the last one?"
          </p>
          <p>
            Without an objective ruler, optimization can easily become "metaphysics." Today, I want to outline the evaluation process I've explored in my projects. This methodology is not just for acceptance testing; it is for driving development.
          </p>

          <h2 className="font-heading text-2xl font-bold mt-12 mb-6">1. Data "Intuition": Starting with a Good Dataset</h2>
          <p>
            When I first started doing evaluations, I used to grab some ready-made cases to run. But I quickly found that these test sets were severely "distorted." Later, we adjusted our strategy and followed these principles when building datasets:
          </p>
          <h3 className="font-heading text-xl font-bold mt-8 mb-4">1. Authenticity and Distinctiveness</h3>
          <p>
            Nothing is more precious than real user queries. While early synthetic data is usable, it's hard to cover the vague expressions and "dirty data" of real-world scenarios. At the same time, we deliberately increase the proportion of "hard problems" when screening data. If the model scores 95 on the test set, that test set is insensitive to optimization; it needs enough distinctiveness to expose the model's boundaries.
          </p>
          <h3 className="font-heading text-xl font-bold mt-8 mb-4">2. Allocation of Scenario Weights</h3>
          <p>
            We tried mixing all data together for testing, but found that long-tail issues were easily drowned out. Our current approach is to classify cases by scenario (e.g., high-frequency mass scenarios vs. low-frequency niche scenarios) and assign weights based on business importance. The resulting score can truly reflect the "perceived quality" of the product.
          </p>
          <h3 className="font-heading text-xl font-bold mt-8 mb-4">3. "Extrapolating" from Bad Cases</h3>
          <p>
            This is a very practical technique: whenever we find a Bad Case in actual operation, we don't just fix that one. We treat it as a signal and immediately collect or construct a batch of similar cases to add to the test set. Gradually, the test set becomes a moat for product capability.
          </p>

          <h2 className="font-heading text-2xl font-bold mt-12 mb-6">2. Manual Review: The "Dumb Work" You Can't Skip</h2>
          <p>
            Greg Brockman of OpenAI once shared a view that manually checking data is a high-ROI activity. I have deeply felt this in practice.
          </p>
          <p>
            In the early stages of a project, I force myself to eyeball the results of over 100 cases to build a real intuition for the product.
          </p>
          <p>
            When reviewing, I mainly do one thing: <strong>Clustering</strong>.
          </p>
          <p>
            AI errors are rarely random. If errors look messy, it's usually because you haven't seen enough of them. When we cluster Bad Cases, we often find they concentrate in a few specific scenarios (like "failure to identify multiple intents" or "specific format hallucinations"). Once errors are categorized, the problem is half solved. Usually, when I stop seeing new error types, I stop the large-scale manual review and switch to the automated phase.
          </p>

          <h2 className="font-heading text-2xl font-bold mt-12 mb-6">3. System Quantification: The Core is "Consistency"</h2>
          <p>
            Once we have the intuition, the next step is to translate that intuition into metrics.
          </p>
          <p>
            When designing scoring rules, we found that <strong>consistency is more important than accuracy</strong>. Whether using human annotation or AI scoring, we need to ensure that the same input and output receive stable scores across different evaluation times.
          </p>
          <p>
            We design specific dimensions for different scenarios. For example, for different user intents, we expect different styles of answers, and the content of the answers will have different focuses, which in turn derives different scoring standards.
          </p>

          <h2 className="font-heading text-2xl font-bold mt-12 mb-6">4. Rejecting the Black Box: Component-Level Evaluation</h2>
          <p>
            When building complex systems like AI Agents or RAG, the easiest pitfall is doing only end-to-end testing.
          </p>
          <p>
            Looking only at the final result can sometimes mask many problems. For example, if the answer is wrong, was the "document not found" or did the "model not understand"? To figure this out, we need visibility into all logs and perform segmented evaluation:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>RAG Scenarios:</strong> We test retrieval and generation separately. The retrieval module looks at precision and recall, while the generation module looks at hallucination rates.</li>
            <li><strong>Agent Scenarios:</strong> Focus on the intermediate process of tool calls. Were the parameters passed correctly? Were the call rounds redundant?</li>
          </ul>
          <p>
            Only by understanding the input and output of each component can we truly achieve "Evaluation-Driven Development."
          </p>

          <h2 className="font-heading text-2xl font-bold mt-12 mb-6">Final Thoughts</h2>
          <p>
            In fact, the process of evaluation is essentially the process of deepening our understanding of the product.
          </p>
          <p>
            First, establish intuition through manual analysis, then solidify standards through high-quality datasets, and finally locate problems through component-level monitoring. When this data flywheel starts spinning, the direction of product iteration naturally becomes clear.
          </p>
        </div>
      </article>

      <Footer />
    </main>
  );
}

