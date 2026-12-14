// N5 grammar points that are not in the 25 lessons or the N5 review list (v1.6).
// Shape: {p, en, bn, j (example), h (example in hiragana), men, mbn}. All examples are original to Nihongo Setu.
const G=(p,en,bn,j,h,men,mbn)=>({p,en,bn,j,h,men,mbn});
module.exports=[
G("～ね／～よ","At the end of a sentence: ね asks the listener to agree (“isn't it?”); よ tells the listener something new.","বাক্যের শেষে: ね দিয়ে শ্রোতার সম্মতি চাওয়া হয় (“তাই না?”); よ দিয়ে শ্রোতাকে নতুন কিছু জানানো হয়।",
 "今日は暑いですね。この店のカレーはおいしいですよ。","きょうは あついですね。この みせの かれーは おいしいですよ。","It's hot today, isn't it? The curry at this shop is good, you know.","আজ গরম, তাই না? এই দোকানের কারি কিন্তু মজার।"),
G("疑問詞＋も ～ない（だれも・何も・どこへも）","Question word + も with a negative verb means “nobody, nothing, nowhere”.","প্রশ্নবোধক শব্দ + も আর না-বাচক ক্রিয়া: “কেউ না, কিছু না, কোথাও না”।",
 "日曜日はどこへも行きませんでした。","にちようびは どこへも いきませんでした。","I didn't go anywhere on Sunday.","রবিবার কোথাও যাইনি।"),
G("疑問詞＋が（だれが・何が）","A question word that is the subject takes が, not は. The answer also uses が.","প্রশ্নবোধক শব্দ যখন কর্তা, তখন は না, が বসে। উত্তরেও が থাকে।",
 "だれが来ましたか。―田中さんが来ました。","だれが きましたか。―たなかさんが きました。","Who came? — Mr. Tanaka came.","কে এসেছিল? —তানাকা সাহেব এসেছিলেন।"),
G("Ｎだけ","Only. Put だけ right after the thing you limit.","শুধু। যেটাকে সীমিত করছেন, তার ঠিক পরে だけ বসান।",
 "朝ごはんはパンだけ食べました。","あさごはんは ぱんだけ たべました。","I only ate bread for breakfast.","সকালের নাস্তায় শুধু রুটি খেয়েছি।"),
G("（時刻）ごろ","About, around (a point in time). Use ごろ with clock times and dates.","প্রায়, আশেপাশে (সময়ের বিন্দু)। ঘড়ির সময় আর তারিখের সাথে ごろ।",
 "毎晩十一時ごろ寝ます。","まいばん じゅういちじごろ ねます。","I go to bed at about eleven every night.","প্রতি রাতে প্রায় ১১টার দিকে ঘুমাই।"),
G("（数量・期間）ぐらい","About, roughly (an amount or a length of time).","প্রায়, মোটামুটি (পরিমাণ বা সময়ের দৈর্ঘ্য)।",
 "駅まで歩いて十分ぐらいです。","えきまで あるいて じゅっぷんぐらいです。","It's about ten minutes on foot to the station.","স্টেশন পর্যন্ত হেঁটে প্রায় দশ মিনিট।"),
G("ぜんぜん ～ない","Not at all. ぜんぜん goes with a negative.","একদমই না। ぜんぜん না-বাচকের সাথে বসে।",
 "テレビはぜんぜん見ません。","てれびは ぜんぜん みません。","I don't watch TV at all.","আমি একদমই টিভি দেখি না।"),
G("Ｎを ください／Ｎを（数）ください","Asking for something in a shop: thing + を + (how many) + ください.","দোকানে কিছু চাইতে: জিনিস + を + (কয়টা) + ください।",
 "このりんごを三つください。","この りんごを みっつ ください。","Three of these apples, please.","এই আপেল তিনটা দিন।"),
G("～は どうですか","Asking how something is, or offering it: “How about …?”","কোনো কিছু কেমন জানতে, বা কিছু দিতে চাইলে: “… কেমন?”",
 "日本の生活はどうですか。","にほんの せいかつは どうですか。","How is life in Japan?","জাপানের জীবন কেমন লাগছে?"),
G("（場所）を Ｖ（通る・散歩する・出る）","を with movement verbs marks the place you move through or leave.","চলার ক্রিয়ার সাথে を: যে জায়গা দিয়ে যান বা যেখান থেকে বের হন।",
 "毎朝八時に家を出ます。","まいあさ はちじに いえを でます。","I leave home at eight every morning.","প্রতিদিন সকাল ৮টায় বাসা থেকে বের হই।"),
G("（乗り物・場所）に 乗る／入る","に marks what you get on or go into: 電車に乗る, 部屋に入る.","যেটাতে ওঠেন বা যেখানে ঢোকেন, সেটার পরে に: 電車に乗る, 部屋に入る।",
 "駅で電車に乗りました。","えきで でんしゃに のりました。","I got on the train at the station.","স্টেশনে ট্রেনে উঠলাম।"),
G("（人）に 会う／電話する","With 会う (meet) and 電話する (call), the person takes に.","会う (দেখা করা) আর 電話する (ফোন করা)-এর সাথে মানুষের পরে に।",
 "あした友達に会います。","あした ともだちに あいます。","I'm meeting a friend tomorrow.","কাল একজন বন্ধুর সাথে দেখা করব।"),
G("どうやって","How, by what way. Asks for the way or the method.","কীভাবে। পথ বা পদ্ধতি জানতে চাইলে।",
 "空港までどうやって行きますか。","くうこうまで どうやって いきますか。","How do you get to the airport?","এয়ারপোর্টে কীভাবে যাবেন?"),
G("ぜんぶで（合計）","In total. Used when you add up a price or a number.","সব মিলিয়ে। দাম বা সংখ্যা যোগ করে বলতে।",
 "ぜんぶで千五百円です。","ぜんぶで せんごひゃくえんです。","That's 1,500 yen in total.","সব মিলিয়ে ১৫০০ ইয়েন।")
];
