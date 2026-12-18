import "server-only";

/** Reads settings at request time so a redeploy isn't needed to change them. */
export const env = {
  senderName: () => process.env.SENDER_NAME?.trim() ?? "",
  placesKey: () => process.env.GOOGLE_PLACES_API_KEY?.trim() || null,
  twilio: () => {
    const sid = process.env.TWILIO_ACCOUNT_SID?.trim();
    const token = process.env.TWILIO_AUTH_TOKEN?.trim();
    return sid && token ? { sid, token } : null;
  },
};
