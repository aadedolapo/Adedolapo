export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a path in /public with the deploy base path (GitHub Pages subfolder). */
export const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;

export const siteUrl = "https://aadedolapo.github.io/Adedolapo";
