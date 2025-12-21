import React from 'react'

function Payment() {
    return (
        <div class="min-h-screen  flex items-start justify-center py-12 px-4">
        <div class="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6">
          <div class="flex flex-col md:flex-row gap-6">
      
            <div class="md:w-2/3">
              <h1 class="text-2xl font-semibold mb-2">Complete your booking</h1>
              <p class="text-sm text-gray-500 mb-6">Choose a payment method and follow the steps to finish your reservation.</p>
      
              <div class="space-y-4">
      
                <div class="shadow-lg rounded-xl p-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <input type="radio" class="h-4 w-4" />
                      <div>
                        <h3 class="font-medium">Bank Transfer</h3>
                        <p class="text-sm text-gray-500">Pay by bank transfer and upload the receipt for verification.</p>
                      </div>
                    </div>
                    <div class="text-sm text-gray-700">No fees</div>
                  </div>
      
                  <div class="mt-4 border-t pt-4">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <p class="text-xs text-gray-500">Account Name</p>
                        <p class="font-medium">Grand Cairo Holdings</p>
                      </div>
                      <div>
                        <p class="text-xs text-gray-500">IBAN</p>
                        <p class="font-medium">EG00 0123 4567 8901 2345 6789</p>
                      </div>
                      <div>
                        <p class="text-xs text-gray-500">Bank</p>
                        <p class="font-medium">National Bank of Egypt</p>
                      </div>
                      <div>
                        <p class="text-xs text-gray-500">Reference</p>
                        <p class="font-medium">Booking#42</p>
                      </div>
                    </div>
      
                  
      
                    <div class="mt-4 text-sm text-gray-500">
                      <p>Please transfer <span class="font-semibold">$240</span> to the account above and upload a receipt. We will verify and confirm your booking within 24 hours.</p>
                    </div>
                  </div>
                </div>
      
                <div class="shadow-lg rounded-xl p-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <input type="radio" name="method" class="h-4 w-4" />
                      <div>
                        <h3 class="font-medium">Credit / Debit Card (Stripe)</h3>
                        <p class="text-sm text-gray-500">Secure card payments (Visa, Mastercard, etc.)</p>
                      </div>
                    </div>
                    <div class="text-sm text-gray-700">Fast</div>
                  </div>
                  <div class="mt-4 border-t pt-4">
                    <button class="px-4 py-2 rounded-lg bg-blue-600 text-white">Pay $240 with Stripe</button>
                  </div>
                </div>
      
                <div class="shadow-lg rounded-xl p-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <input type="radio" name="method" class="h-4 w-4" />
                      <div>
                        <h3 class="font-medium">PayPal</h3>
                        <p class="text-sm text-gray-500">Pay using your PayPal account or cards via PayPal.</p>
                      </div>
                    </div>
                    <div class="text-sm text-gray-700">Trusted</div>
                  </div>
                  <div class="mt-4 border-t pt-4">
                    <button class="px-4 py-2 rounded-lg bg-yellow-500 text-black">Pay $240 with PayPal</button>
                  </div>
                </div>
      
                <div class="shadow-lg rounded-xl p-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <input type="radio" name="method" class="h-4 w-4" />
                      <div>
                        <h3 class="font-medium">Apple Pay</h3>
                        <p class="text-sm text-gray-500">Fast payment using Apple Pay (requires setup).</p>
                      </div>
                    </div>
                    <div class="text-sm text-gray-700">Quick</div>
                  </div>
                  <div class="mt-4 border-t pt-4">
                    <button class="px-4 py-2 rounded-lg bg-black text-white">Pay $240 with Apple Pay</button>
                  </div>
                </div>
              </div>
      
              <div class="mt-6 flex items-center space-x-3">
                <input id="agree" type="checkbox" class="h-4 w-4" />
                <label for="agree" class="text-sm text-gray-600">I agree to the booking terms and confirm the total amount of $240.</label>
              </div>
      
              <div class="mt-4">
                <button class="px-5 py-2 rounded-lg bg-[var(--titles)] text-white cursor-pointer">Pay Now</button>
              </div>
            </div>
      
            <aside class="md:w-1/3 bg-gray-50 rounded-xl p-4">
              <h2 class="font-semibold">Booking Summary</h2>
              <div class="mt-3 space-y-2 text-sm text-gray-700">
                <div class="flex justify-between"><span>Hotel</span><span>Grand Cairo Hotel</span></div>
                <div class="flex justify-between"><span>Nights</span><span>3</span></div>
                <div class="flex justify-between"><span>Price / night</span><span>$80</span></div>
                <div class="flex justify-between font-medium pt-2 border-t"><span>Total</span><span>$240</span></div>
              </div>
              <div class="mt-6 text-xs text-gray-500">
                <p>Need help? Contact support@grandcairo.example</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
      
    )
}

export default Payment
