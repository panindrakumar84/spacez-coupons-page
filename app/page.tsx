"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import TabNavigation from "./components/TabNavigation";
import BottomNav from "./components/BottomNav";
import SignInBanner from "./components/SignInBanner";
import CouponCard from "./components/CouponCard";
import GiftCard from "./components/GiftCard";
import PaymentOffer from "./components/PaymentOffer";
import { coupons, giftCards, paymentOffers } from "./lib/data";
import Image from "next/image";

export default function Home() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  const handleSignIn = () => {
    setIsSignedIn(true);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <Toaster position="top-center" />

      <Header />

      {/* Offers Header */}
      <main className="max-w-md mx-auto">
        {/* Offers Header */}
        <div className="px-4 py-8">
          <h1 className="text-xl font-semibold text-text-primary mb-1">
            Offers
          </h1>
          {/* Show different subtitle based on sign-in state */}
          {isSignedIn && (
            <p className="text-sm text-gray-600 mt-4">
              Book directly with us to get exclusive benefits
            </p>
          )}
        </div>
      </main>

      {/* Sign In Banner (Only when signed out) */}
      {!isSignedIn && <SignInBanner onSignIn={handleSignIn} />}

      <TabNavigation />

      <main className="max-w-md mx-auto">
        {/* Sitewide Coupons Section */}
        <section id="coupons" className="px-4 py-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Sitewide coupons:
          </h2>
          <div className="space-y-3">
            {coupons.map((coupon) => (
              <CouponCard key={coupon.id} {...coupon} />
            ))}
          </div>
        </section>

        {/* Bonus Gift Cards Section */}
        <section id="giftcards" className="px-4 py-6">
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            Bonus gift cards:
          </h2>

          {/* Signed Out: Show fancy card visual */}
          {!isSignedIn && (
            <>
              <div className="bg-spacez-light-orange rounded-md p-5 mb-3">
                <div className="flex items-start justify-between gap-6">
                  {/* Left side - Text */}
                  <div className="flex-1">
                    <p className="text-sm text-spacez-orange font-bold mb-2">
                      Assured vouchers up to
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl font-bold text-gray-900">
                        ₹1000
                      </span>
                      <span className="text-2xl">✨</span>
                    </div>
                    <p className="text-sm text-gray-600">of trending brands</p>
                  </div>

                  {/* Right side - Gift cards image from Figma */}
                  <div className="relative w-40 h-28 shrink-0">
                    <Image
                      src="/images/gift-cards-visual.png"
                      alt="Gift Cards"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Claim button - Outside the white box */}
              <button
                onClick={() => toast.success("Gift cards claimed!")}
                className="w-full bg-spacez-orange text-white font-medium py-3 px-4 rounded-sm  hover:bg-opacity-90 transition-colors"
              >
                Claim gift cards »
              </button>
            </>
          )}

          {/* Show actual gift cards when signed in */}
          {isSignedIn && (
            <div>
              <p className="text-sm text-text-secondary mb-4">
                Collect multiple of these
              </p>
              <div className="space-y-3">
                {giftCards.map((card) => (
                  <GiftCard key={card.id} {...card} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Payment Offers Section */}
        <section id="payment" className="px-4 py-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Payment offers:
          </h2>

          {/* Signed Out: Show promotional card */}
          {!isSignedIn && (
            <>
              <div className="bg-spacez-light-orange rounded-sm p-5 mb-3">
                <div className="flex items-center justify-between gap-4">
                  {/* Left side - Content */}
                  <div className="flex-1">
                    <p className="text-sm text-gray-700 mb-2">
                      Save more on your bookings
                    </p>
                    <h3
                      className="text-2xl font-bold mb-1"
                      style={{ color: "#8B4513" }}
                    >
                      upto 15% Off
                    </h3>
                    <p className="text-sm text-gray-600">
                      on select payment methods
                    </p>
                  </div>

                  {/* Right side - Payment Icon */}
                  <div className="w-20 h-20 bg-spacez-orange/15 rounded-2xl shrink-0">
                    <Image
                      src="/images/payment-icon.png"
                      alt="Payment Offers"
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Unlock button - Outside the white box */}
              <button
                onClick={() => toast.success("Payment offers unlocked!")}
                className="w-full bg-spacez-orange text-white font-medium py-3 px-4 rounded-sm hover:bg-opacity-90 transition-colors"
              >
                Unlock offers »
              </button>
            </>
          )}

          {/* Signed In: Show actual payment offers */}
          {isSignedIn && (
            <div className="space-y-3">
              {paymentOffers.map((offer) => (
                <PaymentOffer key={offer.id} {...offer} />
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNav isSignedIn={isSignedIn} />
    </div>
  );
}
