import type { Metadata } from 'next';
import OrderInstructions from '@/components/Order/OrderInstructions';
import OrderForm from '@/components/Order/OrderForm';

export const metadata: Metadata = {
  title: "Order Ahead | Melala Coffee Wesen - Call 091 160 91 57 for Quick Pickup",
  description: "Order your Ethiopian coffee ahead for quick pickup at Melala Coffee Wesen. Call 091 160 91 57 or use our order form. Ready in 10-15 minutes. Wesen, Addis Ababa.",
  keywords: [
    "order ahead Melala Coffee",
    "Ethiopian coffee delivery Wesen",
    "call ahead coffee order",
    "Melala Coffee pickup",
    "quick coffee order Addis Ababa",
    "Ethiopian coffee takeaway",
    "advance coffee order",
    "coffee order form Wesen",
    "fast coffee pickup",
    "Melala Coffee phone order"
  ],
  openGraph: {
    title: "Order Ahead | Melala Coffee Wesen",
    description: "Order your Ethiopian coffee ahead for quick pickup. Call 091 160 91 57 or use our order form. Ready in 10-15 minutes in Wesen, Addis Ababa.",
    url: "https://melalacoffee.com/order",
    siteName: "Melala Coffee Wesen",
    images: [
      {
        url: "/gallery-coffee-bar.jpg",
        width: 1200,
        height: 630,
        alt: "Order ahead at Melala Coffee Wesen for quick pickup of fresh Ethiopian coffee",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Order Ahead | Melala Coffee Wesen",
    description: "Order Ethiopian coffee ahead for quick pickup. Call 091 160 91 57. Ready in 10-15 minutes, Wesen, Addis Ababa.",
    images: ["/gallery-coffee-bar.jpg"],
  },
  alternates: {
    canonical: "https://melalacoffee.com/order",
  },
};

export default function OrderPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Order Instructions Section */}
      <section className="mb-16">
        <OrderInstructions />
      </section>

      {/* Order Form Section */}
      <section className="border-t pt-16">
        <OrderForm />
      </section>
    </div>
  );
}