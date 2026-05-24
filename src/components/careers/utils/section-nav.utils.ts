import { SectionResponse } from "@/src/types/career.types";

export function sectionId(section: SectionResponse) {
  return `section-${section.type}`;
}

export const FAQ_ID = "section-faq";
