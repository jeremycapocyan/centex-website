export const fitnessGymPath = "/insurance/fitness-gyms/";
export const commercialQuotePath = "/quote/?coverage=commercial#instant-quote";

// Midnight on April 1 in Round Rock (CDT).
const closesAt = Date.parse("2027-04-01T00:00:00-05:00");

export function fitnessCampaignEnded(now = Date.now()) {
  return now >= closesAt;
}
