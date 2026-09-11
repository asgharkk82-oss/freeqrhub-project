import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, QrCode as QrCodeIcon } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { LazyQrPreview } from '../../components/common/lazy-qr-preview';
import { DEFAULT_CUSTOMIZATION, QR_TYPES } from '../../constants';
import type { QrTypeId } from '../../types';
import { SectionHeading } from '../../components/ui/section-heading';

const SAMPLE_DATA: Record<QrTypeId, string> = {
  url: 'https://example.com',
  text: 'Hello from FreeQRHub!',
  email: 'mailto:hello@example.com?subject=Hello',
  phone: 'tel:+15551234567',
  sms: 'sms:+15551234567?body=Hi',
  wifi: 'WIFI:T:WPA;S:MyNetwork;P:mypassword;;',
  vcard: 'BEGIN:VCARD\nVERSION:3.0\nFN:John Doe\nORG:Acme\nEND:VCARD',
  location: 'geo:40.7128,-74.0060',
  instagram: 'https://instagram.com/freeqrhub',
  facebook: 'https://facebook.com/freeqrhub',
  whatsapp: 'https://wa.me/15551234567',
  youtube: 'https://youtube.com/@freeqrhub',
  tiktok: 'https://tiktok.com/@freeqrhub',
  linkedin: 'https://linkedin.com/in/freeqrhub',
  twitter: 'https://x.com/freeqrhub',
  pinterest: 'https://pinterest.com/freeqrhub',
  payment: 'https://example.com/payment',
};

export function GeneratorPreviewSection() {
  const [activeType, setActiveType] = useState<QrTypeId>('url');
  const content = SAMPLE_DATA[activeType];

  return (
    <section className="section-padding bg-white">
      <div className="container-base">
        <SectionHeading
          eyebrow="Try It Now"
          title="Generate Your QR Code in Seconds"
          description="Create a free QR code instantly by choosing a QR type, entering your content, and previewing your QR code in seconds. No signup required."
        />

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Left: Type selector + content */}
            <div className="rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
              <h3 className="mb-4 text-sm font-semibold text-secondary-900">Choose a QR type</h3>
              <div className="grid grid-cols-4 gap-2">
              {QR_TYPES.slice(0, 9).map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setActiveType(type.id)}
                    className={`rounded-lg border p-2 text-center transition-all ${
                      activeType === type.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-secondary-200 hover:border-primary-200'
                    }`}
                  >
                    <span className={`block text-xs font-semibold ${activeType === type.id ? 'text-primary-700' : 'text-secondary-600'}`}>
                    {type.id === 'instagram' ? 'Social Media' : type.title}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-5 rounded-xl bg-surface p-4">
                <p className="text-xs font-medium text-secondary-400">Sample content</p>
                <p className="mt-1.5 break-all text-sm text-secondary-700">
                  {content.length > 60 ? `${content.slice(0, 60)}...` : content}
                </p>
              </div>
              <Link to="/generator" className="mt-5 block">
                <Button fullWidth size="lg">
                  <QrCodeIcon className="h-4 w-4" />
                  Open Full Generator
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Right: Live preview */}
            <motion.div
              key={activeType}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-secondary-200 bg-gradient-to-br from-surface to-white p-6 shadow-card"
            >
              <div className="aspect-square w-full max-w-[260px] rounded-xl bg-white p-4 shadow-soft">
                <LazyQrPreview content={content} customization={DEFAULT_CUSTOMIZATION} className="h-full w-full" />
              </div>
              <p className="mt-4 text-sm font-medium text-secondary-500">Live preview updates instantly</p>
            </motion.div>
          </div>
            </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <h3 className="text-center text-xl font-semibold text-secondary-900">
            Explore All QR Code Generators
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-secondary-500">
            Create free QR codes for websites, WiFi, email, social media, payments and more.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              to="/url-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              URL QR Code Generator
            </Link>

            <Link
              to="/text-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Text QR Code Generator
            </Link>

            <Link
              to="/email-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Email QR Code Generator
            </Link>

            <Link
              to="/phone-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Phone QR Code Generator
            </Link>

            <Link
              to="/sms-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              SMS QR Code Generator
            </Link>

            <Link
              to="/wifi-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              WiFi QR Code Generator
            </Link>

            <Link
              to="/vcard-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              vCard QR Code Generator
            </Link>

            <Link
              to="/location-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Location QR Code Generator
            </Link>

            <Link
              to="/instagram-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Instagram QR Code Generator
            </Link>

            <Link
              to="/facebook-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Facebook QR Code Generator
            </Link>

            <Link
              to="/whatsapp-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              WhatsApp QR Code Generator
            </Link>

            <Link
              to="/youtube-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              YouTube QR Code Generator
            </Link>

            <Link
              to="/tiktok-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              TikTok QR Code Generator
            </Link>

            <Link
              to="/linkedin-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              LinkedIn QR Code Generator
            </Link>

            <Link
              to="/twitter-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              X / Twitter QR Code Generator
            </Link>

            <Link
              to="/pinterest-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Pinterest QR Code Generator
            </Link>

            <Link
              to="/payment-qr-code-generator"
              className="rounded-xl border border-secondary-200 bg-white p-4 text-sm font-semibold text-secondary-700 transition-colors hover:border-primary-300 hover:text-primary-700"
            >
              Payment QR Code Generator
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
