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

// TODO: set these to match the billing date in your subscriptions app.
const BILLING_DAY = "1st";
const SHIPS_BY = "the 15th";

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
    body: `Pick monthly, or prepay a few months for a lower price. Every member is billed on the ${BILLING_DAY} of the month.`,
  },
  {
    title: "I carve & print",
    body: "Each month I carve a new set of blocks and print the edition by hand, one sheet of washi at a time, with water-based pigments.",
  },
  {
    title: "It arrives",
    body: `Prints are packed flat and shipped by ${SHIPS_BY}, anywhere in the world. Shipping is always included.`,
  },
];

function faqs(accountUrl) {
  const manage = accountUrl ? (
    <>
      Use the link in your order confirmation email, or sign in to{" "}
      <a href={accountUrl} className="text-accent hover:underline">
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
      a: `Your first payment is taken when you join. After that, every member is billed on the ${BILLING_DAY} of each month, and that month's print ships by ${SHIPS_BY}. If you join after a month's prints have gone out, your first print arrives with the next batch.`,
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
          change, {manage} Changes made before the billing date apply to that
          month.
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
      q: "How does prepaying work?",
      a: "You pay for several months up front at a lower price per print, and receive one print each month as usual. You can cancel before it renews.",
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
            className="text-accent hover:underline"
          >
            vanteroprints@gmail.com
          </a>{" "}
          before the billing date.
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
  const images = club?.images?.edges?.map((e) => e.node) || [];
  const accountUrl = getStoreAccountUrl();

  return (
    <div className="pt-[122px]">
      {/* Hero + join */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-16 lg:gap-24 items-start">
          <div className="flex flex-col gap-3 xl:col-span-2 md:sticky md:top-40">
            <div className="aspect-[5/7] relative rounded-sm overflow-hidden">
              {images[0] ? (
                <Image
                  src={images[0].url}
                  alt={images[0].altText || "A print club print"}
                  fill
                  className="object-cover rounded-sm"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center border dark:border-white/10 border-black/20 rounded-sm">
                  <span className="font-display text-7xl text-text-muted opacity-10">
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
                    className="w-16 aspect-square relative rounded-sm overflow-hidden"
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || ""}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-8 xl:col-span-3 pt-2">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-medium tracking-widest uppercase text-accent">
                Print Club
              </span>
              <h1 className="font-display text-4xl lg:text-6xl font-normal tracking-tight leading-tight">
                A new woodblock print, every month
              </h1>
              <p className="text-base text-text-secondary leading-loose max-w-lg">
                Join the club and I&apos;ll mail you one original mokuhanga
                print each month, carved and printed by hand in my studio. $20 a
                month, shipping included wherever you are. Skip, pause, or
                cancel whenever you like.
              </p>
            </div>

            {options.length > 0 ? (
              <MembershipPicker options={options} />
            ) : (
              <div className="py-6 border-y border-white/5 flex flex-col gap-3">
                <p className="font-display text-xl">Opening soon.</p>
                <p className="text-sm text-text-muted leading-relaxed">
                  Memberships aren&apos;t open yet. Follow along on social media
                  or{" "}
                  <Link href="/contact" className="text-accent hover:underline">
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
      <section className="max-w-site mx-auto px-6 lg:px-16 py-16 border-t border-white/5">
        <span className="text-xs font-medium tracking-widest uppercase text-accent block mb-10">
          How it works
        </span>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-12 list-none">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3">
              <span className="font-display text-3xl text-text-muted">
                0{i + 1}
              </span>
              <h2 className="font-display text-2xl">{step.title}</h2>
              <p className="text-sm text-text-secondary leading-loose">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Gift */}
      {giftOptions.length > 0 && (
        <section
          id="gift"
          className="max-w-site mx-auto px-6 lg:px-16 py-16 border-t border-white/5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="flex flex-col gap-4 max-w-md">
              <span className="text-xs font-medium tracking-widest uppercase text-accent">
                Give the club
              </span>
              <h2 className="font-display text-4xl font-normal tracking-tight">
                A gift that keeps arriving
              </h2>
              <p className="text-base text-text-secondary leading-loose">
                Send someone a print a month for three, six or twelve months.
                They get something handmade in the mail, and you only pay once.
              </p>
            </div>
            <GiftMembership options={giftOptions} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="max-w-site mx-auto px-6 lg:px-16 py-16 border-t border-white/5">
        <span className="text-xs font-medium tracking-widest uppercase text-accent block mb-10">
          Questions
        </span>
        <div className="max-w-2xl flex flex-col">
          {faqs(accountUrl).map((item) => (
            <details
              key={item.q}
              className="group border-b dark:border-white/10 border-black/20 py-5"
            >
              <summary className="flex justify-between items-center gap-6 cursor-pointer list-none font-display text-lg text-text-primary">
                {item.q}
                <span className="text-text-muted text-xl transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="text-sm text-text-secondary leading-loose pt-4">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
