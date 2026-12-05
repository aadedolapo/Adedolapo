/**
 * Public repositories for /projects (owner asked 2026-12-05: "see more" page of repo work,
 * worded properly). Descriptions are written ONLY from each repo's own README/description as
 * read on 2026-12-05; nothing is added. Forks, work repos and site repos are left out.
 * Repos still marked "work in progress" in their README say so.
 */

const GH = "https://github.com/aadedolapo/";

export type RepoProject = {
  name: string;
  repo: string;
  summary: string;
  tags: string[];
  note?: string;
};

export type ProjectGroup = { title: string; intro: string; items: RepoProject[] };

export const projectGroups: ProjectGroup[] = [
  {
    title: "Machine learning & AI",
    intro: "Models and the apps around them.",
    items: [
      {
        name: "Clippers",
        repo: `${GH}Clippers`,
        summary:
          "Finds the moments in a long talk, sermon, podcast or interview that work on their own as short clips, ranks them on hook, payoff, loudness and visuals, re-cuts and frames them in 9:16, and lands them on a DaVinci Resolve timeline ready to edit.",
        tags: ["Python", "Video"],
      },
      {
        name: "Fraud detection system",
        repo: `${GH}Fraud-detection`,
        summary:
          "A full-stack machine learning application for detecting fraudulent card transactions with XGBoost, with a FastAPI backend, a web interface and Docker deployment.",
        tags: ["XGBoost", "FastAPI", "Docker"],
      },
      {
        name: "Bible study chatbot",
        repo: `${GH}bible-study-chatbot`,
        summary:
          "A LangChain chatbot over the World English Bible that answers scripture questions, explains verses and helps with thematic study.",
        tags: ["LangChain", "RAG"],
      },
      {
        name: "Spotting macro and micro facial expressions",
        repo: `${GH}Spotting-macro-and-micro-Facial-Expressions`,
        summary: "Code for my MSc dissertation on spotting macro and micro facial expressions in video sequences.",
        tags: ["Computer vision", "Video"],
        note: "Work in progress",
      },
      {
        name: "Detecting macro facial expressions",
        repo: `${GH}Deep-Learning-project`,
        summary: "Deep learning coursework: detecting macro facial expressions with a convolutional neural network.",
        tags: ["CNN", "Computer vision"],
      },
      {
        name: "Car price prediction app",
        repo: `${GH}Car-Price-Prediction`,
        summary: "A regression model that estimates a car’s price from its listing attributes, packaged as an app.",
        tags: ["Regression", "App"],
      },
      {
        name: "Movie genre prediction app",
        repo: `${GH}Movie-Genre-Prediction-App`,
        summary: "A multi-label classifier that predicts a film’s genres from its plot description.",
        tags: ["NLP", "Multi-label classification"],
      },
      {
        name: "Predicting football match outcomes",
        repo: `${GH}Predicting-Football-Match-Outcomes`,
        summary:
          "An end-to-end project: scraping match statistics, then cleaning, exploratory analysis and machine learning to predict results.",
        tags: ["Web scraping", "Machine learning"],
      },
      {
        name: "Credit score classification",
        repo: `${GH}Credit-Score-Classification`,
        summary: "Classifying customers’ credit scores from a public Kaggle dataset of financial and credit features.",
        tags: ["Classification"],
      },
    ],
  },
  {
    title: "Data engineering & dashboards",
    intro: "Getting data into shape and in front of people.",
    items: [
      {
        name: "A&E analysis",
        repo: `${GH}A-E-Analysis`,
        summary:
          "Cleaning a dummy two-year Accident & Emergency dataset, migrating it into PostgreSQL with Python, and reporting it through Power BI.",
        tags: ["Python", "PostgreSQL", "Power BI"],
      },
      {
        name: "Customer churn dashboard",
        repo: `${GH}Customer-Churn-Dashboard`,
        summary:
          "A Streamlit dashboard for customer churn: key metrics, churn trends, customer lifetime value, demographic breakdowns, custom uploads and data export.",
        tags: ["Streamlit", "Analytics"],
      },
      {
        name: "Google Calendar manager",
        repo: `${GH}Google-Calendar-Python`,
        summary:
          "A Streamlit app that creates, views and deletes events, keeping Google Calendar and a PostgreSQL database in sync, with an interactive calendar view.",
        tags: ["Streamlit", "PostgreSQL", "Google API"],
      },
      {
        name: "Real-estate scraping & visualisation",
        repo: `${GH}SCRAPING-REAL-ESTATE-PROPERTIES-AND-CREATING-VISUALIZATIONS`,
        summary: "Scraping property listings with BeautifulSoup and visualising the results.",
        tags: ["BeautifulSoup", "Visualisation"],
      },
      {
        name: "Car adverts analysis",
        repo: `${GH}Car-adverts-Analysis-`,
        summary: "A thorough analysis of car prices, with the full notebook and a written report.",
        tags: ["Analysis", "Report"],
      },
      {
        name: "International football results",
        repo: `${GH}Data-Visualization-of-International-football-Results`,
        summary: "Analysis and visualisation of international football results since 1872, from a public Kaggle dataset.",
        tags: ["Visualisation"],
      },
    ],
  },
  {
    title: "Hackathons",
    intro: "Built against the clock.",
    items: [
      {
        name: "Credo Social Payment Hackathon",
        repo: `${GH}Credo-Social-Payment-Hackathon`,
        summary:
          "Team project (Team Localhost): a product recommendation system for an online retail store, using the Apriori algorithm to find items frequently bought together.",
        tags: ["Recommender", "Apriori", "Team"],
      },
      {
        name: "DSN AI Invasion: Kowope Bank",
        repo: `${GH}Data-Science-AI-Invasion-Hackathon-Kowope-Bank`,
        summary:
          "My solution to the DSN Bootcamp qualification competition: predicting whether a bank’s clients subscribe to a term deposit after a phone marketing campaign.",
        tags: ["Classification", "Competition"],
      },
    ],
  },
  {
    title: "Learning in public",
    intro: "Practice repos and courses I worked through.",
    items: [
      {
        name: "MLOps",
        repo: `${GH}MLOps`,
        summary: "My progress and journey into becoming an MLOps engineer.",
        tags: ["MLOps"],
      },
      {
        name: "Data structures & algorithms",
        repo: `${GH}Data-Structures-and-Algorithms`,
        summary: "Tasks I worked on while learning data structures and algorithms in C#.",
        tags: ["C#", "Algorithms"],
      },
      {
        name: "Domino’s pizza sales analysis",
        repo: `${GH}Dominos-Pizza-Sales-Analysis`,
        summary: "Notebooks and scripts analysing a practice pizza-sales dataset.",
        tags: ["Pandas", "Practice"],
      },
      {
        name: "Stack Overflow 2020 survey analysis",
        repo: `${GH}Stack-Overflow-2020-Developer-Survey-Analysis`,
        summary: "Analysis of the 2020 Stack Overflow developer survey, as practice.",
        tags: ["Pandas", "Practice"],
      },
      {
        name: "Data wrangling challenge",
        repo: `${GH}Data-Wrangling-Challenge`,
        summary: "A practice data-wrangling challenge on COVID-19 data.",
        tags: ["Data wrangling", "Practice"],
      },
    ],
  },
];
