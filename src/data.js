// All site content lives here. Edit this file to update the site.

export const profile = {
  name: "Rishi Sivakumar",
  fullName: "Rishi Parthasarathy Sivakumar",
  email: "rishi.parth21@gmail.com",
  location: "College Park, MD",
  github: "https://github.com/rishi-ps",
  linkedin: "https://www.linkedin.com/in/rishi-sivakumar",
  cv: "/Rishi_CV.pdf",
};

export const hero = {
  greeting: "hi, it's rishi here.",
  intro:
    "MS Data Science student at the University of Maryland, College Park. I love the satisfaction of turning messy data into sleek dashboards. Apart from that, I'm a fitness enthusiast, avid music listener of all genres, and love to explore coastal towns.",
};

// Skills section.
export const skills = {
  core: [
    { name: "SQL", note: "window functions · CTEs" },
    { name: "Python", note: "pandas · statsmodels" },
    { name: "Tableau", note: "dashboards" },
    { name: "Power BI", note: "DAX" },
    { name: "dbt", note: "data models" },
    { name: "Excel", note: "pivot tables" },
  ],
  groups: [
    {
      title: "Programming & Querying",
      icon: "code",
      items: [
        { name: "SQL" },
        { name: "Python" },
        { name: "pandas" },
        { name: "NumPy" },
        { name: "statsmodels" },
        { name: "scikit-learn" },
        { name: "JavaScript" },
      ],
    },
    {
      title: "Statistics & Experimentation",
      icon: "flask",
      items: [
        { name: "A/B testing" },
        { name: "Power analysis" },
        { name: "Regression" },
        { name: "Causal inference" },
        { name: "Difference-in-differences" },
        { name: "Bayesian inference" },
        { name: "Hypothesis testing" },
      ],
    },
    {
      title: "BI & Visualization",
      icon: "chart",
      items: [
        { name: "Tableau" },
        { name: "Power BI (DAX)" },
        { name: "Excel (pivot tables)" },
        { name: "Dashboards" },
        { name: "KPI reporting" },
        { name: "Data storytelling" },
        { name: "matplotlib" },
      ],
    },
    {
      title: "Data Engineering & Cloud",
      icon: "database",
      items: [
        { name: "dbt" },
        { name: "DuckDB" },
        { name: "BigQuery" },
        { name: "PostgreSQL" },
        { name: "Spark" },
        { name: "ETL" },
        { name: "Data modeling" },
        { name: "Google Cloud" },
        { name: "AWS" },
        { name: "Git" },
      ],
    },
    {
      title: "AI & Machine Learning",
      icon: "spark",
      items: [
        { name: "LLMs" },
        { name: "LLM APIs" },
        { name: "Machine learning" },
        { name: "NLP" },
        { name: "Document retrieval" },
      ],
    },
  ],
};

export const experience = [
  {
    tab: "IISER Bhopal",
    role: "Undergraduate Researcher",
    org: "Visual Data Computing Group, IISER Bhopal",
    place: "Bhopal, India",
    dates: "Jan 2026 – Apr 2026",
    points: [
      "Developed a two-stage method that cuts the cost of AI document search by scoring only query-relevant content.",
      "Benchmarked it on 10 public datasets, keeping 98.4% of search quality with 8x less data at the best speed setting.",
      "Published the work as first author at the IEEE International Conference on Data Mining (ICDM) 2026.",
    ],
  },
  {
    tab: "SpectraX",
    role: "Data Science Intern",
    org: "SpectraX Management LLC",
    place: "Houston, TX",
    dates: "May 2025 – Jul 2025",
    points: [
      "Built a Python pipeline to clean scanned pages and extract their text (OCR) across 300,000+ lines.",
      "Trained a scikit-learn classifier to sort 100,000+ scanned documents automatically at 0.91 precision.",
      "Delivered the workflow as a desktop app for the team's bulk processing, cutting processing time by 75.4%.",
    ],
  },
  {
    tab: "Leadership",
    role: "Co-Founder & Department Representative",
    org: "IISER Bhopal",
    place: "Bhopal, India",
    dates: "",
    points: [
      "Co-founded the AI Student Cell and organized hands-on deep learning workshops for over 100 students.",
      "Served as Department Representative for Data Science, coordinating academic activities across the department.",
    ],
  },
];

