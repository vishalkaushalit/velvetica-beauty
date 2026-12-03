import leaf from "../assets/images/leaf.webp";
import vessel from "../assets/images/vessel.webp";
import rabbit from "../assets/images/rabbit.webp";
import globe from "../assets/images/globe.webp";

const BeautyBenefits = () => {
  const benefits = [
    {
      title: "Clean Ingredients",
      description: "Safe & toxin-free",
      image: leaf,
    },
    {
      title: "Clinically Proven",
      description: "Dermatologically tested",
      image: vessel,
    },
    {
      title: "Cruelty Free",
      description: "We never test on animals",
      image: rabbit,
    },
    {
      title: "Sustainable Beauty",
      description: "Good for you & the planet",
      image: globe,
    }
  ];
  return (
    <>
      <div className="benefitBox grid grid-cols-2 sm:grid-cols-4 gap-y-3 sm:gap-4 p-4 xl:p-6 mx-4 xl:container xl:mx-auto shadow-lg rounded-lg bg-off-white my-10 sm:-mt-9 lg:-mt-12 relative z-20">
        {benefits.map(({ title, description, image }) => (
          <div key={title} className="benefit flex items-center sm:gap-3">
            <img src={image} className="w-10 h-10 lg:w-16 lg:h-16" alt={title} />
            <div className="flex flex-col gap-1 lg:gap-2">
              <strong className="text-[10px] lg:text-[12px] xl:text-base leading-3">{title}</strong>
              <small className="text-[9px] lg:text-[10px] xl:text-[14px] leading-[1.3]">{description}</small>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BeautyBenefits;