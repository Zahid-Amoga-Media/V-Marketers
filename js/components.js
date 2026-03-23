/**
 * components.js - Modular Component Loader for V-Marketers
 * Injects Navbar and Footer HTML strings into placeholders across all pages.
 * This JS-based approach works even when opening files directly (file:// protocol).
 */

document.addEventListener('DOMContentLoaded', () => {
    // Determine the base path prefix (e.g., '../' if inside Service_Pages)
    const isSubdir = window.location.pathname.includes('/Service_Pages/') || window.location.pathname.includes('/pages/');
    const basePath = isSubdir ? '../' : '';

    // --- 1. Navbar HTML String ---
    const navbarHTML = `
    <div class="absolute lg:fixed top-0 left-0 right-0 w-full flex justify-center mt-4 z-[90] pointer-events-none">
        <header
            class="pointer-events-auto w-[95%] max-w-6xl bg-white/40 backdrop-blur-xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] rounded-2xl transition-all duration-300"
            data-aos="fade-down" data-aos-duration="1000">
            <nav class="px-8 h-20 flex items-center justify-between">
                <a href="${basePath}index.html"
                    class="text-2xl font-serif font-bold tracking-tighter text-brand-teal italic custom-hover">
                    V- <span class="font-normal not-italic text-brand-charcoal">Marketers</span>
                </a>
                <div class="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
                    <a class="hover:text-primary transition-colors duration-300 custom-hover"
                        href="${basePath}pages/about.html">About</a>
                    <a class="hover:text-primary transition-colors duration-300 custom-hover"
                        href="${basePath}pages/services.html">Services</a>
                    <a class="hover:text-primary transition-colors duration-300 custom-hover"
                        href="${basePath}pages/Contact.html">Contact</a>
                </div>
                <button id="mobile-menu-btn" class="md:hidden custom-hover p-2 text-brand-charcoal">
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M4 8h16M4 16h16" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5">
                        </path>
                    </svg>
                </button>
            </nav>
        </header>
    </div>

    <div id="mobile-menu"
        class="fixed inset-0 z-[100] bg-brand-softWhite/95 backdrop-blur-2xl flex flex-col items-center justify-center space-y-8 text-xl uppercase tracking-widest font-medium transition-transform duration-500 translate-x-full md:hidden pointer-events-auto">
        <button id="close-menu-btn" class="absolute top-8 right-8 p-2 text-brand-charcoal custom-hover">
            <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
        </button>
        <a class="mobile-link custom-hover hover:text-primary transition-colors duration-300"
            href="${basePath}pages/about.html">About</a>
        <a class="mobile-link custom-hover hover:text-primary transition-colors duration-300"
            href="${basePath}pages/services.html">Services</a>
        <a class="mobile-link custom-hover hover:text-primary transition-colors duration-300"
            href="${basePath}pages/Contact.html">Contact</a>
    </div>
    `;

    // --- 2. Footer HTML String ---
    const footerHTML = `
            <footer
                class="bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 pt-16 md:pt-24 pb-10"
                aria-labelledby="footer-heading">
                <h2 id="footer-heading" class="sr-only">Footer</h2>
                <div class="container mx-auto px-6 lg:px-12">
                    <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-6 mb-16 md:mb-20">

                        <div class="col-span-1 md:col-span-2 lg:col-span-2">
                            <div class="flex items-center gap-2 mb-6">
                                <span class="material-symbols-outlined text-3xl font-bold text-orange-500"
                                    aria-hidden="true">rocket_launch</span>
                                <span class="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">
                                    V<span
                                        class="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">Marketers</span>
                                </span>
                            </div>
                            <p
                                class="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed text-sm md:text-base max-w-xs font-medium">
                                Redefining B2B growth through human connections, data excellence, and elite creative
                                strategy.
                            </p>
                            <div class="flex gap-3">
                                <a href="#" aria-label="Follow V-Marketers on Instagram"
                                    class="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-orange-500 hover:text-white transition-all duration-300">
                                    <i class="fa-brands fa-instagram text-lg"></i>
                                </a>
                                <a href="#" aria-label="Follow V-Marketers on X"
                                    class="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-orange-500 hover:text-white transition-all duration-300">
                                    <i class="fa-brands fa-x-twitter text-lg"></i>
                                </a>
                                <a href="#" aria-label="Visit our Facebook page"
                                    class="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-orange-500 hover:text-white transition-all duration-300">
                                    <i class="fa-brands fa-facebook-f text-lg"></i>
                                </a>
                                <a href="#" aria-label="Chat with us on WhatsApp"
                                    class="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-orange-500 hover:text-white transition-all duration-300">
                                    <i class="fa-brands fa-whatsapp text-lg"></i>
                                </a>
                            </div>
                        </div>

                        <div class="lg:col-span-1">
                            <h4
                                class="font-bold text-slate-900 dark:text-white mb-6 uppercase text-xs tracking-[0.2em]">
                                Solutions</h4>
                            <ul class="space-y-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                                <li><a href="${basePath}Service_Pages/lead-generation.html"
                                        class="hover:text-orange-500 transition-colors">Lead Generation</a></li>
                                <li><a href="${basePath}Service_Pages/Lead Nurturing.html"
                                        class="hover:text-orange-500 transition-colors">Lead Nurturing</a></li>
                                <li><a href="${basePath}Service_Pages/email-marketing.html"
                                        class="hover:text-orange-500 transition-colors">Email Marketing</a></li>
                                <li><a href="${basePath}Service_Pages/demand-generation.html"
                                        class="hover:text-orange-500 transition-colors">Demand Generation</a></li>
                            </ul>
                        </div>

                        <div class="lg:col-span-1">
                            <h4
                                class="font-bold text-slate-900 dark:text-white mb-6 uppercase text-xs tracking-[0.2em]">
                                Company</h4>
                            <ul class="space-y-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                                <li><a href="${basePath}pages/about.html" class="hover:text-orange-500 transition-colors">About Us</a>
                                </li>
                                <li><a href="${basePath}pages/services.html" class="hover:text-orange-500 transition-colors">Services</a>
                                </li>
                                <li><a href="${basePath}pages/Contact.html" class="hover:text-orange-500 transition-colors">Contact
                                        Us</a></li>
                            </ul>
                        </div>

                        <div class="lg:col-span-2">
                            <h4
                                class="font-bold text-slate-900 dark:text-white mb-6 uppercase text-xs tracking-[0.2em]">
                                Stay Updated</h4>
                            <p class="text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
                                Get the latest B2B growth tips and strategy direct to your inbox.
                            </p>
                            <form class="flex flex-col sm:flex-row gap-2">
                                <label for="footer-email" class="sr-only">Email address</label>
                                <input id="footer-email" type="email" placeholder="Email address" required
                                    class="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500/20 transition-all" />
                                <button type="submit"
                                    class="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-orange-500/20 transition-all text-sm whitespace-nowrap">
                                    Subscribe
                                </button>
                            </form>
                        </div>

                    </div>

                    <div
                        class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-slate-100 dark:border-slate-800 pt-8 md:pt-10 text-[10px] md:text-xs tracking-wider uppercase font-bold text-slate-400">
                        <p class="text-center md:text-left">
                            © <span id="current-year"></span> V-Marketers. Engineered for Excellence.
                        </p>
                        <p class="text-center">
                            Powered by <a href="https://amogamedia.com/"
                                class="text-slate-900 dark:text-white hover:text-orange-500 transition-colors">AMOGA
                                MEDIA</a>
                        </p>
                        <div class="flex justify-center md:justify-end gap-6">
                            <a href="${basePath}pages/privacy-policy.html" class="hover:text-orange-500 transition-colors">Privacy</a>
                            <a href="${basePath}pages/terms.html" class="hover:text-orange-500 transition-colors">Terms</a>
                        </div>
                    </div>
                </div>
            </footer>
    `;

    // --- 3. Injection Logic ---
    const navContainer = document.getElementById('navbar-placeholder');
    const footerContainer = document.getElementById('footer-placeholder');

    if (navContainer) {
        navContainer.innerHTML = navbarHTML;
    }
    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
    }

    // Set global flag and fire event
    window.componentsAreLoaded = true;
    document.dispatchEvent(new Event('componentsLoaded'));
});
