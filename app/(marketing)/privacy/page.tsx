import Link from "next/link";
import { pageMetadata } from "../../_lib/site";
import { GuideTable } from "../_components/GuidePage";
import {
  CompanyDetails,
  ContactLink,
  LegalPage,
} from "../_components/LegalPage";
import { COMPANY, PRIVACY, TERMS } from "../_lib/legal";

export const metadata = pageMetadata(PRIVACY);

export default function PrivacyPage() {
  return (
    <LegalPage
      doc={PRIVACY}
      intro="What personal data we use, why we use it, who else handles it, and what you can ask us to do with it."
    >
      <h2>Who we are</h2>
      <p>
        {COMPANY.name} (&ldquo;Flashslides&rdquo;, &ldquo;we&rdquo;) runs this
        website and the Flashslides deck service, and is the controller of the
        personal data described here. For anything about your data, contact us
        at:
      </p>
      <CompanyDetails />
      <p>
        The deck service has not launched yet. The parts of this policy about
        orders, documents and payments apply from the day you can place an
        order.
      </p>

      <h2>What we use and why</h2>
      <GuideTable
        head={["Data", "Why, and our legal basis"]}
        rows={[
          [
            "Waitlist: your email address",
            "To tell you when Flashslides is available. Based on your consent, which you can withdraw at any time.",
          ],
          [
            "Website requests: IP address, browser type, page and time",
            "To deliver the website and keep it secure. Based on our legitimate interest in running a safe, working site.",
          ],
          [
            "Orders: your document, images, brand instructions and the finished deck",
            "To build, check, deliver and edit the deck you ordered. Needed to perform our contract with you.",
          ],
          [
            "Payments: payment status, amount and billing details",
            "To take payment and release holds, under our contract with you, and to keep the accounting records the law requires. Stripe collects your card details; we don't receive your full card number.",
          ],
          [
            "Messages you send us",
            "To answer you. Based on our legitimate interest in replying, or on our contract if it's about an order.",
          ],
        ]}
      />
      <p>
        You don&rsquo;t have to give us any of this, but we can&rsquo;t add you
        to the waitlist without an email address or build a deck without a
        document and payment. We don&rsquo;t sell personal data, and we
        don&rsquo;t make decisions about you by automated means that have legal
        or similarly significant effects.
      </p>

      <h2>Your documents</h2>
      <p>
        Flashslides receives only what your agent sends: the source document,
        any images and your brand instructions. It has no access to the rest of
        your files. We use this content to build your deck, and never to train
        AI models. The <Link href="/security">security page</Link> explains the
        process step by step.
      </p>
      <p>
        If your document contains personal data about other people, you decide
        why it is used and we process it on your behalf. Leave out anything the
        deck doesn&rsquo;t need, and make sure you&rsquo;re allowed to share the
        rest. If you need a data processing agreement, write to <ContactLink />.
      </p>
      <p>
        Your AI agent, such as Claude Code, Codex or Cursor, is a separate
        product. Its provider&rsquo;s privacy policy covers what the agent does
        with your files.
      </p>

      <h2>Who else handles data</h2>
      <p>These providers process data so that we can run the service:</p>
      <ul>
        <li>
          <strong>Anthropic</strong> provides the AI models that write and
          design your deck, and processes your document and instructions.
        </li>
        <li>
          <strong>Modal</strong> provides the servers that build decks, and
          processes your order content.
        </li>
        <li>
          <strong>Stripe</strong> handles checkout and payments. It also uses
          some payment data for its own purposes, such as fraud prevention,
          under its <a href="https://stripe.com/privacy">privacy policy</a>.
        </li>
      </ul>
      <p>
        We also use hosting and email providers to run this website and send
        messages. We share data with authorities or advisers only when the law
        requires it or when we need to establish or defend legal claims.
      </p>

      <h2>Transfers outside the EEA</h2>
      <p>
        Some of these providers are based in the United States, so data may be
        processed outside the European Economic Area. When that happens, we rely
        on a transfer mechanism the GDPR allows: a European Commission adequacy
        decision or its standard contractual clauses. Write to us for details of
        the one that applies.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>
          <strong>Waitlist email:</strong> until you ask us to remove it, or
          until the waitlist has served its purpose.
        </li>
        <li>
          <strong>Order content and decks:</strong> for as long as we need them
          to deliver your deck, make edits you order and resolve problems with
          the order. You can ask us to delete them sooner.
        </li>
        <li>
          <strong>Payment and invoice records:</strong> for the period
          Croatian accounting and tax law requires.
        </li>
        <li>
          <strong>Website logs and messages:</strong> only as long as needed for
          security or to deal with your request.
        </li>
      </ul>

      <h2>Cookies</h2>
      <p>
        This website sets no cookies and has no analytics or advertising
        trackers. Stripe&rsquo;s checkout page uses its own cookies to process
        payments and prevent fraud. The HTML decks we deliver contain no
        trackers, but they load fonts and display code from public content
        delivery networks, which receive the IP address of whoever opens the
        deck.
      </p>

      <h2>Your rights</h2>
      <p>Under the GDPR you can ask us to:</p>
      <ul>
        <li>give you a copy of your personal data;</li>
        <li>correct it or delete it;</li>
        <li>restrict how we use it;</li>
        <li>send it to you or another provider in a portable format.</li>
      </ul>
      <p>
        You can also object to any use based on our legitimate interests, and
        withdraw consent at any time without affecting what we did before. Write
        to <ContactLink />. We reply within one month, and it&rsquo;s free. In
        complex cases the law lets us extend this by two months, and we&rsquo;ll
        tell you if so.
      </p>
      <p>
        If you think we&rsquo;ve handled your data wrongly, you can complain to
        the Croatian Personal Data Protection Agency (
        <a href="https://azop.hr">AZOP</a>) or to the authority where you live
        or work.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We&rsquo;ll update this page when our practices change and revise the
        date at the top. If a change significantly affects data we already hold
        about you, we&rsquo;ll tell you by email where we can. The{" "}
        <Link href={TERMS.path}>Terms of Service</Link> cover the use of
        Flashslides itself.
      </p>
    </LegalPage>
  );
}
