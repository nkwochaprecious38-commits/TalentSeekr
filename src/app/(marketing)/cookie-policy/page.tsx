import type { Metadata } from "next";
import Legal from "../Legal";
export const metadata: Metadata = { title: "Cookie Policy" };
export default function Page() { return <Legal title="Cookie Policy" sections={[["What are cookies","Small files stored on your device that help sites remember you."],["Cookies we use","Strictly necessary cookies keep you signed in (Supabase session). We do not currently set advertising cookies."],["Managing cookies","You can clear or block cookies in your browser; signing in requires the essential session cookie."]]} />; }
