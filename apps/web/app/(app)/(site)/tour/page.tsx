import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Part } from "@/components/app/Doc";
import { Head } from "@/components/app/ui";
import { shared } from "@/lib/share";

export const metadata: Metadata = {
  title: "Tour",
  description: "OrdealProp in under three minutes: a challenge on Stellar testnet from purchase to payout, and the contracts behind it.",
  ...shared("how-it-works", "OrdealProp. How it works, and what you still trust."),
};

/** The film is public/tour/ordealprop.mp4: a real run on testnet, recorded on this site. */
export default function TourPage() {
  return (
    <>
      <Head title="Watch the tour." slim>
        <p className="lead">A challenge on Stellar testnet from purchase to payout, recorded on this site, and the contracts behind it.</p>
        <video className="film" controls playsInline preload="metadata" poster="/tour/poster.jpg" width={1920} height={1080} aria-label="A tour of OrdealProp">
          <source src="/tour/ordealprop.mp4" type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" src="/tour/ordealprop.vtt" />
        </video>
      </Head>
      <Doc tone="light">
        <Part title="What you see">
          <p>
            The recording is a real run with test money: purchase, orders, both phases and the claim are transactions on testnet. Waiting is cut
            or sped up. The voice is synthetic.
          </p>
        </Part>
        <Part title="Do it yourself">
          <p>
            <Link href="/checkout/sprint">Start Sprint</Link> with a guest key: no wallet and no install. Or read <Link href="/how-it-works">how it works</Link>{" "}
            and check the contracts on the <Link href="/verify">verify page</Link>.
          </p>
        </Part>
      </Doc>
    </>
  );
}
