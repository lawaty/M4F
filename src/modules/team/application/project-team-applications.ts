import { applicantApplicationView, type TeamApplication } from "../domain/application";
import { can, type Principal } from "../domain/capabilities";

export interface TeamApplicationProjection {
  activeApplication: TeamApplication;
  visibleApplications: TeamApplication[];
}

/**
 * Select the signed-in applicant's workflow record and protect reviewer-only
 * application notes from principals without the review capability.
 */
export function projectTeamApplications(
  principal: Principal,
  applications: TeamApplication[],
  fallbackApplication: TeamApplication,
): TeamApplicationProjection {
  const activeApplication =
    applications.find((item) => item.applicantId === principal.memberId) ??
    fallbackApplication;

  const visibleApplications = can(principal, "application:review")
    ? applications
    : applications
        .filter((item) => item.applicantId === principal.memberId)
        .map(applicantApplicationView);

  return { activeApplication, visibleApplications };
}
