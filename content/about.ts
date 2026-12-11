import type { Maybe } from "@/lib/todo";
import { projectGroups } from "./projects";

// /about content. Hobbies are the owner's own words (2026-12-05). Headline and bio are DRAFT COPY
// written only from facts confirmed elsewhere on the site; the owner approves or rewords them.
// Side projects reuse the README-based wording from content/projects.ts so nothing is duplicated.

const allRepos = projectGroups.flatMap((g) => g.items);
const pick = (...names: string[]) =>
  names.map((n) => {
    const r = allRepos.find((p) => p.name === n);
    if (!r) throw new Error(`about.ts: no project named "${n}" in content/projects.ts`);
    return { title: r.name, summary: r.summary, href: r.repo };
  });

export type SideProject = {
  title: string;
  summary: string;
  /** Optional public link (repo, demo, write-up). */
  href?: string;
};

export const about = {
  /** One line under the "About" label. DRAFT COPY. */
  heading: "The person behind the models." as Maybe<string>,
  /** Short bio, one string per paragraph. DRAFT COPY. */
  bio: [
    "I’m Dolapo, a data scientist and machine learning engineer. I work in scientific research, building computer-vision systems that help scientists analyse microscopy data, and I work across the whole journey: understanding the question, getting to know the data, training the model and making sure it runs reliably where people need it.",
    "I came to machine learning through numbers. My BSc in Actuarial Science, with a dissertation applying a mortality graduation model to the incidence of malaria, taught me to think in probability and risk. An MSc in Data Science at Manchester Metropolitan University took me into machine learning and deep learning, and my dissertation on spotting macro and micro facial expressions in video sequences led me into computer vision.",
    "Today that means research software as much as models: contributing to the open-source Volume-Segmantics library, training at scale on HPC systems such as Isambard-AI, and teaching scientists to quantify their own images at an EMBO practical course.",
  ] as readonly Maybe<string>[],
  photo: {
    /** Path in public/, e.g. "about/dolapo.jpg". */
    // Owner-supplied illustrated portrait (2026-12-05), square, 1000px.
    src: "about/dolapo.jpg" as Maybe<string>,
    alt: "Illustrated portrait of Dolapo Adebo in a dark crew-neck T-shirt" as Maybe<string>,
  },
  /** Professional headshot for the homepage About section (owner, 2026-12-05); metadata stripped.
   *  It turns into the illustrated portrait (photo above) on hover/tap. */
  homePhoto: {
    src: "about/dolapo-headshot.jpg",
    alt: "Headshot of Dolapo Adebo in a navy suit, white shirt and navy tie",
  },
  /** What you do for fun, outside professional and scientific work (owner's words, 2026-12-05). */
  outsideWork: [
    "Spending time with friends",
    "Board games",
    "Video games",
    "Watching anime",
    "Building side projects",
  ] as readonly Maybe<string>[],
  /** Personal builds (not work). Owner: "they can be found on my GitHub". */
  sideProjects: pick("Clippers", "Bible study chatbot", "Google Calendar manager") as Maybe<readonly SideProject[]>,
  /**
   * Recent writing on Medium. The About page now reads the live Medium feed at build time
   * (lib/medium.ts, owner 2026-12-11); this list is only the fallback if Medium can't be reached,
   * plus hand-written summaries that override the feed's for the same post (matched by href).
   */
  writing: [
    {
      title: "Building an Interactive Car Price Prediction App with Python and Gradio (Part 2)",
      date: "Dec 2026",
      href: "https://medium.com/@theadedolapo/building-an-interactive-car-price-prediction-app-with-python-and-gradio-part-2-146133558b7c",
      summary:
        "From a trained model to a web app anyone can use: turning the CatBoost car-price model from Part 1 into an interactive Gradio app.",
    },
    {
      title: "Building an Interactive Car Price Prediction App with Python and Gradio (Part 1)",
      date: "Apr 2025",
      href: "https://medium.com/@theadedolapo/building-an-interactive-car-price-prediction-app-with-python-and-gradio-part-1-5455842aed9c",
      summary:
        "A walkthrough of a web app that predicts used-car prices from details like brand, model, fuel type and mileage, from the prediction logic to an interactive Gradio interface.",
    },
  ] as readonly { title: string; date: string; href: string; summary: string }[],
  /** Homepage About section: a big one-line headline and a short professional story. */
  // DRAFT COPY (2026-12-05): written from facts already confirmed on the site; employer left
  // unnamed on purpose so this survives a job change. Owner to approve or reword.
  homeHeading: "From risk tables to neural networks." as Maybe<string>,
  teaser:
    "I’m a data scientist and machine learning engineer working in scientific research, building computer-vision systems for microscopy data: from the first look at the images to models trained on national HPC. My foundation is quantitative. A BSc in Actuarial Science grounded me in probability and risk, and an MSc in Data Science (Distinction) took me into machine learning and deep learning. Alongside research I contribute to open-source segmentation software, teach image analysis to scientists, and build my own ML and LLM projects." as Maybe<string>,
};
