export const fitnessGymPath = "/insurance/fitness-gyms/";
export const commercialQuotePath = "/quote/?coverage=commercial#instant-quote";

// Midnight in Round Rock on January 1 (CST) and April 1 (CDT).
const opensAt = Date.parse("2027-01-01T00:00:00-06:00");
const closesAt = Date.parse("2027-04-01T00:00:00-05:00");

export function fitnessCampaignStatus(now = Date.now()) {
  if (now < opensAt) return "upcoming";
  return now < closesAt ? "active" : "ended";
}
