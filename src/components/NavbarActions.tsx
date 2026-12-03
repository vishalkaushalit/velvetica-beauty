const NavbarActions = ({ className }: { className: string }) => (
    <div className={`top-right items-center gap-4 ${className}`}>
        <a href="#" aria-label="Search" className="hover:text-dark-pink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1" strokeLinecap="round"
                aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="7" />
                <path d="m16 16 4.5 4.5" />
            </svg>
        </a>
        <a href="#" aria-label="Account" className="hover:text-dark-pink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="7.5" r="4" />
                <path d="M12 13c-4.4 0-7.5 2.3-7.5 5.5V21h15v-2.5c0-3.2-3.1-5.5-7.5-5.5Z" />
            </svg>
        </a>
        <a href="#" aria-label="Shopping bag" className="hover:text-dark-pink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <rect x="3.5" y="8" width="15" height="13" rx="1" />
                <path d="M7.5 8V7a3.5 3.5 0 0 1 7 0v1" />
            </svg>
        </a>
    </div>
);

export default NavbarActions;