import React from "react";
import { View } from "react-native";
import { SectionResponse } from "@/src/types/career.types";
import { EligibilitySection } from "./sections/Eligibilitysection";
import GenericSection from "./sections/GenericSection";
import { HowToApplySection } from "./sections/Howtoapplysection";
import { ImportantDatesSection } from "./sections/Importantdatessection";
import { OverviewSection } from "./sections/Overviewsection";
import { PhysicalStandardsSection } from "./sections/Physicalstandardssection";
import { SelectionProcessSection } from "./sections/Selectionprocesssection";
import { SyllabusSection } from "./sections/Syllabussection";
import { VacancyTableSection } from "./sections/Vacancytablesection";
import { sectionId } from "./utils/section-nav.utils";

interface Props {
  section: SectionResponse;
}

// Map section type → component
const SECTION_MAP: Record<
  string,
  React.ComponentType<{ section: SectionResponse }>
> = {
  overview: OverviewSection,
  important_dates: ImportantDatesSection,
  vacancy_table: VacancyTableSection,
  eligibility: EligibilitySection,
  selection_process: SelectionProcessSection,
  syllabus: SyllabusSection,
  how_to_apply: HowToApplySection,
  physical_standards: PhysicalStandardsSection,
};

export default function SectionRenderer({ section }: Props) {
  const Component = SECTION_MAP[section.type] ?? GenericSection;
  return (
    // Replaced web div with React Native View
    <View id={sectionId(section)} className="mb-4">
      <Component section={section} />
    </View>
  );
}
