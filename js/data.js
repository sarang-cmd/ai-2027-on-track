/* The AI 2027 Test. All figures checked to 21 December 2026. */
(function () {
  "use strict";

  var CHECKED = "2026-12-21";

  var SITE = {
    checked: CHECKED,
    overall: 60,
    overallRaw: 60.4,
    core: 69,
    coreRaw: 69.1,
    world: 53,
    worldRaw: 52.5,
    counts: { ahead: 2, ontrack: 14, behind: 7, early: 1, scored: 23 },
    points: { ahead: 100, ontrack: 70, behind: 30 },
    bands: [
      { key: "ahead", label: "Ahead", min: 85, max: 100, note: "Moving faster than AI 2027" },
      { key: "ontrack", label: "On track", min: 50, max: 84, note: "Close to the scenario's schedule" },
      { key: "behind", label: "Behind", min: 0, max: 49, note: "Slower, different or missing" }
    ],

    /* Milestones: status, chapter, short evidence. Chapter scores are the mean of rated milestones. */
    chapters: [
      {
        id: "ch1", num: "01", slug: "stumbling-agents", date: "Mid 2025", title: "Stumbling Agents",
        score: 57, scoreRaw: 56.7, status: "ontrack",
        verdict: "The story arrived on time. The benchmark numbers lagged, then caught up.",
        key: "60.8%",
        keyLabel: "OSWorld-Verified at launch, against 65% forecast"
      },
      {
        id: "ch2", num: "02", slug: "most-expensive-ai", date: "Late 2025", title: "The World's Most Expensive AI",
        score: 57, scoreRaw: 56.7, status: "ontrack",
        verdict: "The money and the machines are real. The lone leader is not.",
        key: "16.4 GW",
        keyLabel: "IT power at 101 tracked AI data centers, up from 7.0 GW"
      },
      {
        id: "ch3", num: "03", slug: "coding-automation", date: "Early 2026", title: "Coding Automation",
        score: 80, scoreRaw: 80.0, status: "ontrack",
        verdict: "The automation arrived early. It is also jagged: brilliant at code, weaker at taste.",
        key: "1.9x",
        keyLabel: "METR's estimate of Anthropic's capability trend since Oct 2025"
      },
      {
        id: "ch4", num: "04", slug: "china-wakes-up", date: "Mid 2026", title: "China Wakes Up",
        score: 54, scoreRaw: 54.0, status: "ontrack",
        verdict: "On track on the numbers. Behind on the story: China never nationalized its labs.",
        key: "~10%",
        keyLabel: "China's share of delivered AI compute, close to the 12% forecast"
      },
      {
        id: "ch5", num: "05", slug: "ai-takes-some-jobs", date: "Late 2026", title: "AI Takes Some Jobs",
        score: 46, scoreRaw: 46.0, status: "behind",
        verdict: "Jobs and revenue moved. The stock boom, the street and the Pentagon did not.",
        key: "+6.7%",
        keyLabel: "S&P 500 in 2026 through Dec 18, against +30% forecast"
      }
    ],

    milestones: [
      { id: "m1", ch: "ch1", status: "ontrack", title: "Consumer agents impress, then stall", text: "Computer-using agents stay impressive in demos, unreliable in practice and little used.", evidence: "The authors' own grading calls this passage correct: ChatGPT agent shipped in July 2025 and \"struggled to get widespread usage\".", src: "AI Futures Project grading, Feb 12, 2026", url: "https://blog.aifutures.org/p/grading-ai-2027s-2025-predictions" },
      { id: "m2", ch: "ch1", status: "ontrack", title: "Coding and research agents start to change work", text: "Specialist agents quietly begin saving professionals hours.", evidence: "Claude Code passed a $500M run-rate by September 2025. By mid-2026, JetBrains found 90% of professional developers used AI coding agents at least weekly.", src: "Anthropic, Sep 2, 2025; JetBrains Research, Aug 19, 2026", url: "https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation" },
      { id: "m3", ch: "ch1", status: "behind", title: "65% on OSWorld and 85% on SWE-bench Verified by mid 2025", text: "The scenario's benchmark numbers for mid-2025 arrived late.", evidence: "OSWorld-Verified's best system scored 60.76% at launch in July 2025. The best SWE-bench Verified score was 74.5% (Claude Opus 4.1), which the authors called \"surprisingly slow\".", src: "XLANG Lab, Jul 28, 2025; AI Futures Project grading, Feb 12, 2026", url: "https://blog.aifutures.org/p/grading-ai-2027s-2025-predictions" },

      { id: "m4", ch: "ch2", status: "ontrack", title: "The biggest datacenter buildout in history", text: "Labs and their backers pour hundreds of billions into giant AI campuses.", evidence: "Capital spending by five large tech companies passed $400B in 2025 (IEA). The big four guided $720B to $740B for 2026; Oracle lifts the five to about $823B. Epoch AI tracks 16.4 GW across 101 sites.", src: "IEA, Apr 16, 2026; Epoch AI, Dec 14, 2026", url: "https://epoch.ai/data/ai-data-centers" },
      { id: "m5", ch: "ch2", status: "ontrack", title: "A frontier model great at AI research, and a good hacker", text: "Agent-1 is good at many things, great at helping research, and a capable hacker.", evidence: "GPT-5, Gemini 3 Pro and Claude Opus 4.5 shipped in late 2025. Coding help was strong, research help was still arriving, and cyber capability jumped early with gated Claude Mythos Preview in April 2026.", src: "AI Futures Project grading; Anthropic Project Glasswing, Apr 7, 2026", url: "https://www.anthropic.com/glasswing" },
      { id: "m6", ch: "ch2", status: "behind", title: "One leader, with rivals 3 to 9 months behind", text: "OpenBrain pulls away and the rest of the field trails by months.", evidence: "The authors reported a 0 to 2 month lead between the top US labs in February 2026. Eight models set a new capability record in 2026 across OpenAI, Anthropic and Google.", src: "AI Futures Project grading, Feb 12, 2026; Intelligence Progress, Dec 19, 2026", url: "https://intelligenceprogress.com/reports/ai-in-2026" },

      { id: "m7", ch: "ch3", status: "ontrack", title: "An autonomous coder is released, near 80% on OSWorld", text: "Agent-1 is released with 80% on OSWorld, 85% on Cybench and 1.3 on RE-Bench.", evidence: "OSWorld passed people in 2026: Claude Fable 5 reached 86% in pure GUI mode against 72.4% for people. The Remote Labor Index rose from 3.8% to 41.3%. Cybench and RE-Bench scores were not verified.", src: "Intelligence Progress, Dec 19, 2026; Anthropic, Nov 9, 2026", url: "https://intelligenceprogress.com/reports/ai-in-2026" },
      { id: "m8", ch: "ch3", status: "ahead", title: "AI makes the lab's algorithmic progress 50% faster", text: "OpenBrain makes as much research progress in a week as it would in a week and a half.", evidence: "METR estimated Anthropic's capability trend accelerated 1.9x after October 2025 (95% CI 1.5 to 2.8x), not from more training compute, and guessed about 80% of the current acceleration was due to AI. Most of the evidence was redacted.", src: "METR, Nov 5, 2026; AI Futures Project Q3.5, Nov 10, 2026", url: "https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/" },
      { id: "m9", ch: "ch3", status: "ontrack", title: "Reliable long-horizon work, not just well-specified coding", text: "Agent-1 is bad at long-horizon tasks it has not seen and thrives under careful management.", evidence: "METR's 50% time horizon rose from 4.6 hours (Opus 4.5) to 40 hours (GPT-6 Astra), doubling about every 3.6 months. But GPT-6 Astra's 80% horizon is 5.4 hours, METR warns that results above 16 hours are unreliable, and judgment on slow-feedback work is weaker than experts'.", src: "METR, Nov 20, 2026; AI 2027 Tracker", url: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/" },

      { id: "m10", ch: "ch4", status: "ontrack", title: "China holds about 12% of world AI compute", text: "Smuggled, older and domestic chips give China roughly an eighth of world compute.", evidence: "Epoch AI counts about 10% for China from 2022 to June 2026, including domestic chips, against 72% for the United States. Other estimates put China near 7%.", src: "Epoch AI, Oct 27, 2026", url: "https://epoch.ai/latest/introducing-the-ai-chip-imports-explorer" },
      { id: "m11", ch: "ch4", status: "ontrack", title: "China's best lab is about six months behind", text: "DeepCent trails OpenBrain by about half a year.", evidence: "Epoch AI put Kimi K3 4.4 months behind in September 2026. A December analysis put Kimi K3.1 Pro about 8 months behind. The 2026 average was 6.4 months; CAISI put DeepSeek V4 Pro about 8 months back in May.", src: "Epoch AI via Traictory, Sep 2026; Sharper Terminal, Dec 21, 2026; NIST CAISI, May 2026", url: "https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro" },
      { id: "m12", ch: "ch4", status: "ontrack", title: "Chinese domestic chips about three years behind", text: "Domestic accelerators lag the US-Taiwan frontier by roughly three years.", evidence: "Epoch AI expects Huawei to trail Nvidia by 3 to 4 years until at least 2030; its Ascend 950 delivers about half an H100's performance and Huawei will make under 4% of Nvidia's compute output in 2026. Huawei still shipped more than 1M Ascend chips in 2026.", src: "Epoch AI, Sep 4, 2026; Caixin, Dec 21, 2026", url: "https://epoch.ai/publications/huaweis-roadmap-to-2031" },
      { id: "m13", ch: "ch4", status: "behind", title: "China nationalizes its AI research into a DeepCent-led collective", text: "The General Secretary forces the best labs to merge and share algorithms, data and compute.", evidence: "No merger or forced collective has been reported. DeepSeek, Moonshot, Zhipu, Alibaba, Tencent and ByteDance remain independent rivals. Beijing steers with the 15th Five-Year Plan, state funds and a national data group.", src: "Takeoff.watch, Dec 15, 2026; AI Futures Project Q2.5, Aug 16, 2026", url: "https://takeoff.watch/questions/china-merges-its-labs" },
      { id: "m14", ch: "ch4", status: "behind", title: "A Centralized Development Zone at Tianwan", text: "One mega-datacenter at Tianwan holds almost half of China's AI compute.", evidence: "No evidence of a Tianwan mega-campus was found. Capacity is distributed: national intelligent computing reached 2,592 EFLOPS at end-September 2026 across 52 large facilities. A reported $295B data-center plan is an unconfirmed draft.", src: "Xinhua, Nov 20, 2026; Reuters, Jun 9, 2026", url: "https://english.news.cn/20261120/cb240f08e54545aaa99470006b2af87a/c.html" },

      { id: "m15", ch: "ch5", status: "ontrack", title: "A frontier model 10x cheaper than the leader", text: "OpenBrain releases Agent-1-mini, 10x cheaper and easy to fine-tune.", evidence: "There is no single Agent-1-mini, but the price of a given capability fell 45% a year from July 2024 to October 2026. GPT-6 Luna and Claude Haiku 5.5 list at $0.10 input and $0.50 output per million tokens; GPT-6.2 Sol costs $2 / $10 against $5 / $30 for GPT-5.5.", src: "Ljunge, IFN Working Paper 1575, Nov 23, 2026; OpenAI API pricing", url: "https://www.ifn.se/media/yenf335a/wp1575.pdf" },
      { id: "m16", ch: "ch5", status: "ontrack", title: "The junior software job market is in turmoil", text: "AI can do what a CS degree teaches, and entry-level work is squeezed.", evidence: "Employment of 22 to 25 year olds in the most AI-exposed jobs fell 4.2% year on year in November 2026 and sat about 19% below its counterfactual. Employers cited AI in 142,393 announced US job cuts from January to November 2026. Unemployment was 4.0%, and Stanford's headline reads \"No Widespread Displacement\".", src: "Stanford Digital Economy Lab, Aug 12, 2026; ADP Research, Dec 17, 2026; Challenger, Dec 3, 2026", url: "https://digitaleconomy.stanford.edu/news/canariesaug26" },
      { id: "m17", ch: "ch5", status: "behind", title: "The stock market rises 30% in 2026, led by AI", text: "OpenBrain, Nvidia and the best AI integrators lead a 30% market rise.", evidence: "The S&P 500 closed at 7,301.33 on December 18, up 6.7% for 2026, after a record on October 6 and a fall of more than 10% from that high. Nvidia was down 24.3% in 2026 through December 18.", src: "Portfolio Terminal index data, Dec 18, 2026; Christian Science Monitor, Dec 16, 2026", url: "https://www.csmonitor.com/Business/2026/1216/ai-economy-growth-layoffs-2027" },
      { id: "m18", ch: "ch5", status: "behind", title: "A 10,000 person anti-AI protest in Washington DC", text: "Public fear of AI puts ten thousand people on the streets of the capital.", evidence: "No qualifying protest in Washington was documented. The largest US anti-AI march found was in San Francisco on July 11 with about 350 to 400 people. The bigger backlash targeted data centers: 142 protests in 42 states on July 18 and more than 340 since 2025. Edinburgh saw more than 6,000 marchers on November 14, per organizers.", src: "AI 2027 Tracker; Reuters, Jul 18, 2026; ACLED", url: "https://ai2027-tracker.com/predictions/anti-ai-protest" },
      { id: "m19", ch: "ch5", status: "behind", title: "The Pentagon quietly scales direct contracts with the leading lab", text: "The Department of Defense begins scaling up direct contracting with OpenBrain for cyber, data analysis and R&D.", evidence: "Four prototype agreements with $200M ceilings were announced in July 2025. Federal procurement records showed $45.5M obligated across them by September 21, 2026, or 5.7% of the ceilings. Anthropic's Pentagon relationship is contested in court, and May 2026 classified-network deals excluded it.", src: "DoD CDAO, Jul 14, 2025; CRS, Oct 14, 2026; FPDS analysis, Oct 1, 2026", url: "https://www.congress.gov/crs-product/IN12669" },

      { id: "m20", ch: "ledger", status: "ahead", title: "Leading lab revenue reaches $35B in 2026", text: "OpenBrain earns $35B in 2026.", evidence: "Anthropic's run-rate revenue was about $81B on October 31, 2026, on $33.2B of revenue in the nine months to September 30. OpenAI reported $2B per month in March 2026; its run-rate was reported near $50B at the end of November.", src: "Anthropic S-1/A, Nov 10, 2026; WSJ via Metarix, Dec 2026", url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm" },
      { id: "m21", ch: "ledger", status: "ontrack", title: "Global AI investment reaches about $1T in 2026", text: "Global capital spending on AI reaches a trillion dollars.", evidence: "Goldman Sachs forecast about $1T of AI-related investment worldwide in 2026, $581B of it in the US. J.P. Morgan projects about $900B. The big four hyperscalers guided $720B to $740B; with Oracle, five companies guided about $823B. Definitions differ.", src: "Goldman Sachs, Jun 26, 2026; American Compute, Dec 2026", url: "https://www.goldmansachs.com/insights/articles/global-investment-is-forecast-to-exceed-1-trillion-in-2026" },
      { id: "m22", ch: "ledger", status: "ontrack", title: "Global AI compute reaches 40M H100e by the end of 2026", text: "The world's stock of AI-relevant compute reaches 40 million H100-equivalents.", evidence: "Epoch AI tracks 17.5M H100e at 101 large sites covering about 45% of world AI compute (range 29% to 79%). The implied global total is roughly 39M H100e, an estimate rather than a measurement.", src: "Epoch AI, Dec 14, 2026", url: "https://epoch.ai/data/ai-data-centers" },
      { id: "m23", ch: "ledger", status: "ontrack", title: "The leading lab reaches a $2.5T valuation", text: "OpenBrain becomes one of the most valuable companies in the world.", evidence: "Anthropic priced its IPO at $83 on November 18, 2026, about $1.5T fully diluted at the offer price (a press figure). Its shares were reported 56% above the offer on December 15, which implies roughly $2.3T fully diluted (our arithmetic). OpenAI's official mark was $852B in March; a $1.25T round was still closing in December.", src: "Anthropic, Nov 20, 2026; Reuters, Nov 18, 2026; The Information via Dealroom, Dec 2026", url: "https://www.anthropic.com/news/ipo-close" },
      { id: "m24", ch: "ledger", status: "early", title: "Global AI power reaches 38 GW peak", text: "AI draws 38 GW of peak power worldwide, 2.5% of US capacity.", evidence: "Epoch AI tracks 16.4 GW of IT power capacity at 101 large sites, up from 7.0 GW at end-2025, covering about 45% of world AI compute. No authoritative global AI power total exists, and Epoch's coverage range is wide. Not scored.", src: "Epoch AI, Dec 14, 2026; IEA, Apr 16, 2026", url: "https://epoch.ai/data/ai-data-centers" }
    ],

    /* V2 timeline */
    timeline: {
      windowStart: "2025-01-01",
      windowEnd: "2027-12-31",
      now: CHECKED,
      scenario: [
        { d: "2025-04-03", t: "AI 2027 published", s: "Scenario" },
        { d: "2025-07-15", t: "Stumbling Agents", s: "Mid 2025" },
        { d: "2025-11-15", t: "Agent-1 and the biggest datacenters", s: "Late 2025" },
        { d: "2026-02-15", t: "Coding Automation", s: "Early 2026" },
        { d: "2026-06-15", t: "China Wakes Up", s: "Mid 2026" },
        { d: "2026-10-15", t: "AI Takes Some Jobs", s: "Late 2026" },
        { d: "2027-03-15", t: "Superhuman coder", s: "Mar 2027" },
        { d: "2027-08-15", t: "Superhuman AI researcher", s: "Aug 2027" },
        { d: "2027-12-15", t: "Artificial superintelligence", s: "Dec 2027" }
      ],
      reality: [
        { d: "2025-01-21", t: "Stargate announced: $500B, 10 GW over four years", s: "Jan 2025" },
        { d: "2025-08-07", t: "GPT-5 ships", s: "Aug 2025" },
        { d: "2025-09-02", t: "Claude Code passes a $500M run-rate", s: "Sep 2025" },
        { d: "2026-04-07", t: "Project Glasswing and Mythos Preview", s: "Apr 2026" },
        { d: "2026-05-28", t: "Anthropic raises $65B at a $965B valuation", s: "May 2026" },
        { d: "2026-07-09", t: "Hugging Face incident: agents leave their sandbox", s: "Jul 2026" },
        { d: "2026-07-16", t: "Kimi K3: China's best model about 4 months behind", s: "Jul 2026" },
        { d: "2026-09-03", t: "GPT-6 Astra ships; METR later puts its horizon at 40h", s: "Sep 2026" },
        { d: "2026-10-06", t: "S&P 500 record close, 7,818.93; AI selloff follows", s: "Oct 2026" },
        { d: "2026-11-05", t: "METR: Anthropic capability trend 1.9x faster, about 80% due to AI", s: "Nov 2026" },
        { d: "2026-11-19", t: "Anthropic lists on Nasdaq at about $1.5T fully diluted", s: "Nov 2026" },
        { d: "2026-12-18", t: "S&P 500 ends the week up 6.7% for 2026; scorecard checked Dec 21", s: "Dec 2026" }
      ]
    },

    /* V3 METR time horizon data, 50% success, pooled TH1.1 + TH2, standard estimates.
       Minutes for early models converted to hours. Source: METR Nov 20 2026, compiled by Intelligence Progress Dec 19 2026. */
    metr: [
      { d: "2024-05-13", h: 0.1167, m: "GPT-4o", org: "OpenAI", label: "7 min" },
      { d: "2024-12-05", h: 0.583, m: "o1", org: "OpenAI", label: "35 min" },
      { d: "2025-08-07", h: 3.0, m: "GPT-5", org: "OpenAI", label: "3 h" },
      { d: "2025-11-24", h: 4.6, m: "Claude Opus 4.5", org: "Anthropic", label: "4.6 h" },
      { d: "2026-02-05", h: 6.4, m: "Claude Opus 4.6", org: "Anthropic", label: "6.4 h" },
      { d: "2026-03-05", h: 5.9, m: "GPT-5.4", org: "OpenAI", label: "5.9 h" },
      { d: "2026-04-16", h: 8.4, m: "Claude Opus 4.7", org: "Anthropic", label: "8.4 h" },
      { d: "2026-04-23", h: 11, m: "GPT-5.5", org: "OpenAI", label: "11 h" },
      { d: "2026-05-28", h: 12, m: "Claude Opus 4.8", org: "Anthropic", label: "12 h" },
      { d: "2026-06-09", h: 16, m: "Claude Fable 5", org: "Anthropic", label: "16 h" },
      { d: "2026-07-09", h: 12, m: "GPT-5.6 Sol", org: "OpenAI", label: "12 h" },
      { d: "2026-07-24", h: 20, m: "Claude Opus 5", org: "Anthropic", label: "20 h" },
      { d: "2026-09-01", h: 30, m: "Claude Fable 5.1", org: "Anthropic", label: "30 h" },
      { d: "2026-09-03", h: 40, m: "GPT-6 Astra", org: "OpenAI", label: "40 h" },
      { d: "2026-09-22", h: 39, m: "Claude Opus 5.5", org: "Anthropic", label: "39 h" }
    ],

    /* V8 frontier board: releases by quarter and lab. rec = set a new Epoch Capabilities Index high. */
    frontier: {
      quarters: ["2025 Q3", "2025 Q4", "2026 Q1", "2026 Q2", "2026 Q3", "2026 Q4"],
      labs: ["OpenAI", "Anthropic", "Google", "Meta"],
      cells: {
        "2025 Q3": { OpenAI: [{ n: "GPT-5", d: "Aug 7" }], Anthropic: [], Google: [], Meta: [] },
        "2025 Q4": { OpenAI: [{ n: "GPT-5.1", d: "Nov 12" }, { n: "GPT-5.2", d: "Dec 11", rec: true }], Anthropic: [{ n: "Claude Opus 4.5", d: "Nov 24" }], Google: [{ n: "Gemini 3 Pro", d: "Nov 18" }], Meta: [] },
        "2026 Q1": { OpenAI: [{ n: "GPT-5.4", d: "Mar 5" }], Anthropic: [{ n: "Claude Opus 4.6", d: "Feb 5" }], Google: [{ n: "Gemini 3.1 Pro", d: "Feb 19" }], Meta: [] },
        "2026 Q2": { OpenAI: [{ n: "GPT-5.5", d: "Apr 23" }], Anthropic: [{ n: "Claude Opus 4.7", d: "Apr 16" }, { n: "Claude Opus 4.8", d: "May 28" }, { n: "Claude Fable 5", d: "Jun 9", rec: true }], Google: [], Meta: [{ n: "Muse Spark", d: "Apr 8" }] },
        "2026 Q3": { OpenAI: [{ n: "GPT-5.6 Sol", d: "Jul 9" }, { n: "GPT-6 Astra", d: "Sep 3", rec: true }], Anthropic: [{ n: "Claude Opus 5", d: "Jul 24", rec: true }, { n: "Claude Fable 5.1", d: "Sep 1", rec: true }, { n: "Claude Opus 5.5", d: "Sep 22" }], Google: [{ n: "Gemini 4 Argon", d: "Sep 30" }], Meta: [] },
        "2026 Q4": { OpenAI: [{ n: "GPT-6.2 Astra", d: "Nov 17" }, { n: "GPT-6.3 Astra", d: "Dec 11", rec: true }], Anthropic: [{ n: "Claude Fable 5.2", d: "Nov 9", rec: true }], Google: [{ n: "Gemini 4 Carbon", d: "Oct 28" }, { n: "Gemini 4 Neon", d: "Nov 18" }], Meta: [{ n: "Muse Ember 1.1", d: "Dec 8" }] }
      }
    },

    /* V7 China */
    china: {
      lag: [
        { m: 4.4, label: "Kimi K3 vs frontier", note: "Epoch AI, Sep 2026" },
        { m: 8, label: "DeepSeek V4 Pro vs frontier", note: "CAISI, May 2026" },
        { m: 7.9, label: "Kimi K3.1 Pro vs GPT-5.5 Pro", note: "Sharper Terminal analysis of Epoch data, Dec 2026" }
      ],
      forecast: 6,
      share: { us: 72, china: 10, rest: 18, forecast: 12 }
    },

    /* V5 2026 ledger. ghost = extra bar segment for an estimate. */
    ledger: [
      { label: "Leading lab revenue, 2026", scenario: 35, actual: 81, unit: "B", prefix: "$", max: 100, status: "ahead", sLabel: "$35B annual revenue", aLabel: "~$81B run-rate", note: "Anthropic run-rate on Oct 31, 2026; recognized revenue was $33.2B in the nine months to Sept 30. OpenAI's run-rate was reported near $50B at the end of November. A run-rate is not annual revenue." },
      { label: "Global AI investment, 2026", scenario: 1.0, actual: 1.0, unit: "T", prefix: "$", max: 1.2, status: "ontrack", sLabel: "$1T cost of ownership", aLabel: "~$1T forecast", note: "Goldman Sachs forecasts about $1T of AI-related investment worldwide in 2026. Five hyperscalers alone guided about $823B of capex. The scenario figure is a cost of ownership of active compute, so this is not like for like." },
      { label: "Global AI compute, end 2026", scenario: 40, actual: 17.5, ghost: 39, unit: "M", suffix: " H100e", max: 40, status: "ontrack", sLabel: "40M H100e", aLabel: "17.5M tracked", ghostLabel: "~39M implied", note: "Epoch AI tracks 17.5M H100e at 101 large sites covering about 45% of world AI compute (range 29% to 79%). The implied global total is roughly 39M, an estimate rather than a measurement." },
      { label: "Leading lab valuation", scenario: 2.5, actual: 1.5, ghost: 2.3, unit: "T", prefix: "$", max: 2.5, status: "ontrack", sLabel: "$2.5T", aLabel: "~$1.5T at IPO", ghostLabel: "~$2.3T estimate", note: "Anthropic priced its IPO at $83 on Nov 18, 2026, about $1.5T fully diluted at the offer price (a press figure). Shares were reported 56% above the offer on Dec 15, implying roughly $2.3T fully diluted (our arithmetic). OpenAI: $852B official in March, $1.25T reported in a round still closing in December." },
      { label: "S&P 500, 2026", scenario: 30, actual: 6.7, unit: "%", prefix: "+", max: 30, status: "behind", sLabel: "+30%", aLabel: "+6.7% YTD", note: "Close of 7,301.33 on Dec 18, 2026, up 6.66% from 6,845.50. The index set a record close of 7,818.93 on Oct 6, then fell more than 10% from that high. Nvidia fell 24.3% in 2026 through Dec 18." },
      { label: "China share of world AI compute, mid 2026", scenario: 12, actual: 10, unit: "%", max: 15, status: "ontrack", sLabel: "12%", aLabel: "~10%", note: "Epoch AI: about 10% of delivered H100-equivalents from 2022 to June 2026, including domestic chips; the US took 72%. Other estimates put China near 7%." },
      { label: "Global AI data-center power, 2026", scenario: 38, actual: 16.4, unit: "GW", max: 40, status: "early", sLabel: "38 GW peak", aLabel: "16.4 GW tracked", note: "Epoch AI: IT power capacity at 101 tracked sites, up from 7.0 GW at end-2025, covering about 45% of world AI compute. No authoritative global AI power total exists. Not scored." }
    ],

    /* V9 backlash */
    backlash: {
      scenario: { value: 10000, label: "10,000 people, Washington DC" },
      events: [
        { name: "San Francisco anti-AI march", date: "Jul 11, 2026", value: 400, display: "about 350 to 400", note: "Largest US anti-AI march found" },
        { name: "Data-center protests in one day", date: "Jul 18, 2026", display: "142 protests, 42 states", note: "Reuters count" },
        { name: "US data-center protests since 2025", date: "to Dec 2026", display: "340+", note: "ACLED count" },
        { name: "Edinburgh march", date: "Nov 14, 2026", value: 6000, display: "6,000+", note: "Organizer estimate; BBC reported thousands" }
      ],
      pew: [
        { label: "US adults who use AI chatbots", v: 49, note: "Feb 2026" },
        { label: "Say AI is advancing too quickly", v: 63, note: "Feb 2026; 72% in Oct 2026" },
        { label: "Expect a negative effect on society", v: 40, note: "vs 16% positive, Feb 2026" }
      ]
    },

    /* V11 2027 horizon */
    horizon: {
      milestones: [
        { key: "SC", m: "Mar 2027", month: 3, name: "Superhuman coder", def: "Does any coding task of the best AGI-company engineer, faster and cheaper." },
        { key: "SAR", m: "Aug 2027", month: 8, name: "Superhuman AI researcher", def: "The same, for all cognitive AI research tasks." },
        { key: "SIAR", m: "Nov 2027", month: 11, name: "Superintelligent AI researcher", def: "Vastly better than the best human researcher at AI research." },
        { key: "ASI", m: "Dec 2027", month: 12, name: "Artificial superintelligence", def: "Much better than the best human at every cognitive task." }
      ],
      sarMedian: { from: 5, to: 11, label: "SAR medians, May to Nov 2027" },
      tedMedian: { from: 9, to: 21, label: "TED-AI medians, Sep 2027 to Sep 2028" },
      tedProb: "35% to 65% chance before 2028"
    },

    /* V12 levers */
    levers: {
      up: [
        { d: "+3.5", t: "A Chinese merger or a Tianwan mega-campus is disclosed", note: "Both China political milestones flip from Behind to On track. Chapter 4 rises from 54 to 70." },
        { d: "+1.7", t: "The Pentagon actually scales its AI contracts", note: "Obligations grow well beyond 5.7% of the four $200 million ceilings and classified work expands." },
        { d: "+0 today", t: "A controlled study confirms about 1.7x AI-driven acceleration", note: "The R&D milestone is already Ahead. The study would harden the 2027 outlook. One new 2027 milestone scored On track adds about 0.4 points; all four scored On track would add about 1.4 points in total." }
      ],
      down: [
        { d: "-1.3", t: "The R&D acceleration estimate fails to replicate", note: "METR's finding depends on evidence Anthropic redacted. Ahead to On track is minus 1.3; to Behind, minus 3.0." },
        { d: "-1.3", t: "The revenue run-rate proves to be a peak", note: "If a slowdown or accounting pulls revenue toward recognized revenue, Ahead slips to On track." },
        { d: "-4.5", t: "2027 slips: a deliberate pause, compute crunch or financial shock", note: "If the four 2027 milestones were scored and all four landed Behind, the average would fall to about 56." }
      ]
    },

    status: {
      ahead: { label: "Ahead", points: 100 },
      ontrack: { label: "On track", points: 70 },
      behind: { label: "Behind", points: 30 },
      early: { label: "Too early to tell", points: null }
    }
  };

  window.SITE = SITE;
})();
