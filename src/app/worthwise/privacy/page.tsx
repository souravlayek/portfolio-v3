import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Worthwise Privacy Policy | Sourav Layek",
  description:
    "How the Worthwise personal finance app handles your data: stored on your device, no account, no ads, no analytics, optional self-hosted sync.",
  alternates: { canonical: "https://souravlayek.com/worthwise/privacy" },
};

const EMAIL = "contact@souravlayek.com";
const SERVER_REPO = "https://github.com/souravlayek/worthwise-server";

const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

export default function WorthwisePrivacyPage() {
  return (
    <main className="mt-24 mb-16 px-4 sm:px-6">
      <article className="prose prose-neutral dark:prose-invert mx-auto max-w-3xl prose-headings:scroll-mt-24 prose-table:text-sm prose-a:break-words">
        <h1>Worthwise Privacy Policy</h1>
        <p>
          <strong>Effective date:</strong> 21 December 2026
          <br />
          <strong>Developer:</strong> Sourav Layek
          <br />
          <strong>Contact:</strong> <Mail />
        </p>
        <p>
          Worthwise is a personal finance app for India. This policy explains,
          in plain words, what happens to your information when you use the
          Worthwise app on iPhone or Android. The short version: your money
          data stays on your phone, and we never see it.
        </p>

        <h2 id="summary">1. Summary</h2>
        <ul>
          <li>
            <strong>Your data stays on your phone.</strong> Everything you enter
            is stored on your device. We (the developer) never receive it.
          </li>
          <li>
            <strong>No account, no sign-up.</strong> We don&apos;t ask for your
            name, email, phone number or a login.
          </li>
          <li>
            <strong>No ads, no analytics, no tracking.</strong> We don&apos;t
            use advertising, analytics or crash-reporting services, and we
            never sell or share your data.
          </li>
          <li>
            <strong>Sync is optional and off by default.</strong> If you turn it
            on, your data goes only to a server address <em>you</em> enter. We
            don&apos;t run a sync server and don&apos;t receive that data.
          </li>
          <li>
            <strong>You&apos;re in control.</strong> You can export your data at
            any time and erase all of it from Settings.
          </li>
        </ul>

        <h2 id="data">2. What data the app handles</h2>
        <p>Worthwise handles only what you type or say into it:</p>
        <ul>
          <li>
            <strong>Financial records:</strong> accounts (bank, credit card,
            loan, cash, investments), balances, income, expenses and transfers,
            budgets, savings goals and trips, EMIs, subscriptions, categories
            and any notes you add.
          </li>
          <li>
            <strong>App settings:</strong> your preferences, such as whether
            net worth is hidden.
          </li>
          <li>
            <strong>Sync settings (only if you turn sync on):</strong> the
            server address and access code you enter, and a random device ID
            the app creates. This ID is not linked to your identity. It only
            tells your devices apart.
          </li>
        </ul>
        <p>
          Worthwise does <strong>not</strong> ask for or read your name, email,
          phone number, contacts, SMS, location, photos or files.
        </p>

        <h2 id="storage">3. Where it&apos;s stored</h2>
        <p>
          All of the above is stored <strong>on your device</strong>, inside
          the app&apos;s private storage:
        </p>
        <ul>
          <li>Financial records are kept in a local database on your phone.</li>
          <li>Settings are kept in the app&apos;s local storage.</li>
          <li>
            Sync settings (server address, access code, device ID) are kept in
            your phone&apos;s encrypted secure storage.
          </li>
        </ul>
        <p>
          Nothing is sent to us. Device backups work differently on each
          platform:
        </p>
        <ul>
          <li>
            <strong>iPhone:</strong> if you back up your iPhone with iCloud or
            a computer, Apple may include Worthwise&apos;s data in that backup,
            like it does for other apps. You control this in your iPhone&apos;s
            iCloud Backup settings, and we can&apos;t access those backups.
          </li>
          <li>
            <strong>Android:</strong> Worthwise does not use Android&apos;s
            cloud backup, so your data is not copied to Google Drive.
          </li>
        </ul>

        <h2 id="sync">4. Optional sync</h2>
        <p>
          Sync lets you use Worthwise on more than one device. It is{" "}
          <strong>off by default</strong>, and there is{" "}
          <strong>no built-in server</strong>.
        </p>
        <ul>
          <li>
            To turn it on, you go to Settings and enter a server address and an
            access code yourself.
          </li>
          <li>
            Only then does the app send your financial data over the internet,
            using encrypted HTTPS connections, to <strong>that server</strong>,
            so your devices can stay in step.
          </li>
          <li>
            The server is one you run yourself, or one run by someone you
            trust, using the open-source Worthwise server software:{" "}
            <a href={SERVER_REPO} target="_blank" rel="noopener noreferrer">
              github.com/souravlayek/worthwise-server
            </a>
            .
          </li>
          <li>
            <strong>
              We do not operate any sync server and do not receive your synced
              data.
            </strong>{" "}
            Whoever runs the server you connect to controls the data stored on
            it. Their own practices apply, so only connect to a server you
            trust.
          </li>
          <li>
            <strong>AI assistant (optional):</strong> the sync server can also
            let you connect an AI assistant through the Model Context Protocol
            (MCP), so the assistant can read and add your transactions. This
            only happens if you set it up on your server. Once it&apos;s
            connected, the data the assistant reads is handled by that
            assistant&apos;s provider under their privacy policy.
          </li>
        </ul>
        <p>You can turn sync off at any time in Settings.</p>

        <h2 id="permissions">5. Permissions and why</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Permission</th>
                <th>Why Worthwise uses it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Internet</strong>
                </td>
                <td>
                  Only for optional sync with a server you choose. Without
                  sync, the app works fully offline.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Microphone</strong>
                </td>
                <td>
                  Only for voice quick add, and only after you tap the mic
                  button.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Speech recognition</strong> (iPhone)
                </td>
                <td>
                  Only for voice quick add, to turn what you say into text.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Notifications</strong>
                </td>
                <td>
                  To show reminders for renewals, EMIs and budgets. Reminders
                  are scheduled on your phone; there is no push server.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          You can deny or remove these permissions at any time in your
          phone&apos;s settings. The rest of the app keeps working.
        </p>
        <p>
          <strong>Home screen widgets:</strong> widgets show totals such as net
          worth, this month&apos;s spending and upcoming bills, read from the
          app&apos;s storage on your phone. If you hide net worth in the app,
          the widget hides balances too. Remember that{" "}
          <strong>
            anyone who can see your home screen can see what a widget shows
          </strong>
          , so remove the widget or hide net worth if that&apos;s a concern.
        </p>

        <h2 id="voice-ai">6. Voice and on-device AI</h2>
        <p>
          <strong>Voice input (optional).</strong> Quick add lets you speak a
          transaction, like &ldquo;Coffee 180 from HDFC&rdquo;. Your speech is
          turned into text by your phone&apos;s own speech recognition service
          (Apple&apos;s on iPhone, and usually Google&apos;s on Android). That
          service may send the audio to its provider for processing, under that
          provider&apos;s privacy policy.
          Worthwise itself does not record, store or send any audio.
        </p>
        <p>
          <strong>On-device AI (optional, where supported).</strong> To
          understand quick add sentences, Worthwise can use your phone&apos;s
          built-in on-device AI model where available (Apple Intelligence on
          iPhone, Gemini Nano on Android). It runs on
          your phone, and the text is not sent to us. If it&apos;s not
          available, the app uses simple rules on your phone instead.
        </p>

        <h2 id="sharing">7. Sharing</h2>
        <p>
          <strong>
            We don&apos;t share your data with anyone, because we never receive
            it.
          </strong>{" "}
          There are no advertisers, analytics companies, data brokers or other
          third parties. We don&apos;t sell data.
        </p>
        <p>
          Your data leaves your phone in only two cases, both of which you
          choose:
        </p>
        <ol>
          <li>
            <strong>Sync:</strong> if you turn it on, data goes to the server
            you entered (see <a href="#sync">section 4</a>).
          </li>
          <li>
            <strong>Export:</strong> you can export your data as a CSV file and
            send it anywhere through your phone&apos;s share menu. Where it goes is
            up to you.
          </li>
        </ol>

        <h2 id="choices">8. Your choices and deleting your data</h2>
        <ul>
          <li>
            <strong>See and correct:</strong> all your data is visible and
            editable inside the app.
          </li>
          <li>
            <strong>Take a copy:</strong> export to CSV at any time.
          </li>
          <li>
            <strong>Erase on your phone:</strong> go to{" "}
            <strong>Settings → Erase all data</strong>. This deletes all your
            financial data and your sync settings from the device. Simple
            preferences, such as dark mode, stay until you uninstall. Uninstalling the app also removes your
            financial data and settings from the device. On iPhone, saved sync
            settings can stay in the system keychain after uninstalling, so use
            Erase all data first if you turned sync on.
          </li>
          <li>
            <strong>Erase on a sync server:</strong> erasing in the app does{" "}
            <strong>not</strong> delete what&apos;s already stored on a sync
            server. If you run the server yourself, delete the data there (for
            example, by deleting its database or data folder). If someone else
            runs it, ask that person to delete your data.
          </li>
        </ul>
        <p>
          <strong>Your rights.</strong> Under India&apos;s Digital Personal Data
          Protection Act, 2023, and similar laws such as the EU GDPR, you have
          rights to access, correct and erase your personal data. Because
          Worthwise keeps your data on your device and we don&apos;t collect
          it, you can use these rights directly in the app as described above.
          We hold no copy of your data that we could give you or delete. If you
          have a question or a complaint about privacy, email us at <Mail /> and
          we&apos;ll reply.
        </p>

        <h2 id="security">9. Security</h2>
        <ul>
          <li>
            Your data stays in the app&apos;s private storage, which other apps
            can&apos;t read.
          </li>
          <li>
            Sync settings (server address, access code, device ID) are kept in
            your phone&apos;s encrypted secure storage.
          </li>
          <li>
            Sync connections use HTTPS, so data is encrypted while it travels.
          </li>
          <li>
            Protect your phone with a screen lock. Anyone who can unlock your
            phone can open the app.
          </li>
        </ul>
        <p>
          No system is perfectly secure, but keeping your data on your device,
          away from our servers, removes most of the risk.
        </p>

        <h2 id="children">10. Children</h2>
        <p>
          Worthwise is a general personal finance app and is not designed for or
          directed at children under 13 (or the minimum age for using digital
          services in your country). We don&apos;t knowingly collect
          information from children. In fact, we don&apos;t collect
          information from anyone.
        </p>

        <h2 id="changes">11. Changes to this policy</h2>
        <p>
          If the app changes in a way that affects your privacy, we&apos;ll
          update this policy and the effective date above. For major changes,
          such as any new data being sent off your device, we&apos;ll also tell
          you in the app before it takes effect.
        </p>

        <h2 id="contact">12. Contact</h2>
        <p>
          Sourav Layek
          <br />
          Email: <Mail />
          <br />
          Web: <Link href="/">souravlayek.com</Link>
        </p>
        <p>
          You can also write to this address for grievances under the Digital
          Personal Data Protection Act, 2023.
        </p>
      </article>
    </main>
  );
}
