import { ChevronDown, ArrowRight } from "lucide-react";
import Link from "next/link";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContextNew";
import Image from "next/image";

import { useRouter } from "next/navigation";
import { LanguageSelector } from "../LanguageSelector/LanguageSelector";

// FooterSection
interface FooterSectionProps {
  title: string;
  items: string[];
  open: boolean;
  onToggle: () => void;
  sectionKey: string;
}

export function FooterSection({
  title,
  items,
  open,
  onToggle,
  sectionKey,
}: FooterSectionProps) {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className="text-center sm:text-left">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full sm:pointer-events-none"
      >
        <h4 className="font-bold text-gray-900 mb-3 sm:mb-4 text-base md:text-lg">
          {title}
        </h4>
        <ChevronDown
          className={`w-4 h-4 sm:hidden transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <ul
        className={`space-y-4 sm:space-y-2 text-gray-600 sm:block ${
          open ? "block" : "hidden sm:block"
        }`}
      >
        {items.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="transition-colors text-sm sm:text-base hover:text-gray-900 font-semibold sm:font-normal block py-1"
              onClick={() => {
                // Handle navigation for terms, privacy, refund, and FAQ links
                if (item === t("footer.information.terms"))
                  router.push("/terms");
                if (item === t("footer.information.privacy"))
                  router.push("/terms");
                if (item === t("footer.information.refund"))
                  router.push("/contact");
                if (item === t("footer.information.faq"))
                  router.push("/contact");

                // handle navigation for products, flavours, and strengths
                if (item === t("footer.shop.brands")) router.push("/products");
                if (item === t("footer.shop.flavours"))
                  router.push("/products");
                if (item === t("footer.shop.strength"))
                  router.push("/products");
                if (item === t("footer.shop.snuzzpro")) router.push("/pro");

                // handle navigation for favorites in product detail
                if (item === t("footer.favorites.zynAppleMint"))
                  router.push("/product-detail/zyn-peach-mini");
                if (item === t("footer.favorites.veloPeppermint"))
                  router.push("/product-detail/velo-orange-spark");
                if (item === t("footer.favorites.killaGrape"))
                  router.push("/product-detail/killa-grape-ice");
                if (item === t("footer.favorites.puffGrape"))
                  router.push("/product-detail/puff-pouch-anabolic-berry");
              }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// FooterContact
interface FooterContactProps {
  open: boolean;
  onToggle: () => void;
}

export function FooterContact({ open, onToggle }: FooterContactProps) {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className="text-center sm:text-left flex flex-col justify-center items-center sm:items-start h-full sm:min-h-[120px] py-4 sm:py-0">
      <div className={`sm:block ${open ? "block" : "block sm:block"}`}>
        <Button
          variant="ghost"
          className="h-auto px-6 py-2 border-2 border-[#6DF4F9] rounded-[7.7px] text-gray-900 hover:text-gray-700 font-normal text-md sm:text-base justify-center sm:justify-start group"
          onClick={() => {
            router.push("/contact");
          }}
        >
          {t("footer.contact.title")}
          <ArrowRight className="ml-0 sm:ml-0 w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}

// FooterLogoSocial
export function FooterLogoSocial() {
  return (
    <div className="sm:col-span-2 lg:col-span-1 text-center flex flex-col relative h-full min-h-[120px]">
      <Link href="/" aria-label="Go to homepage">
        <Image
          src="/logo-black.svg"
          alt="SNUZZ Logo"
          width={100}
          height={100}
          style={{ width: 140, height: 40, minWidth: 120, maxWidth: 160 }}
          className="mb-2 sm:mb-0 mx-auto mt-4 sm:mt-0"
          priority
        />
      </Link>
      <div className="flex gap-2 sm:gap-1 justify-center items-center">
        {[InstagramIcon, FacebookIcon].map((Icon, i) => (
          <div
            key={i}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer hover:bg-gray-200 mb-2 sm:mb-0"
          >
            <Icon className="w-5 h-5 sm:w-5 sm:h-5 text-gray-900" />
          </div>
        ))}
      </div>

      {/* Language Selector */}
      <div className="mb-2 sm:mb-0 justify-center items-center flex">
        <LanguageSelector />
      </div>
    </div>
  );
}

// FooterPayments
interface Payment {
  name: string;
  image: string;
}

const payments: Payment[] = [
  { name: "VISA", image: "/visa.png" },
  { name: "MASTERCARD", image: "/mastercard.png" },
];

export function FooterPayments() {
  return (
    <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-4">
      {payments.map((payment, i) => (
        <div
          key={i}
          className="w-10 h-6 rounded flex items-center justify-center bg-white shadow-lg border-2 border-gray-200"
        >
          <Image
            src={payment.image}
            alt={payment.name}
            width={20}
            height={20}
            className="size-6 object-contain"
          />
        </div>
      ))}
    </div>
  );
}

// FooterCopyright
export function FooterCopyright() {
  const { t } = useLanguage();

  return (
    <p className="text-gray-500 text-sm sm:text-base text-center sm:text-right">
      {t("footer.copyright")}
    </p>
  );
}
