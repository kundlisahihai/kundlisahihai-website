// Kundli Sahi Hai — Public Frontend Configuration
// Note: Only put PUBLIC/PUBLISHABLE keys here. NEVER put Supabase service_role or secret keys here.
window.KSH_CONFIG = {
  API_BASE_URL: "https://kundli-sahi-hai-api.onrender.com",
  N8N_APPROVE_WEBHOOK_URL: "https://kundlisahihai.app.n8n.cloud/webhook/kundli-approve-deliver",
  SUPABASE_URL: "https://xkihqbgowbkddpfkpssu.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_mjMY8dCFZenG-w2DA8gMFg_aGSqGttS", // Supabase -> Project Settings -> API -> anon/publishable key यहाँ पेस्ट करें
  RAZORPAY_KEY_ID: "",
  RAZORPAY_PAYMENT_LINK: "https://rzp.io/rzp/TcqGo1fh",
  WHATSAPP_CHANNEL_URL: "https://whatsapp.com/channel/", // अपना आधिकारिक WhatsApp Channel लिंक यहाँ डालें
  FACE_TO_FACE_FEE: 1000,          // प्रत्यक्ष भेंट शुल्क (जब चाहें यहाँ बदलें)
  FACE_TO_FACE_DURATION: "30 मिनट", // स्लॉट अवधि
  FACE_TO_FACE_SLOTS: [            // 30-मिनट के स्लॉट्स (जब चाहें जोड़ें/बदलें)
    "10:00 – 10:30 AM",
    "10:30 – 11:00 AM",
    "11:00 – 11:30 AM",
    "11:30 – 12:00 PM",
    "04:00 – 04:30 PM",
    "04:30 – 05:00 PM",
    "05:00 – 05:30 PM",
    "05:30 – 06:00 PM"
  ]
};
