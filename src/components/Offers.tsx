import { Link } from "react-router-dom";
import offerImg from "../assets/images/offer.webp";

const Offers = () => {
    return (
        <div className="py-10">
            <div className="container mx-auto px-4">
                <div className="md:flex gap-6 w-full">
                    {/* Example offer cards */}
                    <div className="bg-medium-pink text-white p-6 md:p-8 lg:p-12 w-full md:w-[45%] flex flex-col justify-center items-start gap-3">
                        <label className="text-sm font-text font-medium uppercase">Limited time offer</label>
                        <h3 className="font-heading font-medium text-[26px] sm:text-4xl xl:text-[55px] leading-[1.2]">Up to 30% Off on Best Sellers</h3>
                        <p className="font-text text-[14px] md:text-[16px] lg:text-[20px] md:max-w-60">Glow more, spend less. Treat your skin today!</p>
                        <Link to="#" className="inline-block rounded-sm bg-white text-dark-pink px-6 py-3 font-text text-xs font-medium uppercase transition hover:bg-off-white lg:px-8 lg:py-3 lg:text-base">Shop the Sale</Link>
                    </div>
                    {/* flex-1 = take the remaining width. relative + absolute img = the
                        image fills this box, and the pink box decides the height. */}
                    <div className="md:flex-1 md:relative w-full">
                        <img src={offerImg} alt="Offer 2" className="md:absolute md:inset-0 w-full h-full md:object-cover" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Offers;  