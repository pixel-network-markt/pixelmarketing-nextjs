import type { Metadata } from "next";
import { Montserrat, Lato, Caveat } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import LenisProvider from "@/components/ui/LenisProvider";
import CalModal from "@/components/ui/CalModal";
import { OrganizationSchema } from "@/components/ui/SchemaMarkup";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollReveal from "@/components/ui/ScrollReveal";
import "@/styles/globals.css";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-caveat",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const baseUrl = "https://pixelmarketing.pl";

  return {
    title: {
      default: t("home_title"),
      template: "%s | Pixel Marketing",
    },
    description: t("home_description"),
    metadataBase: new URL(baseUrl),
    openGraph: {
      title: t("home_title"),
      description: t("home_description"),
      type: "website",
      url: baseUrl,
      images: [{ url: "/images/logo-dark.png" }],
      siteName: "Pixel Marketing",
    },
    alternates: {
      canonical: baseUrl,
      languages: {
        pl: baseUrl,
        en: `${baseUrl}/en`,
        de: `${baseUrl}/de`,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "pl" | "en" | "de")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`dark ${montserrat.variable} ${lato.variable} ${caveat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5B8N2JMB');`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('dark');`,
          }}
        />
        <OrganizationSchema />
        <script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="54dbaa9e-3b08-41ec-b97c-875e0964b335"
          type="text/javascript"
        />
      </head>
      <body className="font-body text-brand-dark bg-white overflow-x-hidden">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5B8N2JMB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <NextIntlClientProvider messages={messages}>
          <LenisProvider>
            <ScrollProgress />
            <Header />
            <div className="h-20" />
            <main>
              <ScrollReveal>{children}</ScrollReveal>
            </main>
            <Footer />
            <FloatingContact />
            {/* Hidden CalModal instance — registers window._openCalModal for FloatingContact */}
            <div className="hidden"><CalModal label="" className="" /></div>
            <CustomCursor />
          </LenisProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
