import LegalPage, { CONTACT_EMAIL } from '../components/legal/LegalPage'
import { openCookieSettings } from '../lib/consent'

const rows = [
  ['Essential', 'Sign-in session (Clerk)', 'Keeps you signed in to your account', 'Always on'],
  ['Essential', 'Series progress', 'Remembers which 30-day series days you read or tried', 'Always on'],
  ['Essential', 'Course progress and certificate', 'Remembers completed quizzes, your certificate name and completion date', 'Always on'],
  ['Essential', 'Your cookie choice', 'Remembers what you chose in this banner', 'Always on'],
  ['Analytics', 'Vercel Analytics', 'Counts page visits anonymously so we know which pages help', 'Only if you agree'],
  ['Advertising', 'Monetag', 'Shows a small corner ad; may use cookies or similar technology to choose and measure ads', 'Only if you agree'],
]

export default function CookiePolicyPage() {
  return (
    <LegalPage
      docTitle="Cookie policy"
      title="Cookie policy"
      intro={
        <p>
          This page explains the cookies and similar browser storage Aicadmia uses, why we use them, and how you can change your
          choice. We keep it short and honest: the site only uses what it needs, plus analytics and ads if you say yes.
        </p>
      }
      sections={[
        {
          title: 'What cookies are',
          body: (
            <p>
              Cookies are small files a website saves in your browser. Sites can also use “local storage”, which works in a similar
              way. In this policy, “cookies” means both.
            </p>
          ),
        },
        {
          title: 'What we use',
          body: (
            <>
              <div className="overflow-x-auto -mx-1">
                <table className="w-full min-w-[520px] text-left text-[14px] border-collapse">
                  <thead>
                    <tr className="border-b border-border-bright text-ink">
                      <th className="py-2.5 pr-4 font-medium">Type</th>
                      <th className="py-2.5 pr-4 font-medium">What</th>
                      <th className="py-2.5 pr-4 font-medium">Why</th>
                      <th className="py-2.5 font-medium">When</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r[1]} className="border-b border-border align-top">
                        <td className="py-3 pr-4 text-ink">{r[0]}</td>
                        <td className="py-3 pr-4">{r[1]}</td>
                        <td className="py-3 pr-4">{r[2]}</td>
                        <td className="py-3 whitespace-nowrap">{r[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Analytics and advertising don’t load at all until you agree. Essential storage stays on, because without it you
                couldn’t sign in or keep your progress.
              </p>
            </>
          ),
        },
        {
          title: 'Third-party cookies',
          body: (
            <p>
              If you allow advertising, Monetag and its partners may set their own cookies to show and measure ads. They control
              those cookies under their own privacy policies. Signing in is handled by Clerk, which sets the cookies needed for
              your session.
            </p>
          ),
        },
        {
          title: 'Changing your choice',
          body: (
            <>
              <p>
                You can change your mind at any time. Changing your choice affects what loads from then on; if you turn advertising
                off, the page reloads so the ad script stops.
              </p>
              <p>
                <button type="button" onClick={openCookieSettings} className="btn-secondary !py-2 !px-4 !text-[13.5px]">
                  Open cookie settings
                </button>
              </p>
              <p>
                You can also delete or block cookies in your browser settings. If you block essential storage, sign-in and progress
                tracking may stop working.
              </p>
            </>
          ),
        },
        {
          title: 'Contact',
          body: (
            <p>
              For any question about cookies or your data, email{' '}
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
