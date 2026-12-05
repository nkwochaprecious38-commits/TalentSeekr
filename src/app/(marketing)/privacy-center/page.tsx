import type { Metadata } from "next";
import Legal from "../Legal";
export const metadata: Metadata = { title: "Privacy Choices" };
export default function Page() { return <Legal title="Privacy Choices" sections={[["Do not sell or share","TalentSeekr does not sell or share personal information for cross-context behavioural advertising."],["Access and deletion requests","Submit a request via the contact form and we will verify and respond within 30 days."],["Candidate data requests","If you appear in a candidate profile and want it corrected or removed, contact us and we will action it promptly."]]} />; }
