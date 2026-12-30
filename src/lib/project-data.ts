import type { slugs } from "./portfolio";
type Design = { steps: [string, string][]; constraint: string; next: string };
export const designs: Record<(typeof slugs)[number], Design> = {
  "nifty-market-pipeline": {
    steps: [
      [
        "Prices",
        "Daily open, high, low, close and volume records come from Yahoo Finance via yfinance. The input is unofficial and can contain gaps.",
      ],
      [
        "Airflow",
        "The weekday schedule runs Python ingestion in Docker. Each batch leaves a run log so failures can be investigated separately.",
      ],
      [
        "BigQuery",
        "The pipeline separates rejected rows from usable data. Quarantine keeps invalid inputs available for investigation.",
      ],
      [
        "dbt",
        "Staging models and a star schema separate prices from stock attributes. Tests check the transformed tables before reporting.",
      ],
      [
        "Power BI",
        "The report imports modeled data and audit tables. A separate health view helps readers check the pipeline behind a market move.",
      ],
    ],
    constraint:
      "A successful load cannot guarantee a correct price. A vendor correction or corporate action can still distort a return.",
    next: "Reconcile a sample of adjusted prices with a second source and track late corrections.",
  },
  "agentic-rag": {
    steps: [
      [
        "Question",
        "A 40-question benchmark covers direct lookups, multi-step tasks, refusals and adversarial prompts.",
      ],
      [
        "LangGraph",
        "The agent decides whether the request needs document search, structured data, arithmetic or a refusal.",
      ],
      [
        "Tools",
        "FAISS searches project notes. Read-only SQLite handles structured lookups, and a separate calculator handles arithmetic.",
      ],
      [
        "Scoring",
        "Scoring tool use separately from the final response exposed two cases where the correct tool still led to a wrong answer.",
      ],
    ],
    constraint:
      "Three of the six adversarial prompts failed. The 40-question set is too small to establish a general accuracy rate.",
    next: "Repeat each question across multiple runs and expand adversarial cases with a separate holdout set.",
  },
  "dynamic-pricing": {
    steps: [
      [
        "Retail data",
        "Synthetic records include price, competitor prices, product, promotions and calendar features.",
      ],
      [
        "Encoding",
        "One-hot encoding represents products and categories. The remaining numeric inputs pass through unchanged.",
      ],
      [
        "Extra Trees",
        "Fifty randomized regression trees estimate sales volume at each price. The preview holds the other inputs fixed.",
      ],
      [
        "Profit",
        "Multiply demand by price minus assumed unit cost. The highest point wins only among the 50 sampled prices.",
      ],
    ],
    constraint:
      "The simulated data cannot establish how real customers would react. The highest revenue and highest profit can occur at different prices.",
    next: "Compare forecasts against a time-based holdout and test how the recommendation changes as costs vary.",
  },
  "aml-sentinel": {
    steps: [
      [
        "Transactions",
        "The original project generates synthetic users and transactions in SQLite. The small browser example uses 150 synthetic profiles.",
      ],
      [
        "Features",
        "The full pipeline summarizes behaviors such as transaction velocity and structuring. The demo uses two dimensions so each point is visible.",
      ],
      [
        "Isolation Forest",
        "Profiles that are easier to isolate receive higher anomaly scores. The slider changes the review rule without retraining.",
      ],
      [
        "Review",
        "Analysts can examine flagged cases and geographic concentrations. A high score is a reason to investigate, not proof of fraud.",
      ],
    ],
    constraint:
      "With no confirmed outcomes in this sample, the number of alerts says nothing about how many are true positives.",
    next: "Evaluate precision at a fixed review capacity on labeled cases.",
  },
  "ask-my-portfolio": {
    steps: [
      [
        "Documents",
        "The full application uses project READMEs, certificates and a résumé as its evidence base.",
      ],
      [
        "Retrieval",
        "The hosted app searches a FAISS index for relevant passages. Local search uses a compact set of sourced answers and project context.",
      ],
      [
        "Response",
        "The hosted model uses retrieved evidence to answer. Local mode returns a matching entry with a direct source and a contact option when unsure.",
      ],
    ],
    constraint:
      "A matching passage may be outdated. The local version also has a limited vocabulary and cannot answer every open-ended question.",
    next: "Expand the regression set with ambiguous follow-ups and measure how often the assistant declines unsupported questions.",
  },
  campuseye: {
    steps: [
      [
        "Video",
        "The team used video as input for event analysis. This preview uses illustrations to keep student footage private.",
      ],
      [
        "Model tests",
        "I tested YOLOv8 and SmolVLM on video. The models support different tasks, including locating objects and interpreting visual context.",
      ],
      [
        "Event review",
        "I worked on the frontend that lets a reviewer move from a timestamp to an event image rather than replay a full video.",
      ],
    ],
    constraint:
      "A detection can be incorrect. The illustration demonstrates the review workflow and does not measure model accuracy.",
    next: "Evaluate missed events and false alerts by lighting condition with human review. Keep identifiable footage out of public demos.",
  },
};
export const projects = [
  {
    title: "Nifty 50 Market Pipeline",
    category: "Data engineering",
    repo: "nifty-market-elt-pipeline",
    intro: "Three years of stock prices, from daily ingestion to a Power BI report.",
    problem:
      "A single malformed batch can distort sector returns. I wanted the dashboard to show whether its own data was trustworthy.",
    solution:
      "I scheduled weekday loads with Airflow and modeled about 37,000 rows in BigQuery with dbt. Quality checks isolate invalid rows and write an audit log.",
    result:
      "Three report views let readers compare sectors, inspect a stock and check the last pipeline run.",
    tags: ["Airflow", "BigQuery", "dbt", "Power BI"],
  },
  {
    title: "Agentic RAG Portfolio",
    category: "AI evaluation",
    repo: "Agentic-RAG-Portfolio",
    intro: "A tool-calling agent tested against 40 questions, including attempts to mislead it.",
    problem:
      "A correct tool choice can still lead to a wrong answer. I wanted to measure both steps separately.",
    solution:
      "I built a LangGraph agent that searches six READMEs, queries read-only SQLite, calculates or declines. I scored tool choice and answer quality independently.",
    result:
      "The agent scored 35/40 at baseline and 37/40 in the final run. All three misses were adversarial. Run variability limits how much of the gain I can attribute to changes.",
    tags: ["LangGraph", "FAISS", "SQLite"],
  },
  {
    title: "Dynamic Pricing Simulator",
    category: "Machine learning",
    repo: "dynamic-pricing-simulator",
    host: "https://dynamic-pricing-simulator.onrender.com/",
    intro: "Adjust a product’s price to see how demand, revenue and profit change together.",
    problem: "A price that drives the most sales may leave very little margin.",
    solution:
      "I trained an Extra Trees regressor on simulated retail data. The Flask app compares 50 prices within each product’s observed range.",
    result:
      "The model compares 50 prices per product, estimating the trade-off between demand and margin on synthetic data.",
    tags: ["Python", "Flask", "scikit-learn"],
  },
  {
    title: "AML Sentinel AI",
    category: "Anomaly detection",
    repo: "AML-Sentinel-AI",
    intro: "Explore how a change in the anomaly threshold affects a review queue.",
    problem:
      "Reviewing every unusual payment creates too many alerts. I needed a way to prioritize which profiles to inspect.",
    solution:
      "I engineered features for transaction velocity and patterns, ran Isolation Forest and mapped concentrations of risk using PyDeck.",
    result:
      "Backtesting let me compare alert volumes. This example scores 150 synthetic profiles using transaction count and amount. Adjust the threshold to see how many reach an analyst.",
    tags: ["Isolation Forest", "SQLite", "PyDeck"],
  },
  {
    title: "Ask My Portfolio",
    category: "Document retrieval",
    repo: "ask-my-portfolio-rag",
    host: "https://virajs-ask-my-portfolio.streamlit.app/",
    intro: "Ask a question and follow the answer back to its source.",
    problem: "Generic chatbots can invent qualifications when a document lacks an answer.",
    solution:
      "The full Streamlit project retrieves evidence from my résumé, certificates and project READMEs. Local mode matches topics, tracks the current project and ranks curated answers using TF-IDF. Live RAG opens the hosted app on demand.",
    result:
      "Visitors can explore the portfolio without waiting for a remote model. Each response links to supporting work or a way to ask me directly.",
    tags: ["Python", "RAG", "Streamlit"],
  },
  {
    title: "CampusEye",
    category: "Computer vision",
    repo: "CampusEYE",
    intro: "Select a timestamp to explore the event review interface concept.",
    problem: "Reviewing a long video for individual events takes time.",
    solution:
      "I built frontend components and tested YOLOv8 and SmolVLM on a four-person team. The interface connected timestamps with captured events.",
    result:
      "We published our work at IEEE RECCAP 2026. The repository is my fork of the team project.",
    tags: ["React", "Django", "YOLOv8", "SmolVLM"],
  },
];
