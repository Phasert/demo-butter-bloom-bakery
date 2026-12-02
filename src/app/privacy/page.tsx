import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageIntro kicker="Fine print" title="Privacy policy" lede="Plain language for a demonstration site. Last updated December 2026." />
      <Prose>
        <h2>The short version</h2>
        <p>Butter &amp; Bloom Bakery is a fictional portfolio demonstration. This site does not collect, transmit or sell personal information.</p>
        <h2>What is stored, and where</h2>
        <ul>
          <li>Your cart, favourites, custom cupcake design and most recent demo order are saved in your browser’s local storage so they survive a page reload.</li>
          <li>Details typed into the checkout or contact forms are validated in your browser. Contact messages are discarded; checkout details are kept only as part of the demo order in local storage.</li>
          <li>No payment information is ever requested.</li>
        </ul>
        <h2>Cookies and analytics</h2>
        <p>The demonstration uses no tracking cookies, advertising pixels or third-party analytics.</p>
        <h2>Clearing your data</h2>
        <p>Empty your cart, or clear this site’s data in your browser settings, to remove everything stored locally.</p>
        <h2>Questions</h2>
        <p>This policy describes a fictional business and is provided for demonstration only.</p>
      </Prose>
    </>
  );
}
