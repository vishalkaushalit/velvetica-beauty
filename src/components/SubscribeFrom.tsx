// Make sure to run npm install @formspree/react
// For more help visit https://formspr.ee/react-help
import { useForm, ValidationError } from '@formspree/react';

const SubscribeForm = () => {
    const [state, handleSubmit] = useForm("mdeznnoa");
    if (state.succeeded) {
        return <p>Thanks for joining!</p>;
    }
    return (
        <form onSubmit={handleSubmit} className="mt-2 flex w-full max-w-md overflow-hidden rounded-sm">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
                id="email"
                type="email"
                name="email"
                className="min-w-0 flex-1 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-medium-pink"
                placeholder="Enter your email address"
            />
            <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
            />
            <button type="submit" disabled={state.submitting}>
                Submit
            </button>
        </form>
    );
}

export default SubscribeForm;