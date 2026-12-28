import Link from "next/link";
import { pageMetadata } from "../../_lib/site";
import {
  CompanyDetails,
  ContactLink,
  LegalPage,
} from "../_components/LegalPage";
import { COMPANY, PRIVACY, TERMS } from "../_lib/legal";

export const metadata = pageMetadata(TERMS);

export default function TermsPage() {
  return (
    <LegalPage
      doc={TERMS}
      intro="The agreement between you and us when you use the Flashslides website or order a deck."
    >
      <h2>Who these terms are with</h2>
      <p>
        Flashslides is run by {COMPANY.name} (&ldquo;Flashslides&rdquo;,
        &ldquo;we&rdquo;):
      </p>
      <CompanyDetails />
      <p>
        By using the website or ordering a deck, you accept these terms. If you
        do so for a company, you confirm that you may accept them on its behalf.
        You must be at least 18 to place an order.
      </p>
      <p>
        The deck service has not launched yet. Joining the waitlist is free,
        commits you to nothing, and doesn&rsquo;t guarantee access or a launch
        date. The parts about orders and payment apply once you can place an
        order.
      </p>

      <h2>What the service does</h2>
      <p>
        Your AI agent sends us a document, any images and your instructions. We
        build a slide deck from them and return it as HTML, PDF and PowerPoint
        files. You need your own agent that can connect to Flashslides. That
        agent is provided by someone else, under their terms.
      </p>
      <p>
        Build times we mention are estimates. We may change, limit or pause the
        service, for example for maintenance or security. We&rsquo;ll still
        complete orders you&rsquo;ve paid for, or refund them.
      </p>

      <h2>Orders and payment</h2>
      <ul>
        <li>
          You pay per deck, and a smaller price per edit. The price is shown at
          checkout before you confirm. There is no subscription.
        </li>
        <li>
          Stripe processes the payment. Your card is held at checkout and
          charged only once the deck is built.
        </li>
        <li>
          If the build fails, the hold is released and you aren&rsquo;t charged.
          Your bank decides how quickly the hold disappears from your account.
        </li>
        <li>
          An edit is a new order. We may decline a change that needs facts your
          document doesn&rsquo;t contain, and we&rsquo;ll tell you which.
        </li>
      </ul>

      <h2>If you&rsquo;re a consumer: cancellation and faults</h2>
      <p>
        If you&rsquo;re a consumer in the EU, you can normally withdraw from an
        online purchase within 14 days without giving a reason. Work on your
        deck starts right after you order, so checkout asks you to agree to
        that and to confirm that you lose the right to withdraw once the deck
        has been fully delivered. To withdraw before then, write to{" "}
        <ContactLink /> with a clear statement and your order details.
      </p>
      <p>
        If a deck is faulty or isn&rsquo;t what you ordered, tell us. You have
        the legal rights to have it put right, to a price reduction or to a
        refund, and nothing in these terms limits them.
      </p>

      <h2>Your content and your decks</h2>
      <p>
        You keep all rights to what you send us. You allow us to copy, process
        and adapt it only as needed to build, deliver and edit your deck and
        resolve problems with it. We don&rsquo;t use it to train AI models. The{" "}
        <Link href={PRIVACY.path}>Privacy Policy</Link> covers personal data.
      </p>
      <p>
        Once you&rsquo;ve paid, the finished deck is yours to use, edit and
        share, including commercially. This doesn&rsquo;t extend to third-party
        material in it, such as fonts and software libraries, which keep their
        own licences. We keep the rights to the Flashslides software, website
        and brand.
      </p>
      <p>
        You confirm that you have the rights to the documents, images, logos
        and brands you ask us to use.
      </p>

      <h2>Check your deck before you use it</h2>
      <p>
        Decks are made with AI. We check every slide automatically, but AI can
        still leave out, misread or misstate something. Check figures, claims
        and quotes against your source before you present or publish. A deck is
        not legal, financial or other professional advice.
      </p>

      <h2>What you may not do</h2>
      <ul>
        <li>
          Use Flashslides for anything unlawful, or to deceive people,
          impersonate someone or infringe others&rsquo; rights.
        </li>
        <li>Send malware, or content you aren&rsquo;t allowed to share.</li>
        <li>
          Attack, overload or bypass the limits, security or payment of the
          service.
        </li>
      </ul>
      <p>
        We may refuse an order or block access if you break these rules. If we
        refuse an order before building the deck, you aren&rsquo;t charged.
      </p>

      <h2>Liability</h2>
      <p>
        Nothing in these terms limits liability that can&rsquo;t be limited by
        law, including for intent, gross negligence, death or personal injury,
        or your rights as a consumer.
      </p>
      <p>
        If you use Flashslides for business, our total liability for an order is
        otherwise limited to the price you paid for it, and we aren&rsquo;t
        liable for lost profit, lost business or indirect loss.
      </p>
      <p>
        We aren&rsquo;t responsible for delays or failures caused by events
        outside our reasonable control, or for your agent and other third-party
        products.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms and will revise the date at the top when we
        do. The version in force when you place an order applies to that order.
      </p>

      <h2>Law, complaints and disputes</h2>
      <p>
        Croatian law governs these terms. If you&rsquo;re a consumer, you also
        keep the protection of the mandatory rules of the country where you
        live, and you can bring a claim in its courts. Otherwise, the competent
        court in Osijek, Croatia, decides disputes.
      </p>
      <p>
        Send complaints to <ContactLink /> or to our postal address above.
        We&rsquo;ll confirm we&rsquo;ve received yours and answer in writing
        within 15 days.
      </p>
      <p>
        If part of these terms turns out to be invalid, the rest still applies.
      </p>
    </LegalPage>
  );
}
