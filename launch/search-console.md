# Google-এ সাইট দেখানো (Search Console)

একবার করলেই হয়। আপনার Google account লাগবে।

1. https://search.google.com/search-console খুলে লগইন করুন।
2. **Add property** চাপুন, তারপর ডান পাশের **URL prefix** বেছে নিন।
3. এই ঠিকানা দিন: `https://saklinemustak13.github.io/nihongo-setu/`
4. **HTML tag** অংশ খুলুন। এমন একটা লাইন দেখাবে: `<meta name="google-site-verification" content="abc123..." />`
5. শুধু `content="..."`-এর ভেতরের কোডটা কপি করে `config.js` ফাইলের `googleVerification: ""`-এর মধ্যে বসান। তারপর commit করুন।
6. ২–৩ মিনিট পরে Search Console-এ ফিরে **Verify** চাপুন।
7. বাঁ পাশে **Sitemaps** খুলে `sitemap.xml` লিখে **Submit** চাপুন।

Google-এ পাতা আসতে কয়েক দিন থেকে কয়েক সপ্তাহ লাগতে পারে। কোডটা `config.js` থেকে মুছবেন না, মুছলে যাচাই বাতিল হয়।