// Each project's chart compares two values; bars always start at zero.
export const projects = [
  {
    title: "Capital Bikeshare Pricing Impact",
    summary:
      "Capital Bikeshare, the bike-share system around Washington, DC, raised its prices in August 2025. This project measures how many rides it lost and whether it made more money overall.",
    stat: { value: 60, prefix: "+", suffix: "%", label: "ride revenue in the first 4 weeks, even with 13% fewer rides" },
    chart: {
      title: "Ride revenue, Aug 1–28, 2025 (DC, MD and VA)",
      bars: [
        { label: "At old prices", value: 0.96, display: "$0.96M" },
        { label: "Actual, new prices", value: 1.54, display: "$1.54M", highlight: true },
      ],
    },
    points: [
      "Measures how the price increase changed the number of rides, using 12.8M trip records.",
      "Removes a confounder (DC's National Guard deployment) by measuring the price effect in Maryland and Virginia, where it didn't occur.",
      "Finds the new prices earned 60% more ride revenue, while suburban members were 1.7–2.7x as price-sensitive as DC members.",
    ],
    tech: ["SQL", "DuckDB", "Python", "statsmodels"],
    github: "https://github.com/rishi-ps/cabi-pricing-analysis",
    dashboard: "/dashboards/cabi-pricing.html",
  },
  {
    title: "News Headline A/B Testing Analysis",
    summary:
      "News sites often show readers two or more headlines for the same story and keep the one that gets the most clicks. This project checks whether those winning headlines were really better, or just got lucky in tests that were too small.",
    stat: { value: 3, prefix: "", suffix: "x", label: "how much the winning headlines' gains were overstated" },
    chart: {
      title: "Average click gain of the winning headline",
      bars: [
        { label: "Reported", value: 52.9, display: "52.9%" },
        { label: "Real (corrected)", value: 17.3, display: "17.3%", highlight: true },
      ],
    },
    points: [
      "Analyzes 4,873 news headline A/B tests (81M views).",
      "Uses power analysis to show the tests had too few readers to tell headlines apart, and empirical Bayes to correct for luck.",
      "Tags 8,387 headlines with an LLM, finding that personal stories drew 10.4% more clicks, and includes a playbook for product teams.",
    ],
    tech: ["Python", "SQL", "Bayesian statistics", "LLM APIs"],
    github: "https://github.com/rishi-ps/headline-analysis",
    dashboard: "/dashboards/headline-testing.html",
  },
  {
    title: "Southwest Airlines Fee Change Impact",
    summary:
      "In 2025 and 2026, Southwest Airlines started charging for checked bags and switched to assigned seats, ending two perks it was famous for. This project checks whether travelers left Southwest for other airlines because of it.",
    stat: { value: 0.14, prefix: "−", suffix: " pts", decimals: 2, label: "no measurable loss of passengers" },
    chart: {
      title: "Southwest's passenger share on shared routes",
      bars: [
        { label: "Year before", value: 32.6, display: "32.6%" },
        { label: "15 months after", value: 32.46, display: "32.5%", highlight: true },
      ],
    },
    points: [
      "Measures passenger share against rivals using 28.4M flight records and a tested dbt pipeline that matches government totals within 1%.",
      "Splits share changes into demand (emptier planes) vs. capacity (seat cuts), with a placebo test on 2024 to rule out trends.",
      "Finds no measurable loss of passengers; where share fell, it came mostly from Southwest cutting flights.",
    ],
    tech: ["SQL", "dbt", "DuckDB", "Python"],
    github: "https://github.com/rishi-ps/southwest_airlines_fee_analysis",
    dashboard: "/dashboards/southwest-fees.html",
  },
  {
    title: "NCAA Women's Basketball Team Style Map",
    summary:
      "Some basketball teams play fast and others slow; some shoot lots of 3-pointers while others take mostly closer 2-point shots. This project maps the style of every women's college team over 10 seasons to see which styles win championships.",
    stat: { value: 4, prefix: "", suffix: " of 9", label: "national titles won by fast-paced teams that shoot fewer 3-pointers" },
    chart: {
      title: "Fast-paced teams that shoot fewer 3-pointers, 2017–2026",
      bars: [
        { label: "Share of teams", value: 27, display: "27%" },
        { label: "Share of titles", value: 44.4, display: "44%", highlight: true },
      ],
    },
    points: [
      "Covers every Division I women's team from 2016–17 to 2025–26: 3,484 team-seasons built from 1.4M+ rows of ESPN data.",
      "Defines style by pace (possessions per game) and 3-point attempt share vs. the season average, both unrelated to team strength.",
      "Presents the results as an interactive data story for the Big Ten Academic Alliance Data Viz Student Championship 2027.",
    ],
    tech: ["Python", "DuckDB", "JavaScript", "SVG"],
    github: "https://github.com/rishi-ps/btaa_data_viz",
    dashboard: "/dashboards/team-personality.html",
  },
];

export const publication = {
  title: "Query-Aware Token Budgeting for Efficient Late-Interaction Visual Document Retrieval",
  authors: "R. P. Sivakumar, R. R. Dwivedi, V. K. Kurmi",
  venue: "IEEE International Conference on Data Mining (ICDM), 2026",
  link: "https://arxiv.org/abs/2609.07262",
  summary:
    "AI document search usually compares every part of every page with the query, which is slow and costly. This method first picks only the parts of a page that matter for the query, then scores those.",
  stats: [
    { value: 98.4, suffix: "%", decimals: 1, label: "of search quality kept" },
    { value: 8, suffix: "x", label: "less data used" },
    { value: 10, suffix: "", label: "public benchmark datasets" },
  ],
};
