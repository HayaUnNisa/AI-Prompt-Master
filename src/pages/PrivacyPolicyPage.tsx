import { Link } from 'react-router-dom'
import LegalPage, { CONTACT_EMAIL } from '../components/legal/LegalPage'

const mail = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-dark underline underline-offset-2">
    {CONTACT_EMAIL}
  </a>
)

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      docTitle="Privacy policy"
      title="Privacy policy"
      intro={
        <p>
          This policy explains what information Aicadmia collects when you use the website, why, and what you can do about it.
          Aicadmia offers free courses, a prompt library, ebooks and the 30-day series. We collect as little as we can.
        </p>
      }
      sections={[
        {
          title: 'Information you give us',
          body: (
            <>
              <p>
                <span className="text-ink">Account:</span> if you create an account, we receive your name, email address and
                sign-in details through our sign-in provider, Clerk.
              </p>
              <p>
                <span className="text-ink">Contact form:</span> when you send us a message, we receive your name, email, subject
                and message through Formspree, which delivers it to our inbox.
              </p>
              <p>
                <span className="text-ink">Newsletter:</span> if you enter your email in the newsletter box, we use it only to
                send you the newsletter.
              </p>
            </>
          ),
        },
        {
          title: 'Information stored in your browser',
          body: (
            <p>
              Your 30-day series progress, course quiz progress, certificate name and completion dates are saved in your own
              browser so the features work. We don’t receive this information. Clearing your browser data removes it.
            </p>
          ),
        },
        {
          title: 'Analytics and advertising',
          body: (
            <>
              <p>
                Only if you agree in the cookie banner, we use Vercel Analytics to count page visits anonymously, and Monetag to show
                a small advertisement that keeps the site free. Monetag and its partners may collect technical information such
                as your IP address, device and browser type to choose and measure ads, under their own privacy policies.
              </p>
              <p>
                See the <Link to="/cookie-policy" className="text-accent-dark underline underline-offset-2">cookie policy</Link>{' '}
                for details and to change your choice.
              </p>
            </>
          ),
        },
        {
          title: 'How we use information',
          body: (
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To run your account and keep you signed in</li>
              <li>To reply to your messages</li>
              <li>To send the newsletter, if you subscribed</li>
              <li>To understand which pages are useful and improve them</li>
              <li>To show ads, if you allowed advertising</li>
            </ul>
          ),
        },
        {
          title: 'What we don’t do',
          body: <p>We don’t sell your personal information, and we don’t send you marketing emails you didn’t sign up for.</p>,
        },
        {
          title: 'Services we rely on',
          body: (
            <p>
              Vercel (hosting and analytics), Clerk (accounts and sign-in), Formspree (contact form) and Monetag (advertising). These
              companies process data on our behalf or under their own policies, and may store it in other countries.
            </p>
          ),
        },
        {
          title: 'How long we keep it',
          body: (
            <p>
              Account information is kept while your account exists. Messages are kept as long as needed to answer them. You can
              ask us to delete your account and related information at any time.
            </p>
          ),
        },
        {
          title: 'Your choices and rights',
          body: (
            <p>
              You can ask to see, correct or delete the personal information we hold about you, and you can withdraw consent for
              analytics or advertising at any time through “Cookie settings” at the bottom of every page. To make a request, email{' '}
              {mail}.
            </p>
          ),
        },
        {
          title: 'Children',
          body: (
            <p>
              Aicadmia isn’t aimed at children under 13, and we don’t knowingly collect their personal information. If you
              believe a child has given us information, contact us and we’ll delete it.
            </p>
          ),
        },
        {
          title: 'Changes to this policy',
          body: <p>If we change this policy, we’ll update it on this page and change the date at the top.</p>,
        },
      ]}
    />
  )
}
