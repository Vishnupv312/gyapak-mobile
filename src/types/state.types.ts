// used in state events page

export type StateItem = {
  stateId: string;
  name: string;
  logo: string;
  frontendLogo: string;
};

export type stateEventItem = {
  _id: string;
  name: string;
  date_of_notification?: string;
  event_type: string;
  isNewEvent: string;
};

// used in dedicated state and its organization page

export type OrganizationData = {
  _id: string;
  abbreviation: string;
  logo: string;
  events?: string[];
  description: string;
};

export type StateData = {
  _id: string;
  name: string;
  type: string;
  organizations: OrganizationData[];
  logo: string;
  description: string;
  frontendLogo: string;
  headerText: string;
};

export type StateResponseData = {
  message?: string;
  states: StateData;
  organizations: OrganizationData[];
};
