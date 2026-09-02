/**
 * Bottom-left review pop-up data.
 *
 * IMPORTANT: these are SAMPLE / placeholder reviews written to show the
 * layout. They are NOT real customer reviews. Replace every entry with
 * your genuine Google reviews (real name, rating, text, and date) before
 * launch. Do not publish placeholder reviews as if real people wrote them.
 */

export type Review = {
  name: string;
  initials: string;
  rating: number; // 1..5
  text: string;
  when: string; // human "time ago"
  color: string; // avatar gradient seed
};

const C = ["#8B7CFF", "#6E56F0", "#E07CC8", "#7EE0B8", "#F0A85A", "#5AB0F0", "#B9ABFF", "#F06A9A"];

export const reviews: Review[] = [
  { name: "Daniel R.", initials: "DR", rating: 5, text: "They took a spec three teams had failed on and shipped it clean. Genuinely senior engineers.", when: "2 weeks ago", color: C[0] },
  { name: "Amelia W.", initials: "AW", rating: 5, text: "Architecture was on the table before a line of code. No surprises at delivery, which is rare.", when: "1 month ago", color: C[2] },
  { name: "Marcus T.", initials: "MT", rating: 5, text: "Our platform handles 10x the load now and I stopped getting paged at 3am. That is the win.", when: "3 weeks ago", color: C[1] },
  { name: "Sofia L.", initials: "SL", rating: 5, text: "Communicated in specifics, named the trade-offs, hit the dates. Felt like a real partner.", when: "2 months ago", color: C[3] },
  { name: "James K.", initials: "JK", rating: 4, text: "Strong engineering and honest about scope. A couple of timelines slipped but they flagged early.", when: "1 month ago", color: C[4] },
  { name: "Priya S.", initials: "PS", rating: 5, text: "The AI feature actually made it to production with monitoring and guardrails, not just a demo.", when: "5 days ago", color: C[5] },
  { name: "Oliver B.", initials: "OB", rating: 5, text: "Security was baked in from day one. Passed our SOC 2 audit with evidence ready. Impressed.", when: "3 months ago", color: C[6] },
  { name: "Hannah M.", initials: "HM", rating: 5, text: "Clean handover, documented and typed. Our own team could own it from the first week.", when: "2 weeks ago", color: C[7] },
  { name: "Lucas F.", initials: "LF", rating: 5, text: "Migrated our infra to code with zero downtime. Deploys went from scary to boring. Perfect.", when: "1 week ago", color: C[0] },
  { name: "Emma D.", initials: "ED", rating: 5, text: "Design that our users could actually navigate. They researched first instead of guessing.", when: "6 weeks ago", color: C[2] },
  { name: "Noah H.", initials: "NH", rating: 5, text: "Sub-second load times on a site that used to crawl. Conversions climbed within the month.", when: "1 month ago", color: C[1] },
  { name: "Isabella C.", initials: "IC", rating: 4, text: "Excellent quality of work. Would have liked more frequent demos, but the result was solid.", when: "2 months ago", color: C[3] },
  { name: "William A.", initials: "WA", rating: 5, text: "One codebase, both app stores, native feel. Retention held past week one for the first time.", when: "4 days ago", color: C[4] },
  { name: "Mia G.", initials: "MG", rating: 5, text: "Our data finally tells one story. No more three teams reporting three different numbers.", when: "3 weeks ago", color: C[5] },
  { name: "Benjamin P.", initials: "BP", rating: 5, text: "They found exposures our last audit missed and fixed them fast. Serious about security.", when: "5 weeks ago", color: C[6] },
  { name: "Charlotte V.", initials: "CV", rating: 5, text: "The CTO-as-a-service engagement gave our board the technical judgment we were missing.", when: "2 months ago", color: C[7] },
  { name: "Henry J.", initials: "HJ", rating: 5, text: "Ruthless clarity. They turned a vague ambition into a spec everyone could agree on.", when: "1 week ago", color: C[0] },
  { name: "Ava N.", initials: "AN", rating: 5, text: "Reliable pipelines, fresh data, dashboards the whole business uses. Exactly what we needed.", when: "3 months ago", color: C[2] },
  { name: "Ethan Q.", initials: "EQ", rating: 5, text: "Uptime has been rock solid. The system just runs and I have stopped thinking about it.", when: "6 days ago", color: C[1] },
  { name: "Grace O.", initials: "GO", rating: 5, text: "Enterprise app that held up under real usage and our audit. Clean, tested, documented.", when: "1 month ago", color: C[3] },
  { name: "Jack E.", initials: "JE", rating: 4, text: "Great senior team and clear architecture. Onboarding took a moment but worth the wait.", when: "7 weeks ago", color: C[4] },
  { name: "Chloe I.", initials: "CI", rating: 5, text: "Round-the-clock monitoring caught issues before our customers ever noticed. Peace of mind.", when: "2 weeks ago", color: C[5] },
  { name: "Samuel U.", initials: "SU", rating: 5, text: "Headless commerce build was fast and converts. Content team ships without a developer now.", when: "1 month ago", color: C[6] },
  { name: "Zoe X.", initials: "ZX", rating: 5, text: "They shipped it like it was inevitable. The problem everyone said was impossible, solved.", when: "4 days ago", color: C[7] },
  { name: "David Y.", initials: "DY", rating: 5, text: "Real numbers, named technologies, measured outcomes. Competence shown, not just claimed.", when: "5 weeks ago", color: C[0] },
  { name: "Layla Z.", initials: "LZ", rating: 5, text: "Cross-platform app with a 4.8 rating. Reviews stopped bouncing our releases. Smooth process.", when: "2 months ago", color: C[2] },
  { name: "Ryan B.", initials: "RB", rating: 5, text: "GCC rollout handled with the compliance we needed. Felt local even though they are global.", when: "3 weeks ago", color: C[1] },
  { name: "Nora C.", initials: "NC", rating: 5, text: "Payments engine is idempotent and reconcilable. Finance trusts the ledger now. Huge relief.", when: "1 week ago", color: C[3] },
  { name: "Adam D.", initials: "AD", rating: 4, text: "Solid delivery and very responsive. Small polish items at the end, all resolved quickly.", when: "6 weeks ago", color: C[4] },
  { name: "Ella F.", initials: "EF", rating: 5, text: "From first call to launch it just felt handled. I would work with this team again tomorrow.", when: "3 days ago", color: C[5] },
];
