import ReactSlick, { type Settings } from "react-slick";
import { Link } from "react-router-dom";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import category_1 from "../assets/images/category/skincare.webp";
import category_2 from "../assets/images/category/makeup.webp";
import category_3 from "../assets/images/category/haircare.webp";
import category_4 from "../assets/images/category/bodycare.webp";
import category_5 from "../assets/images/category/sun-care.webp";
import category_6 from "../assets/images/category/gift-sets.webp";
const Slider =
    (ReactSlick as unknown as { default?: typeof ReactSlick }).default ?? ReactSlick;

const categories = [
    {
        id: 1,
        title: "Skincare",
        image: category_1,
        url: "#"
    },
    {
        id: 2,
        title: "Makeup",
        image: category_2,
        url: "#"
    },
    {
        id: 3,
        title: "Haircare",
        image: category_3,
        url: "#"
    },
    {
        id: 4,
        title: "Bodycare",
        image: category_4,
        url: "#"
    },
    {
        id: 5,
        title: "Sun Care",
        image: category_5,
        url: "#"
    },
    {
        id: 6,
        title: "Gift Sets",
        image: category_6,
        url: "#"
    },
];

// ---------- Arrow buttons ----------
// react-slick gives each arrow an "onClick" that moves the slider.
type ArrowProps = { onClick?: () => void };

const arrowStyle =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-dark-pink shadow-md transition hover:bg-white hidden lg:block";

const PrevArrow = ({ onClick }: ArrowProps) => (
    <button type="button" aria-label="Previous slide" onClick={onClick} className={`${arrowStyle} -left-12`}>
        <LuChevronLeft size={24} />
    </button>
);

const NextArrow = ({ onClick }: ArrowProps) => (
    <button type="button" aria-label="Next slide" onClick={onClick} className={`${arrowStyle} -right-12`}>
        <LuChevronRight size={24} />
    </button>
);

// ---------- Slider settings ----------
const settings: Settings = {
    slidesToShow: 6, // large screens (1280px and wider): 6 categories
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    arrows: false,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    dotsClass: "slick-dots bottom-4! lg:hidden!",
    // "responsive" changes the settings on smaller screens.
    // "breakpoint: 1280" means "when the screen is 1280px wide or LESS".
    responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 5 } }, // tablet (portrait)
        { breakpoint: 575, settings: { slidesToShow: 3 } },  // phone
    ],
};

const CategorySlider = () => {
    return (
        // "container mx-auto" = max width + centred.
        <section className="container mx-auto">

            <h2 className="section-heading relative text-center mt-10 mb-5 text-2xl font-medium font-heading uppercase">
                Shop by Category
            </h2>
            <Slider {...settings} className="mb-0! category-slider">
                {categories.map(({ id, title, image, url }) => (
                    <div key={id}>
                        <Link
                            to={url}
                            className="block w-full text-center p-2"
                        >
                            <div className="category_img">
                                <img
                                    src={image}
                                    alt={title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="categoryName mt-3 uppercase font-semibold text-sm lg:text-base">{title}</h3>
                        </Link>
                    </div>
                ))}
            </Slider>
        </section>
    );
}

export default CategorySlider;