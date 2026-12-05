"use client";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState, useEffect, useRef, useId } from "react";
import { AiFillCalculator } from "react-icons/ai";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
    const menuId = useId();
    const router = useRouter();
    const isHomePage = router.pathname === '/';
    // The header is site-wide chrome, not a page's content — it should only own
    // the page's <h1> on the homepage. Every other page renders its own h1 for
    // its actual topic (see individual page files), so this must be a <p> there
    // to avoid two h1s telling Google two different things about the same page.
    const BrandHeading = isHomePage ? 'h1' : 'p';

    const handleToggle = () => setMenuOpen(prev => !prev);

    useEffect(() => {
        if (!menuOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node) &&
                !toggleButtonRef.current?.contains(event.target as Node)
            ) {
                setMenuOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                toggleButtonRef.current?.focus();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    return (
        <header className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 shadow-lg sticky top-0 z-50 transition-colors">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-col items-center justify-center sm:justify-between gap-2 py-3 px-4">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Link
                        href="/"
                        aria-label="EMI Calculator India — go to homepage"
                        className="flex items-center gap-3 rounded-lg"
                    >
                        <div className="w-[45px] h-[45px] flex items-center justify-center flex-shrink-0">
                            <AiFillCalculator size={44} className="text-sky-600 opacity-90" aria-hidden="true" />
                        </div>
                        <div>
                            <BrandHeading className="text-lg sm:text-2xl font-light leading-tight">
                                EMI Calculator for Loans in India
                            </BrandHeading>
                            <p className="text-xs opacity-90">
                                Calculate EMIs, interest rates, and total costs easily
                            </p>
                        </div>
                    </Link>
                    <div className="relative flex-shrink-0 ml-auto flex items-center gap-1 sm:hidden">
                        <ThemeToggle />
                        <button
                            ref={toggleButtonRef}
                            onClick={handleToggle}
                            aria-expanded={menuOpen}
                            aria-controls={menuId}
                            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                            className="flex items-center justify-center
                             text-white p-2 sm:p-3 rounded-md ml-auto sm:ml-4
                               focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500
                              transition-all duration-300 md:hidden cursor-pointer">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-500/20 dark:to-pink-500/20 flex items-center justify-center">
                                <svg className="w-6 h-6 text-rose-600 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                            </div>
                        </button>
                        {menuOpen && (
                            <div
                                id={menuId}
                                ref={menuRef}
                                role="menu"
                                className="absolute right-0 top-full mt-3 w-56 bg-white dark:bg-gray-800 text-blue-700 dark:text-sky-300 rounded-md shadow-lg border border-gray-200 dark:border-white/10 z-50 animate-fade-in-up">
                                <div className="py-1" >
                                    <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Calculators</h3>
                                    <Link
                                        href="/"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        EMI Calculator
                                    </Link>
                                    <Link
                                        href="/comparison"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        Loan Comparison
                                    </Link>
                                    <Link
                                        href="/pre-payment"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        Prepayment Calculator
                                    </Link>
                                    <Link
                                        href="/credit-card"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        Credit Card EMI
                                    </Link>

                                    <hr className="my-1 border-gray-200 dark:border-white/10" />
                                    <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Resources</h3>
                                    <Link
                                        href="/blog/articles"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        Financial Articles
                                    </Link>
                                    <Link
                                        href="/contact"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        Contact
                                    </Link>
                                    <Link
                                        href="/blog/privacy-policy"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        Privacy Policy
                                    </Link>
                                    <Link
                                        href="/faq"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        FAQ
                                    </Link>

                                    <hr className="my-1 border-gray-200 dark:border-white/10" />
                                    <Link
                                        href="/blog/about"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-white/10 text-sm">
                                        About Us
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="hidden sm:flex ml-auto">
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;
