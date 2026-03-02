"use client";

import { ArrowLeft, Menu, Pencil, ChevronLeft } from "lucide-react";

export default function CheckoutPage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#F5F6FA]">

      {/* ================= HEADER ================= */}
      <div className="bg-[#1C237E] text-white pb-16">

        {/* Top bar */}
        <div className="max-w-6xl mx-auto px-6 pt-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm cursor-pointer opacity-90 hover:opacity-100">
            <ArrowLeft size={16} />
            Go Back
          </div>

          <div className="text-2xl font-bold tracking-widest">
            {year}
          </div>

          <Menu size={20} />
        </div>

        {/* Steps Bar */}
        <div className="max-w-6xl mx-auto px-6 mt-8">
          <div className="bg-[#2A3196] rounded-md px-6 py-4 flex flex-wrap items-center justify-between text-sm">

            <div className="flex items-center gap-2 text-yellow-400 font-medium">
              <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center text-[#1C237E] text-xs font-bold">
                ✓
              </div>
              Personal details
            </div>

            <div className="flex items-center gap-2 text-white">
              <div className="w-5 h-5 rounded-full bg-white text-[#1C237E] flex items-center justify-center text-xs font-bold">
                2
              </div>
              Order details
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-xs">
                3
              </div>
              Payment
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-xs">
                4
              </div>
              Confirmation
            </div>

            <div className="flex items-center gap-2 text-gray-300 cursor-pointer">
              <ChevronLeft size={14} />
              Previous step
            </div>

          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 -mt-10 grid md:grid-cols-3 gap-8">

        {/* ORDER ITEMS */}
        <div className="md:col-span-2 bg-white rounded-md shadow-sm p-6">

          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold text-gray-800">
              Order items
            </h2>

            <div className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
              <Pencil size={14} />
              Edit shopping cart
            </div>
          </div>

          {/* ITEM 1 */}
          <div className="flex justify-between items-center py-4 border-b">
            <div className="flex gap-4">
              <div className="w-16 h-16 bg-[#E9EEF6] rounded-md"></div>
              <div>
                <p className="font-medium text-gray-800">
                  Silicone Case for iPhone 7
                </p>
                <p className="text-xs text-gray-500">
                  Product color: Midnight Blue, Turquoise Blue
                </p>
                <p className="text-xs text-gray-500">
                  Quantity: 2 items
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold text-gray-800">
                € 36.40
              </p>
              <p className="text-xs text-gray-400">
                € 18.20 per item
              </p>
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="flex justify-between items-center py-4 border-b">
            <div className="flex gap-4">
              <div className="w-16 h-16 bg-black rounded-md"></div>
              <div>
                <p className="font-medium text-gray-800">
                  Tempered glass for iPhone
                </p>
                <p className="text-xs text-gray-500">
                  Size: iPhone 7, iPhone 8
                </p>
                <p className="text-xs text-gray-500">
                  Quantity: 4 items
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold text-gray-800">
                € 20.00
              </p>
              <p className="text-xs text-gray-400">
                € 5.00 per item
              </p>
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="flex justify-between items-center py-4">
            <div className="flex gap-4">
              <div className="w-16 h-16 bg-black rounded-md"></div>
              <div>
                <p className="font-medium text-gray-800">
                  Tempered glass for iPhone
                </p>
                <p className="text-xs text-gray-500">
                  Size: iPhone 7, iPhone 8
                </p>
                <p className="text-xs text-gray-500">
                  Quantity: 4 items
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold text-gray-800">
                € 20.00
              </p>
              <p className="text-xs text-gray-400">
                € 5.00 per item
              </p>
            </div>
          </div>

          <div className="mt-6 text-sm text-[#1C237E] cursor-pointer">
            Have discount code? Click to enter it.
          </div>

        </div>

        {/* SUMMARY */}
        <div className="bg-white rounded-md shadow-sm p-6 h-fit">

          <h3 className="font-semibold text-gray-800 mb-3">
            Summary
          </h3>

          <p className="text-xs text-gray-500 mb-6">
            The total cost consist of the tax, insurance and the delivery charge.
          </p>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>€ 56.40</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="text-green-600 font-medium">FREE</span>
            </div>

            <div className="flex justify-between">
              <span>Tax</span>
              <span>€ 11.84</span>
            </div>

            <div className="flex justify-between">
              <span>Insurance</span>
              <span>€ 7.00</span>
            </div>
          </div>

          <div className="border-t mt-6 pt-4 flex justify-between font-semibold text-gray-800">
            <span>TOTAL:</span>
            <span>€ 75.24</span>
          </div>

          <button className="w-full mt-6 bg-[#1C237E] text-white py-3 rounded-md text-sm font-medium hover:bg-[#151a5e] transition">
            Next step
          </button>

        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="mt-20 border-t border-dashed border-gray-300 py-12 text-center text-sm text-gray-600">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

          <div>
            <p className="font-medium mb-2">Your information is Safe</p>
            <p className="text-xs text-gray-500">
              The total cost consist of the tax, insurance and the delivery charge.
            </p>
          </div>

          <div>
            <p className="font-medium mb-2">Secure checkout</p>
            <p className="text-xs text-gray-500">
              The total cost consist of the tax, insurance and the delivery charge.
            </p>
          </div>

          <div>
            <p className="font-medium mb-2">24/7 Support</p>
            <p className="text-xs text-gray-500">
              The total cost consist of the tax, insurance and the delivery charge.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}