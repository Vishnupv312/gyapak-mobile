/* ── Static college data (matches the Next.js HeroCollegeComponent) ── */
export type CollegeData = {
  _id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
};

export const COLLEGE_LIST: CollegeData[] = [
  {
    _id: "1",
    name: "IIT",
    slug: "iit",
    image:
      "https://res.cloudinary.com/dtqdmrx5l/image/upload/v1774683328/IITs_qmz6ip.png",
    description:
      "Indian Institutes of Technology (IIT) are premier autonomous public technical universities offering undergraduate, postgraduate, and doctoral programs in engineering, sciences, and technology. Known for rigorous academics and world-class research facilities.",
  },
  {
    _id: "2",
    name: "IIM",
    slug: "iim",
    image:
      "https://res.cloudinary.com/dtqdmrx5l/image/upload/v1774683328/IIMs_kosbzh.png",
    description:
      "Indian Institutes of Management (IIM) are top-ranked business schools offering MBA, executive education, and doctoral programs. Renowned for producing industry leaders and exceptional management professionals across India and globally.",
  },
  {
    _id: "3",
    name: "AIIMS",
    slug: "aiims",
    image:
      "https://res.cloudinary.com/dtqdmrx5l/image/upload/v1774683329/AIIMS_ktloht.png",
    description:
      "All India Institute of Medical Sciences (AIIMS) is India's most prestigious medical institution, offering MBBS, MD, MS, and allied health science programs. Recognized globally for cutting-edge medical research and patient care excellence.",
  },
  {
    _id: "4",
    name: "NIT",
    slug: "nit",
    image:
      "https://res.cloudinary.com/dtqdmrx5l/image/upload/v1774683327/NITs_abtivh.png",
    description:
      "National Institutes of Technology (NIT) are government-funded technical universities spread across India, offering B.Tech, M.Tech, and PhD programs. Known for strong industry connections, quality placements, and affordable technical education.",
  },
];

export const getCollegeBySlug = (slug: string): CollegeData | undefined =>
  COLLEGE_LIST.find((c) => c.slug === slug);
