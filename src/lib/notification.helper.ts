import { formatDate, formatSalary } from "@/src/service/career.service";
import {
    AdmitCardTypeData,
    AnswerKeyTypeData,
    ExamTypeData,
    JobTypeData,
    ResultTypeData,
    SlugTypeNotificationResponse,
    SyllabusTypeData,
} from "@/src/types/career.types";

/**
 * A normalized shape that every notificationType maps into.
 * All fields are optional — UI renders only what exists.
 */
export type NormalizedNotification = {
  /** e.g. "7,500 Posts" | "August 2026" | "Declared" */
  primaryStat?: { label: string; value: string };
  /** e.g. salary range | total marks | result PDF available */
  secondaryStat?: { label: string; value: string };
  /** Red deadline badge */
  deadlineLabel?: string;
  deadlineDate?: string;
  /** Hero CTA button */
  ctaLabel?: string;
  ctaUrl?: string | null;
  /** Inline download/secondary link */
  downloadLabel?: string;
  downloadUrl?: string | null;
  /** Key-value pairs shown in sidebar info card */
  infoRows: { label: string; value: string }[];
  /** Derived from typeData for badge / subtitle */
  subTitle?: string;
};

export function normalizeNotification(
  n: SlugTypeNotificationResponse,
): NormalizedNotification {
  const { notificationType, typeData, links } = n;

  switch (notificationType) {
    case "job": {
      const d = typeData as JobTypeData;
      return {
        primaryStat: {
          label: "Total Vacancy",
          value:
            d.totalVacancies != null
              ? `${d.totalVacancies.toLocaleString("en-IN")} Posts`
              : "—",
        },
        secondaryStat: {
          label: "Salary",
          value: formatSalary(d.salaryMin, d.salaryMax),
        },
        deadlineLabel: "Last Date to Apply",
        deadlineDate: formatDate(d.applyLastDate),
        ctaLabel: "Apply Now Online",
        ctaUrl: links.applyOnline,
        downloadLabel: "Official Notification PDF",
        downloadUrl: links.notificationPdf,
        subTitle: d.postName,
        infoRows: [
          { label: "Application Mode", value: d.applicationMode },
          { label: "Apply Start", value: formatDate(d.applyStartDate) },
          { label: "Apply Last Date", value: formatDate(d.applyLastDate) },
          { label: "Qualification", value: d.qualification },
          { label: "Job Location", value: d.jobLocation },
          ...(d.salaryMin
            ? [
                {
                  label: "Salary Range",
                  value: formatSalary(d.salaryMin, d.salaryMax),
                },
              ]
            : []),
        ],
      };
    }

    case "exam": {
      const d = typeData as ExamTypeData;
      return {
        primaryStat: {
          label: "Exam Date",
          value: formatDate(d.examDate),
        },
        secondaryStat: {
          label: "Total Marks",
          value: String(d.totalMarks),
        },
        deadlineLabel: "Admit Card",
        deadlineDate: formatDate(d.admitCardDate),
        ctaLabel: "Download Admit Card",
        ctaUrl: links.downloadUrl ?? links.official,
        downloadLabel: "Official Notification PDF",
        downloadUrl: links.notificationPdf,
        subTitle: d.examName,
        infoRows: [
          { label: "Exam Name", value: d.examName },
          { label: "Exam Date", value: formatDate(d.examDate) },
          ...(d.examDateEnd
            ? [{ label: "Exam Date End", value: formatDate(d.examDateEnd) }]
            : []),
          { label: "Exam Mode", value: d.examMode },
          { label: "Duration", value: `${d.durationMins} mins` },
          { label: "Total Questions", value: String(d.totalQuestions) },
          { label: "Total Marks", value: String(d.totalMarks) },
          ...(d.negativeMark
            ? [{ label: "Negative Marking", value: String(d.negativeMark) }]
            : []),
          { label: "Centers", value: d.centers },
          ...(d.admitCardDate
            ? [{ label: "Admit Card", value: formatDate(d.admitCardDate) }]
            : []),
          ...(d.importantNote
            ? [{ label: "Note", value: d.importantNote }]
            : []),
        ],
      };
    }

    case "result": {
      const d = typeData as ResultTypeData;
      return {
        primaryStat: {
          label: "Result Date",
          value: formatDate(d.resultDate),
        },
        secondaryStat: {
          label: "Total Selected",
          value: d.totalSelected?.toLocaleString("en-IN") ?? "—",
        },
        deadlineLabel: "Result Declared",
        deadlineDate: formatDate(d.resultDate),
        ctaLabel: "View Result PDF",
        ctaUrl: d.resultPdfUrl ?? links.official,
        downloadLabel: "Scorecard",
        downloadUrl: d.scorecardUrl ?? null,
        subTitle: d.examName,
        infoRows: [
          { label: "Exam Name", value: d.examName },
          { label: "Result Date", value: formatDate(d.resultDate) },
          ...(d.totalSelected
            ? [
                {
                  label: "Total Selected",
                  value: d.totalSelected.toLocaleString("en-IN"),
                },
              ]
            : []),
          ...(d.nextStep?.length
            ? [{ label: "Next Step", value: d.nextStep.join(", ") }]
            : []),
          ...(d.cutoffs?.length
            ? d.cutoffs.map((c) => ({
                label: `Cutoff (${c.category} ${c.year})`,
                value: String(c.marks),
              }))
            : []),
        ],
      };
    }

    case "admit_card": {
      const d = typeData as AdmitCardTypeData;
      return {
        primaryStat: {
          label: "Exam Date",
          value: formatDate(d.examDate),
        },
        secondaryStat: {
          label: "Released On",
          value: d.releaseDate ? formatDate(d.releaseDate) : "N/A",
        },
        deadlineLabel: "Valid Upto",
        deadlineDate: formatDate(d.validUpto),
        ctaLabel: "Download Admit Card",
        ctaUrl: d.downloadUrl ?? links.downloadUrl ?? links.official,
        subTitle: d.examName,
        infoRows: [
          { label: "Exam Name", value: d.examName },
          { label: "Exam Date", value: formatDate(d.examDate) },
          ...(d.examDateEnd
            ? [{ label: "Exam Ends", value: formatDate(d.examDateEnd) }]
            : []),
          { label: "Reporting Time", value: d.reportingTime },
          { label: "Released", value: formatDate(d.releaseDate) },
          { label: "Valid Upto", value: formatDate(d.validUpto) },
          ...(d.centers?.length
            ? [{ label: "Centers", value: d.centers.join(", ") }]
            : []),
          ...(d.docsToCarry?.length
            ? [{ label: "Documents to Carry", value: d.docsToCarry.join(", ") }]
            : []),
        ],
      };
    }

    case "syllabus": {
      const d = typeData as SyllabusTypeData;
      return {
        primaryStat: {
          label: "Exam",
          value: d.examName,
        },
        ctaLabel: "Download Syllabus PDF",
        ctaUrl: d.pdfUrl ?? links.downloadUrl ?? links.official,
        subTitle: d.examName,
        infoRows: [
          { label: "Exam Name", value: d.examName },
          ...(d.validFrom
            ? [{ label: "Valid From", value: formatDate(d.validFrom) }]
            : []),
        ],
      };
    }

    case "answer_key": {
      const d = typeData as AnswerKeyTypeData;
      return {
        primaryStat: {
          label: "Release Date",
          value: d.releaseDate ? formatDate(d.releaseDate) : "N/A",
        },
        deadlineLabel: "Objection Last Date",
        deadlineDate: d.objectionLastDate
          ? formatDate(d.objectionLastDate)
          : undefined,
        ctaLabel: "Download Answer Key",
        ctaUrl: d.pdfUrl ?? links.downloadUrl ?? links.official,
        subTitle: d.examName,
        infoRows: [
          { label: "Exam Name", value: d.examName },
          ...(d.releaseDate
            ? [{ label: "Released On", value: formatDate(d.releaseDate) }]
            : []),
          ...(d.objectionStartDate
            ? [
                {
                  label: "Objection Start",
                  value: formatDate(d.objectionStartDate),
                },
              ]
            : []),
          ...(d.objectionLastDate
            ? [
                {
                  label: "Objection End",
                  value: formatDate(d.objectionLastDate),
                },
              ]
            : []),
        ],
      };
    }

    default: {
      // "general" or any future type
      return {
        ctaLabel: "Visit Official Site",
        ctaUrl: links.official,
        infoRows: [],
      };
    }
  }
}

