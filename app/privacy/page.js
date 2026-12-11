import Header from '../../components/Header';
import { SITE_NAME } from '../../lib/site';

const UPDATED = 'December 11, 2026';

export const metadata = {
  title: 'Privacy policy',
  description: `What ${SITE_NAME} collects when you visit, how it is used, and the choices you have.`,
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="wrap doc">
        <h1>Privacy policy</h1>
        <p>Last updated {UPDATED}.</p>
        <p>
          {SITE_NAME} shows coin melt values from public metal prices and coin specifications. You don't need an account to use it, and we don't ask for your name or email to browse.
        </p>

        <h2>What we collect</h2>
        <p>
          <strong>Analytics.</strong> We use Google Analytics to see which pages are visited, how people arrive (search,
          links, other sites) and roughly where visitors are at the city or region level. Google Analytics sets cookies
          and collects data such as your browser type, device, pages viewed and an approximate location derived from your
          IP address. We use this only to understand how the site is used, and we don't combine it with anything that
          identifies you.
        </p>
        <p>
          <strong>Server logs.</strong> The site is hosted on Vercel, which keeps standard request logs (IP address,
          browser and the page requested) for security and troubleshooting.
        </p>
        <p>
          <strong>Contact form.</strong> If you send us a message, the name, email and message you enter are delivered to
          us by email through Web3Forms. We use them only to reply and don't add you to any mailing list.
        </p>
        <p>
          <strong>Other services your browser contacts.</strong> Fonts load from Google Fonts, and live metal prices load
          from gold-api.com directly in your browser. Those services receive your IP address as part of the request, as
          any website you load does.
        </p>

        <h2>Advertising</h2>
        <p>
          {SITE_NAME} may show ads to cover its costs. Ads may be served by Google and other third-party ad partners,
          which use cookies and similar technologies to show ads based on your visits to this and other websites.
          Google's use of advertising cookies lets it and its partners serve ads based on those visits. You can turn off
          personalized advertising in{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google's Ads Settings</a> or opt out of
          many third-party vendors at{' '}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener">aboutads.info</a>. You can read how
          Google uses data from sites that use its services at{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">
            policies.google.com/technologies/partner-sites
          </a>.
        </p>

        <h2>Your choices</h2>
        <p>
          You can block or delete cookies in your browser settings, and the site still works without them. You can also
          install the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics opt-out add-on</a>.
          Depending on where you live, you may have the right to ask what data we hold about you or to have it deleted;
          since we don't keep personal profiles, most requests come down to analytics data held by Google, but you can
          contact us and we'll help.
        </p>

        <h2>Children</h2>
        <p>{SITE_NAME} is not directed at children under 13, and we don't knowingly collect their information.</p>

        <h2>Changes</h2>
        <p>
          If this policy changes, the new version will be posted here with a new date. Questions can go through the{' '}
          <a href="/about/#contact">contact form</a>.
        </p>
      </main>
    </>
  );
}
