import { designs, projects } from "./project-data";
import { slugs } from "./portfolio";
const projectFacts = [
  {
    terms: /\bnifty|bigquery|airflow|dbt|market pipeline|stock prices/,
    stack: "Python, Airflow, BigQuery, dbt and Power BI",
    result: "About 37,000 price records were modeled for three Power BI views.",
    title: "Nifty 50 Market Pipeline",
  },
  {
    terms: /agentic|langgraph|tool.calling|\bagent\b|rag evaluation/,
    stack: "Python, LangGraph, FAISS and SQLite",
    result:
      "The agent chose the right tool on 39 of 40 questions and gave 37 correct answers. Three adversarial prompts exposed errors.",
    title: "Agentic RAG Portfolio",
  },
  {
    terms: /pricing|profit|demand|extra trees/,
    stack: "Python, Flask, scikit-learn and Chart.js",
    result:
      "The simulator compares modeled profit across 50 prices for each product using synthetic retail data.",
    title: "Dynamic Pricing Simulator",
  },
  {
    terms: /\baml\b|sentinel|isolation forest|anomal(y|ies)|fraud/,
    stack: "Python, Isolation Forest, SQLite and PyDeck",
    result:
      "Viraj tested how alert thresholds affect review volume and plotted geographic risk clusters.",
    title: "AML Sentinel AI",
  },
  {
    terms: /ask (my|your) portfolio|chatbot|document retrieval|streamlit/,
    stack: "Python, FAISS and Streamlit",
    result:
      "The hosted app retrieves evidence from the résumé, certificates and project documentation.",
    title: "Ask My Portfolio",
  },
  {
    terms: /campus ?eye|yolov8|smolvlm/,
    stack: "React, Django, YOLOv8 and SmolVLM",
    result:
      "Viraj built frontend components, tested video models and co-authored the IEEE RECCAP 2026 paper.",
    title: "CampusEye",
  },
];
const answers = [
  [
    "experience internship intern fintech trust work worked professional impact transactions latency employer company job",
    "At Trust Fintech in Nagpur, Viraj built Python pipelines that checked 50,000+ daily records. Processing time fell 35% while data integrity held at 99.9%. The internship ran from December 2025 to June 2026.",
    "Experience",
    "#experience",
  ],
  [
    "college graduation degree qualification education university cgpa grades graduated studied school raisoni btech",
    "Viraj graduated in June 2026 from G.H. Raisoni College of Engineering, Nagpur, with a B.Tech in Computer Science and Engineering (Artificial Intelligence) and an 8.09/10 CGPA.",
    "Education",
    "#experience",
  ],
  [
    "skills tech stack language languages python tools frameworks sql technologies technical coding programming",
    "Viraj uses Python and SQL for pipelines, scikit-learn for ML, LangGraph and FAISS for retrieval, and Power BI for reporting. He also builds interfaces with React and APIs with FastAPI, Flask and Django.",
    "Technical skills",
    "#skills",
  ],
  [
    "publication published paper ieee campus campuseye research vision yolo video attendance coauthor conference",
    "Viraj co-authored the CampusEye paper at IEEE RECCAP 2026. On the four-person project team he built frontend components and tested YOLOv8 and SmolVLM for video analysis.",
    "Research",
    "#research",
  ],
  [
    "agent agentic evaluation benchmark tests accuracy langgraph answers rag 37 40",
    "Viraj evaluated a LangGraph agent on 40 questions. It chose the right tool on 39 and answered 37 correctly. All three misses were in the six adversarial questions.",
    "Agent evaluation",
    "https://github.com/VirajBarapatre/Agentic-RAG-Portfolio",
  ],
  [
    "nifty pipeline pipelines data engineering financial dashboard bigquery dbt power bi airflow market stocks",
    "The Nifty pipeline loads daily prices into BigQuery. Airflow schedules runs, dbt tests the data, and Power BI shows market trends and pipeline health. Invalid rows go into quarantine for review.",
    "Pipeline source",
    "https://github.com/VirajBarapatre/nifty-market-elt-pipeline",
  ],
  [
    "projects project portfolio built examples best featured machine learning ai apps",
    "Explore the Nifty 50 market pipeline, a tool-calling RAG agent, an anomaly detector, a pricing simulator, a document chatbot and CampusEye. Each has an interactive example.",
    "Projects",
    "#projects",
  ],
  [
    "pricing price retail demand simulator profit extra trees",
    "The pricing simulator fits an Extra Trees regressor to synthetic retail data. The local version compares predicted demand, revenue and profit at 50 price points per product.",
    "Pricing source",
    "https://github.com/VirajBarapatre/dynamic-pricing-simulator",
  ],
  [
    "anomaly fraud aml sentinel detection isolation forest",
    "AML Sentinel uses Isolation Forest to surface unusual financial activity for review. Viraj tested alert thresholds and visualized risk concentrations with geospatial heatmaps.",
    "AML source",
    "https://github.com/VirajBarapatre/AML-Sentinel-AI",
  ],
  [
    "certifications certification certificate certificates credentials courses training oracle forage codecademy",
    "Viraj holds Oracle OCI AI Foundations and Codecademy Computer Science credentials. The gallery also includes four training certificates and three Forage job simulations.",
    "Credentials",
    "#credentials",
  ],
  [
    "resume cv download",
    "Download Viraj’s résumé for his experience, education and project details.",
    "Résumé PDF",
    "/resume.pdf",
  ],
  [
    "contact email reach hire hiring roles availability available opportunities looking location based live nagpur",
    "Viraj is based in Nagpur, India. For AI, data engineering or analytics roles, email virajbarapatre@outlook.com to discuss availability.",
    "Contact",
    "#contact",
  ],
  [
    "codesignal assessment score achievement achievements sig",
    "Viraj scored 600 out of 600 on the SIG CodeSignal assessment.",
    "Résumé PDF",
    "/resume.pdf",
  ],
  [
    "who background introduce yourself overview summary viraj barapatre",
    "Viraj Barapatre is an AI and data engineer based in Nagpur. He studied computer science, worked in fintech and co-authored research on video analysis.",
    "About Viraj",
    "#about",
  ],
  [
    "chat chatbot retrieval documents assistant embedded embeddings",
    "The hosted application retrieves documents from a FAISS index. The embedded local assistant combines topic matching and TF-IDF with links to supporting evidence.",
    "Original project",
    "https://github.com/VirajBarapatre/ask-my-portfolio-rag",
  ],
];

