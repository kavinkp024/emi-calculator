import Footer from "./footer";
import Header from "./header";
import CookieConsent from "./CookieConsent";

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-sky-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
            >
                Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">{children}</main>
            <Footer />
            <CookieConsent />
        </div>
    );
};

export default Layout;