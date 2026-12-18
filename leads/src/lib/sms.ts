/**
 * An sms: link that opens the phone's own Messages app with the text filled in.
 * iOS (and macOS Messages) read the body after "&", Android after "?".
 */
export function smsHref(e164: string, body: string, userAgent: string): string {
  const apple = /iPhone|iPad|iPod|Macintosh/i.test(userAgent);
  return `sms:${e164}${apple ? "&" : "?"}body=${encodeURIComponent(body)}`;
}
