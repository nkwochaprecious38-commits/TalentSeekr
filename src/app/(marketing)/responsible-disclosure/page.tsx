import type { Metadata } from "next";
import Legal from "../Legal";
export const metadata: Metadata = { title: "Responsible Disclosure" };
export default function Page() { return <Legal title="Responsible Disclosure" sections={[["Scope","Our web application, API routes and marketing site."],["How to report","Send a clear description and reproduction steps through the contact form, marked Security. Please do not access data that is not yours."],["Our commitment","We acknowledge reports within three business days and will not pursue good-faith researchers who follow these guidelines."]]} />; }
