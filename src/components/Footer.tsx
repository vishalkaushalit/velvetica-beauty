import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import visa from "../assets/images/paymentMethods/visa.webp";
import mastercard from "../assets/images/paymentMethods/mastercard.webp";
import rupay from "../assets/images/paymentMethods/rupay.webp";
import upi from "../assets/images/paymentMethods/upi.webp";
import logo from "../assets/images/white-logo.png";
import { FaFacebookF, FaInstagram, FaPinterest, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  // Newsletter form: "email" holds what is typed, "subscribed" switches to a thank-you message.
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [subscriptionError, setSubscriptionError] = useState("");

  const handleSubscribe = async (event: FormEvent) => {
    event.preventDefault(); // stop the page from reloading
    if (submitting) return;

    setSubmitting(true);
    setSubscriptionError("");

    try {
      const endpoint = import.meta.env.NEWSLETTER_URL;
      if (!endpoint) throw new Error("Newsletter service is not configured");

      const response = await fetch(endpoint, {
        method: "POST",
        // Formspree replies with JSON (not a redirect page) when we ask for it.
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!response.ok) throw new Error("Newsletter subscription failed");

      setSubscribed(true);
      setEmail("");
    } catch {
      setSubscriptionError("Unable to subscribe right now. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const paymentMethods = [
    { id: 1, name: "Visa", image: visa },
    { id: 2, name: "Mastercard", image: mastercard },
    { id: 3, name: "RuPay", image: rupay },
    { id: 4, name: "UPI", image: upi },
  ];

  return (
    <footer className="footer bg-purple text-white pt-10 pb-5">
      <div className="container mx-auto px-4">
        {/* Phone: 2 columns -> brand (full width), Quick Links | Customer Care, Newsletter (full width).
            Tablet (md): 3 columns -> brand | Quick Links | Customer Care, then Newsletter full width below.
            Desktop (lg): all 4 side by side; the brand and newsletter columns get a bit more room. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 mb-8 md:grid-cols-3 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div className="ftrBox col-span-2 md:col-span-1 flex flex-col items-center text-center md:items-start md:text-left gap-4">
            <img
              src={logo}
              alt="Velvetique Beauty"
              width={150}
              height={50}
            />
            <p className="text-sm sm:text-base">Thoughtful beauty for <br className="hidden lg:block" /> every skin, every day.</p>
            <div className="social-links flex items-center gap-5">
              <Link to="#" aria-label="Facebook" className="hover:text-gray-300">
                <FaFacebookF className="text-lg" />
              </Link>
              <Link to="#" aria-label="Instagram" className="hover:text-gray-300">
                <FaInstagram className="text-lg" />
              </Link>
              <Link to="#" aria-label="YouTube" className="hover:text-gray-300">
                <FaYoutube className="text-lg" />
              </Link>
              <Link to="#" aria-label="Pinterest" className="hover:text-gray-300">
                <FaPinterest className="text-lg" />
              </Link>
            </div>
          </div>
          <div className="ftrBox flex flex-col items-start gap-2">
            <h3 className="ftr-title font-semibold uppercase text-sm sm:text-base">Quick Links</h3>
            <div className="ftr-links flex flex-col gap-2 text-sm sm:text-base">
              <Link to="#" className="hover:text-gray-300">
                Home
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Shop
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Collections
              </Link>
              <Link to="#" className="hover:text-gray-300">
                About Us
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Blog
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="ftrBox flex flex-col items-start gap-2">
            <h3 className="ftr-title font-semibold uppercase text-sm sm:text-base">Customer Care</h3>
            <div className="ftr-links flex flex-col gap-2 text-sm sm:text-base">
              <Link to="#" className="hover:text-gray-300">
                Track Your Order
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Shipping Policy
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Returns & Refunds
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Terms & Conditions
              </Link>
              <Link to="#" className="hover:text-gray-300">
                Privacy Policy
              </Link>
              <Link to="#" className="hover:text-gray-300">
                FAQs
              </Link>
            </div>
          </div>
          <div className="ftrBox col-span-2 md:col-span-3 lg:col-span-1 flex flex-col items-start gap-2">
            <h3 className="ftr-title font-semibold uppercase text-sm sm:text-base">Newsletter</h3>
            <p className="text-sm sm:text-base">Subscribe to get special offers,<br className="hidden lg:block" /> beauty tips and more.</p>

            {subscribed ? (
              <p className="mt-2 text-sm text-light-pink" role="status">
                Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-2 flex w-full max-w-md overflow-hidden rounded-sm">
                {/* Hidden label: screen readers read it, sighted users see the placeholder */}
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  disabled={submitting}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-medium-pink"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="shrink-0 bg-dark-pink px-4 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-medium-pink hover:cursor-pointer sm:px-6"
                >
                  {submitting ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
            )}
            {subscriptionError && (
              <p className="mt-2 text-sm text-light-pink" role="alert">
                {subscriptionError}
              </p>
            )}
          </div>
        </div>
        {/* Bottom bar: stacked and centred on phones, one row from md up */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/15 pt-5 text-center">
          <p className="text-xs sm:text-sm">&copy; {new Date().getFullYear()} Velvetique Beauty. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {paymentMethods.map(({ id, name, image }) => (
              <img key={id} src={image} alt={name} className="h-6" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
