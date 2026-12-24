import { pageMetadata } from "../../_lib/site";
import { GuidePage, GuideTable } from "../_components/GuidePage";
import { BRAND, DOCUMENTS, HTML_DECKS, MCP_SERVER } from "../_lib/guides";

export const metadata = pageMetadata(BRAND);

const EXAMPLE = `Colours: navy #0B1D3F for text and dark slides,
blue #2A6AF2 for accents, white backgrounds.
Typefaces: Literata for headlines, Geist for body text.
Rules: sentence case headlines, no gradients,
one accent colour per slide.`;

export default function OnBrandPresentationsPage() {
  return (
    <GuidePage
      guide={BRAND}
      related={[DOCUMENTS, HTML_DECKS, MCP_SERVER]}
      intro="Point your AI agent at your website and the deck takes on its colours and typefaces. No website yet? Describe the brand in a few lines. Either way, every slide follows the same look."
    >
      <h2>Three ways to give it your brand</h2>
      <GuideTable
        head={["You give", "Use it when"]}
        rows={[
          [
            "A website",
            "Your site already looks the way the deck should. “Styled like acme.com” is enough.",
          ],
          [
            "A description",
            "You have brand guidelines but no site, or the site is out of date.",
          ],
          [
            "Both",
            "The site is mostly right. “The site’s colours and type, not its logo.”",
          ],
        ]}
      />

      <h2>What to write in a brand description</h2>
      <p>A few lines are enough. Copy this example and change the details:</p>
      <pre>
        <code>{EXAMPLE}</code>
      </pre>
      <ul>
        <li>
          <strong>Use hex codes.</strong> &ldquo;Navy&rdquo; can be a hundred
          colours. #0B1D3F is one.
        </li>
        <li>
          <strong>Say what each colour is for.</strong> A list of six colours
          without roles leaves the balance to chance.
        </li>
        <li>
          <strong>Name the typefaces,</strong> and which one is for headlines.
        </li>
        <li>
          <strong>Write down what to avoid,</strong> such as gradients or
          headlines in capitals.
        </li>
      </ul>

      <h2>How your images are used</h2>
      <p>
        Flashslides uses only the images you send: photos, product shots or
        cutouts on a transparent background. It never adds stock photos or
        generated pictures. Your agent asks you to confirm that you may use them
        before it uploads anything.
      </p>
      <p>
        An image can be left out, for example when it is too small or has text
        in it. Your agent then tells you which one and why. A deck without
        images is fine too.
      </p>

      <h2>What gets checked</h2>
      <p>
        Every slide is checked for readable contrast and for text that fits
        before you get the deck. The contrast check measures your brand&rsquo;s
        own colours against the background they sit on.
      </p>
    </GuidePage>
  );
}