const certificates = [
  [/power bi|dashboard/, "power-bi", "BI Dashboards with Power BI · Codecademy"],
  [/oracle|oci/, "oci-ai", "AI Foundations Associate · Oracle"],
  [/python/, "python", "Learn Python 3 · Codecademy"],
  [/postgres/, "postgresql", "RDBMS PostgreSQL · IIT Bombay"],
  [/php|mysql/, "php-mysql", "PHP and MySQL · EduPyramids"],
  [/computer science/, "computer-science", "Computer Science · Codecademy"],
  [/goldman/, "goldman-sachs", "Goldman Sachs Risk · Forage"],
  [/deloitte/, "deloitte", "Deloitte Technology · Forage"],
  [/\bciti\b/, "citi", "Citi Technology Software Development · Forage"],
] as const;
const tokenize = (s: string) =>
  new Set(
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .match(/[a-z0-9]+/g),
  );
const corpus = answers.map(([terms]) => tokenize(terms));
const weights = new Map(
  Array.from(new Set(corpus.flatMap((words) => [...words]))).map((word) => [
    word,
    Math.log(1 + corpus.length / corpus.filter((words) => words.has(word)).length) ** 2,
  ]),
);
// Rank the small intent index by cosine similarity using binary term frequency.
export function retrieve(text: string, previous = -1) {
  const q = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/powerbi/g, "power bi")
    .replace(/graduate\b|finish (college|university)|alma mater|major in/g, "graduation")
    .replace(/money laundering|suspicious payments|outlier detection/g, "aml")
    .replace(/stock market|equity prices|market data/g, "nifty")
    .replace(/price optimiz\w*|retail simulator/g, "pricing")
    .replace(/work placement|professional background/g, "internship")
    .replace(/drawbacks?|shortcomings?|weak spots?/g, "limitations");
  const reply = (body: string, label: string, url: string) => ["", body, label, url];
  const unknown = reply(
    "I can’t verify that from Viraj’s portfolio. Please ask him directly.",
    "Contact Viraj",
    "#contact",
  );
  if (
    /\b(aws|amazon web services|azure|salary|visa|sponsorship|gpa at school|birthday|how old|age|kubernetes|married|supervisor|manager|address at home)\b/.test(
      q,
    )
  )
    return unknown;
  if (/\bdemos?\b/.test(q) && !projectFacts.some((f) => f.terms.test(q))) return answers[6];
  const simulation = certificates.slice(-3).find(([pattern]) => pattern.test(q));
  if (simulation)
    return reply(
      simulation[2] +
        " was a virtual job simulation through Forage. The employment history lists an internship at Trust Fintech.",
      "View certificate",
      "/certificates/" + simulation[1] + ".pdf",
    );
  if (
    /power bi|pl-?300/.test(q) &&
    /microsoft|pl-?300/.test(q) &&
    /certif|credential|pl-?300/.test(q)
  )
    return reply(
      "I can verify a Codecademy course in Power BI dashboards. There is no Microsoft PL-300 credential listed.",
      "Codecademy course",
      "/certificates/power-bi.pdf",
    );
  if (
    /\b(intern(ed|ship)?|work(ed)?|employed)\s+(at|for|with|by)\s+/.test(q) &&
    !/trust fintech|at fintech|internship at trust\b/.test(q)
  )
    return reply(
      "I can only verify the internship at Trust Fintech Limited in Nagpur, from December 2025 to June 2026. I have no record of that other employer.",
      "Experience",
      "#experience",
    );
  if (
    /\b35\s*%|processing time|speedup/.test(q) &&
    /baseline|measur|method|calculat|how|proof|before|benchmark/.test(q)
  )
    return reply(
      "Viraj reports a 35% reduction in processing time for transaction validation at Trust Fintech. The résumé does not provide the baseline timings or the measurement method.",
      "Résumé PDF",
      "/resume.pdf",
    );
  if (/codesignal|600\/600/.test(q) && /link|verify|proof|evidence|report/.test(q))
    return reply(
      "The résumé lists 600/600 for SIG CodeSignal. No public score report is linked.",
      "Résumé PDF",
      "/resume.pdf",
    );
  if (
    /project|portfolio|showcase|recommend/.test(q) &&
    /best|relevant|recommend|strongest|start with|showcase|role/.test(q)
  ) {
    const choice: number =
      /data engineer|analytics|data analyst|business intelligence|etl|power bi/.test(q)
        ? 0
        : /machine learning|ml engineer|forecast/.test(q)
          ? 2
          : /ai engineer|generative ai|llm|rag/.test(q)
            ? 1
            : /fraud|risk/.test(q)
              ? 3
              : /vision|frontend/.test(q)
                ? 5
                : -1;
    if (choice >= 0)
      return reply(
        "Start with " +
          projects[choice].title +
          ". " +
          projects[choice].solution.replace(/^I /, "Viraj ").replace(". I ", ". He "),
        projects[choice].title,
        "/projects/" + slugs[choice],
      );
  }
  if (/\b(cv|resume)\b/.test(q) && !/chatbot|retriev/.test(q)) return answers[10];
  if (/\brag\b/.test(q) && /differ|compare|two|both|versus| vs /.test(q))
    return reply(
      "Ask My Portfolio searches documents with FAISS. The Agentic RAG project chooses between search, SQL, calculation and refusal. Viraj evaluated those decisions separately from answer quality on 40 questions.",
      "Compare projects",
      "#projects",
    );
  if (/(intern\b|internship|fintech)/.test(q) && !/available|hire|opportunit/.test(q)) {
    if (/power bi|dashboard|report/.test(q))
      return reply(
        "Yes. Viraj built Power BI dashboards for operations teams during his Trust Fintech internship.",
        "Experience",
        "#experience",
      );
    if (/sql|database/.test(q))
      return reply(
        "Viraj tuned PostgreSQL and MySQL queries and investigated discrepancies at Trust Fintech.",
        "Experience",
        "#experience",
      );
    return answers[0];
  }
  if (/sql/.test(q) && /project|example|where/.test(q) && !/specific/.test(q))
    return reply(
      "Nifty uses dbt SQL models in BigQuery. Agentic RAG queries SQLite, and AML Sentinel uses SQLite for transaction data.",
      "SQL projects",
      "#projects",
    );
  if (/graduat|cgpa|degree|college|education|b\.?tech|university/.test(q)) return answers[1];
  if (
    /(certif|course|training)/.test(q) &&
    !certificates.some(([pattern]) => pattern.test(q)) &&
    !/certifications|certificates|courses|training$/.test(q)
  )
    return unknown;
  const explicit = projectFacts.findIndex((f) => f.terms.test(q));
  const follow =
    previous >= 0 &&
    /\b(it|its|that|this|there|stack|tools|results?|outcomes?|limitations?|built|source|technologies|challenges?|improve|next|code|repo|github|team|solo|role|contribution)\b/.test(
      q,
    );
  const project = explicit >= 0 ? explicit : follow ? previous : -1;
  if (/linkedin|linked in/.test(q))
    return reply(
      "Connect with Viraj Barapatre on LinkedIn.",
      "LinkedIn",
      "https://www.linkedin.com/in/viraj-barapatre/",
    );
  if (
    /available|availability|hiring|hire |open to|opportunit|start date|recruit|contact|e-?mail|reach out|looking for/.test(
      q,
    )
  )
    return answers.find((a) => a[2] === "Contact")!;
  if (/certif|credential|training|course|simulation/.test(q)) {
    const match = certificates.find(([re]) => re.test(q));
    if (match)
      return reply(
        match[2] + ". Open the original certificate for the date and verification details.",
        "View certificate",
        "/certificates/" + match[1] + ".pdf",
      );
    if (explicit < 0) return answers.find((a) => a[2] === "Credentials")!;
  }
  if (/github|git hub|repo(sitory)?\b|source code/.test(q) && project < 0)
    return reply(
      "Browse Viraj’s source code and project documentation on GitHub.",
      "GitHub",
      "https://github.com/VirajBarapatre?tab=repositories",
    );
  if (/research|paper|ieee|publish/.test(q)) return answers.find((a) => a[2] === "Research")!;
  if (project >= 0) {
    if (project === 5 && /team|solo|contribut|role|collaborat|your part|individual/.test(q))
      return reply(
        "CampusEye was a four-person team project. Viraj built frontend components for timestamped event review, tested YOLOv8 and SmolVLM, and co-authored the IEEE paper. The GitHub repository is his fork.",
        "CampusEye",
        "/projects/campuseye",
      );
    const fact = projectFacts[project];
    if (/github|git hub|\brepo|source|code\b/.test(q))
      return reply(
        "View the source and documentation for " + fact.title + " on GitHub.",
        "Source code",
        "https://github.com/VirajBarapatre/" + projects[project].repo,
      );
    if (project === 2 && /rmse|error|accuracy/.test(q))
      return reply(
        "Extra Trees achieved 96.04 units RMSE on 2,304 synthetic holdout records. A training-mean baseline scored 746.64.",
        "Model evaluation",
        "/projects/dynamic-pricing",
      );
    const design = designs[slugs[project]];
    const response = /limitations?|challenges?|weakness/.test(q)
      ? design.constraint
      : /improve|next/.test(q)
        ? design.next
        : /results?|outcomes?|achieve/.test(q)
          ? fact.result
          : /tools|stack|technologies|frameworks/.test(q)
            ? fact.title + " uses " + fact.stack + "."
            : fact.title + " uses " + fact.stack + ". " + fact.result;
    return reply(response, fact.title, "/projects/" + slugs[project]);
  }
  if (/react|frontend|front.end/.test(q))
    return reply(
      "Viraj built React interfaces for CampusEye, including video upload and timestamped event review. This portfolio also uses React and TypeScript.",
      "CampusEye",
      "/projects/campuseye",
    );
  if (/python/.test(q) && /project|built|used/.test(q))
    return reply(
      "Viraj used Python for the Nifty 50 pipeline, the pricing simulator, AML Sentinel and the two RAG applications. At Trust Fintech he also wrote Python validation pipelines.",
      "Python projects",
      "#projects",
    );
  if (/machine learning|\bml\b/.test(q))
    return reply(
      "Viraj used Extra Trees for demand forecasting, Isolation Forest for anomaly detection, and tested YOLOv8 and SmolVLM in CampusEye.",
      "ML projects",
      "#projects",
    );
  if (
    /experience|worked|work (at|for)|employer|company/.test(q) &&
    !/\b(experience|professional experience|work experience|employment history)\??$/.test(q) &&
    !/python|sql|data engineering|power bi|fintech|pandas|docker|typescript|flask|django|fastapi|scikit|pytorch|tensorflow/.test(
      q,
    )
  )
    return unknown;

  if (/django|flask|fastapi|typescript|javascript|pytorch|tensorflow|docker|pandas|scikit/.test(q))
    return reply(
      "Viraj works with Python, SQL, Pandas, scikit-learn, PyTorch and TensorFlow. His application stack includes FastAPI, Django, Flask, React, JavaScript, TypeScript and Docker.",
      "Technical skills",
      "#skills",
    );

  const query = tokenize(q);
  if (
    [...query].some((word) => !["who", "viraj", "barapatre"].includes(word) && weights.has(word))
  ) {
    query.delete("viraj");
    query.delete("barapatre");
  }
  if (
    ["nifty", "campuseye", "aml", "pricing", "rag", "agentic", "agent", "chatbot"].some((word) =>
      query.has(word),
    )
  ) {
    query.delete("project");
    query.delete("projects");
  }
  const norm = (set: Set<string>) =>
    Math.sqrt([...set].reduce((sum, w) => sum + (weights.get(w) ?? 0), 0));
  const length = norm(query);
  const scores = corpus.map(
    (words) =>
      [...query].reduce((sum, w) => sum + (words.has(w) ? weights.get(w)! : 0), 0) /
      (norm(words) * length || 1),
  );
  const best = Math.max(...scores);
  return best > 0.16
    ? answers[scores.indexOf(best)]
    : [
        "",
        "I couldn’t match that to a portfolio entry. Try a project name, internship, skills or education, or ask Viraj directly.",
        "Contact Viraj",
        "#contact",
      ];
}