/** Map notificationType → accent color classes for badges / highlights */
export const TYPE_COLOR: Record<
  string,
  { bg: string; text: string; badge: string }
> = {
  job: {
    bg: "bg-violet-600",
    text: "text-violet-700",
    badge: "bg-violet-50 text-violet-700 border-violet-200",
  },
  exam: {
    bg: "bg-blue-600",
    text: "text-blue-700",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
  },
  result: {
    bg: "bg-emerald-600",
    text: "text-emerald-700",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  admit_card: {
    bg: "bg-amber-500",
    text: "text-amber-700",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
  syllabus: {
    bg: "bg-sky-600",
    text: "text-sky-700",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
  },
  answer_key: {
    bg: "bg-rose-600",
    text: "text-rose-700",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
  },
  general: {
    bg: "bg-slate-700",
    text: "text-slate-700",
    badge: "bg-slate-50 text-slate-700 border-slate-200",
  },
};

export function getTypeColor(type: string) {
  return TYPE_COLOR[type] ?? TYPE_COLOR.general;
}

/** Human-readable label for each notificationType */
export const TYPE_LABEL: Record<string, string> = {
  job: "Job Notification",
  exam: "Exam Notification",
  result: "Result",
  admit_card: "Admit Card",
  syllabus: "Syllabus",
  answer_key: "Answer Key",
  general: "Notification",
};
