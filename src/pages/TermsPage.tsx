import { Link } from 'react-router-dom'
import LegalPage, { CONTACT_EMAIL } from '../components/legal/LegalPage'

export default function TermsPage() {
  return (
    <LegalPage
      docTitle="Terms of use"
      title="Terms of use"
      intro={
        <p>
          These terms apply to everyone who uses Aicadmia. By using the site, you agree to them. If you don’t agree, please don’t
          use the site.
        </p>
      }
      sections={[
        {
          title: 'Educational content',
          body: (
            <>
              <p>
                Courses, guides, ebooks, prompts and the 30-day series are for education only. AI tools change quickly, so some
                information may become outdated.
              </p>
              <p>
                The 30-day series describes ways people earn with AI. It isn’t financial, legal or business advice, and we can’t
                promise any result or income. What you earn depends on your effort, skills, market and circumstances. Always check
                the rules of any platform you use.
              </p>
            </>
          ),
        },
        {
          title: 'Using our content',
          body: (
            <>
              <p>
                You may use the prompts in your own work, including commercial projects. You may download the free ebooks for your
                own use.
              </p>
              <p>
                You may not copy, resell or republish the courses, ebooks, series or articles as your own, in whole or in large
                part, without written permission.
              </p>
            </>
          ),
        },
        {
          title: 'Accounts and certificates',
          body: (
            <p>
              You’re responsible for keeping your account secure. Course certificates confirm that a course was completed on this
              site; they aren’t an accredited qualification. Please enter your real name on certificates.
            </p>
          ),
        },
        {
          title: 'Advertising and links',
          body: (
            <p>
              Aicadmia is free and supported by advertising (shown only if you allow it — see the{' '}
              <Link to="/cookie-policy" className="text-accent-dark underline underline-offset-2">cookie policy</Link>). The site
              links to third-party tools and websites. We don’t control them and aren’t responsible for their content, prices or
              practices. Some links may in future be affiliate links; if so, we’ll say so on the page.
            </p>
          ),
        },
        {
          title: 'Acceptable use',
          body: (
            <p>
              Don’t use the site to break the law, harm others, spam, or try to access parts of the site or its systems you’re not
              allowed to.
            </p>
          ),
        },
        {
          title: 'No warranty and limited liability',
          body: (
            <p>
              The site is provided “as is”. We do our best to keep it accurate and available, but we don’t guarantee it will be
              error-free or always online. To the extent the law allows, Aicadmia isn’t liable for losses resulting from your use
              of the site or its content.
            </p>
          ),
        },
        {
          title: 'Changes',
          body: <p>We may update these terms. The date at the top shows the latest version.</p>,
        },
        {
          title: 'Contact',
          body: (
            <p>
              Questions about these terms:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-dark underline underline-offset-2">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  )
}
