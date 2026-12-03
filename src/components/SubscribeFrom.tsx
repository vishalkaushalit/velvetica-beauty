import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

const SubscribeForm = () => {
  const [state, handleSubmit] = useForm("mdeznnoa");
  // Controlled input so we can clear it after a successful subscribe.
  const [email, setEmail] = useState("");
  const [wasSucceeded, setWasSucceeded] = useState(false);

  // When a subscribe succeeds, empty the field once (React's "adjust state while rendering" pattern).
  if (state.succeeded !== wasSucceeded) {
    setWasSucceeded(state.succeeded);
    if (state.succeeded) setEmail("");
  }

  return (
    <div className="mt-2 w-full max-w-md">
      {/* The form always stays on screen; messages appear underneath it. */}
      <form onSubmit={handleSubmit} className="flex w-full overflow-hidden rounded-sm">
        {/* Hidden label: screen readers read it, sighted users see the placeholder */}
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          disabled={state.submitting}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          className="min-w-0 flex-1 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-medium-pink"
        />
        <button
          type="submit"
          disabled={state.submitting}
          className="shrink-0 bg-dark-pink px-4 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-medium-pink hover:cursor-pointer disabled:opacity-70 sm:px-6"
        >
          {state.submitting ? "Subscribing…" : "Subscribe"}
        </button>
      </form>

      {state.succeeded && (
        <p className="mt-2 text-sm text-light-pink" role="status">
          Thank you for subscribing!
        </p>
      )}
      <ValidationError
        prefix="Email"
        field="email"
        errors={state.errors}
        className="mt-2 block text-sm text-light-pink"
      />
    </div>
  );
};

export default SubscribeForm;
