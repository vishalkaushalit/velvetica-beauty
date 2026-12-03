import freeShipping from "../assets/images/free-shipping.webp";
import easyReturns from "../assets/images/easy-returns.webp";
import securePayment from "../assets/images/secure-payment.webp";
import customerSupport from "../assets/images/customer-support.webp";

const TrustBadges = () => {
  const benefits = [
    {
      title: "Free Shipping",
      description: "On orders over ₹999",
      image: freeShipping,
    },
    {
      title: "Easy Returns",
      description: "15 days return policy",
      image: easyReturns,
    },
    {
      title: "Secure Payment",
      description: "100% secure checkout",
      image: securePayment,
    },
    {
      title: "24/7 Support",
      description: "We're here to help",
      image: customerSupport,
    }
  ];
  return (
    <>
      <div className="trustBadges bg-light-pink">
        <div className="benefitBox grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 py-4 xl:p-6 mx-4 xl:container xl:mx-auto bg-light-pink">
          {benefits.map(({ title, description, image }) => (
            <div key={title} className="benefit flex items-center sm:gap-3">
              <img src={image} className="w-10 h-10 lg:w-16 lg:h-16" alt={title} />
              <div className="flex flex-col gap-1 lg:gap-2">
                <strong className="text-[10px] lg:text-[12px] xl:text-base leading-2 uppercase">{title}</strong>
                <small className="text-[9px] lg:text-[10px] xl:text-[14px]">{description}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TrustBadges;