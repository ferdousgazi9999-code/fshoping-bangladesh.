FSHOPING BANGLADESH — সেটআপ গাইড
=================================

এই প্যাকেজে আছে:
- index.html: কাস্টমারদের শপিং ওয়েবসাইট
- admin.html: অ্যাডমিন লগইন ও ড্যাশবোর্ড
- app.js / admin.js: শপিং ও অর্ডার ব্যবস্থাপনা
- firebase-config.js: Firebase সংযোগের জায়গা
- firestore.rules: ডেটাবেজের নিরাপত্তা নিয়ম

গুরুত্বপূর্ণ:
ওয়েবসাইটের ফাইল তৈরি হয়েছে, কিন্তু লাইভ অর্ডার চালু করতে Firebase সেটআপ করতে হবে।
এটি একবার করতে হবে। Firebase-এর বিনামূল্যের Spark plan দিয়ে শুরু করা যায়।
Google/Firebase-এর ফ্রি সীমা ও শর্ত পরিবর্তন হতে পারে।

ধাপ ১ — Firebase প্রজেক্ট
1. https://console.firebase.google.com খুলুন।
2. Add project চাপুন। নতুন প্রজেক্টের নাম দিন FShoping-Bangladesh।
3. প্রজেক্ট তৈরি হলে Build > Firestore Database > Create database।
4. Production mode বেছে নিন (নিচের Rules বসাবেন)।
5. Build > Authentication > Get started > Sign-in method থেকে Email/Password চালু করুন।
6. Authentication > Users > Add user দিয়ে নিজের অ্যাডমিন ইমেইল ও শক্ত পাসওয়ার্ড তৈরি করুন।
   এই ইমেইলটি ব্যক্তিগত রাখুন; কাস্টমারদের দেবেন না।

ধাপ ২ — Web App কনফিগ
1. Firebase Project Overview-এর পাশে ⚙ > Project settings > General।
2. Your apps থেকে Web (</>) বেছে অ্যাপের নাম দিন FShoping Website।
3. Firebase SDK config থেকে apiKey, authDomain, projectId, storageBucket,
   messagingSenderId, appId কপি করুন।
4. এই ZIP-এর firebase-config.js খুলে PASTE_... জায়গাগুলো নিজের তথ্য দিয়ে বদলান।
   apiKey-তে "AIza..."-এর মতো মান বসবে। পুরো object-এর key ঠিক রাখবেন।

ধাপ ৩ — ডেটাবেজ নিরাপত্তা
1. Firestore Database > Rules খুলুন।
2. এই ZIP-এর firestore.rules-এর সম্পূর্ণ লেখা কপি করে Rules-এ পেস্ট করুন।
3. ADMIN_EMAIL_HERE-এর জায়গায় ধাপ ১-এ তৈরি করা অ্যাডমিন ইমেইল বসান।
4. Publish চাপুন।
   এই নিয়মে কাস্টমার অর্ডার জমা দিতে পারবে, কিন্তু অর্ডার পড়তে পারবে শুধু অ্যাডমিন।

ধাপ ৪ — ওয়েবসাইট প্রকাশ
সহজ পদ্ধতি: GitHub Pages
1. https://github.com এ অ্যাকাউন্ট খুলুন/লগইন করুন।
2. New repository তৈরি করুন, নাম দিন fshoping-bangladesh এবং Public রাখুন।
3. ZIP Extract করে সব ফাইল repository-র মূল জায়গায় Upload files দিয়ে আপলোড ও Commit করুন।
4. Repository > Settings > Pages > Deploy from a branch > main > /(root) > Save।
5. কিছুক্ষণ পর GitHub Pages-এর দেওয়া ওয়েব ঠিকানা চালু হবে।
6. ওয়েবসাইট: https://YOUR-USERNAME.github.io/fshoping-bangladesh/
   অ্যাডমিন: https://YOUR-USERNAME.github.io/fshoping-bangladesh/admin.html

ব্যবহার:
- অ্যাডমিন প্যানেলে নিজের তৈরি ইমেইল/পাসওয়ার্ড দিয়ে লগইন করুন।
- পণ্য ম্যানেজ ট্যাবে গিয়ে পণ্যের নাম, দাম, ক্যাটাগরি, ছবির URL ও বিবরণ যোগ করুন।
- অর্ডারসমূহ ট্যাবে নতুন অর্ডার দেখুন এবং স্ট্যাটাস আপডেট করুন।
- কাস্টমার সাইটে পণ্য দেখাবে; অর্ডার Firestore-এ জমা হবে।

ছবি:
পণ্যের ছবির জন্য সরাসরি HTTPS image URL ব্যবহার করুন। পরের সংস্করণে Firebase Storage আপলোড যুক্ত করা যেতে পারে।

নিরাপত্তা:
- অ্যাডমিন পাসওয়ার্ড কাউকে দেবেন না।
- Firestore Rules-এ নিজের অ্যাডমিন ইমেইল ঠিক বসান।
- Rules কখনো allow read, write: if true করে রাখবেন না।
- Firebase config ওয়েবসাইটে দেখা যেতে পারে; ডেটার নিরাপত্তা Rules দিয়ে নিয়ন্ত্রণ হয়।
- লাইভ করার আগে নিজে একটি পরীক্ষামূলক অর্ডার দিয়ে Admin-এ দেখা যাচ্ছে কি না যাচাই করুন।
