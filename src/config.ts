// Site-wide facts. Edit here; every page picks them up.
export const site = {
  name: 'Curiosity Lab',
  affiliation: ['Section for Visual Computing, DTU Compute', 'Technical University of Denmark'],
  description:
    'Curiosity Lab is a research group at DTU Compute, Technical University of Denmark, led by Aasa Feragen.',
  address: 'Richard Petersens Plads, Building 324, 2800 Kgs. Lyngby, Denmark',
  // Shown in the footer and under Openings. Leave empty to hide.
  contactEmail: 'afhar@dtu.dk',
  // Footer links. Leave a value empty to hide that link.
  links: {
    GitHub: '',
    'Google Scholar': '',
  } as Record<string, string>,
};
