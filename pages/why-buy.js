import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";

const reasons = [
  {
    title: "Full-Grain Leather, Every Pair",
    text: "We only use full-grain and premium suede leathers — no bonded or synthetic substitutes. It's the difference between a boot that lasts one season and one that lasts a decade.",
  },
  {
    title: "Hand-Finished Construction",
    text: "Every boot is finished by hand, from the stitching to the sole edge. Small details, checked one pair at a time, not rushed through a line.",
  },
  {
    title: "Free Returns & Exchanges",
    text: "Sizes can be tricky with boots. If yours doesn't fit right, send it back within 30 days for a free exchange or refund — no questions asked.",
  },
  {
    title: "Built to Be Repaired, Not Replaced",
    text: "Our soles are resoleable and our leather is built to be conditioned and restored for years, not thrown out after one winter.",
  },
  {
    title: "Transparent, Honest Pricing",
    text: "No inflated 'was' prices designed to make a sale look bigger than it is. What you see is a fair price for the quality you're getting.",
  },
  {
    title: "Secure Checkout, Every Time",
    text: "Your information stays yours. We don't sell customer data, and every order is processed through a secure checkout flow.",
  },
];

export default function WhyBuyPage() {
  return (
    <>
      <Head>
        <title>Why You Should Buy From Sterlin Shop</title>
        <meta
          name="description"
          content="Why Sterlin Shop is worth buying from — quality, craftsmanship, and honest service."
        />
      </Head>

      <Header />

      <main className="why-buy-page">
        <h1 className="why-buy-title">Why You Should Buy From Sterlin Shop</h1>
        <p className="why-buy-sub">
          A straightforward explanation of what you're actually getting when you buy a pair of Sterlin Shop boots.
        </p>

        <div className="reasons-grid">
          {reasons.map((reason, i) => (
            <div className="reason-card" key={i}>
              <span className="reason-number">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-text">{reason.text}</p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
