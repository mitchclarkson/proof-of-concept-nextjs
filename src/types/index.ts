export type AntiforgeryToken = {
  name: string;
  value: string;
};

export type Document = {
  id: string;
  userDisplayName: string;
  name: string;
  createdOn: string;
};

export type User = {
  emailAddress: string | null;
  displayName: string | null;
  companyName: string | null;
};

export type GetAntiforgeryResponse = {
  token: AntiforgeryToken;
};

export type GetDocumentsResponse = {
  documents: Document[];
};

export type GetUserResponse = {
  user: User;
};

export type GetNoticeOfIntention1Response = {
  cache: { companyName: string };
  data: { court: string | null };
};

export type GetNoticeOfIntention2Response = {
  cache: { companyName: string };
  data: { appointer: string | null };
};

export type GetNoticeOfIntention3Response = {
  cache: { companyName: string };
  data: { administrators: NoticeOfIntentionDocumentDataAdministrator[] };
};

export type NoticeOfIntentionDocumentDataAdministrator = {
  number: string;
  name: string;
  company: string;
  address: string;
};

export type GetNoticeOfIntention4Response = {
  cache: { companyNumber: string; companyName: string; isMoratorium: boolean };
  data: { isMoratorium: boolean | null };
};

export type GetNoticeOfIntention5Response = {
  cache: { companyNumber: string; companyName: string; isArticle12Undertaking: string[] };
  data: { isArticle12Undertaking: boolean | null };
};

export type GetNoticeOfIntention6Response = {
  cache: { companyName: string };
  data: { proceedings: string | null; proceedingsReason: string | null };
};

export type GetNoticeOfIntention7Response = {
  cache: { companyName: string };
  data: { accompaniedBy: string | null };
};

export type GetNoticeOfIntention8Response = {
  cache: { companyName: string; directors: NoticeOfIntentionCacheDataDirector[] };
  data: { directorName: string | null; directorAddress: string | null };
};

export type NoticeOfIntentionCacheDataDirector = {
  name: string;
  address: string;
};

// TODO: QFCs.

export type GetNoticeOfIntention10Response = {
  cache: { companyName: string };
  data: { isRemote: boolean | null };
};

export type PostInsolvencyPractitionerDirectoryResponse = {
  insolvencyPractitioners: InsolvencyPractitioner[];
};

export type InsolvencyPractitioner = {
  number: string;
  name: string;
  company: string;
  address: string;
};

export type PostNoticeOfIntentionCreateResponse = {
  documentId: string;
};
