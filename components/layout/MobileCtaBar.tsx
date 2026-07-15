import { BUSINESS_CONFIG } from "@/lib/business";
import Button from "@/components/ui/Button";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2C9.5 20 4 14.5 4 7a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-surface p-2 shadow-lift lg:hidden">
      <Button href={BUSINESS_CONFIG.phoneHref} variant="outline" icon={<PhoneIcon />} className="flex-1">
        Call Now
      </Button>
      <Button href="/contact" className="flex-1">
        Request Service
      </Button>
    </div>
  );
}
