import {
    Footer as NextraFooter,
    Layout as NextraLayout,
    Link as NextraLink,
    Navbar as NextraNavbar,
} from "nextra-theme-docs";
import { Banner as NextraBanner, Head, Search } from "nextra/components";
import { getPageMap } from "nextra/page-map";

// CSS
import "nextra-theme-docs/style.css";
import "./globals.css";

const EDIT_LINK_DESCRIPTION = "Edit this page on GitHub";
const PROJECT_LINK = "https://github.com/systemphil/sphil";
const DOCS_REPOSITORY_BASE = "https://github.com/systemphil/sphil/tree/main";
const COLOR = {
    hue: {
        dark: 155,
        light: 215,
    },
    saturation: {
        dark: 90,
        light: 90,
    },
};

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const feedbackOptions = {
        content: null, // disables the feedback link to github issues
    };

    return (
        <html
            lang="en"
            dir="ltr"
            suppressHydrationWarning
            className="nextra-scrollbar"
            data-theme="fantasy"
        >
            <Head color={COLOR}></Head>
            <body>
                <NextraLayout
                    feedback={feedbackOptions}
                    pageMap={await getPageMap()}
                    docsRepositoryBase={DOCS_REPOSITORY_BASE}
                    editLink={EDIT_LINK_DESCRIPTION}
                    sidebar={{ defaultMenuCollapseLevel: 1 }}
                    search={<Search placeholder="Search the Encyclopaedia…" />}
                    // banner={<Banner />}
                    navbar={
                        <NextraNavbar
                            logoLink={false}
                            logo={<div>LOGO</div>}
                            projectLink={PROJECT_LINK}
                        ></NextraNavbar>
                    }
                    footer={
                        <div className="relative">
                            <div
                                data-name="footer-flair"
                                className="absolute h-20 w-full -top-[80px] bg-linear-to-t from-[#fff6f6] to-transparent dark:from-[#10b981] pointer-events-none opacity-10 z-10"
                            />
                            <NextraFooter className="flex-col items-center md:items-start relative"></NextraFooter>
                        </div>
                    }
                >
                    {children}
                </NextraLayout>
            </body>
        </html>
    );
}

const Banner = () => {
    return (
        <NextraBanner storageKey="release_key" dismissible>
            <div className='before:content-["🎉_"]'>
                BannerText{" "}
                <NextraLink href="#" className='after:content-["_→"]'>
                    Read more
                </NextraLink>
            </div>
        </NextraBanner>
    );
};
