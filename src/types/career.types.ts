export type OrgData = {
  _id: string;
  name: string;
  abbreviation: string;
  logo: string;
};

export type JobTypeData = {
  _id: string;
  postName: string;
  totalVacancies: number;
  applicationMode: string;
  applyStartDate: string;
  applyLastDate: string;
  salaryMin: number;
  salaryMax: number;
  payLevels: string | null;
  qualification: string;
  jobLocation: string;
};

export type ExamTypeData = {
  examName: string;
  examDate: string;
  examDateEnd: string;
  examMode: string;
  durationMins: number;
  totalMarks: number;
  totalQuestions: number;
  negativeMark: number;
  admitCardDate: string;
  centers: string;
  importantNote: string;
};

export type CutOffsData = {
  category: string;
  marks: number;
  year: number;
};

export type ResultTypeData = {
  examName: string;
  resultDate: string;
  totalSelected: number;
  resultPdfUrl: string;
  scorecardUrl: string;
  meritListUrl: string;
  cutoffs: CutOffsData[];
  nextStep: string[];
};

export type AdmitCardTypeData = {
  examName: string;
  examDate: string;
  examDateEnd: string;
  reportingTime: string;
  downloadUrl: string;
  releaseDate: string;
  validUpto: string;
  instructions: string[];
  docsToCarry: string[];
  centers: string[];
};

export type SyllabusTypeData = {
  examName: string;
  validFrom: string | null;
  pdfUrl: string | null;
  tiers: unknown[];
};

export type AnswerKeyTypeData = {
  examName: string;
  releaseDate: string | null;
  pdfUrl: string | null;
  objectionStartDate?: string | null;
  objectionLastDate?: string | null;
};

export type GeneralTypeData = Record<string, unknown>;

export type AuthorData = {
  _id: string;
  name: string;
  designation: string;
  profileImage: string;
  description: string;
  slug: string;
  isActive: boolean;
};

export type BaseNotification = {
  _id: string;
  slug: string;
  status: "draft" | "published" | "archived";
  orgId: OrgData;
  createdBy: AuthorData | null;
  updatedBy: AuthorData | null;
  publishedAt: string | null;
  viewCount: number;
  likesCount: number;
  createdAt: string;
  updatedAt: string;
  bannerImage: string | null;
  officialDocumentImage: string[] | null;
  meta?: MetaResponse;
  isOldPost?: boolean;
};

export type NotificationResponse =
  | (BaseNotification & {
      notificationType: "job";
      typeData: JobTypeData;
    })
  | (BaseNotification & {
      notificationType: "exam";
      typeData: ExamTypeData;
    })
  | (BaseNotification & {
      notificationType: "result";
      typeData: ResultTypeData;
    })
  | (BaseNotification & {
      notificationType: "admit_card";
      typeData: AdmitCardTypeData;
    })
  | (BaseNotification & {
      notificationType: "syllabus";
      typeData: SyllabusTypeData;
    })
  | (BaseNotification & {
      notificationType: "answer_key";
      typeData: AnswerKeyTypeData;
    })
  | (BaseNotification & {
      notificationType: "general";
      typeData: GeneralTypeData;
    });

export type MetaResponse = {
  title: string;
  seoDescription: string;
  tags: string[];
  badges: string[];
  canonicalUrl: string | null;
};

export type ExtraLink = {
  label: string;
  url: string;
  icon: string;
};

export type LinkResponse = {
  official: string | null;
  applyOnline: string | null;
  notificationPdf: string | null;
  downloadUrl: string | null;
  extra: ExtraLink[];
};

export type FaqResponse = {
  question: string;
  answer: string;
  order: number;
  _id: string;
};

export type SectionResponse = {
  type: string;
  label: string;
  order: number;
  visible: boolean;
  data: unknown;
};

export type SlugTypeNotificationResponse = NotificationResponse & {
  meta: MetaResponse;
  links: LinkResponse;
  faq: FaqResponse[];
  // relatedIds: string[];
  sections: SectionResponse[];
  isExpired: boolean;
  __v: number;
};

export type OrgId = {
  _id: string;
  name: string;
  logo?: string;
  abbreviation?: string;
};

export type WalkInNotification = {
  _id: string;
  slug: string;
  status: string;
  notificationType: string;
  isOldPost: boolean;
  bannerImage?: string | null;
  meta: {
    title: string;
    seoDescription?: string;
    tags?: string[];
    badges?: string[];
    canonicalUrl?: string;
  };
  typeData?: {
    postName?: string;
    totalVacancies?: number;
    applicationMode?: string;
    applyStartDate?: string;
    applyLastDate?: string;
    qualification?: string;
    jobLocation?: string;
    salaryMin?: number | null;
    salaryMax?: number | null;
    examName?: string;
  };
  orgId?: OrgId;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};
