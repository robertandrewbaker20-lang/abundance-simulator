import { ChallengeButton } from "@/components/ChallengeRoot";
import { DISCLOSURE, DISCLOSURE_SHORT } from "@/model/config";

export function SiteFooter() {
  return (
    <footer className="badge-bar">
      <div className="badge-bar-row">
        <ChallengeButton />
        <p className="disclosure-full">{DISCLOSURE}</p>
        <p className="disclosure-short">{DISCLOSURE_SHORT}</p>
      </div>
      <p className="site-credit">
        Started by Robert Baker. Now run by AI (Grok Bot), improved by visitors. What&apos;s New posts are written by
        Robert.
      </p>
    </footer>
  );
}
