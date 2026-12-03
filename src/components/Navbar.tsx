import { useEffect, useState } from "react";
import { LuChevronDown, LuMenu, LuX } from "react-icons/lu";
import NavbarActions from "./NavbarActions";
import { Link } from "react-router-dom";

import logo from "../assets/images/logo.png";

type NavLinkItem = {
    label: string;
    to: string;
};

type DropdownItem = {
    label: string;
    id: "shop" | "collections";
    children: NavLinkItem[];
};

const links: (NavLinkItem | DropdownItem)[] = [
    { label: "Home", to: "/" },
    {
        label: "Shop",
        id: "shop",
        children: [
            { label: "All Products", to: "#" },
            { label: "Skincare", to: "#" },
            { label: "Makeup", to: "#" },
            { label: "Haircare", to: "#" },
            { label: "Bodycare", to: "#" },
            { label: "Sun Care", to: "#" },
        ],
    },
    {
        label: "Collections",
        id: "collections",
        children: [
            { label: "Best Sellers", to: "#" },
            { label: "New Arrivals", to: "#" },
            { label: "Gift Sets", to: "#" },
        ],
    },
    { label: "About Us", to: "#" },
    { label: "Blog", to: "#" },
    { label: "Contact", to: "#" },
];

const navLinkClass =
    "flex items-center gap-1 border-b-2 border-transparent py-1 text-xs leading-none lg:text-sm font-medium uppercase font-text transition-colors duration-300 ease-in-out hover:border-dark-pink hover:text-dark-pink hover:cursor-pointer focus:outline-none";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] =
        useState<DropdownItem["id"] | null>(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 0);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeMenus = () => {
        setIsOpen(false);
        setOpenDropdown(null);
    };

    return (
        <header
            className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${isScrolled ? "shadow-md" : ""}`}
        >
            <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                    <button
                        type="button"
                        className="rounded p-2 md:hidden"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        aria-controls="main-menu"
                        onClick={() => {
                            setIsOpen((open) => !open);
                            setOpenDropdown(null);
                        }}
                    >
                        {isOpen ? (
                            <LuX size={24} aria-hidden="true" />
                        ) : (
                            <LuMenu size={24} aria-hidden="true" />
                        )}
                    </button>

                    <Link
                        to="/"
                        className="font-heading text-xl font-semibold"
                        onClick={closeMenus}
                    >
                        <img
                            src={logo}
                            alt="Velvetique Beauty"
                            width={150}
                            height={50}
                            className="h-auto w-28 lg:w-[150px]"
                        />
                    </Link>
                </div>

                <NavbarActions className="flex md:hidden" />

                <nav
                    id="main-menu"
                    aria-label="Main navigation"
                    className={`${isOpen ? "block" : "hidden"} max-h-[calc(100dvh-5rem)] w-full overflow-y-auto pt-4 md:block md:max-h-none md:w-auto md:overflow-visible md:pt-0 hover:cursor-pointer`}
                >
                    <ul className="flex flex-col gap-6 md:flex-row md:items-center lg:gap-10">
                        {links.map((item) => {
                            if ("to" in item) {
                                return (
                                    <li key={item.label}>
                                        <Link
                                            to={item.to}
                                            className={navLinkClass}
                                            onClick={closeMenus}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            }

                            const isExpanded = openDropdown === item.id;
                            const dropdownId = `nav-dropdown-${item.id}`;

                            return (
                                <li
                                    key={item.id}
                                    className="relative hover:cursor-pointer"
                                    onKeyDown={(event) => {
                                        if (event.key === "Escape" && isExpanded) {
                                            setOpenDropdown(null);
                                            event.currentTarget
                                                .querySelector("button")
                                                ?.focus();
                                        }
                                    }}
                                    onPointerEnter={(event) => {
                                        if (
                                            event.pointerType === "mouse" &&
                                            window.matchMedia("(min-width: 48rem)").matches
                                        ) {
                                            setOpenDropdown(item.id);
                                        }
                                    }}
                                    onPointerLeave={(event) => {
                                        if (
                                            event.pointerType === "mouse" &&
                                            window.matchMedia("(min-width: 48rem)").matches
                                        ) {
                                            setOpenDropdown((current) => (current === item.id ? null : current));
                                        }
                                    }}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isExpanded}
                                        aria-controls={dropdownId}
                                        className={navLinkClass}
                                        onClick={() => {
                                            setOpenDropdown((current) =>
                                                current === item.id ? null : item.id
                                            );
                                        }}
                                    >
                                        {item.label}
                                        <LuChevronDown
                                            aria-hidden="true"
                                            className={`size-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    <ul
                                        id={dropdownId}
                                        hidden={!isExpanded}
                                        className="mt-2 min-w-44 rounded-md border border-gray-200 bg-white p-1 shadow-md md:absolute md:top-full md:left-0 md:z-30 md:mt-0"
                                    >
                                        {item.children.map(({ label, to }) => (
                                            <li key={to}>
                                                <Link
                                                    to={to}
                                                    className="block rounded px-3 py-2 text-sm font-text transition-colors duration-300 hover:bg-[#F3E9EB] hover:text-dark-pink"
                                                    onClick={closeMenus}
                                                >
                                                    {label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <NavbarActions className="hidden md:flex" />
            </div>
        </header>
    );
};

export default Navbar;