import Link from "next/link";
import Image from "next/image";
import {
  getSubscriptionProduct,
  getMembershipOptions,
  getStoreAccountUrl,
  PRINT_CLUB_HANDLE,
  PRINT_CLUB_GIFT_HANDLE,
} from "@/lib/shopify";
import MembershipPicker from "@/components/MembershipPicker";
import GiftMembership from "@/components/GiftMembership";

// The day of the month the monthly batch of prints goes out.
const SHIPS_BY = "the 1st";

export const metadata = {
  title: "Print Club",
  description:
    "A hand-carved, hand-printed mokuhanga woodblock print in your mailbox every month. $20 a month, shipping included worldwide.",
};

async function loadProduct(handle) {
  try {
    return await getSubscriptionProduct(handle);
  } catch {
    return null;
  }
}

const steps = [
  {
    title: "Join",
    body: `Pick monthly, or pay for a few months up front for a lower price per print. Monthly members are billed on the 1st.`,
  },
  {
    title: "I carve & print",
    body: "Each month I carve a new set of blocks and print the edition by hand, one sheet of washi at a time, with water-based pigments.",
  },
  {
    title: "It arrives",
    body: `Every month's prints go out together on ${SHIPS_BY}, packed flat and posted anywhere in the world. Shipping is always included.`,
  },
];

function faqs(accountUrl) {
  const manage = accountUrl ? (
    <>
      Use the link in your order confirmation email, or sign in to{" "}
      <a href={accountUrl} className="link text-text-primary">
        your account
      </a>{" "}
      with the email you joined with.
    </>
  ) : (
    "Use the link in your order confirmation email."
  );

  return [
    {
      q: "When will I be charged?",
      a: `You pay for your first print when you join. After that, every monthly member is billed on the 1st. Each payment covers one print, and prints go out together on ${SHIPS_BY}: everything paid for before the 1st ships that day. So if you join on the 31st, you'll be charged again the next day. That second payment is for the following month's print, not a double charge.`,
    },
    {
      q: "Can I buy club prints in the shop?",
      a: "No. Each club print is made only for members and is never sold in the shop, so the only way to get one is to be a member that month.",
    },
    {
      q: "Where do you ship?",
      a: "Everywhere. Shipping is included in the price, whether you live down the street or across the world.",
    },
    {
      q: "Can I skip a month, pause, or cancel?",
      a: (
        <>
          Yes, whenever you want. There&apos;s no minimum commitment. To make a
          change, {manage} Changes made before the 1st apply to that month.
        </>
      ),
    },
    {
      q: "Do I need an account on this site?",
      a: (
        <>
          No. Your membership is handled through checkout. To manage it,{" "}
          {manage}
        </>
      ),
    },
    {
      q: "Can I pay for a few months up front?",
      a: "Yes. Choose 3, 6 or 12 months paid up front. You pay once, get one print each month, and it ends on its own, so nothing renews. If you want to keep going afterwards, join monthly any time.",
    },
    {
      q: "Can I give the club as a gift?",
      a: "Yes. Choose a gift length below, add a note, and enter the recipient's address at checkout. Gift memberships end on their own and never renew, so nobody gets an unexpected charge.",
    },
    {
      q: "What if I move?",
      a: (
        <>
          Update your shipping address the same way you&apos;d manage your
          membership, or email{" "}
          <a
            href="mailto:vanteroprints@gmail.com"
            className="link text-text-primary"
          >
            vanteroprints@gmail.com
          </a>{" "}
          before the 1st.
        </>
      ),
    },
  ];
}

export default async function PrintClubPage() {
  const [club, gift] = await Promise.all([
    loadProduct(PRINT_CLUB_HANDLE),
    loadProduct(PRINT_CLUB_GIFT_HANDLE),
  ]);

  const options = getMembershipOptions(club);
  const giftOptions = getMembershipOptions(gift);
  // The gift product doubles as "pay up front" for members buying for themselves.
  const upfrontOptions = giftOptions.filter(
    (o) => !o.sellingPlanId && o.deliveries > 1,
  );
  const images = club?.images?.edges?.map((e) => e.node) || [];
  const accountUrl = getStoreAccountUrl();

  return (
    <div className="pt-[var(--nav-h)]">
      {/* Join */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-12 lg:gap-20 items-start">
          <div className="flex flex-col gap-4 xl:col-span-2 md:sticky md:top-40">
            <div className="aspect-[5/7] relative bg-sheet">
              {images[0] ? (
                <Image
                  src={images[0].url}
                  alt={images[0].altText || "A print club print"}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-display text-7xl text-text-muted opacity-30">
                    版
                  </span>
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.slice(1, 6).map((img, i) => (
                  <div
                    key={i}
                    className="w-16 aspect-square relative overflow-hidden bg-sheet"
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || ""}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-10 xl:col-span-3">
            <div className="flex flex-col gap-5">
              <p className="text-text-muted">The vanteroprints print club</p>
              <h1 className="font-display text-[2.6rem] lg:text-6xl leading-[1.1]">
                A new woodblock print in your mailbox every month
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
                Each month I carve a new print and pull it by hand on washi,
                then mail one to every member. Club prints are made only for
                members and never sold in the shop. $20 a month, shipping
                included wherever you live. Skip, pause or cancel whenever you
                like.
              </p>
            </div>

            {options.length + upfrontOptions.length > 0 ? (
              <MembershipPicker options={[...options, ...upfrontOptions]} />
            ) : (
              <div className="py-6 border-y border-rule flex flex-col gap-3">
                <p className="font-display text-2xl">Opening soon</p>
                <p className="text-text-secondary leading-relaxed">
                  Memberships aren&apos;t open yet. Follow along on social media
                  or{" "}
                  <Link href="/contact" className="link text-text-primary">
                    get in touch
                  </Link>{" "}
                  to hear when they are.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-16 lg:py-20 border-t border-rule">
        <h2 className="font-display text-3xl lg:text-4xl mb-12">
          How it works
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 list-none">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 border-t border-text-primary pt-5"
            >
              <h3 className="font-display text-2xl flex items-baseline gap-3">
                <span className="text-text-muted text-lg tabular-nums">
                  {i + 1}
                </span>
                {step.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Gift */}
      {giftOptions.length > 0 && (
        <section
          id="gift"
          className="max-w-site mx-auto px-6 lg:px-16 py-16 lg:py-20 border-t border-rule"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="flex flex-col gap-4 max-w-md">
              <h2 className="font-display text-3xl lg:text-4xl">
                Give the club as a gift
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                Send someone a print a month for three, six or twelve months.
                You pay once, and it ends on its own.
              </p>
            </div>
            <GiftMembership options={giftOptions} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-16 lg:py-20 border-t border-rule">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
          <h2 className="font-display text-3xl lg:text-4xl">Questions</h2>
          <div className="flex flex-col border-t border-rule">
            {faqs(accountUrl).map((item) => (
              <details key={item.q} className="group border-b border-rule">
                <summary className="flex justify-between items-center gap-6 py-5 cursor-pointer list-none font-display text-xl text-text-primary [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="text-text-muted text-2xl leading-none transition-transform motion-reduce:transition-none group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-text-secondary leading-relaxed pb-6 max-w-prose">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
