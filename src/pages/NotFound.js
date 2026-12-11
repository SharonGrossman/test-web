import SiteFrame from '../system-design/SiteFrame';
import { InternalLink } from '../router';

export default function NotFound() {
  return (
    <SiteFrame title="Not found">
      <main className="sd-narrow">
        <p className="sd-kicker">404</p>
        <h1>That page is not on this site.</h1>
        <p className="sd-lede">The portfolio home and the system design interviews are the two places to go.</p>
        <p className="sd-inline-links">
          <InternalLink to="/">Home</InternalLink>
          <InternalLink to="/system-design-interviews">System design interviews</InternalLink>
        </p>
      </main>
    </SiteFrame>
  );
}
