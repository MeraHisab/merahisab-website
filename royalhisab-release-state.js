/* PUBLIC SETTINGS ONLY. Do not place credentials or keys here. */
window.RoyalHisabRelease = Object.freeze({
  "version": "1.0.40",
  "versionCode": 76,
  "sha256": "137018e449fa7a9ac7ac51d4805e8a43a936893ef0843e600ce57a2232a4e5fd",
  "releaseApproved": false,
  "apkUrl": "",
  "premiumPaymentsApproved": true,
  "donationUrl": "https://payments.cashfree.com/forms/merahisab-support",
  "supportEmail": "rmmother01rm01@gmail.com",
  "plans": {
    "attendance_year": {
      "name": "Duty Attendance",
      "nameHi": "ड्यूटी अटेंडेंस",
      "priceINR": 149,
      "term": "1 Year",
      "termHi": "1 वर्ष",
      "url": "https://payments.cashfree.com/forms/royalhisab-attendance-year",
      "formCode": "royalhisab-attendance-year",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Owner confirmed checkout page details; not evidence of a completed payment or refund"
    },
    "attendance_lifetime": {
      "name": "Duty Attendance",
      "nameHi": "ड्यूटी अटेंडेंस",
      "priceINR": 499,
      "term": "Lifetime",
      "termHi": "लाइफटाइम",
      "url": "https://payments.cashfree.com/forms/royalhisab-attendance-lifetime",
      "formCode": "royalhisab-attendance-lifetime",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Owner confirmed checkout page details; not evidence of a completed payment or refund"
    },
    "travel_year": {
      "name": "Tour & Travel",
      "nameHi": "टूर और ट्रैवल",
      "priceINR": 149,
      "term": "1 Year",
      "termHi": "1 वर्ष",
      "url": "https://payments.cashfree.com/forms?code=royalhisab-tour-year",
      "formCode": "royalhisab-tour-year",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Owner confirmed checkout page details; not evidence of a completed payment or refund"
    },
    "travel_lifetime": {
      "name": "Tour & Travel",
      "nameHi": "टूर और ट्रैवल",
      "priceINR": 499,
      "term": "Lifetime",
      "termHi": "लाइफटाइम",
      "url": "https://payments.cashfree.com/forms?code=royalhisab-tour-lifetime",
      "formCode": "royalhisab-tour-lifetime",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Owner confirmed checkout page details; not evidence of a completed payment or refund"
    },
    "wealth_year": {
      "name": "Royal Wealth Tracker",
      "nameHi": "रॉयल वेल्थ ट्रैकर",
      "priceINR": 149,
      "term": "1 Year",
      "termHi": "1 वर्ष",
      "url": "https://payments.cashfree.com/forms/royalhisab-wealth-year",
      "formCode": "royalhisab-wealth-year",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Owner confirmed checkout page details; not evidence of a completed payment or refund"
    },
    "wealth_lifetime": {
      "name": "Royal Wealth Tracker",
      "nameHi": "रॉयल वेल्थ ट्रैकर",
      "priceINR": 499,
      "term": "Lifetime",
      "termHi": "लाइफटाइम",
      "url": "https://payments.cashfree.com/forms/royalhisab-wealth-lifetime",
      "formCode": "royalhisab-wealth-lifetime",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Owner confirmed checkout page details; not evidence of a completed payment or refund"
    },
    "all_year": {
      "name": "All-in-One Bundle",
      "nameHi": "तीनों प्रीमियम मॉड्यूल",
      "priceINR": 349,
      "term": "1 Year",
      "termHi": "1 वर्ष",
      "url": "https://payments.cashfree.com/forms/royalhisab-bundle-year",
      "formCode": "royalhisab-bundle-year",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Owner confirmed checkout page details; not evidence of a completed payment or refund"
    },
    "all_lifetime": {
      "name": "All-in-One Bundle",
      "nameHi": "तीनों प्रीमियम मॉड्यूल",
      "priceINR": 999,
      "term": "Lifetime",
      "termHi": "लाइफटाइम",
      "url": "https://payments.cashfree.com/forms/royalhisab-bundle-lifetime",
      "formCode": "royalhisab-bundle-lifetime",
      "candidateUrl": "",
      "linkSource": "owner_confirmed_url",
      "checkoutVerified": true,
      "checkoutVerificationScope": "Public form inspected 2026-12-09: plan name, INR 999, required RoyalHisab User ID and Device Activation Request Code. Not a payment or refund test."
    }
  },
  "existingCustomerPaymentsApproved": true,
  "paymentApprovalScope": "Existing eligible users only; public APK release remains blocked; owner confirmation required before payment"
});

// Freeze nested plan records as well; not a substitute for server-side verification.
for (const plan of Object.values(window.RoyalHisabRelease.plans)) Object.freeze(plan);
Object.freeze(window.RoyalHisabRelease.plans);
