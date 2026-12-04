// Long-form case-study content, keyed by project slug.
//
// Every field is optional. The case-study template only renders a section
// when real content exists here (or in Firestore), so nothing is invented.
// Fill these in with verified information:
//
//   role:        "Solo developer" | "Team of 4, frontend lead" ...
//   year:        "2025"
//   problem:     string (paragraph)
//   approach:    string[] (paragraphs on implementation)
//   challenges:  [{ title, body }]
//   results:     string[]
//   gallery:     [{ src, alt, caption? }]  // extra screenshots in /public/assets
//
export const CASE_STUDIES = {
  jeekart: {
    // From the project description in Firestore
    role: "Freelance project",
  },
};
