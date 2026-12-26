// Builds the Nihongo Setu static site (Bangla at the root, English in en/) into site/. Run: npm run build
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "site");

const T = {
  home:{en:"Home",bn:"হোম"},vocab:{en:"Vocabulary",bn:"শব্দ"},grammar:{en:"Grammar",bn:"গ্রামার"},practice:{en:"Listening & Reading",bn:"শোনা ও পড়া"},exams:{en:"Exams",bn:"পরীক্ষা"},help:{en:"Help",bn:"সাহায্য"},
  heroT:{en:"Learn Japanese in English or simple Bangla",bn:"ইংরেজি বা সহজ বাংলায় জাপানি শিখুন"},
  heroP:{en:"From your first あ to JLPT N1. Every lesson and every exam is explained in the language you understand best.",bn:"প্রথম あ থেকে JLPT N1 পর্যন্ত। প্রতিটা পাঠ আর পরীক্ষা বোঝানো হয়েছে আপনার সবচেয়ে সহজ ভাষায়।"},
  cta1:{en:"Start learning",bn:"শেখা শুরু করুন"},cta2:{en:"Exam guide",bn:"পরীক্ষার তথ্য"},
  startT:{en:"Start here",bn:"এখান থেকে শুরু করুন"},whoT:{en:"Who this is for",bn:"কাদের জন্য"},
  lvlT:{en:"Your path: N5 to N1",bn:"আপনার পথ: N5 থেকে N1"},lvlP:{en:"Study times are rough guides for a regular learner.",bn:"সময়গুলো মোটামুটি হিসাব। সবার জন্য একরকম না।"},
  vocabT:{en:"Vocabulary cards",bn:"শব্দের কার্ড"},vocabP:{en:"Read the word and its hiragana, then read the example sentence out loud.",bn:"শব্দ আর তার hiragana পড়ুন, তারপর উদাহরণটা জোরে জোরে পড়ুন।"},
  sample:{en:"Sample N5 lessons. More words and levels are coming.",bn:"এগুলো N5-এর নমুনা পাঠ। আরও শব্দ ও লেভেল আসছে।"},
  gramT:{en:"Grammar lessons",bn:"গ্রামার পাঠ"},gramP:{en:"Each point: the pattern, a short explanation, an example, common mistakes, and practice.",bn:"প্রতিটা পাঠে আছে: Pattern, ছোট ব্যাখ্যা, উদাহরণ, সাধারণ ভুল আর অনুশীলন।"},
  pracT:{en:"Listening & reading",bn:"শোনা ও পড়া"},pracP:{en:"Try to answer first. Then open the answer to check.",bn:"আগে নিজে উত্তর দেওয়ার চেষ্টা করুন। তারপর উত্তর খুলে মিলিয়ে নিন।"},
  audioSoon:{en:"Audio coming soon. For now, read the conversation.",bn:"শব্দ (audio) শিগগিরই আসছে। এখন কথোপকথনটা পড়ুন।"},
  examT:{en:"Japanese exams, explained simply",bn:"জাপানি ভাষার পরীক্ষা, সহজ করে"},examP:{en:"Which test do you need? Read each one below.",bn:"আপনার কোন পরীক্ষা লাগবে? নিচে একটা একটা করে পড়ুন।"},
  newsT:{en:"New from August 2026:",bn:"আগস্ট ২০২৬ থেকে নতুন নিয়ম:"},
  newsP:{en:"For Japanese language school applications, JFT-Basic A1 or higher now counts the same as JLPT N5 or higher (Embassy of Japan in Bangladesh).",bn:"জাপানের ভাষা স্কুলে আবেদন করতে JFT-Basic A1 বা তার বেশি থাকলে সেটা JLPT N5-এর মতোই ধরা হবে (বাংলাদেশে জাপান দূতাবাস)।"},
  helpT:{en:"Help",bn:"সাহায্য"},
  trans:{en:"Show the Japanese text",bn:"জাপানি লেখাটা দেখুন"},ans:{en:"Show answer",bn:"উত্তর দেখুন"},answer:{en:"Answer",bn:"উত্তর"},
  meanW:{en:"Meaning",bn:"অর্থ"},exL:{en:"Example",bn:"উদাহরণ"},
  gExp:{en:"Explanation",bn:"সহজ ব্যাখ্যা"},gEx:{en:"Example",bn:"উদাহরণ"},gMis:{en:"Common mistake",bn:"সাধারণ ভুল"},gPr:{en:"Practice",bn:"অনুশীলন"},
  lis:{en:"Listening",bn:"শোনা"},rea:{en:"Reading",bn:"পড়া"},official:{en:"Official website",bn:"Official website"},
  foot:{en:"Nihongo Setu · Exam information checked December 2026. Dates, fees and rules can change, so always confirm on the official websites.",bn:"নিহোঙ্গো সেতু · পরীক্ষার তথ্য ডিসেম্বর ২০২৬-এ মিলিয়ে দেখা। তারিখ, ফি আর নিয়ম বদলাতে পারে, তাই সবসময় official website-এ মিলিয়ে নিন।"}
};
const STEPS=[{en:"Choose English or বাংলা at the top.",bn:"উপরে English বা বাংলা বেছে নিন।"},{en:"Learn a few new words every day.",bn:"প্রতিদিন কয়েকটা নতুন শব্দ শিখুন।"},{en:"Read one grammar point, then answer its questions.",bn:"একটা গ্রামার পড়ুন, তারপর প্রশ্নগুলোর উত্তর দিন।"},{en:"Practice listening and reading.",bn:"শোনা আর পড়া অনুশীলন করুন।"},{en:"Pick your exam and plan your date.",bn:"কোন পরীক্ষা দেবেন ঠিক করুন, তারিখ ঠিক করুন।"}];
const WHO=[{en:"Bangladeshi students who want to study in Japan",bn:"যারা জাপানে পড়তে যেতে চান"},{en:"Japanese language school students",bn:"জাপানি ভাষা স্কুলের ছাত্রছাত্রী"},{en:"Students preparing for JLPT N5–N1",bn:"যারা JLPT N5–N1 দেবেন"},{en:"People preparing to work in Japan or for SSW",bn:"যারা জাপানে চাকরি বা SSW-এর জন্য তৈরি হচ্ছেন"},{en:"Complete beginners. No Japanese needed to start.",bn:"একদম নতুনরা। শুরু করতে কোনো জাপানি জানা লাগবে না।"},{en:"International students already living in Japan",bn:"যারা এখন জাপানে থাকেন"}];
const LV=[["N5",{en:"Beginner. Hiragana, katakana, first words. About 3–6 months.",bn:"একদম শুরু। Hiragana, Katakana, সহজ শব্দ। মোটামুটি ৩–৬ মাস।"}],["N4",{en:"Simple daily conversation. Enough for SSW.",bn:"দৈনন্দিন সহজ কথা। SSW-এর জন্য যথেষ্ট।"}],["N3",{en:"Middle level. Everyday Japan life gets easier.",bn:"মাঝামাঝি। জাপানে রোজকার জীবন সহজ হয়।"}],["N2",{en:"University and most office jobs.",bn:"University আর বেশিরভাগ অফিসের চাকরি।"}],["N1",{en:"Advanced. News, books, business Japanese.",bn:"সবচেয়ে উঁচু। খবর, বই, ব্যবসার জাপানি।"}]];
const V=[
["学生","がくせい",{en:"student",bn:"ছাত্র / ছাত্রী"},"私は学生です。","わたしは がくせいです。",{en:"I am a student.",bn:"আমি একজন ছাত্র।"}],
["学校","がっこう",{en:"school",bn:"স্কুল"},"学校は駅の近くです。","がっこうは えきの ちかくです。",{en:"The school is near the station.",bn:"স্কুলটা স্টেশনের কাছে।"}],
["先生","せんせい",{en:"teacher",bn:"শিক্ষক (স্যার / ম্যাডাম)"},"田中先生はやさしいです。","たなかせんせいは やさしいです。",{en:"Tanaka sensei is kind.",bn:"তানাকা স্যার খুব ভালো মনের মানুষ।"}],
["水","みず",{en:"water",bn:"পানি"},"水をください。","みずを ください。",{en:"Water, please.",bn:"একটু পানি দিন।"}],
["食べる","たべる",{en:"to eat",bn:"খাওয়া"},"毎朝パンを食べます。","まいあさ ぱんを たべます。",{en:"I eat bread every morning.",bn:"আমি প্রতিদিন সকালে রুটি খাই।"}],
["行く","いく",{en:"to go",bn:"যাওয়া"},"来月、日本へ行きます。","らいげつ、にほんへ いきます。",{en:"I will go to Japan next month.",bn:"আমি সামনের মাসে জাপানে যাব।"}],
["駅","えき",{en:"station",bn:"স্টেশন"},"駅はどこですか。","えきは どこですか。",{en:"Where is the station?",bn:"স্টেশন কোথায়?"}],
["電車","でんしゃ",{en:"train",bn:"ট্রেন"},"電車で学校へ行きます。","でんしゃで がっこうへ いきます。",{en:"I go to school by train.",bn:"আমি ট্রেনে করে স্কুলে যাই।"}],
["アルバイト","あるばいと",{en:"part-time job",bn:"পার্ট-টাইম কাজ"},"週に三日アルバイトをします。","しゅうに みっか あるばいとを します。",{en:"I work part-time three days a week.",bn:"আমি সপ্তাহে তিন দিন পার্ট-টাইম কাজ করি।"}],
["高い","たかい",{en:"expensive; tall",bn:"দামি; উঁচু"},"このかばんは高いです。","この かばんは たかいです。",{en:"This bag is expensive.",bn:"এই ব্যাগটার দাম অনেক।"}],
["安い","やすい",{en:"cheap",bn:"সস্তা"},"百円ショップは安いです。","ひゃくえん しょっぷは やすいです。",{en:"100-yen shops are cheap.",bn:"১০০ ইয়েনের দোকানে জিনিস সস্তা।"}],
["分かる","わかる",{en:"to understand",bn:"বোঝা"},"日本語が少し分かります。","にほんごが すこし わかります。",{en:"I understand a little Japanese.",bn:"আমি একটু একটু জাপানি বুঝি।"}]];
const G=[
{p:"Vて ＋ から",e:{en:"Use this when you finish one action first, then do another.",bn:"একটা কাজ শেষ করে তারপর আরেকটা কাজ করলে এটা ব্যবহার হয়।"},j:"手を洗ってから、ご飯を食べます。",h:"てを あらってから、ごはんを たべます。",m:{en:"I wash my hands, then I eat.",bn:"আমি হাত ধুয়ে তারপর খাই।"},x:{en:"Use the te-form before から. 洗うから (dictionary form) means “because I wash”, which is different.",bn:"から-র আগে verb-এর て form লাগবে। 洗うから লিখলে মানে হয় “কারণ ধুই”। সেটা আলাদা কথা।"},
q:[{q:"宿題を＿＿から、テレビを見ます。",o:["します","して","した"],a:1,f:{en:"して is the te-form of します.",bn:"します-এর て form হলো して।"}},{q:"シャワーを浴びてから寝ます。",o:[{en:"I sleep after taking a shower.",bn:"গোসল করে তারপর ঘুমাই।"},{en:"I take a shower after sleeping.",bn:"ঘুম থেকে উঠে গোসল করি।"},{en:"I sleep because I shower.",bn:"গোসল করি বলে ঘুমাই।"}],a:0,f:{en:"The action before てから happens first.",bn:"てから-র আগের কাজটা আগে হয়।"}}]},
{p:"Vます ＋ たいです",e:{en:"Say what you want to do. Remove ます from the verb and add たいです.",bn:"আপনি কী করতে চান, সেটা বলতে। Verb থেকে ます বাদ দিয়ে たいです লাগান।"},j:"日本で働きたいです。",h:"にほんで はたらきたいです。",m:{en:"I want to work in Japan.",bn:"আমি জাপানে কাজ করতে চাই।"},x:{en:"たい is for your own wish. Don't use it directly for other people: 先生は帰りたいです sounds wrong.",bn:"たい শুধু নিজের ইচ্ছার কথা বলতে। অন্য কারো ইচ্ছা এভাবে সরাসরি বলা হয় না। 先生は帰りたいです শুনতে ভুল লাগে।"},
q:[{q:"すしを＿＿たいです。",o:["食べ","食べる","食べて"],a:0,f:{en:"食べます → remove ます → 食べ + たい.",bn:"食べます থেকে ます বাদ দিলে 食べ, তারপর たい।"}},{q:"どこへ行きたいですか。",o:[{en:"Where do you want to go?",bn:"কোথায় যেতে চান?"},{en:"Where did you go?",bn:"কোথায় গিয়েছিলেন?"},{en:"Where are you now?",bn:"এখন কোথায় আছেন?"}],a:0,f:{en:"行きたい = want to go.",bn:"行きたい মানে যেতে চাওয়া।"}}]},
{p:"Vない ＋ でください",e:{en:"Ask someone politely not to do something.",bn:"কাউকে ভদ্রভাবে কোনো কাজ না করতে বলার জন্য।"},j:"ここで写真を撮らないでください。",h:"ここで しゃしんを とらないでください。",m:{en:"Please don't take photos here.",bn:"এখানে ছবি তুলবেন না।"},x:{en:"Don't mix it up with てください. 撮ってください = “please take”. 撮らないでください = “please don't take”.",bn:"てください-র সাথে গুলিয়ে ফেলবেন না। 撮ってください মানে “ছবি তুলুন”, আর 撮らないでください মানে “ছবি তুলবেন না”।"},
q:[{q:"電車の中で電話を＿＿。",o:["しないでください","してください","しません"],a:0,f:{en:"On Japanese trains, phone calls are not polite.",bn:"জাপানের ট্রেনে ফোনে কথা বলা ভালো চোখে দেখা হয় না।"}},{q:"遅れないでください。",o:[{en:"Please don't be late.",bn:"দেরি করবেন না।"},{en:"Please be late.",bn:"দেরি করে আসুন।"},{en:"I am not late.",bn:"আমার দেরি হয়নি।"}],a:0,f:{en:"遅れる = to be late. ない + でください = please don't.",bn:"遅れる মানে দেরি করা। ないでください মানে “করবেন না”।"}}]}];
const P=[
{t:"lis",i:{en:"Listen. Where will the person go tomorrow?",bn:"শুনুন। লোকটা কাল কোথায় যাবে?"},tr:"すみません。明日の朝、病院へ行きます。だから、学校を休みます。",o:[{en:"School",bn:"স্কুল"},{en:"Hospital",bn:"হাসপাতাল"},{en:"Station",bn:"স্টেশন"}],a:1,x:{en:"He says 病院へ行きます, “I will go to the hospital”, so he will miss school (学校を休みます).",bn:"সে বলেছে 病院へ行きます, মানে “হাসপাতালে যাব”। তাই স্কুলে যাবে না (学校を休みます)।"}},
{t:"lis",i:{en:"Listen at the shop. How much will the person pay in total?",bn:"দোকানের কথা শুনুন। লোকটা মোট কত দেবে?"},tr:"このりんごは一つ百円です。じゃあ、三つください。",o:["100円","300円","3円"],a:1,x:{en:"One apple is 100 yen. He wants three (三つ). 100 × 3 = 300 yen.",bn:"একটা আপেল ১০০ ইয়েন। সে চেয়েছে তিনটা (三つ)। ১০০ × ৩ = ৩০০ ইয়েন।"}},
{t:"rea",i:{en:"Read. What does Rafi do on weekends?",bn:"পড়ুন। রাফি ছুটির দিনে কী করে?"},jp:"私はラフィです。バングラデシュのダッカから来ました。今、東京の日本語学校で勉強しています。週末はコンビニでアルバイトをします。",tr:"わたしは らふぃです。ばんぐらでしゅの だっかから きました。いま、とうきょうの にほんごがっこうで べんきょうしています。しゅうまつは こんびにで あるばいとを します。",o:[{en:"He studies at school",bn:"স্কুলে পড়ে"},{en:"He works part-time at a convenience store",bn:"কনভিনিয়েন্স স্টোরে পার্ট-টাইম কাজ করে"},{en:"He goes back to Dhaka",bn:"ঢাকায় ফিরে যায়"}],a:1,x:{en:"週末 = weekend. コンビニでアルバイト = part-time job at a convenience store.",bn:"週末 মানে সপ্তাহের ছুটির দিন। コンビニでアルバイト মানে কনভিনিয়েন্স স্টোরে পার্ট-টাইম কাজ।"}},
{t:"rea",i:{en:"Read this notice from an apartment. When do you put out burnable trash?",bn:"বাসার নোটিশটা পড়ুন। পোড়ানো যায় এমন ময়লা কবে ফেলবেন?"},jp:"ごみの日：燃えるごみは月曜日と木曜日です。朝8時までに出してください。",tr:"ごみの ひ：もえるごみは げつようびと もくようびです。あさ 8じまでに だしてください。",o:[{en:"Monday and Thursday, before 8 a.m.",bn:"সোমবার আর বৃহস্পতিবার, সকাল ৮টার আগে"},{en:"Every day",bn:"প্রতিদিন"},{en:"Monday and Thursday, after 8 p.m.",bn:"সোমবার আর বৃহস্পতিবার, রাত ৮টার পরে"}],a:0,x:{en:"月曜日 = Monday, 木曜日 = Thursday. 8時までに = by 8 o'clock.",bn:"月曜日 = সোমবার, 木曜日 = বৃহস্পতিবার। 8時までに মানে “৮টার আগে”।"}}];
const QH={what:{en:"What is this exam?",bn:"এই পরীক্ষা কী?"},why:{en:"Why take it?",bn:"কেন এই পরীক্ষা দিতে হয়?"},who:{en:"Who can take it?",bn:"কারা দিতে পারে?"},use:{en:"What is the certificate used for?",bn:"কোন কাজে এই certificate লাগে?"},hard:{en:"How hard is it?",bn:"পরীক্ষা কতটা কঠিন?"},parts:{en:"What are the sections?",bn:"পরীক্ষার কোন কোন অংশ থাকে?"},reg:{en:"How to register",bn:"কীভাবে registration করবেন?"},where:{en:"Where and when (Bangladesh / Japan)",bn:"কোথায় ও কখন (বাংলাদেশ / জাপান)"}};
const E=[
{n:"JLPT",s:"Japanese-Language Proficiency Test",l:[["jlpt.jp","https://www.jlpt.jp/e/"],["JEES (Japan)","https://info.jees-jlpt.jp/"],["JUAAB (Bangladesh)","https://juaabjlpt-bd.org/"]],d:{
what:{en:"The best-known Japanese test in the world. It checks how well you read and listen. Levels go from N5 (easiest) to N1 (hardest). Run by the Japan Foundation and JEES.",bn:"জাপানি ভাষার সবচেয়ে পরিচিত পরীক্ষা। আপনি কতটা পড়ে আর শুনে বোঝেন, সেটা দেখে। লেভেল N5 (সবচেয়ে সহজ) থেকে N1 (সবচেয়ে কঠিন)। Japan Foundation আর JEES এই পরীক্ষা নেয়।"},
why:{en:"Schools, companies and immigration in Japan know this certificate best.",bn:"জাপানের স্কুল, কোম্পানি আর immigration এই certificate সবচেয়ে বেশি চেনে।"},
who:{en:"Anyone whose first language is not Japanese.",bn:"যাদের মাতৃভাষা জাপানি না, সবাই।"},
use:{en:"Language school admission (N5 or higher), university, jobs, and SSW (N4 or higher meets the Japanese rule).",bn:"ভাষা স্কুলে ভর্তি (N5 বা বেশি), university, চাকরি, আর SSW (N4 বা বেশি হলে ভাষার শর্ত পূরণ হয়)।"},
hard:{en:"N5 is fine for beginners after a few months. N3 is middle level. N1 is hard even for students living in Japan. Every level is out of 180. Pass marks (total): N1 100, N2 90, N3 95, N4 90, N5 80, and you also need the minimum in every section (19, or 38 for the N4/N5 language knowledge + reading section).",bn:"কয়েক মাস পড়লে N5 পারা যায়। N3 মাঝামাঝি। N1 জাপানে থাকা ছাত্রদের জন্যও কঠিন। সব লেভেলে মোট ১৮০ নম্বর। পাস নম্বর (মোট): N1 ১০০, N2 ৯০, N3 ৯৫, N4 ৯০, N5 ৮০। সাথে প্রতিটা অংশে ন্যূনতম নম্বরও লাগবে (১৯; N4/N5-এর ভাষাজ্ঞান + রিডিং অংশে ৩৮)।"},
parts:{en:"N5–N3 have three test sections: Vocabulary · Grammar & Reading · Listening (N5: 20 + 40 + 30 min, N4: 25 + 55 + 35, N3: 30 + 70 + 40). N2 and N1 have two: Language knowledge & Reading · Listening (N2: 105 + 50 min, N1: 110 + 55). Multiple choice on paper.",bn:"N5–N3-এ তিনটা অংশ: শব্দ · গ্রামার ও রিডিং · লিসেনিং (N5: ২০ + ৪০ + ৩০ মিনিট, N4: ২৫ + ৫৫ + ৩৫, N3: ৩০ + ৭০ + ৪০)। N2 আর N1-এ দুইটা: ভাষাজ্ঞান ও রিডিং · লিসেনিং (N2: ১০৫ + ৫০ মিনিট, N1: ১১০ + ৫৫)। কাগজে MCQ পরীক্ষা।"},
reg:{en:"Bangladesh: register online on JUAAB's JLPT site (juaabjlpt-bd.org). JUAAB has run the JLPT in Dhaka for the Japan Foundation since 2000. Fee for December 2026: 4,356 taka. Japan: register on MyJLPT (JEES website). Fee: ¥7,500. For the July 2026 test, applications were open from March 17 to April 7, 2026, so expect a short window about three months before the test.",bn:"বাংলাদেশে: JUAAB-এর JLPT site-এ (juaabjlpt-bd.org) online-এ registration করুন। JUAAB ২০০০ সাল থেকে Japan Foundation-এর হয়ে ঢাকায় JLPT নেয়। ডিসেম্বর ২০২৬-এর ফি: ৪,৩৫৬ টাকা। জাপানে: MyJLPT-তে (JEES-এর website) আবেদন। ফি ৭,৫০০ ইয়েন। জুলাই ২০২৬-এর পরীক্ষার আবেদন ছিল ১৭ মার্চ থেকে ৭ এপ্রিল ২০২৬, মানে পরীক্ষার প্রায় তিন মাস আগে অল্প কয়েক সপ্তাহ সময় থাকে।"},
where:{en:"Twice a year, on a Sunday in early July and early December (2026: July 5 and December 6). 2027 dates are not announced yet: check the official site. Bangladesh: Dhaka (JUAAB, 28 Indira Road, Farmgate; phone 01734-054572 or 01749-762539); the exam hall is sent by email. Check JUAAB's site for which months are held in Dhaka. Japan: many cities. Results of the December test come in late February.",bn:"বছরে দুইবার, জুলাই আর ডিসেম্বরের শুরুর দিকে রবিবারে (২০২৬: ৫ জুলাই আর ৬ ডিসেম্বর)। ২০২৭-এর তারিখ এখনো ঘোষণা হয়নি, official site দেখুন। বাংলাদেশে: ঢাকা (JUAAB, ২৮ ইন্দিরা রোড, ফার্মগেট; ফোন 01734-054572 বা 01749-762539); পরীক্ষার হল email-এ জানানো হয়। ঢাকায় কোন মাসে পরীক্ষা হয়, JUAAB-এর site-এ দেখে নিন। জাপানে: অনেক শহরে। ডিসেম্বরের পরীক্ষার ফল আসে ফেব্রুয়ারির শেষে।"}}},
{n:"NAT-TEST",s:"Japanese Language NAT-TEST",l:[["nat-test.jp","https://www.nat-test.jp/en/about.html"],["Test centers & fees","https://www.nat-test.jp/testcenters.html"]],d:{
what:{en:"A Japanese test in the same style as the JLPT, with 5 levels: 5 (easiest) to 1 (hardest). Level 5 is like N5.",bn:"JLPT-এর মতোই একটা জাপানি পরীক্ষা। ৫টা লেভেল: ৫ (সহজ) থেকে ১ (কঠিন)। লেভেল ৫ মোটামুটি N5-এর মতো।"},
why:{en:"It is held many times a year (in Japan 6 times; in Bangladesh about once a month), and there is also a computer version (CBT). So you can get a certificate sooner than waiting for the JLPT.",bn:"বছরে অনেকবার হয় (জাপানে ৬ বার, বাংলাদেশে প্রায় প্রতি মাসে), আর computer-এ দেওয়ার ব্যবস্থাও (CBT) আছে। তাই JLPT-এর জন্য অপেক্ষা না করে আগেই certificate পাওয়া যায়।"},
who:{en:"Anyone whose first language is not Japanese.",bn:"যাদের মাতৃভাষা জাপানি না, সবাই।"},
use:{en:"Admission to many Japanese language schools, and checking your level before the JLPT.",bn:"অনেক জাপানি ভাষা স্কুলে ভর্তির জন্য, আর JLPT-এর আগে নিজের লেভেল দেখে নিতে।"},
hard:{en:"About the same as the matching JLPT level (level 4 ≈ N4 ≈ CEFR A2). To pass you need the pass mark in total and in each section; your score report shows both.",bn:"JLPT-এর সমান লেভেলের মতোই (লেভেল ৪ ≈ N4 ≈ CEFR A2)। পাস করতে মোট নম্বর আর প্রতিটা অংশে পাস নম্বর লাগে; score report-এ দুটোই লেখা থাকে।"},
parts:{en:"Like the JLPT. Levels 5–3: kanji & vocabulary · grammar & reading · listening. Levels 2–1: language knowledge · reading · listening.",bn:"JLPT-এর মতো। লেভেল ৫–৩: কানজি ও শব্দ · গ্রামার ও রিডিং · লিসেনিং। লেভেল ২–১: ভাষাজ্ঞান · রিডিং · লিসেনিং।"},
reg:{en:"Apply directly to a test center before its deadline (about 4 weeks before the test; seats can fill up earlier). Fee in Bangladesh: 4,000 taka on paper (PBT); the computer test (CBT) at Khulna is 3,500 taka. On test day, bring the same original ID you applied with (NID, passport or birth registration).",bn:"শেষ তারিখের আগে সরাসরি test center-এ আবেদন করুন (পরীক্ষার প্রায় ৪ সপ্তাহ আগে; সিট ভরে গেলে আগেই বন্ধ হতে পারে)। বাংলাদেশে ফি: কাগজের পরীক্ষা (PBT) ৪,০০০ টাকা; খুলনায় computer পরীক্ষা (CBT) ৩,৫০০ টাকা। পরীক্ষার দিন যে ID দিয়ে আবেদন করেছেন, সেটার আসল কপি আনবেন (NID, passport বা জন্ম নিবন্ধন)।"},
where:{en:"Bangladesh: Dhaka (run by ULSAI; test at South Point School and College, Baridhara) and Khulna University. The 2027 paper tests in Bangladesh are on Saturdays: Jan 16, Feb 13, Mar 13, Apr 10, May 8, Jun 12, Jul 24, Aug 21, Sep 11, Oct 23, Nov 6, Dec 11. The computer test (CBT) can be taken on many days at Dhaka and Khulna. Check the official site for the current list before you pay.",bn:"বাংলাদেশে: ঢাকা (ULSAI পরিচালিত; পরীক্ষা হয় বারিধারার South Point School and College-এ) আর খুলনা বিশ্ববিদ্যালয়। ২০২৭ সালে বাংলাদেশে কাগজের পরীক্ষা শনিবারে: ১৬ জানু, ১৩ ফেব্রু, ১৩ মার্চ, ১০ এপ্রিল, ৮ মে, ১২ জুন, ২৪ জুলাই, ২১ আগস্ট, ১১ সেপ্টে, ২৩ অক্টো, ৬ নভে, ১১ ডিসে। Computer পরীক্ষা (CBT) ঢাকা আর খুলনায় অনেক দিনে দেওয়া যায়। টাকা দেওয়ার আগে official site-এ এখনকার তালিকা দেখে নিন।"}}},
{n:"JFT-Basic",s:"Japan Foundation Test for Basic Japanese",l:[["jpf.go.jp/jft-basic","https://www.jpf.go.jp/jft-basic/e/"],["Prometric: fees by country","https://www.prometric-jp.com/en/ssw/exam/fee/"]],d:{
what:{en:"A 60-minute computer test by the Japan Foundation. It checks the Japanese you need for daily life and work in Japan. Scores go from 10 to 250. Since August 2026 the result shows one of three levels: A1 (145–174), A2.1 (175–199) or A2 (200–250).",bn:"Japan Foundation-এর ৬০ মিনিটের computer পরীক্ষা। জাপানে রোজকার জীবন আর কাজের জন্য যতটুকু জাপানি লাগে, সেটা দেখে। নম্বর ১০ থেকে ২৫০। আগস্ট ২০২৬ থেকে ফলাফলে তিনটা লেভেলের একটা দেখায়: A1 (১৪৫–১৭৪), A2.1 (১৭৫–১৯৯) বা A2 (২০০–২৫০)।"},
why:{en:"It is the main Japanese test for the SSW (Specified Skilled Worker) visa. 200 points or more means A2, which meets the SSW rule.",bn:"SSW (Specified Skilled Worker) visa-র জন্য এটাই প্রধান পরীক্ষা। ২০০ বা বেশি নম্বর মানে A2, এতে SSW-এর শর্ত পূরণ হয়।"},
who:{en:"People whose first language is not Japanese. To take it inside Japan, you need a Japanese residence status.",bn:"যাদের মাতৃভাষা জাপানি না। জাপানে বসে দিতে চাইলে জাপানের residence status লাগবে।"},
use:{en:"SSW work visa. From August 2026, A1 or higher also counts like JLPT N5 for language school (student visa) applications. From April 2027 it can also be used for the new Employment for Skill Development program (A1 is generally needed to start work).",bn:"SSW কাজের visa। আগস্ট ২০২৬ থেকে A1 বা বেশি থাকলে ভাষা স্কুলে (student visa) আবেদনের জন্য JLPT N5-এর মতো ধরা হয়। এপ্রিল ২০২৭ থেকে নতুন Employment for Skill Development (育成就労) program-এও ব্যবহার করা যাবে (কাজ শুরু করতে সাধারণত A1 লাগে)।"},
hard:{en:"Easier than the JLPT for most people, because it tests practical, daily Japanese. For SSW you need A2 (200 points or more).",bn:"বেশিরভাগ মানুষের কাছে JLPT-এর চেয়ে সহজ লাগে, কারণ এটা রোজকার কাজের জাপানি দেখে। SSW-এর জন্য A2 (২০০ বা বেশি নম্বর) লাগে।"},
parts:{en:"Script & vocabulary · Conversation & expression · Listening · Reading. All on a computer with headphones.",bn:"লেখা ও শব্দ · কথা ও প্রকাশ · শোনা · পড়া। সব computer-এ, headphone দিয়ে।"},
reg:{en:"Make a Prometric ID on Prometric's website, choose a date and center, then pay. Fee: 3,800 taka in Bangladesh (about 2% extra if you pay by e-wallet), ¥10,000 in Japan. You must wait 45 days between tests. After you score 200+, you cannot take it again.",bn:"Prometric-এর website-এ Prometric ID খুলুন, তারিখ আর center বেছে নিন, তারপর টাকা দিন। ফি: বাংলাদেশে ৩,৮০০ টাকা (e-wallet-এ দিলে প্রায় ২% বেশি), জাপানে ১০,০০০ ইয়েন। দুইবার পরীক্ষার মাঝে ৪৫ দিন অপেক্ষা করতে হয়। ২০০+ পেলে আর দেওয়া যায় না।"},
where:{en:"Bangladesh: Prometric test centers, many dates each year (see Prometric's center list). Japan: many cities. Your result shows on screen right after the test; the official result comes within 5 business days.",bn:"বাংলাদেশে: Prometric test center, বছরে অনেক তারিখ (Prometric-এর center list দেখুন)। জাপানে: অনেক শহরে। পরীক্ষা শেষেই screen-এ ফল দেখা যায়; অফিসিয়াল ফল আসে ৫ কর্মদিবসের মধ্যে।"}}}];
E.push(
{n:"EJU",s:"Examination for Japanese University Admission for International Students (日本留学試験)",l:[["jasso.go.jp/en/ryugaku/eju","https://www.jasso.go.jp/en/ryugaku/eju/index.html"],["2027 guide (JASSO, Japanese)","https://www.jasso.go.jp/ryugaku/eju/about/eju_guide/2027.html"]],d:{
what:{en:"A test run by JASSO for international students who want to enter a Japanese university at the undergraduate (bachelor's) level. It checks your Japanese and basic school subjects.",bn:"JASSO-এর পরীক্ষা, বিদেশি ছাত্রছাত্রীরা যারা জাপানের university-তে bachelor's-এ ভর্তি হতে চান তাদের জন্য। এতে জাপানি ভাষা আর স্কুলের মূল বিষয়গুলো দেখা হয়।"},
why:{en:"Many Japanese universities ask for EJU scores when you apply. Some even let you apply and get accepted from your home country using EJU scores. Students with high scores may get a scholarship chance.",bn:"অনেক university ভর্তির আবেদনে EJU-র নম্বর চায়। কিছু university দেশে বসেই EJU-র নম্বর দিয়ে ভর্তির সুযোগ দেয়। ভালো নম্বর পেলে scholarship-এর সুযোগও থাকে।"},
who:{en:"Anyone. There is no eligibility rule, and you can take it as many times as you want.",bn:"যে কেউ। কোনো যোগ্যতার শর্ত নেই, যতবার ইচ্ছা দেওয়া যায়।"},
use:{en:"University (bachelor's) admission in Japan. Scores stay valid for two years.",bn:"জাপানের university-তে bachelor's ভর্তি। নম্বর দুই বছর পর্যন্ত চলে।"},
hard:{en:"It is not pass/fail. Each university sets the score it wants. The Japanese part also includes writing a short essay.",bn:"পাস-ফেল নেই। প্রতিটা university নিজের চাওয়া নম্বর ঠিক করে। জাপানি অংশে ছোট একটা রচনাও লিখতে হয়।"},
parts:{en:"Choose 1–3 subjects your university asks for: Japanese as a Foreign Language (125 min; reading + listening 0–400, writing 0–50), Science (choose two of physics, chemistry, biology), Japan and the World, and Mathematics (Course 1 or 2) (80 min each, 0–200 points each). You cannot take both Science and Japan and the World.",bn:"University যা চায় সেই অনুযায়ী ১–৩টা বিষয় বেছে নিন: Japanese as a Foreign Language (১২৫ মিনিট; রিডিং + লিসেনিং ০–৪০০, লেখা ০–৫০), Science (physics, chemistry, biology থেকে দুইটা), Japan and the World, আর Mathematics (Course 1 বা 2) (প্রতিটা ৮০ মিনিট, ০–২০০ নম্বর)। Science আর Japan and the World একসাথে দেওয়া যায় না।"},
reg:{en:"In Japan: apply online on the JASSO website. 2027 applications: June test Feb 15 – Mar 11, 2027; November test Jul 12 – Aug 5, 2027 (until 17:00 in Japan). Fee in Japan: ¥13,000 for one subject, ¥25,000 for two or more. Outside Japan: through the EJU Overseas Representative in each country (same periods).",bn:"জাপানে: JASSO-র website-এ online আবেদন। ২০২৭ সালের আবেদন: জুনের পরীক্ষা ১৫ ফেব্রুয়ারি – ১১ মার্চ ২০২৭; নভেম্বরের পরীক্ষা ১২ জুলাই – ৫ আগস্ট ২০২৭ (জাপানে বিকেল ৫টা পর্যন্ত)। জাপানে ফি: এক বিষয় ১৩,০০০ ইয়েন, দুই বা বেশি বিষয় ২৫,০০০ ইয়েন। জাপানের বাইরে: প্রতিটা দেশের EJU Overseas Representative-এর মাধ্যমে (একই সময়ে)।"},
where:{en:"Twice a year, June and November. 2027 dates: Sunday June 20 and Sunday November 14. Held in many Japanese cities and in some Asian cities. There is no test site in Bangladesh; the nearest are New Delhi (India), Colombo (Sri Lanka) and Yangon (Myanmar).",bn:"বছরে দুইবার, জুন আর নভেম্বরে। ২০২৭ সালের তারিখ: ২০ জুন (রবিবার) আর ১৪ নভেম্বর (রবিবার)। জাপানের অনেক শহরে আর এশিয়ার কিছু শহরে হয়। বাংলাদেশে কোনো center নেই; কাছের center নয়াদিল্লি (ভারত), কলম্বো (শ্রীলঙ্কা) আর ইয়াঙ্গুন (মিয়ানমার)।"}}},
{n:"BJT",s:"BJT Business Japanese Proficiency Test (ビジネス日本語能力テスト)",l:[["kanken.or.jp/bjt/english","https://www.kanken.or.jp/bjt/english/"]],d:{
what:{en:"A test of how well you can communicate in Japanese at work: emails, meetings, phone calls, charts and so on. Run by the Japan Kanji Aptitude Testing Foundation.",bn:"অফিসে জাপানিতে কতটা ভালো যোগাযোগ করতে পারেন তার পরীক্ষা: email, meeting, ফোন, চার্ট ইত্যাদি। Japan Kanji Aptitude Testing Foundation এই পরীক্ষা নেয়।"},
why:{en:"Shows companies your real business Japanese. More companies now use BJT scores when hiring and training staff.",bn:"কোম্পানিকে আপনার কাজের জাপানির আসল লেভেল দেখায়। এখন অনেক কোম্পানি চাকরি দিতে আর ট্রেনিংয়ে BJT-র নম্বর দেখে।"},
who:{en:"Anyone. There is no eligibility rule.",bn:"যে কেউ। কোনো শর্ত নেই।"},
use:{en:"Job hunting and work in Japanese companies. A score of 300 or more can also be shown as Japanese ability (JLPT N5 level or higher) in a Certificate of Eligibility application.",bn:"জাপানি কোম্পানিতে চাকরি খোঁজা আর কাজ। ৩০০ বা বেশি নম্বর থাকলে Certificate of Eligibility আবেদনে জাপানি ভাষার প্রমাণ (JLPT N5 বা বেশি) হিসেবেও দেখানো যায়।"},
hard:{en:"There is no pass or fail. You get a score from 0 to 800 and a level: J5 (lowest), J4, J3, J2, J1, J1+ (600–800, highest).",bn:"পাস-ফেল নেই। ০ থেকে ৮০০ নম্বর আর একটা লেভেল পাবেন: J5 (সবচেয়ে নিচে), J4, J3, J2, J1, J1+ (৬০০–৮০০, সবচেয়ে উপরে)।"},
parts:{en:"About 2 hours, 80 questions, on a computer: listening, listening and reading, and reading.",bn:"প্রায় ২ ঘণ্টা, ৮০টা প্রশ্ন, computer-এ: শোনা, শোনা ও পড়া, আর পড়া।"},
reg:{en:"Book online on the Pearson VUE website and choose a test center and date. In Japan the fee is ¥8,000 (tax included). Fees outside Japan differ by country. After taking it, you must wait 3 months before taking it again.",bn:"Pearson VUE-এর website-এ online-এ book করুন, center আর তারিখ বেছে নিন। জাপানে ফি ৮,০০০ ইয়েন (tax সহ)। জাপানের বাইরে দেশ অনুযায়ী ফি আলাদা। একবার দেওয়ার পর আবার দিতে ৩ মাস অপেক্ষা করতে হয়।"},
where:{en:"Year-round at Pearson VUE test centers in Japan and some other countries (for example China, Korea, Thailand, Vietnam). Bangladesh is not on BJT's list of countries, so most Bangladeshi students take it in Japan.",bn:"সারা বছর Pearson VUE test center-এ, জাপানে আর আরও কিছু দেশে (যেমন চীন, কোরিয়া, থাইল্যান্ড, ভিয়েতনাম)। BJT-র দেশের তালিকায় বাংলাদেশ নেই, তাই বেশিরভাগ বাংলাদেশি ছাত্র জাপানে এসে দেয়।"}}},
{n:"JPT",s:"Japanese Proficiency Test (JPT 日本語能力試験)",l:[["jptest.jp","https://www.jptest.jp/en/about/jlpt.php"]],d:{
what:{en:"A Japanese test that gives a score (10–990) instead of pass/fail, a bit like TOEIC for Japanese. It has been used since 1985 and is popular with companies.",bn:"জাপানি ভাষার একটা পরীক্ষা যেখানে পাস-ফেল নেই, নম্বর পাওয়া যায় (১০–৯৯০), অনেকটা জাপানির TOEIC-এর মতো। ১৯৮৫ সাল থেকে চলছে, কোম্পানিগুলোতে বেশ পরিচিত।"},
why:{en:"It is held 12 times a year in Japan and results come in about 2 weeks, so you can check your progress often.",bn:"জাপানে বছরে ১২ বার হয়, আর প্রায় ২ সপ্তাহে ফল আসে। তাই ঘন ঘন নিজের উন্নতি দেখা যায়।"},
who:{en:"Anyone whose first language is not Japanese.",bn:"যাদের মাতৃভাষা জাপানি না, সবাই।"},
use:{en:"Job hunting and work. Immigration uses it in some residence status checks. It can NOT be used for the SSW visa. Certificates are valid for 2 years.",bn:"চাকরি খোঁজা আর কাজ। Immigration কিছু residence status-এর যাচাইয়ে এটা দেখে। তবে SSW visa-র জন্য এটা চলে না। Certificate ২ বছর চলে।"},
hard:{en:"No pass or fail. One test for all levels: easy and hard questions are mixed, and your score shows your level.",bn:"পাস-ফেল নেই। সব লেভেলের জন্য একটাই পরীক্ষা: সহজ আর কঠিন প্রশ্ন মেশানো, আপনার নম্বরই আপনার লেভেল দেখায়।"},
parts:{en:"200 multiple-choice questions: Listening (45 min, 100 questions: pictures, Q&A, dialogues, talks) and Reading (50 min, 100 questions: correct form, error correction, fill in the blanks, reading).",bn:"২০০টা MCQ প্রশ্ন: Listening (৪৫ মিনিট, ১০০টা: ছবি, প্রশ্নোত্তর, কথোপকথন, বক্তব্য) আর Reading (৫০ মিনিট, ১০০টা: সঠিক রূপ, ভুল ঠিক করা, শূন্যস্থান, পড়া)।"},
reg:{en:"Apply online on the JPT website about a month before the test. Fee in Japan: ¥7,700 (tax included). Fees are not refunded.",bn:"পরীক্ষার প্রায় এক মাস আগে JPT-র website-এ online আবেদন। জাপানে ফি ৭,৭০০ ইয়েন (tax সহ)। ফি ফেরত দেওয়া হয় না।"},
where:{en:"Japan: Tokyo, Osaka, Aichi and some other cities (next dates: January 24 and February 21, 2027). Outside Japan it is held in some countries; Bangladesh is not listed, so check the official site.",bn:"জাপানে: টোকিও, ওসাকা, আইচি আর আরও কিছু শহরে (পরের তারিখ: ২৪ জানুয়ারি আর ২১ ফেব্রুয়ারি ২০২৭)। জাপানের বাইরে কিছু দেশে হয়; বাংলাদেশের নাম তালিকায় নেই, তাই official site দেখুন।"}}},
{n:"TOEIC",s:{en:"TOEIC Listening & Reading Test (an English test, not a Japanese test)",bn:"TOEIC Listening & Reading Test (এটা ইংরেজির পরীক্ষা, জাপানির না)"},l:[["iibc-global.org (Japan)","https://www.iibc-global.org/english/toeic/test/lr/about.html"],["ets.org/toeic","https://www.ets.org/toeic.html"]],d:{
what:{en:"An English test for the workplace, made by ETS. It checks English listening and reading. In Japan it is run by IIBC.",bn:"কাজের জায়গার ইংরেজির পরীক্ষা, ETS-এর বানানো। ইংরেজি শোনা আর পড়া দেখে। জাপানে IIBC এই পরীক্ষা নেয়।"},
why:{en:"Many Japanese companies look at TOEIC scores when hiring. If your Japanese and your English are both good, you stand out.",bn:"জাপানের অনেক কোম্পানি চাকরি দেওয়ার সময় TOEIC-এর নম্বর দেখে। জাপানি আর ইংরেজি দুটোই ভালো হলে আপনি আলাদা হয়ে উঠবেন।"},
who:{en:"Anyone.",bn:"যে কেউ।"},
use:{en:"Job hunting in Japan, especially at companies that work with other countries. Some schools also use it.",bn:"জাপানে চাকরি খোঁজা, বিশেষ করে যেসব কোম্পানি বিদেশের সাথে কাজ করে। কিছু স্কুলও এটা দেখে।"},
hard:{en:"No pass or fail. Your score is from 10 to 990 (Listening 5–495 + Reading 5–495).",bn:"পাস-ফেল নেই। নম্বর ১০ থেকে ৯৯০ (Listening ৫–৪৯৫ + Reading ৫–৪৯৫)।"},
parts:{en:"200 multiple-choice questions in 2 hours: Listening (about 45 min, 100 questions) and Reading (75 min, 100 questions). The format is the same every time.",bn:"২ ঘণ্টায় ২০০টা MCQ প্রশ্ন: Listening (প্রায় ৪৫ মিনিট, ১০০টা) আর Reading (৭৫ মিনিট, ১০০টা)। প্রতিবার একই ধরন।"},
reg:{en:"In Japan: apply on the IIBC website. Outside Japan: through the local ETS office or partner in your country.",bn:"জাপানে: IIBC-র website-এ আবেদন। জাপানের বাইরে: আপনার দেশের ETS অফিস বা partner-এর মাধ্যমে।"},
where:{en:"Japan: many test sites and dates each year (you cannot choose your exact test center). Bangladesh: ask the local ETS partner for dates.",bn:"জাপানে: বছরে অনেক তারিখ আর অনেক জায়গায় হয় (নির্দিষ্ট center বেছে নেওয়া যায় না)। বাংলাদেশে: তারিখের জন্য স্থানীয় ETS partner-কে জিজ্ঞেস করুন।"}}});
const F=[
[{en:"Do I need good English?",bn:"ভালো ইংরেজি জানা লাগবে?"},{en:"No. Tap বাংলা at the top and every page changes to simple Bangla.",bn:"না। উপরে বাংলা চাপুন। সব পাতা সহজ বাংলায় চলে আসবে।"}],
[{en:"Why is there no Romaji?",bn:"Romaji নেই কেন?"},{en:"Reading hiragana from the start makes you faster. Every word shows its hiragana reading.",bn:"শুরু থেকেই hiragana পড়লে তাড়াতাড়ি শিখবেন। প্রতিটা শব্দের সাথে hiragana দেওয়া আছে।"}],
[{en:"Is there audio?",bn:"শব্দ (audio) আছে?"},{en:"Yes. The listening practice under “Reading & Listening” has recorded audio: just press play. Words and examples are read by your device's own Japanese voice; if you hear nothing for those, add a Japanese voice in your phone or computer settings.",bn:"হ্যাঁ। “রিডিং ও লিসেনিং”-এর লিসেনিং অনুশীলনে রেকর্ড করা অডিও আছে, শুধু play চাপুন। শব্দ আর উদাহরণ আপনার ডিভাইসের নিজস্ব জাপানি ভয়েসে শোনা যায়; সেগুলো শোনা না গেলে ফোন বা কম্পিউটারের সেটিংসে Japanese voice যোগ করুন।"}],
[{en:"Which exam should I take first?",bn:"প্রথমে কোন পরীক্ষা দেব?"},{en:"Going to a language school: JLPT N5, NAT-TEST level 5, or JFT-Basic A1. Going to work on SSW: JFT-Basic (A2) or JLPT N4.",bn:"ভাষা স্কুলে যেতে চাইলে: JLPT N5, NAT-TEST লেভেল ৫, বা JFT-Basic A1। SSW-তে কাজে যেতে চাইলে: JFT-Basic (A2) বা JLPT N4।"}]];

const LEVELS = ["n5","n4","n3","n2","n1"];
const A = Object.assign({}, require("./art.js"), require("./art2.js"));
const FX = require("./features.js"); // v1.1: search, flashcards, progress, SEO, offline
const D = Object.fromEntries(LEVELS.map(l=>[l, require("./data/"+l+".js")]));
{ // N3 & N2: categorized vocab (word, reading, bn, en, example, example-bn) and grammar groups
  const CATS={
   n3:[["n3v1","Daily Life","দৈনন্দিন জীবন"],["n3v2","School & Study","স্কুল ও পড়াশোনা"],["n3v3","Work & Part-time Job","কাজ ও পার্ট-টাইম জব"],["n3v4","Communication","যোগাযোগ"],["n3v5","Common Verbs & Adjectives","প্রচলিত ক্রিয়া ও বিশেষণ"],["n3v6","Society & Key Words","সমাজ ও গুরুত্বপূর্ণ শব্দ"],["n3v7","Science, Measures & Action Verbs","বিজ্ঞান, মাপ ও কাজের ক্রিয়া"]],
   n1:[["n1v1","Advanced Daily Life & Society","উন্নত দৈনন্দিন জীবন ও সমাজ"],["n1v2","Business & Professional Japanese","ব্যবসা ও পেশাগত জাপানি"],["n1v3","Politics & Economy","রাজনীতি ও অর্থনীতি"],["n1v4","News & Media","খবর ও গণমাধ্যম"],["n1v5","Academic & Formal Japanese","একাডেমিক ও আনুষ্ঠানিক জাপানি"],["n1v6","Abstract Words & Expressions","বিমূর্ত শব্দ ও প্রকাশ"],["n1v7","Idioms & 四字熟語","বাগধারা ও চার-কানজির প্রবাদ"],["n1v8","Synonyms & Similar Words","সমার্থক ও কাছাকাছি শব্দ"],["n1v9","Advanced Verbs & Adjectives","উন্নত ক্রিয়া ও বিশেষণ"]],
   n2:[["n2v1","Daily Life & Social Life","দৈনন্দিন ও সামাজিক জীবন"],["n2v2","School & Education","স্কুল ও শিক্ষা"],["n2v3","Business & Workplace","ব্যবসা ও কর্মস্থল"],["n2v4","News & Society","খবর ও সমাজ"],["n2v5","Feelings & Opinions","অনুভূতি ও মতামত"],["n2v6","Common Kanji Compounds","প্রচলিত কানজি যৌগশব্দ"],["n2v7","Important Verbs & Adjectives","গুরুত্বপূর্ণ ক্রিয়া ও বিশেষণ"]]};
  for(const lv in CATS){
    D[lv].vocabGroups=CATS[lv].map(([f,en,bn])=>({topic:{en,bn},words:require("./data/"+f+".js")}));
    D[lv].vocab=D[lv].vocabGroups.flatMap(g=>g.words);
    D[lv].grammarGroups=require("./data/"+lv+"grammar.js");
    D[lv].grammar=D[lv].grammarGroups.flatMap(g=>g.items);
  }
  // Optional bigger data sets: data/<lv>kanji.js (array of [kanji, on, kun, en, bn, example]) replaces the short list;
  // data/n4vocab.js (array of {topic:{en,bn}, words:[[word, reading, bn, en, example, example-bn]]}) gives N4 categorized vocab.
  for(const lv of LEVELS){ const f=path.join(__dirname,"data",lv+"kanji.js"); if(fs.existsSync(f)) D[lv].kanji=require(f); }
  { // v1.5: more N5 words (data/n5more.js) go into the N5 topic with the same English name; repeats are skipped
    const seen=new Set(D.n5.vocabGroups.flatMap(g=>g.words.map(v=>v[0]+"|"+v[1])));
    D.n5.vocabGroups=D.n5.vocabGroups.map(g=>({topic:g.topic,words:[...g.words]}));
    for(const g of require("./data/n5more.js")){
      let tg=D.n5.vocabGroups.find(x=>x.topic.en===g.topic.en);
      if(!tg){ tg={topic:g.topic,words:[]}; D.n5.vocabGroups.push(tg); }
      for(const v of g.words){ const k=v[0]+"|"+v[1]; if(seen.has(k)) continue; seen.add(k); tg.words.push(v); }
    }
    D.n5.vocab=D.n5.vocabGroups.flatMap(g=>g.words);
  }
  if(fs.existsSync(path.join(__dirname,"data","n4vocab.js"))){ D.n4.vocabGroups=[...require("./data/n4vocab.js"),...require("./data/n4basic.js")]; D.n4.vocab=D.n4.vocabGroups.flatMap(g=>g.words); }
  if(process.env.DEDUP_VOCAB){ // off by owner's choice (Dec 2026): every level shows its full word list. v1.6 rule: a word (same word + reading) is shown only at the lowest level that has it, so counts, search and flashcards
    // do not repeat it. "Synonyms & Similar Words" (N1) is kept whole because it compares words on purpose.
    const KEEP=new Set(["Synonyms & Similar Words"]), lower=new Set();
    for(const lv of LEVELS){
      const groups=D[lv].vocabGroups||[{topic:null,words:D[lv].vocab}], mine=new Set();
      for(const g of groups){
        if(!(g.topic&&KEEP.has(g.topic.en))) g.words=g.words.filter(v=>!lower.has(v[0]+"|"+v[1]));
        g.words.forEach(v=>mine.add(v[0]+"|"+v[1]));
      }
      if(D[lv].vocabGroups) D[lv].vocab=D[lv].vocabGroups.flatMap(g=>g.words); else D[lv].vocab=groups[0].words;
      mine.forEach(k=>lower.add(k));
    }
  }
}
Object.assign(T,{
  levels:{en:"Study",bn:"পড়াশোনা"},reading:{en:"Reading & Listening",bn:"রিডিং ও লিসেনিং"},about:{en:"About",bn:"আমার কথা"},
  kanjiW:{en:"Kanji",bn:"কানজি"},testW:{en:"Practice test",bn:"অনুশীলন পরীক্ষা"},
  on:{en:"On reading",bn:"অন রিডিং"},kun:{en:"Kun reading",bn:"কুন রিডিং"},word:{en:"Word",bn:"শব্দ"},
  readLib:{en:"JLPT reading passages",bn:"JLPT পড়ার অনুশীলন"},
  readLibP:{en:"Short original passages for each level, with a question and answer. Start with your level and move up.",bn:"প্রতিটা লেভেলের জন্য ছোট নিজস্ব লেখা, সাথে প্রশ্ন আর উত্তর। নিজের লেভেল থেকে শুরু করে উপরে যান।"},
  lesson:{en:"Lesson",bn:"পাঠ"},question:{en:"Question",bn:"প্রশ্ন"},
  testP:{en:"{n} questions. Answer all of them on paper first, then open each answer to check. This is practice, not an official JLPT score.",bn:"{n}টা প্রশ্ন। আগে কাগজে সব উত্তর লিখুন, তারপর একটা একটা করে উত্তর খুলে মিলিয়ে নিন। এটা শুধু অনুশীলন, JLPT-র আসল নম্বর না।"},
  vocabP2:{en:"Read the word and its hiragana. Say it out loud, then cover the meaning and test yourself.",bn:"শব্দ আর তার hiragana পড়ুন। জোরে বলুন, তারপর অর্থ ঢেকে নিজেকে পরীক্ষা করুন।"},
  kanjiP:{en:"On reading is usually used in words with two or more kanji. Kun reading is often used when the kanji stands alone.",bn:"অন রিডিং (On) সাধারণত দুই বা বেশি কানজি মিলে তৈরি শব্দে লাগে। কুন রিডিং (Kun) প্রায়ই কানজি একা থাকলে লাগে।"},
  gramP2:{en:"Pattern, simple explanation and an example with hiragana.",bn:"Pattern, সহজ ব্যাখ্যা আর hiragana-সহ উদাহরণ।"},
  back:{en:"Back to",bn:"ফিরে যান"},next:{en:"Next",bn:"পরের অংশ"},
  aboutT:{en:"About me",bn:"আমার কথা"},
  aboutP:[
    {en:"Assalamu alaikum!",bn:"আসসালামু আলাইকুম!"},
    {en:"I am Md Sakline Mostak (মো. সাকলাইন মোস্তাক). I live in Tokyo, Japan.",bn:"আমি মো. সাকলাইন মোস্তাক (Md Sakline Mostak)। এখন জাপানের টোকিওতে থাকি।"},
    {en:"I am studying in the Web Engineer course at Tokyo Multi-AI Senmon Gakko.",bn:"বর্তমানে Tokyo Multi-AI Senmon Gakko-তে Web Engineer কোর্সে পড়াশোনা করছি।"},
    {en:"While learning Japanese, I understood one thing from my own experience: many students in Bangladesh want to learn Japanese, but they often struggle because of difficult words, complicated explanations and a lack of learning materials that are easy to understand.",bn:"জাপানি ভাষা শিখতে গিয়ে একটা বিষয় নিজের অভিজ্ঞতা থেকেই বুঝেছি—বাংলাদেশের অনেক শিক্ষার্থী জাপানি শিখতে আগ্রহী, কিন্তু কঠিন শব্দ, জটিল ব্যাখ্যা আর সহজে বোঝার মতো শেখার উপকরণের অভাবে অনেক সময় সমস্যায় পড়ে।"},
    {en:"With this in mind, I started my small initiative, 「Nihongo Setu」.",bn:"এই বিষয়টি মাথায় রেখেই শুরু করেছি আমার ছোট্ট উদ্যোগ 「Nihongo Setu」।"},
    {en:"I want students in Bangladesh to be able to learn Japanese through simple Bangla or English, with everything from vocabulary, kanji and grammar to JLPT preparation in one place, explained simply.",bn:"আমি চাই, বাংলাদেশের শিক্ষার্থীরা যেন সহজ বাংলা অথবা ইংরেজির মাধ্যমে জাপানি ভাষা শিখতে পারে। শব্দভান্ডার, কানজি, গ্রামার থেকে শুরু করে JLPT পরীক্ষার প্রস্তুতি—সবকিছু যেন এক জায়গায়, সহজভাবে শিখতে পারে।"},
    {en:"My dream is to make the path to learning Japanese easier for students in Bangladesh.",bn:"আমার স্বপ্ন, জাপানি ভাষা শেখার পথটা বাংলাদেশের শিক্ষার্থীদের জন্য আরও সহজ করে তোলা।"}]
});
T.japan={en:"Life in Japan",bn:"জাপানের জীবনযাপন"};
const LS = {n5:{list:require("./data/n5lessons.js"),start:1,book:"Minna no Nihongo Shokyu I",range:"1–25"},n4:{list:require("./data/n4lessons.js"),start:26,book:"Minna no Nihongo Shokyu II",range:"26–50"}};
{ // v1.6: grammar outside the lessons (data/n5grammar-extra.js, data/n4grammar-extra.js). N5 keeps its review list and adds the extras;
  // the old N4 list (6 points) is dropped because all 6 are taught in the N5 lessons. gCount = lesson points + extras.
  for(const lv of Object.keys(LS)){
    const f=path.join(__dirname,"data",lv+"grammar-extra.js"); if(!fs.existsSync(f)) continue;
    const more=require("./config.js").extraGrammar ? require(f) : [], lp=LS[lv].list.reduce((a,l)=>a+l.g.length,0);
    D[lv].grammarReview = lv==="n5" ? D[lv].grammar : [];
    D[lv].grammarMore = more;
    D[lv].grammar = [...D[lv].grammarReview, ...more];
    D[lv].gCount = lp + more.length;
  }
}
Object.assign(T,{lessons:{en:"Lessons",bn:"পাঠ"},lessonW:{en:"Lesson",bn:"পাঠ"},
 lessonsP:{en:"25 lessons that follow the same order as {book} (Lessons {range}). Study each lesson here alongside your textbook: grammar, new words and a quick check. All explanations, examples and questions on this site are our own.",bn:"২৫টা পাঠ, {book} (পাঠ {range})-এর একই ক্রমে সাজানো। বইয়ের পাশাপাশি এখানে প্রতিটা পাঠ পড়ুন: গ্রামার, নতুন শব্দ আর ছোট পরীক্ষা। এই সাইটের সব ব্যাখ্যা, উদাহরণ আর প্রশ্ন আমাদের নিজেদের লেখা।"},
 newWords:{en:"New words",bn:"নতুন শব্দ"},check:{en:"Quick check",bn:"ছোট পরীক্ষা"},prev:{en:"Previous",bn:"আগের"},
 allLessons:{en:"All lessons",bn:"সব পাঠ"}});
const MQ = require("./data/quotes.js");
T.motivation={en:"Motivation",bn:"অনুপ্রেরণা"};
const NAV = [["home","index.html"],["levels","n5.html"],["reading","reading.html"],["exams","exams.html"],["japan","study-in-japan.html"]];
const J = {
 routeT:{en:"Coming from Bangladesh: the route",bn:"বাংলাদেশ থেকে জাপান: পুরো পথ"},
 routeP:{en:"Most students start at a Japanese language school, then go to a university or vocational school (senmon gakko).",bn:"বেশিরভাগ ছাত্রছাত্রী প্রথমে জাপানি ভাষা স্কুলে ভর্তি হয়, তারপর university বা vocational school-এ (senmon gakko) যায়।"},
 steps:[
  [{en:"Months 0–6",bn:"প্রথম ০–৬ মাস"},{en:"Learn basic Japanese",bn:"সহজ জাপানি শিখুন"},{en:"Learn hiragana, katakana and N5 words. Pass JLPT N5 or JFT-Basic A1. You need this for a language-school student visa.",bn:"Hiragana, Katakana আর N5-এর শব্দ শিখুন। JLPT N5 বা JFT-Basic A1 পাস করুন। ভাষা স্কুলের student visa-র জন্য এটা লাগবে।"}],
  [{en:"6–9 months before",bn:"যাওয়ার ৬–৯ মাস আগে"},{en:"Choose a school",bn:"স্কুল বেছে নিন"},{en:"Pick an accredited Japanese language school. Main intakes are April and October; some schools also start in July or January.",bn:"অনুমোদিত (accredited) জাপানি ভাষা স্কুল বেছে নিন। প্রধান ভর্তি এপ্রিল আর অক্টোবরে; কিছু স্কুলে জুলাই বা জানুয়ারিতেও শুরু হয়।"}],
  [{en:"About 3 months",bn:"প্রায় ৩ মাস"},{en:"School applies for your COE",bn:"স্কুল আপনার COE-র আবেদন করে"},{en:"You send documents (passport, certificates, sponsor and bank papers). The school sends them to immigration in Japan for the Certificate of Eligibility.",bn:"আপনি কাগজপত্র পাঠান (passport, সার্টিফিকেট, sponsor আর ব্যাংকের কাগজ)। স্কুল সেগুলো জাপানের immigration-এ পাঠায় Certificate of Eligibility (COE)-র জন্য।"}],
  [{en:"After COE",bn:"COE পাওয়ার পর"},{en:"Pay fees, then apply for the visa",bn:"ফি দিন, তারপর visa-র আবেদন করুন"},{en:"Pay the first tuition to the school. Apply for the student visa at the Embassy of Japan in Dhaka with your COE. The single-entry visa fee is ¥15,000 from July 2026.",bn:"স্কুলে প্রথম বেতন (tuition) দিন। COE নিয়ে ঢাকার জাপান দূতাবাসে student visa-র আবেদন করুন। জুলাই ২০২৬ থেকে single-entry visa-র ফি ১৫,০০০ ইয়েন।"}],
  [{en:"Arrival day",bn:"জাপানে পৌঁছানোর দিন"},{en:"Get your residence card",bn:"রেসিডেন্স কার্ড নিন"},{en:"At the airport you get your residence card. Apply for the part-time work permit right there too. It is the fastest way.",bn:"এয়ারপোর্টেই রেসিডেন্স কার্ড পাবেন। পার্ট-টাইম কাজের অনুমতির (work permit) আবেদনও ওখানেই করে ফেলুন। এটাই সবচেয়ে তাড়াতাড়ি হয়।"}]],
 mextT:{en:"Scholarship: MEXT (Japanese Government)",bn:"বৃত্তি: MEXT (জাপান সরকার)"},
 mextP:{en:"For Bangladeshi students, the Embassy recommendation track usually opens around April on the Ministry of Education, Bangladesh website. Applications go in around May, written exams and interviews follow in June–July, and students leave for Japan in April or October of the next year. There is no application fee. Anyone asking money for a MEXT seat is not official.",bn:"বাংলাদেশের ছাত্রছাত্রীদের জন্য দূতাবাসের (Embassy recommendation) আবেদন সাধারণত এপ্রিলের দিকে বাংলাদেশের শিক্ষা মন্ত্রণালয়ের website-এ খোলে। মে মাসের দিকে আবেদন জমা হয়, জুন–জুলাইয়ে লিখিত পরীক্ষা আর interview হয়, আর পরের বছরের এপ্রিল বা অক্টোবরে জাপানে যাওয়া হয়। আবেদনে কোনো ফি নেই। MEXT-এর সিটের জন্য কেউ টাকা চাইলে বুঝবেন সেটা অফিসিয়াল না।"},
 agentT:{en:"Be careful with agents",bn:"এজেন্টের ব্যাপারে সাবধান"},
 agentP:{en:"Never submit fake bank papers or fake certificates. Immigration checks them, and a refusal can stop you from ever getting a visa. Ask the school directly about fees and get a receipt for every payment.",bn:"কখনো ভুয়া ব্যাংকের কাগজ বা ভুয়া সার্টিফিকেট জমা দেবেন না। Immigration এগুলো যাচাই করে, আর একবার বাতিল হলে আর কখনো visa না-ও পেতে পারেন। ফি-র কথা সরাসরি স্কুলকে জিজ্ঞেস করুন, আর প্রতিটা টাকা দেওয়ার রসিদ নিন।"},
 lifeT:{en:"Living in Japan as a student",bn:"ছাত্র হিসেবে জাপানে থাকা"},
 lifeP:{en:"The rules that protect your visa, and the small things that make daily life easier.",bn:"যেসব নিয়ম আপনার visa রক্ষা করে, আর যেসব ছোট বিষয় রোজকার জীবন সহজ করে।"},
 life:[
  ["資格外活動許可",{en:"28 hours a week, no more",bn:"সপ্তাহে ২৮ ঘণ্টা, এর বেশি না"},{en:"With the work permit you can work up to 28 hours a week during school. In long holidays you can work up to 8 hours a day. Breaking this can end your visa.",bn:"Work permit থাকলে ক্লাস চলার সময় সপ্তাহে সর্বোচ্চ ২৮ ঘণ্টা কাজ করা যায়। লম্বা ছুটিতে দিনে সর্বোচ্চ ৮ ঘণ্টা। এই নিয়ম ভাঙলে visa বাতিল হতে পারে।"}],
  ["風俗営業",{en:"Jobs you cannot do",bn:"যেসব কাজ করা যাবে না"},{en:"Students cannot work at bars, hostess clubs, pachinko or similar night businesses, even for a short time.",bn:"ছাত্রছাত্রীরা bar, hostess club, pachinko বা এ ধরনের রাতের ব্যবসায় অল্প সময়ের জন্যও কাজ করতে পারবে না।"}],
  ["在留カード",{en:"Carry your residence card",bn:"রেসিডেন্স কার্ড সাথে রাখুন"},{en:"Always carry it. Police can ask to see it. Renew your visa before it expires; never overstay.",bn:"সবসময় সাথে রাখুন। পুলিশ দেখতে চাইতে পারে। মেয়াদ শেষ হওয়ার আগে visa নবায়ন করুন; কখনো মেয়াদের পরে থাকবেন না।"}],
  ["住民登録",{en:"Register your address",bn:"ঠিকানা নিবন্ধন করুন"},{en:"Within 14 days of moving in, go to the city office (shiyakusho) with your residence card. You will also get your My Number.",bn:"নতুন বাসায় ওঠার ১৪ দিনের মধ্যে রেসিডেন্স কার্ড নিয়ে সিটি অফিসে (shiyakusho) যান। সেখান থেকে My Number-ও পাবেন।"}],
  ["国民健康保険",{en:"Join health insurance",bn:"স্বাস্থ্য বিমা করুন"},{en:"Join National Health Insurance at the city office. Then you pay only 30% of hospital and clinic bills.",bn:"সিটি অফিসে National Health Insurance-এ যোগ দিন। তাহলে হাসপাতাল আর ক্লিনিকের বিলের মাত্র ৩০% দিতে হবে।"}],
  ["ハラール",{en:"Halal food and mosques",bn:"হালাল খাবার আর মসজিদ"},{en:"Big cities have halal shops and mosques, for example Tokyo Camii. Read labels for ぶた (pork) and アルコール (alcohol).",bn:"বড় শহরে হালাল দোকান আর মসজিদ আছে, যেমন Tokyo Camii। খাবারের লেবেলে ぶた (শূকর) আর アルコール (অ্যালকোহল) আছে কিনা দেখে নিন।"}],
  ["ごみの分別",{en:"Sort your garbage",bn:"ময়লা আলাদা করুন"},{en:"Burnable, plastic, cans and bottles go out on different days. Your city office gives a calendar. Neighbours notice this a lot.",bn:"পোড়ানো যায় এমন ময়লা, প্লাস্টিক, ক্যান আর বোতল আলাদা আলাদা দিনে ফেলতে হয়। সিটি অফিস একটা ক্যালেন্ডার দেয়। প্রতিবেশীরা এটা খুব খেয়াল করে।"}],
  ["地震",{en:"Be ready for earthquakes",bn:"ভূমিকম্পের জন্য তৈরি থাকুন"},{en:"Keep water, a torch and your passport copy in one bag. Learn where your nearest evacuation place (hinanjo) is.",bn:"একটা ব্যাগে পানি, টর্চ আর passport-এর কপি রাখুন। কাছের আশ্রয়কেন্দ্র (hinanjo) কোথায় জেনে রাখুন।"}],
  ["大使館",{en:"Bangladesh Embassy in Tokyo",bn:"টোকিওতে বাংলাদেশ দূতাবাস"},{en:"For passport renewal and other papers, contact the Embassy of Bangladesh in Tokyo. Check their website for the current process.",bn:"Passport নবায়ন আর অন্যান্য কাগজপত্রের জন্য টোকিওর বাংলাদেশ দূতাবাসে যোগাযোগ করুন। এখনকার নিয়ম জানতে তাদের website দেখুন।"}]]
};
function studyJapan(L){
  const t=o=>typeof o==="string"?o:o[L];
  return `<section class="band"><div class="wrap">
  <h1 class="h2">${esc(t(T.japan))}</h1>
  <h2 class="h3">${esc(t(J.routeT))}</h2><p>${esc(t(J.routeP))}</p>
  <ol class="route">${J.steps.map((s,i)=>`<li class="card"><span class="when">${esc(t(s[0]))}</span><h3>${esc(t(s[1]))}</h3><p>${esc(t(s[2]))}</p></li>`).join("")}</ol>
  <div class="two" style="margin-top:22px">
    <article class="card note-ok"><h2 class="h3">${esc(t(J.mextT))}</h2><p>${esc(t(J.mextP))}</p></article>
    <article class="card note-warn"><h2 class="h3">${esc(t(J.agentT))}</h2><p>${esc(t(J.agentP))}</p></article>
  </div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap">
  <h2>${esc(t(J.lifeT))}</h2><p>${esc(t(J.lifeP))}</p>
  <div class="grid">${J.life.map(x=>`<article class="card life"><div class="jpk jp" lang="ja">${x[0]}</div><h3>${esc(t(x[1]))}</h3><p>${esc(t(x[2]))}</p></article>`).join("")}</div>
</div></section>`;
}
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
// Lesson grammar (data/n5lessons.js, n4lessons.js). A point is {p, pen?, bn, en, nb?, ne?, ex:[{j,h,f?,mbn,men}], table?, tableEn?, sec?}.
// f keeps the book's readings, 食(た)べます, and becomes ruby, so kuromoji never guesses them.
// Old points {p,en,bn,j,h,men,mbn} (one example) still render.
const RUBY_RE=/([一-龯々〆ヶ]+)\(([ぁ-ゖー]+)\)/g;
const rubyHTML = s => esc(s).replace(RUBY_RE,"<ruby>$1<rt>$2</rt></ruby>");
const gPat = (L,g) => L==="en"&&g.pen ? g.pen : g.p;
const gExs = g => g.ex || (g.j ? [{j:g.j,h:g.h,men:g.men,mbn:g.mbn}] : []);
function gCard(L, g, eb){
  const en=L==="en", pat=gPat(L,g), notes=(en?g.ne:g.nb)||[], tb=en?(g.tableEn||g.table):g.table, ja=s=>/[ぁ-んァ-ン一-龯]/.test(s);
  const exLine=x=>`<li><span class="gj jp" lang="ja">${x.f?rubyHTML(x.f):esc(x.j)}</span>${!x.f&&x.h&&x.h!==x.j?`<span class="kana jp" lang="ja">${esc(x.h)}</span>`:""}<span class="gm">${esc(en?x.men:x.mbn)}</span></li>`;
  const table=tb?`<div class="gtw"><table class="gtbl"><thead><tr>${tb[0].map(c=>`<th>${rubyHTML(c)}</th>`).join("")}</tr></thead><tbody>${tb.slice(1).map(r=>`<tr>${r.map(c=>`<td${ja(c)?' class="jp" lang="ja"':""}>${rubyHTML(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:"";
  const exs=gExs(g);
  return `${g.sec?`<p class="gsec">${esc(en?g.sec.en:g.sec.bn)}</p>`:""}<article class="card gcard"><span class="eyebrow">${eb}</span><div class="pat jp"${/[ঀ-৿]/.test(pat)?"":' lang="ja"'}>${esc(pat)}</div>
    <div class="lbl">${esc(T.gExp[L])}</div><div class="gx">${rubyHTML(en?g.en:g.bn)}</div>${notes.map(n=>`<p class="gnote">${rubyHTML(n)}</p>`).join("")}${table}
    ${exs.length?`<div class="lbl">${esc(T.gEx[L])}</div><ul class="gex">${exs.map(exLine).join("")}</ul>`:""}</article>`;
}

const CSS = fs.readFileSync(path.join(__dirname,"style.css"),"utf8");

function hash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h;}
function motiCard(L,file){
  const q=MQ.quotes[hash(file+"q")%MQ.quotes.length], ch=[A.chibiHijab,A.chibiBoy,A.mascot][hash(file+"m")%3];
  return `<section class="band moti-band"><div class="wrap"><div class="moti" data-moti>
    <div class="moti-chibi">${ch}</div>
    <div class="moti-text"><span class="eyebrow">${L==="bn"?"আজকের অনুপ্রেরণা":"TODAY'S MOTIVATION"}</span>
    <p class="moti-jp jp" lang="ja"${q.jp?"":" hidden"}>${q.jp||""}<small>${q.kana||""}</small></p>
    <p class="moti-q">“${esc(L==="bn"?q.bn:q.en)}”</p>
    <a href="${"motivation.html"}">${L==="bn"?"আরও অনুপ্রেরণা →":"More motivation →"}</a></div>
  </div></div></section>`;
}
function motivationPage(L){
  const t=o=>typeof o==="string"?o:o[L];
  return `<section class="band moti-hero"><div class="wrap two" style="align-items:center">
   <div><span class="eyebrow">MOTIVATION</span><h1 class="h2">${L==="bn"?"মাঝপথে ক্লান্ত লাগছে? এটা স্বাভাবিক।":"Feeling tired halfway? That's normal."}</h1>
   <p>${L==="bn"?"প্রায় সব শিক্ষার্থীই কোনো এক সময় থেমে যেতে চায়: N5-এর পরে, kanji দেখে, বা পরীক্ষায় খারাপ করার পরে। থামবেন না। এই কথাগুলো পড়ুন, একটু বিশ্রাম নিন, তারপর আবার একটা ছোট পা ফেলুন।":"Almost every learner wants to stop at some point: after N5, when kanji pile up, or after a bad test. Don't stop. Read these, rest a little, then take one more small step."}</p></div>
   <div class="moti-big">${A.chibiTired}</div></div></section>
  <section class="band" style="padding-top:0"><div class="wrap">
   <div class="mcar" data-mcar><div class="qgrid mtrack">${MQ.quotes.map((q,i)=>`<article class="qcard q${i%4} mslide" data-i="${i}">${q.jp?`<p class="moti-jp jp" lang="ja">${q.jp}<small>${q.kana}</small></p>`:""}<p class="moti-q">“${esc(L==="bn"?q.bn:q.en)}”</p></article>`).join("")}</div>
   <div class="mnav" hidden><button type="button" class="btn2 ghost" data-prev>← ${L==="bn"?"আগের":"Previous"}</button><span class="mcount" data-count aria-live="polite"></span><button type="button" class="btn2 ghost" data-rand>${L==="bn"?"যেকোনো একটা":"Random"}</button><button type="button" class="btn2" data-next>${L==="bn"?"পরের":"Next"} →</button></div></div>
   <div class="scenebar" style="margin:34px 0" aria-hidden="true">${A.sceneFuji}<div class="scene-chibi">${A.chibiBoy}</div></div>
   <h2>${L==="bn"?"থেমে যেতে ইচ্ছা করলে যা করবেন":"What to do when you want to quit"}</h2>
   <ol class="steps">${MQ.tips.map(x=>`<li>${esc(t(x))}</li>`).join("")}</ol>
   <p class="note">${L==="bn"?"জাপানি লাইনগুলো পুরোনো জাপানি প্রবাদ। বাকি কথাগুলো নিহোঙ্গো সেতুর নিজের লেখা।":"The Japanese lines are traditional proverbs. All other lines are written by Nihongo Setu."}</p>
   <p><a class="btn2" href="n5.html">${L==="bn"?"আবার শুরু করি →":"Let's start again →"}</a></p>
  </div></section>`;
}
// Site menu: one place that lists every section, used for the desktop dropdowns and the "all topics" panel.
function menuGroups(L){
  const t=o=>typeof o==="string"?o:o[L], bn=L==="bn";
  const lvCol=lv=>`<div class="mcol"><a class="mh" href="${lv}.html">${UP(lv)}</a>${subFor(lv).map(([k,lab])=>`<a href="${lv}-${k}.html">${esc(t(T[lab]))}</a>`).join("")}</div>`;
  return {
    levels:{label:t(T.levels), html:`<div class="mgrid g5">${LEVELS.map(lvCol).join("")}</div>`},
    reading:{label:t(T.reading), html:`<div class="mgrid g5">${LEVELS.map(lv=>`<div class="mcol"><span class="mh">${UP(lv)}</span><a href="reading-${lv}.html">${bn?"রিডিং":"Reading"}</a><a href="listening-${lv}.html">${bn?"লিসেনিং":"Listening"}</a></div>`).join("")}</div>`},
    exams:{label:t(T.exams), html:`<div class="mgrid g2"><div class="mcol"><a class="mh" href="exams.html">${bn?"পরীক্ষার তথ্য":"Exam guide"}</a>${["JLPT","NAT-TEST","JFT-Basic","EJU","BJT","JPT","TOEIC"].map(x=>`<a href="exams.html#${x.toLowerCase().replace(/[^a-z0-9]+/g,"-")}">${x}</a>`).join("")}</div><div class="mcol"><a class="mh" href="jlpt-tests.html">${bn?"JLPT মক টেস্ট":"JLPT mock tests"}</a>${LEVELS.map(lv=>`<a href="jlpt-tests.html#lv-${lv}">${UP(lv)} · ${bn?"৫টা টেস্ট":"5 tests"}</a>`).join("")}</div></div>`},
    about:{label:t(T.japan), html:`<div class="mgrid g2"><div class="mcol"><a href="study-in-japan.html">${esc(t(T.japan))}</a><a href="about.html">${esc(t(T.about))}</a><a href="motivation.html">${esc(t(T.motivation))}</a><a href="help.html">${esc(t(T.help))}</a></div><div class="mcol"><a href="search.html">${bn?"সার্চ":"Search"}</a><a href="scanner.html">${bn?"ফুরিগানা স্ক্যানার":"Furigana scanner"}</a><a href="flashcards.html">${bn?"ফ্ল্যাশকার্ড":"Flashcards"}</a><a href="progress.html">${bn?"অগ্রগতি":"Progress"}</a></div></div>`}
  };
}
function shell(L, key, file, ptitle, body){
  const t = o => typeof o==="string"?o:o[L];
  const other = L==="bn" ? "en/"+file : "../"+file;
  const navKey = (key==="motivation"||key==="help"||key==="about")?"japan":key;
  const MG = menuGroups(L);
  const nav = NAV.map(([k,f])=>{const a=`<a href="${f}"${k===navKey?' class="on" aria-current="page"':""}>${esc(t(T[k]))}</a>`; return a;}).join("");
  const allMenu = `<details class="allmenu"><summary><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>${L==="bn"?"সব বিষয়":"All topics"}</span></summary><div class="allpanel">${["levels","reading","exams","about"].map(k=>`<section><h2>${esc(MG[k].label)}</h2>${MG[k].html}</section>`).join("")}</div></details>`;
  const subtabs = navKey==="japan" ? `<div class="wrap"><nav class="subtabs" aria-label="${esc(t(T.japan))}">${[["japan","study-in-japan.html"],["about","about.html"],["motivation","motivation.html"],["help","help.html"]].map(([k,f])=>`<a href="${f}"${k===key?' class="on" aria-current="page"':""}>${esc(t(T[k]))}</a>`).join("")}</nav></div>` : "";
  const title = ptitle ? `${ptitle} · Nihongo Setu` : "Nihongo Setu";
  return `<!DOCTYPE html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
${FX.head(L, file, title, t(T.heroP), COUNTS)}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=Zen+Kaku+Gothic+New:wght@700&display=swap" rel="stylesheet">
<script>try{var t=localStorage.getItem("ns-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>
<link rel="stylesheet" href="${L==="en"?"../":""}style.css">
</head>
<body>
<a class="skip" href="#main">${L==="bn"?"মূল অংশে যান":"Skip to content"}</a>
<header>
  <div class="top">
    <a class="logo" href="index.html"><i aria-hidden="true"></i><span>Nihongo Setu <span class="note">· নিহোঙ্গো সেতু</span></span></a>
    ${FX.headerTools(L, key)}
    <div class="langs" role="group" aria-label="Language">
      ${L==="en"?`<span class="lang on" aria-current="true">English</span><a class="lang" href="${other}" lang="bn" hreflang="bn">বাংলা</a>`:`<a class="lang" href="${other}" lang="en" hreflang="en">English</a><span class="lang on" aria-current="true">বাংলা</span>`}
    </div>
  </div>
  <nav class="mainnav" aria-label="${L==="bn"?"মেনু":"Main"}">${nav}${allMenu}</nav>
</header>
<main id="main">
${key!=="home"&&key!=="about"&&key!=="notfound"?`<div class="scenebar" aria-hidden="true">${[A.sceneFuji,A.sceneSakura,A.sceneTrain,A.sceneCity][hash(file)%4]}<div class="scene-chibi">${[A.chibiBoy,A.chibiHijab,A.mascot][hash(file+"c")%3]}</div></div>`:""}
${subtabs}
${body}
${key!=="motivation"?motiCard(L,file):""}
</main>
<footer class="band"><div class="wrap"><nav class="footnav" aria-label="${L==="bn"?"সাইটের তথ্য":"Site information"}"><a href="about.html">${esc(t(T.about))}</a><a href="contact.html">${esc(t(T.contact))}</a><a href="privacy.html">${esc(t(T.privacy))}</a><a href="help.html">${esc(t(T.help))}</a></nav>${esc(t(T.foot))} · v${FX.VERSION}</div></footer>
<a class="totop" href="#main" aria-label="${L==="bn"?"ওপরে যান":"Back to top"}" hidden>↑</a>
<script src="${L==="en"?"../":""}app.js" defer></script>
<script src="${L==="en"?"../":""}learn.js" defer></script>
</body>
</html>
`;
}

function home(L){
  const t = o => typeof o==="string"?o:o[L];
  // v2.1: every section of the home page opens and closes from its heading
  const fold = (eye,title,body,open) => `<details class="fold hfold"${open?" open":""}><summary>${eye?`<span class="eyebrow">${eye}</span>`:""}<h2>${title}</h2></summary><div class="hfold-in">${body}</div></details>`;
  return `<div class="intro" aria-hidden="true"><div class="intro-in"><span class="intro-logo">Nihongo Setu</span><span class="intro-kana jp">あ <i>→</i> অ</span><span class="intro-bar"><b></b></span><span class="intro-num"></span></div></div>
<section class="band hero"><div class="wrap">
  <div class="rise">
    <p class="tagline">LEARN · BRIDGE · GROW</p>
    <h1>${esc(t(T.heroT))}</h1>
    <p>${esc(t(T.heroP))}</p>
    <div class="cta"><a class="btn solid" href="n5.html">${esc(t(T.cta1))}</a><a class="btn" href="exams.html">${esc(t(T.cta2))}</a></div>
  </div>
  ${A.heroBridge(L)}
</div></section>
<section class="band"><div class="wrap two">
  ${fold("START",esc(t(T.startT)),`<ol class="steps">${STEPS.map(s=>`<li>${esc(t(s))}</li>`).join("")}</ol>`,true)}
  ${fold("FOR YOU",esc(t(T.whoT)),`<ul class="who">${WHO.map(s=>`<li>${esc(t(s))}</li>`).join("")}</ul>`)}
</div></section>
<section class="band" style="padding-top:0"><div class="wrap">
  ${fold("LEVELS",esc(t(T.lvlT)),`<p class="note">${esc(t(T.lvlP))}</p>
  <div class="lvl">${LV.map(l=>`<a href="${l[0].toLowerCase()}.html"><b>${l[0]}</b>${esc(t(l[1]))}</a>`).join("")}</div>`,true)}
</div></section>
<section class="band tools" aria-labelledby="tools-h"><div class="wrap">
  <span class="eyebrow">TOOLS</span><h2 id="tools-h">${L==="bn"?"ফ্রি শেখার টুল":"Free learning tools"}</h2>
  <p class="note">${L==="bn"?"এক ক্লিকে খুলুন, কোনো account লাগে না। ফোনেও চলে।":"One click, no account needed. Works on phones too."}</p>
  <div class="tgrid">
    <a class="tcard" href="scanner.html">
      <div class="tdemo" aria-hidden="true"><span class="tphoto jp" lang="ja"><ruby>学校<rt>がっこう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます</span><span class="tarrow">↓</span><span class="tmean">${L==="bn"?"আমি স্কুলে যাই।":"I go to school."}</span></div>
      <h3>📷 ${L==="bn"?"ফুরিগানা স্ক্যানার":"Furigana scanner"}</h3>
      <p>${L==="bn"?"জাপানি লেখার ছবি তুলুন বা upload করুন। কানজির উপর হিরাগানা (ফুরিগানা), প্রতিটা শব্দের অর্থ আর বাংলা অনুবাদ পাবেন। চিঠি, নোটিশ, মেনু পড়তে কাজে লাগে।":"Take or upload a photo of Japanese text. You get hiragana over the kanji (furigana), each word's meaning and a Bangla translation. Handy for letters, notices and menus."}</p>
      <span class="btn solid">${L==="bn"?"স্ক্যানার খুলুন":"Open scanner"} →</span>
    </a>
    <a class="tcard" href="flashcards.html">
      <div class="tdemo" aria-hidden="true"><span class="tflip"><span class="tf jp" lang="ja">水</span><span class="tb"><b class="jp" lang="ja">みず</b>${L==="bn"?"পানি":"water"}</span></span></div>
      <h3>🃏 ${L==="bn"?"ফ্ল্যাশকার্ড":"Flashcards"}</h3>
      <p>${L==="bn"?"N5 থেকে N1 পর্যন্ত শব্দ আর কানজি কার্ড উল্টে মুখস্থ করুন। যেগুলো পারেন না সেগুলো আবার আসে, আর অগ্রগতি আপনার ফোনেই থাকে।":"Flip word and kanji cards from N5 to N1. Cards you miss come back again, and your progress stays on your phone."}</p>
      <span class="btn solid">${L==="bn"?"ফ্ল্যাশকার্ড শুরু করুন":"Start flashcards"} →</span>
    </a>
  </div>
  <p class="tmore"><a href="search.html">🔍 ${L==="bn"?"সার্চ":"Search"}</a><a href="progress.html">📈 ${L==="bn"?"অগ্রগতি":"Progress"}</a><a href="jlpt-tests.html">📝 ${L==="bn"?"মক টেস্ট":"Mock tests"}</a></p>
</div></section>
<section class="band values"><div class="wrap">
  ${fold("VALUES",L==="bn"?"কেন নিহোঙ্গো সেতু?":"Why Nihongo Setu?",`<div class="vgrid3">${[
   [A.iconBook,{en:"In simple Bangla",bn:"সহজ বাংলায়"},{en:"Every word, kanji and grammar point is explained in simple Bangla or English. No difficult words, no Romaji crutch.",bn:"প্রতিটা শব্দ, কানজি আর গ্রামার সহজ বাংলা বা ইংরেজিতে বোঝানো। কোনো কঠিন শব্দ নেই, Romaji-র উপর নির্ভরতাও নেই।"}],
   [A.iconExam,{en:"Ready for the exam",bn:"পরীক্ষার জন্য তৈরি"},{en:"Lessons in textbook order, practice tests for every level, and a clear guide to JLPT, NAT, JFT-Basic and more.",bn:"বইয়ের ক্রমে পাঠ, প্রতিটা লেভেলের অনুশীলন পরীক্ষা, আর JLPT, NAT, JFT-Basic সহ সব পরীক্ষার পরিষ্কার গাইড।"}],
   [A.iconLife,{en:"For life in Japan",bn:"জাপানের জীবনের জন্য"},{en:"Not just exams: the phrases, rules and daily-life tips you need from the first day you land.",bn:"শুধু পরীক্ষা না: জাপানে নামার প্রথম দিন থেকে যেসব বাক্য, নিয়ম আর দৈনন্দিন টিপস লাগবে।"}]
  ].map((v,i)=>`<article class="vcard"><div class="vhead"><span class="vnum">0${i+1}</span><div class="vicon">${v[0]}</div></div><h3>${esc(t(v[1]))}</h3><p>${esc(t(v[2]))}</p></article>`).join("")}</div>`)}
</div></section>
<section class="band lcp"><div class="wrap">
  ${fold("",L==="bn"?"নিহোঙ্গো সেতু দিয়ে আপনি পারবেন":"With Nihongo Setu, you can",`<div class="lcp-box">
    ${[
     [A.personStudent,{en:"The Language",bn:"ভাষা"},{en:"Understand, speak, and be understood.",bn:"বুঝুন, বলুন, আর অন্যকে বোঝাতে পারুন।"}],
     [A.personHijab,{en:"The Culture",bn:"সংস্কৃতি"},{en:"Know the rules and manners of daily life in Japan.",bn:"জাপানের দৈনন্দিন জীবনের নিয়ম আর আদব-কায়দা জানুন।"}],
     [A.personCheer,{en:"The People",bn:"মানুষ"},{en:"Make friends, find work, and feel at home.",bn:"বন্ধু বানান, কাজ খুঁজুন, আর নিজেকে আপন মনে করুন।"}]
    ].map((x,i)=>`<div class="lcp-row ${i%2?"rev":""}"><div class="bubble"><h3>${esc(t(x[1]))}</h3><p>${esc(t(x[2]))}</p></div><div class="lcp-person">${x[0]}</div></div>`).join("")}
  </div>`)}
  <div class="lcp-torii">${A.torii(L==="bn"?"তোরি গেট আর চেরি ফুল":"Torii gate with cherry blossoms")}</div>
  <h2 class="lcp-cta">${L==="bn"?"জাপানের জীবনকে আরও সুন্দর করুন।":"Enrich your life in Japan."}</h2>
  <p style="text-align:center"><a class="btn big" href="n5-kana.html">${L==="bn"?"বিনামূল্যে শেখা শুরু করুন":"Start learning for free"} →</a></p>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap"><a class="card promo" href="study-in-japan.html"><span><b>${esc(t(J.routeT))}</b><br>${esc(t(J.routeP))}</span><span class="arrow" aria-hidden="true">→</span></a></div></section>`;
}
function answerBlock(L, opts, a, fb){
  const t = o => typeof o==="string"?o:o[L];
  const o = opts[a];
  return `<details class="ans"><summary>${esc(t(T.ans))}</summary><p><b class="${typeof o==="string"?"jp":""}">${esc(t(o))}</b>${fb?" — "+esc(t(fb)):""}</p></details>`;
}
function optList(L, opts, a){
  const t = o => typeof o==="string"?o:o[L];
  return `<ol class="opts" type="A"${a!=null?` data-a="${a}"`:""}>${opts.map(o=>`<li class="${typeof o==="string"?"jp":""}">${esc(t(o))}</li>`).join("")}</ol>`;
}
function vocab(L){
  const t = o => o[L];
  return `<section class="band"><div class="wrap">
  <h1 class="h2">${esc(t(T.vocabT))}</h1><p>${esc(t(T.vocabP))}</p>
  <div class="grid">${V.map(v=>`<article class="card">
    <div class="word jp" lang="ja">${v[0]}</div><div class="kana jp" lang="ja">${v[1]}</div>
    <div class="mean"><span>${esc(t(T.meanW))}</span><b>${esc(t(v[2]))}</b></div>
    <div class="lbl">${esc(t(T.exL))}</div><div class="ex jp" lang="ja">${v[3]}</div><div class="kana jp" lang="ja" style="font-size:16px">${v[4]}</div><div>${esc(t(v[5]))}</div>
  </article>`).join("")}</div>
  <p class="note">${esc(t(T.sample))}</p>
</div></section>`;
}
function grammar(L){
  const t = o => typeof o==="string"?o:o[L];
  return `<section class="band"><div class="wrap">
  <h1 class="h2">${esc(t(T.gramT))}</h1><p>${esc(t(T.gramP))}</p>
  <div class="two">${G.map(g=>`<article class="card"><div class="pat jp" lang="ja">${g.p}</div>
    <div class="lbl">${esc(t(T.gExp))}</div><div>${esc(t(g.e))}</div>
    <div class="lbl">${esc(t(T.gEx))}</div><div class="ex jp" lang="ja">${g.j}</div><div class="kana jp" lang="ja">${g.h}</div><div>${esc(t(g.m))}</div>
    <div class="lbl">${esc(t(T.gMis))}</div><div class="warn">${esc(t(g.x))}</div>
    <div class="lbl">${esc(t(T.gPr))}</div>${g.q.map(q=>`<div class="q"><div class="jp ex" lang="ja">${q.q}</div>${optList(L,q.o,q.a)}${answerBlock(L,q.o,q.a,q.f)}</div>`).join("")}
  </article>`).join("")}</div>
</div></section>`;
}
function practice(L){
  const t = o => typeof o==="string"?o:o[L];
  return `<section class="band"><div class="wrap">
  <h1 class="h2">${esc(t(T.pracT))}</h1><p>${esc(t(T.pracP))}</p>
  <div class="two">${P.map(p=>`<article class="card"><div class="pat tag">${esc(t(T[p.t]))}</div>
    <h3>${esc(t(p.i))}</h3>
    ${p.jp?`<div class="passage jp" lang="ja">${p.jp}</div><details><summary>Hiragana</summary><div class="passage jp" lang="ja">${p.tr}</div></details>`:`<p class="soon">${esc(t(T.audioSoon))}</p><details><summary>${esc(t(T.trans))}</summary><div class="passage jp" lang="ja">${p.tr}</div></details>`}
    <div class="q">${optList(L,p.o,p.a)}${answerBlock(L,p.o,p.a,p.x)}</div>
  </article>`).join("")}</div>
</div></section>`;
}
const exId=e=>e.n.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const EXAM_CHECKED={en:"9 December 2026",bn:"৯ ডিসেম্বর ২০২৬"};
// [card id, exam, test day, application, last useful day (app.js hides the row after it)] — only dates confirmed on the official sites (see reports/2026-12-09-exams.md)
const UPCOMING=[
 ["nat-test",{en:"NAT-TEST (Bangladesh, paper)",bn:"NAT-TEST (বাংলাদেশ, কাগজে)"},{en:"Sat 13 Feb 2027, then about once a month",bn:"শনি ১৩ ফেব্রু ২০২৭, তারপর প্রায় প্রতি মাসে"},{en:"Ask the test center for the deadline (about a month before)",bn:"শেষ তারিখ test center থেকে জেনে নিন (প্রায় এক মাস আগে)"},"2027-02-13"],
 ["jpt",{en:"JPT (Japan)",bn:"JPT (জাপান)"},{en:"Sun 21 Feb 2027",bn:"রবি ২১ ফেব্রু ২০২৭"},{en:"Until 21 Jan 2027",bn:"২১ জানু ২০২৭ পর্যন্ত"},"2027-01-21"],
 ["eju",{en:"EJU (June)",bn:"EJU (জুন)"},{en:"Sun 20 Jun 2027",bn:"রবি ২০ জুন ২০২৭"},{en:"15 Feb – 11 Mar 2027",bn:"১৫ ফেব্রু – ১১ মার্চ ২০২৭"},"2027-03-11"],
 ["jlpt",{en:"JLPT (July)",bn:"JLPT (জুলাই)"},{en:"Early July 2027 (not announced yet)",bn:"জুলাই ২০২৭-এর শুরুতে (এখনো ঘোষণা হয়নি)"},{en:"See the official site (JUAAB, JEES)",bn:"official site দেখুন (JUAAB, JEES)"}],
 ["eju",{en:"EJU (November)",bn:"EJU (নভেম্বর)"},{en:"Sun 14 Nov 2027",bn:"রবি ১৪ নভে ২০২৭"},{en:"12 Jul – 5 Aug 2027",bn:"১২ জুলাই – ৫ আগস্ট ২০২৭"},"2027-08-05"],
 ["jft-basic",{en:"JFT-Basic",bn:"JFT-Basic"},{en:"Many dates (computer test)",bn:"অনেক তারিখ (computer পরীক্ষা)"},{en:"Book on Prometric",bn:"Prometric-এ book করুন"}]];
function exams(L){
  const t = o => typeof o==="string"?o:o[L];
  return `<section class="band"><div class="wrap">
  <h1 class="h2">${esc(t(T.examT))}</h1><p>${esc(t(T.examP))}</p>
  <a class="card jlptpromo" href="jlpt-tests.html"><span class="eyebrow">JLPT 模擬試験</span><h2 style="margin:4px 0">${L==="bn"?"জেএলপিটি মক টেস্ট: N5–N1, প্রতিটা ১৮০ নম্বর":"JLPT mock tests: N5–N1, 180 points each"}</h2><p class="note" style="margin:0">${L==="bn"?"পূর্ণ পরীক্ষা, শেষে উত্তর ও বাংলায় ব্যাখ্যা →":"Full tests with answers and explanations →"}</p></a>
  <nav class="exjump" aria-label="${L==="bn"?"পরীক্ষার তালিকা":"Exam list"}">${E.map(e=>`<a href="#${exId(e)}">${e.n}</a>`).join("")}</nav>
  <div class="callout"><b>${esc(t(T.newsT))}</b> ${esc(t(T.newsP))}</div>
  <h2 class="h3" style="margin-top:28px">${L==="bn"?"সামনের তারিখ":"Coming dates"}</h2>
  <div class="tblwrap"><table class="extbl exdates"><tr><th>${L==="bn"?"পরীক্ষা":"Exam"}</th><th>${L==="bn"?"পরীক্ষার দিন":"Test day"}</th><th>${L==="bn"?"আবেদন":"Apply"}</th></tr>${UPCOMING.map(r=>`<tr${r[4]?` data-until="${r[4]}"`:""}><td><a href="#${r[0]}">${esc(t(r[1]))}</a></td><td>${esc(t(r[2]))}</td><td>${esc(t(r[3]))}</td></tr>`).join("")}</table></div>
  <p class="note checked">${L==="bn"?`তথ্য মিলিয়ে দেখা হয়েছে: ${EXAM_CHECKED.bn}, official website থেকে। তারিখ আর ফি বদলাতে পারে, টাকা দেওয়ার আগে official site দেখে নিন।`:`Checked on ${EXAM_CHECKED.en} against the official websites. Dates and fees can change, so confirm on the official site before you pay.`}</p>
  <div class="stack">${E.map(e=>`<details class="card exam" id="${exId(e)}"><summary><span><b class="exname">${e.n}</b><small class="note">${esc(t(e.s))}</small></span><i class="chev" aria-hidden="true"></i></summary>
    <dl>${Object.keys(QH).map(k=>`<dt>${esc(t(QH[k]))}</dt><dd>${esc(t(e.d[k]))}</dd>`).join("")}</dl>
    <p class="links">${e.l.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${esc(t(T.official))}: ${l[0]}</a>`).join("")}</p></details>`).join("")}</div>
</div></section>`;
}
function help(L){
  const t = o => o[L];
  return `<section class="band"><div class="wrap narrow">
  <h1 class="h2">${esc(t(T.helpT))}</h1>
  <div class="faq">${F.map(f=>`<details><summary>${esc(t(f[0]))}</summary><p>${esc(t(f[1]))}</p></details>`).join("")}</div>
</div></section>`;
}

// ===== JLPT full mock exams =====
const EXAM_LV={
 n5:{time:[20,40,30],sec:[["moji","bunpo","dokkai"],["choukai"]],max:[120,60],pass:[38,19],total:80},
 n4:{time:[25,55,35],sec:[["moji","bunpo","dokkai"],["choukai"]],max:[120,60],pass:[38,19],total:90},
 n3:{time:[30,70,40],sec:[["moji"],["bunpo","dokkai"],["choukai"]],max:[60,60,60],pass:[19,19,19],total:95},
 n2:{time:[105,50],sec:[["moji","bunpo"],["dokkai"],["choukai"]],max:[60,60,60],pass:[19,19,19],total:90},
 n1:{time:[110,55],sec:[["moji","bunpo"],["dokkai"],["choukai"]],max:[60,60,60],pass:[19,19,19],total:100}};
const SECN={moji:{bn:"ভাষাজ্ঞান (অক্ষর ও শব্দ)",en:"Vocabulary"},bunpo:{bn:"ভাষাজ্ঞান (গ্রামার)",en:"Grammar"},dokkai:{bn:"রিডিং",en:"Reading"},choukai:{bn:"লিসেনিং",en:"Listening"}};
const SECS={moji:{bn:"শব্দ",en:"Vocab"},bunpo:{bn:"গ্রামার",en:"Grammar"},dokkai:{bn:"রিডিং",en:"Reading"},choukai:{bn:"লিসেনিং",en:"Listening"}};
const SECJ={moji:"げんごちしき（もじ・ごい）",bunpo:"げんごちしき（ぶんぽう）",dokkai:"どっかい",choukai:"ちょうかい"};
const EX={};
for(const lv of LEVELS){EX[lv]=[];if(process.env.NOEX)continue;for(let i=1;i<=5;i++){const f=path.join(__dirname,"data/exams",`${lv}-${i}.js`);if(fs.existsSync(f))EX[lv].push(require(f));}}
const exQ=ex=>ex.parts.reduce((a,p)=>a+p.items.length,0);
const exSecCount=(ex,secs)=>ex.parts.filter(p=>secs.includes(p.sec)).reduce((a,p)=>a+p.items.length,0);
const br=s=>esc(s).replace(/\n/g,"<br>");
const rich=s=>s.replace(/\n/g,"<br>"); // trusted authored text (may contain <u>)
// JLPT question types (問題の種類), used for the "weak areas" summary after a mock test
const QTY={
 kanji:{ja:"漢字読み",bn:"কানজির উচ্চারণ",en:"Kanji reading"},hyoki:{ja:"表記",bn:"কানজিতে লেখা",en:"Writing in kanji"},
 gokei:{ja:"語形成",bn:"শব্দ গঠন",en:"Word formation"},bunmyaku:{ja:"文脈規定",bn:"প্রসঙ্গে সঠিক শব্দ",en:"Word in context"},
 iikae:{ja:"言い換え類義",bn:"একই অর্থের কথা",en:"Paraphrase"},yoho:{ja:"用法",bn:"শব্দের সঠিক ব্যবহার",en:"Word usage"},
 bunpo:{ja:"文法形式の判断",bn:"বাক্যের গ্রামার",en:"Sentence grammar"},kumitate:{ja:"文の組み立て",bn:"বাক্য সাজানো (★)",en:"Sentence building (★)"},
 bunsho:{ja:"文章の文法",bn:"অনুচ্ছেদের গ্রামার",en:"Text grammar"},
 tanbun:{ja:"内容理解（短文）",bn:"ছোট লেখা পড়া",en:"Short passages"},chubun:{ja:"内容理解（中文）",bn:"মাঝারি লেখা পড়া",en:"Mid-size passages"},
 chobun:{ja:"内容理解（長文）",bn:"লম্বা লেখা পড়া",en:"Long passage"},togor:{ja:"統合理解（読解）",bn:"দুটো লেখা মিলিয়ে পড়া",en:"Comparing two texts"},
 shucho:{ja:"主張理解",bn:"লেখকের মত বোঝা",en:"Author's opinion"},joho:{ja:"情報検索",bn:"নোটিশ থেকে তথ্য খোঁজা",en:"Finding information"},
 kadai:{ja:"課題理解",bn:"কী করতে হবে বোঝা",en:"Task-based listening"},point:{ja:"ポイント理解",bn:"মূল কথা ধরা",en:"Key points"},
 gaiyo:{ja:"概要理解",bn:"সারকথা বোঝা",en:"Summary"},hatsuwa:{ja:"発話表現",bn:"পরিস্থিতিতে কী বলবেন",en:"What to say"},
 sokuji:{ja:"即時応答",bn:"সঙ্গে সঙ্গে উত্তর",en:"Quick response"},togol:{ja:"統合理解（聴解）",bn:"লম্বা কথা মিলিয়ে বোঝা",en:"Integrated listening"}};
// where to study each kind of question on this site
const QSTUDY={moji:lv=>[`${lv}-vocab.html`,{bn:`${UP(lv)} শব্দ`,en:`${UP(lv)} vocabulary`}],bunpo:lv=>[`${lv}-grammar.html`,{bn:`${UP(lv)} Grammar`,en:`${UP(lv)} grammar`}],dokkai:lv=>[`reading-${lv}.html`,{bn:`${UP(lv)} রিডিং`,en:`${UP(lv)} reading`}],choukai:lv=>[`listening-${lv}.html`,{bn:`${UP(lv)} লিসেনিং`,en:`${UP(lv)} listening`}]};
function qType(lv,p){
  const ins=p.ins||"", tag=(ins.match(/（([^）]*)）\s*$/)||[])[1]||"";
  if(p.sec==="choukai"){
    for(const [k,re] of [["kadai",/課題/],["point",/ポイント/],["gaiyo",/概要/],["hatsuwa",/発話/],["sokuji",/即時/],["togol",/統合/]]) if(re.test(tag)) return k;
    return ({1:"kadai",2:"point",3:lv==="n5"||lv==="n4"?"hatsuwa":"gaiyo",4:lv==="n5"||lv==="n4"?"sokuji":"hatsuwa",5:"sokuji"})[p.no]||"kadai";}
  if(p.sec==="dokkai"){
    if(/統合/.test(tag)||/AとB/.test(ins)) return "togor";
    if(/主張/.test(tag)) return "shucho";
    if(/情報/.test(tag)||/案内|ページ/.test(ins)) return "joho";
    if(/長文/.test(tag)) return "chobun"; if(/中文/.test(tag)) return "chubun"; if(/短文/.test(tag)) return "tanbun";
    const R={n5:{4:"tanbun",5:"chubun"},n4:{4:"tanbun",5:"chubun"},n3:{4:"tanbun",5:"chubun",6:"chobun"},n2:{10:"tanbun",11:"chubun",13:"shucho"},n1:{8:"tanbun",9:"chubun",10:"chobun",12:"shucho"}};
    return (R[lv]||{})[p.no]||"tanbun";}
  if(p.sec==="bunpo"){ if(p.type==="cloze"||/\[1\]/.test(ins)) return "bunsho"; if(/★/.test(ins)) return "kumitate"; return "bunpo"; }
  if(/語形成/.test(tag)) return "gokei";
  if(/ひらがなで|読み方/.test(ins)) return "kanji";
  if(/使い方/.test(ins)) return "yoho";
  if(/いみ|意味/.test(ins)) return "iikae";
  if(/（　　）/.test(ins)) return "bunmyaku";
  return "hyoki";
}
// Mock-test listening audio: audio/mock/<hash>.mp3 (made by tools/listening_audio.py --mock, or the "Make audio" GitHub Action).
// The script is split into voices; a line without "X：" is the narrator. MOCK_COLLECT=1 writes data/.mock-need.json.
const MOCK_NEED={}, MOCK_AUDIO=fs.existsSync(path.join(__dirname,"audio/mock"))?new Set(fs.readdirSync(path.join(__dirname,"audio/mock"))):new Set();
const FEM=/^(女|女１|女２|女1|女2|母|娘|姉|妹|妻)$/, MAL=/^(男|男１|男２|男1|男2|父|息子|兄|弟|夫)$/;
function mockLines(sc,q){
  const raw=String(sc).split("\n").map(x=>x.trim()).filter(Boolean).map(x=>{const m=x.match(/^([^：:\s]{1,6})[：:](.+)$/);return m?[m[1],m[2].trim()]:["",x];});
  const roles=[...new Set(raw.filter(x=>x[0]).map(x=>x[0]))], hasF=roles.some(r=>FEM.test(r)), hasM=roles.some(r=>MAL.test(r));
  const V={}; let fi=0, other=0;
  for(const r of roles){
    if(FEM.test(r)) V[r]=/２|2/.test(r)?"F2":"F";
    else if(MAL.test(r)) V[r]=/２|2/.test(r)?"M2":"M";
    else V[r]= hasM&&!hasF ? (fi++?"F2":"F") : hasF&&!hasM ? (other++?"M2":"M") : (other++%2?"M":"F2");
  }
  const out=raw.map(([r,x])=>[r?V[r]:"N",x]);
  if(q && !(out.length && out[out.length-1][0]==="N" && out[out.length-1][1]===q)) out.push(["N",q]);
  return out;
}
function mockAudio(L,lv,sc,q,n){
  const lines=mockLines(sc,q), h=require("crypto").createHash("sha1").update(lv+JSON.stringify(lines)).digest("hex").slice(0,12);
  MOCK_NEED[h]={lv,lines};
  return MOCK_AUDIO.has(h+".mp3")?`<audio class="exaudio" controls preload="none" src="${L==="en"?"../":""}audio/mock/${h}.mp3" aria-label="${L==="bn"?"অডিও "+bnNum(n):"Audio "+n}"></audio>`:"";
}
function jlptIndex(L){
  const t=o=>typeof o==="string"?o:o[L]; const N=n=>L==="bn"?bnNum(n):String(n);
  const card=(lv,i)=>{const ex=EX[lv][i-1],cfg=EXAM_LV[lv],mins=cfg.time.reduce((a,b)=>a+b,0);
   if(!ex) return `<article class="excard soon"><h3>${UP(lv)}【模擬試験】${i}</h3><p class="note">${L==="bn"?"শীঘ্রই আসছে":"Coming soon"}</p></article>`;
   return `<article class="excard" data-ex="${lv}-${i}"><h3>${UP(lv)}【模擬試験】${i}</h3>
   <div class="extags"><span>⏱ ${N(mins)} ${L==="bn"?"মিনিট":"min"}</span><span>${UP(lv)}</span><span>${N(180)} ${L==="bn"?"নম্বর":"pts"}</span></div>
   <div class="exstat">${cfg.sec.map((g,gi)=>`<div><small>${g.map(x=>esc(t(SECS[x]))).join(" + ")}</small><b>${N(exSecCount(ex,g))} ${L==="bn"?"প্রশ্ন":"Q"} · ${N(cfg.max[gi])}</b></div>`).join("")}<div><small>${L==="bn"?"মোট":"Total"}</small><b>${N(exQ(ex))} ${L==="bn"?"প্রশ্ন":"Q"} · ${N(180)}</b></div></div>
   <p class="exlast" data-last="${lv}-${i}" hidden></p><a class="btn solid" href="jlpt-${lv}-${i}.html" data-go>${L==="bn"?"পরীক্ষা শুরু করুন":"Start test"}</a></article>`;};
  return `<section class="band"><div class="wrap">
  <span class="eyebrow">JLPT 模擬試験</span>
  <h1 class="h2">${L==="bn"?"জেএলপিটি মক টেস্ট (N5–N1)":"JLPT mock tests (N5–N1)"}</h1>
  <p>${L==="bn"?"প্রতিটা লেভেলে ৫টা করে পূর্ণ পরীক্ষা, আসল জেএলপিটির মতো প্রশ্নের ধরন, অংশ আর সময়, মোট ১৮০ নম্বর। পরীক্ষা শেষে নম্বর, কোন ধরনের প্রশ্নে ভুল হয়েছে, উত্তর আর বাংলায় ব্যাখ্যা দেখতে পাবেন। লিসেনিং অংশে আপাতত অডিওর বদলে কথোপকথনের স্ক্রিপ্ট দেওয়া আছে।":"Five full tests per level with real JLPT question types, sections and times, scored out of 180. After each test you see your score, which question types you missed, and the answers with explanations (in Bangla). Listening uses written scripts for now instead of audio."}</p>
  <div class="lvpick lvprog" role="navigation" aria-label="${L==="bn"?"লেভেল":"Levels"}">${LEVELS.map(lv=>`<a href="#lv-${lv}"><b>${UP(lv)}</b><small data-lvp="${lv}" data-n="${EX[lv].length}">${EX[lv].length?(L==="bn"?`${N(EX[lv].length)}টা টেস্ট`:`${EX[lv].length} tests`):(L==="bn"?"শীঘ্রই":"Soon")}</small></a>`).join("")}</div>
  ${LEVELS.map(lv=>`<h2 class="h3 exlv" id="lv-${lv}">${UP(lv)} <small class="note" data-lvsum="${lv}"></small></h2>
  ${EX[lv].length?`<div class="exgrid">${[1,2,3,4,5].map(i=>card(lv,i)).join("")}</div>`:`<p class="excard soon">${L==="bn"?`${UP(lv)}-এর মক টেস্ট শীঘ্রই আসছে।`:`${UP(lv)} mock tests are coming soon.`}</p>`}`).join("")}
  </div></section>`;
}
function jlptExam(L,lv,i){
  const t=o=>typeof o==="string"?o:o[L]; const ex=EX[lv][i-1]; const cfg=EXAM_LV[lv];
  let n=0; const key=[]; const used={};
  const opts=(o,a)=>`<ol class="opts exopts" data-a="${a}">${o.map(x=>`<li class="jp" lang="ja">${esc(x)}</li>`).join("")}</ol>`;
  let curSec="";
  const PER=cfg.time.length===3?[["moji"],["bunpo","dokkai"],["choukai"]]:[["moji","bunpo","dokkai"],["choukai"]];
  const body=ex.parts.map(p=>{
    let head="";
    const pi=PER.findIndex(g=>g.includes(p.sec));
    if(p.sec!==curSec){curSec=p.sec;
      if(PER[pi][0]===p.sec) head+=`${pi>0?"</section>":""}<section class="expart" data-p="${pi}"><div class="extimer" data-p="${pi}" data-sec="${cfg.time[pi]*60}"><div><span class="eyebrow">${L==="bn"?`অংশ ${pi+1} / ${PER.length}`:`Part ${pi+1} of ${PER.length}`}</span><b>${PER[pi].map(x=>esc(t(SECS[x]))).join(" + ")}</b><small>${L==="bn"?`সময়: ${cfg.time[pi]} মিনিট`:`Time: ${cfg.time[pi]} min`}</small></div><span class="extime">${String(cfg.time[pi]).padStart(2,"0")}:00</span></div>`;
      head+=`<h2 class="exsec"><span class="jp" lang="ja">${SECJ[p.sec]}</span> · ${esc(t(SECN[p.sec]))}</h2>`;}
    const intro=`<div class="exmon"><b>もんだい${p.no}</b> <span class="jp" lang="ja">${esc(p.ins.replace(/^もんだい\s*\d+\s*[：:]\s*/,"").replace(p.sec==="choukai"&&MOCK_AUDIO.size?/[（(][^（）()]*スクリプト[^（）()]*[）)]/g:/$^/,""))}</span></div>`+
      (p.text?`<div class="expass jp" lang="ja">${rich(p.text)}</div>`:"");
    const gi=cfg.sec.findIndex(g=>g.includes(p.sec)); const ty=qType(lv,p); used[ty]=p.sec;
    const qs=p.items.map(it=>{n++;
      if(p.type==="listen"){const [sc,q,o0,a0,e]=it;const {o,a}=shuf(o0,a0,n*31+i*97+lv.charCodeAt(1));key.push([n,o[a],e,a]);
        return `<div class="exq" data-g="${gi}" data-p="${pi}" data-n="${n}" data-ty="${ty}"><div class="exn">${n}</div><div>${mockAudio(L,lv,sc,q,n)||`<div class="exscript jp" lang="ja">${br(sc)}</div>`}<p class="jp" lang="ja"><b>${esc(q)}</b></p>${opts(o,a)}<p class="exfb" hidden>${esc(e)}</p></div></div>`;}
      const [q,o0,a0,e]=it;const {o,a}=shuf(o0,a0,n*31+i*97+lv.charCodeAt(1));key.push([n,o[a],e,a]);
      return `<div class="exq" data-g="${gi}" data-p="${pi}" data-n="${n}" data-ty="${ty}"><div class="exn">${n}</div><div><p class="jp exqt" lang="ja">${rich(q)}</p>${opts(o,a)}<p class="exfb" hidden>${esc(e)}</p></div></div>`;}).join("");
    return head+intro+qs;}).join("")+"</section>";
  const groups=cfg.sec.map((g,gi)=>({g,cnt:exSecCount(ex,g),max:cfg.max[gi],pass:cfg.pass[gi]}));
  const scoreT=`<table class="extbl"><tr><th>${L==="bn"?"অংশ":"Section"}</th><th>${L==="bn"?"প্রশ্ন":"Questions"}</th><th>${L==="bn"?"পূর্ণ নম্বর":"Max"}</th><th>${L==="bn"?"ন্যূনতম":"Min."}</th></tr>${groups.map(x=>`<tr><td>${x.g.map(s=>esc(t(SECN[s]))).join(" + ")}</td><td>${x.cnt}</td><td>${x.max}</td><td>${x.pass}</td></tr>`).join("")}<tr><td><b>${L==="bn"?"মোট":"Total"}</b></td><td>${exQ(ex)}</td><td>180</td><td>${cfg.total}</td></tr></table>`;
  return `<section class="band"><div class="wrap narrow">
  <p class="note"><a href="jlpt-tests.html">← ${L==="bn"?"সব মক টেস্ট":"All mock tests"}</a></p>
  <span class="eyebrow">JLPT ${UP(lv)}</span>
  <h1 class="h2">${UP(lv)}【模擬試験】${i}</h1>
  <div class="callout">${L==="bn"?`সময়: ${cfg.time.map(bnNum).join(" + ")} মিনিট, ${bnNum(PER.length)}টা অংশে। "পরীক্ষা শুরু করুন" চাপলে প্রথম অংশের টাইমার শুরু হবে। উত্তরে ক্লিক করুন; অংশ শেষ হলে "পরের অংশ" চাপুন (সময় শেষ হলে নিজে থেকেই পরের অংশে যাবে)। আগের অংশে আর ফেরা যাবে না, আসল পরীক্ষার মতো। শেষ অংশের পরে "ফলাফল দেখুন"।`:`Time: ${cfg.time.join(" + ")} min in ${PER.length} parts. The part 1 timer starts when you press "Start the test". Tap your answers; press "Next part" when done (it moves on by itself when time runs out). You can't go back to an earlier part, like the real test. After the last part, press "See my score".`}</div>
  <div class="exam-run" data-exam="${lv}-${i}" data-max="${cfg.max.join(",")}" data-pass="${cfg.pass.join(",")}" data-total="${cfg.total}" data-names="${esc(cfg.sec.map(g=>g.map(x=>t(SECS[x])).join(" + ")).join("|"))}" data-types="${esc(JSON.stringify(Object.fromEntries(Object.keys(used).map(k=>[k,[QTY[k].ja,QTY[k][L],QSTUDY[used[k]](lv)[0],QSTUDY[used[k]](lv)[1][L]]]))))}">
  <div class="exstart" hidden><p>${L==="bn"?`প্রস্তুত? মোট ${bnNum(exQ(ex))}টা প্রশ্ন, ${bnNum(cfg.time.reduce((a,b)=>a+b,0))} মিনিট। শুরু করলে টাইমার চলবে; পেজ বন্ধ করলে টাইমার থেমে থাকে, আবার খুললে সেখান থেকেই চলবে।`:`Ready? ${exQ(ex)} questions, ${cfg.time.reduce((a,b)=>a+b,0)} minutes. Once you start, the timer runs; if you close the page it pauses and continues when you come back.`}</p><button type="button" class="btn solid exgo" data-start>${L==="bn"?"পরীক্ষা শুরু করুন":"Start the test"}</button></div>
  ${body}
  <div class="exresult" hidden aria-live="polite"></div>
  <div class="exbar" hidden><span class="exprog"></span><span class="exclock" hidden></span><button type="button" class="btn2 ghost" data-reset>${L==="bn"?"আবার শুরু":"Reset"}</button><button type="button" class="btn2" data-retry hidden>${L==="bn"?"ভুলগুলো আবার করুন":"Retry wrong answers"}</button><button type="button" class="btn2 ghost" data-onlyng hidden aria-pressed="false">${L==="bn"?"শুধু ভুলগুলো":"Only wrong ones"}</button><button type="button" class="btn2" data-next>${L==="bn"?"পরের অংশ →":"Next part →"}</button><button type="button" class="btn2" data-submit>${L==="bn"?"ফলাফল দেখুন":"See my score"}</button></div>
  </div>
  <h2 class="exsec">${L==="bn"?"নম্বর হিসাব":"Scoring"}</h2>
  <p>${L==="bn"?"প্রতিটা অংশে: (সঠিক উত্তর ÷ মোট প্রশ্ন) × পূর্ণ নম্বর। যেমন উপরের টেবিলে দেখানো। আসল পরীক্ষায় নম্বর আলাদা পদ্ধতিতে হিসাব হয়, তাই এটা আনুমানিক।":"For each section: (correct ÷ questions) × max points, as in the table above. The real JLPT uses scaled scoring, so this is an estimate."}</p>
  <p>${L==="bn"?`পাস করতে মোট ${cfg.total} নম্বর আর প্রতিটা অংশে ন্যূনতম নম্বর লাগবে।`:`To pass you need ${cfg.total} in total and the minimum in every section.`}</p>
  <p class="note exkeywait" hidden>${L==="bn"?"উত্তর আর ব্যাখ্যার তালিকা পরীক্ষা শেষ হলে (\"ফলাফল দেখুন\" চাপার পর) এখানে খুলবে।":"The answer key opens here after you finish the test (press \"See my score\")."}</p>
  <details class="exkey"><summary>${L==="bn"?"উত্তর ও ব্যাখ্যা দেখুন":"Show answers & explanations"}</summary>
  <p class="noprint"><button type="button" class="btn2 ghost" data-print>${L==="bn"?"🖨 উত্তরপত্র প্রিন্ট করুন":"🖨 Print the answer key"}</button></p>
  <p class="printonly"><b>JLPT ${UP(lv)}【模擬試験】${i}</b> · Nihongo Setu</p>
  <ol class="exans">${key.map(k=>`<li><b>${k[0]}.</b> <span class="exa">${k[3]+1}</span> <span class="jp" lang="ja">${esc(k[1])}</span><br><span class="exe">${esc(k[2])}</span></li>`).join("")}</ol></details>
  </div></section>`;
}

// deterministic shuffle so answers aren't always the first option
function shuf(opts, a, seed){
  const idx = opts.map((_,i)=>i);
  let s = seed*9301+49297;
  for (let i=idx.length-1;i>0;i--){ s=(s*9301+49297)%233280; const j=Math.floor(s/233280*(i+1)); [idx[i],idx[j]]=[idx[j],idx[i]]; }
  return {o: idx.map(i=>opts[i]), a: idx.indexOf(a)};
}
const UP = s=>s.toUpperCase();
const SUB = [["vocab","vocab"],["kanji","kanjiW"],["grammar","grammar"],["test","testW"]];
const X = require("./data/n5extra.js");
Object.assign(T,{kana:{en:"Kana",bn:"বর্ণমালা"},phrases:{en:"Phrases",bn:"দরকারি বাক্য"},
 kanaP:{en:"Japanese uses two sound alphabets. Hiragana is for Japanese words and grammar; katakana is for foreign words like コンビニ and バングラデシュ. Each character is one sound. The small letters under each one show the sound only to help you start. Stop using them as soon as you can.",bn:"জাপানিতে দুইটা শব্দ-বর্ণমালা আছে। Hiragana জাপানি শব্দ আর গ্রামারের জন্য; Katakana বিদেশি শব্দের জন্য, যেমন コンビニ, バングラデシュ। প্রতিটা অক্ষর একটা শব্দ। নিচের ছোট লেখা শুধু শুরুতে উচ্চারণ বোঝার জন্য। যত তাড়াতাড়ি পারেন, ওগুলো ছাড়া পড়ার অভ্যাস করুন।"},
 basicK:{en:"Basic sounds",bn:"মূল অক্ষর"},voicedK:{en:"With ゛ and ゜ (voiced sounds)",bn:"゛ আর ゜ সহ (নরম/ভারী শব্দ)"},comboK:{en:"Combined sounds (small ゃ ゅ ょ)",bn:"যুক্ত শব্দ (ছোট ゃ ゅ ょ)"},
 kanaTips:{en:"Two small rules: a small っ doubles the next sound (きって = kitte). A long sound adds a vowel in hiragana (おかあさん) and a ー in katakana (コーヒー).",bn:"দুইটা ছোট নিয়ম: ছোট っ পরের শব্দকে দ্বিগুণ করে (きって = kitte)। লম্বা শব্দে hiragana-য় স্বরবর্ণ যোগ হয় (おかあさん), আর katakana-য় ー (コーヒー)।"},
 phrasesP:{en:"Phrases you will use from your first day in Japan: at school, at work and in daily life.",bn:"জাপানে প্রথম দিন থেকেই যেসব বাক্য লাগবে: স্কুলে, কাজে আর দৈনন্দিন জীবনে।"},
 tipsT:{en:"How to study",bn:"কীভাবে পড়বেন"}});
const subFor = lv => lv==="n5" ? [["kana","kana"],["phrases","phrases"],...SUB] : SUB; // lessons now live inside the Grammar tab
const LVSUB={n5:{bn:"শুরু",en:"Beginner"},n4:{bn:"প্রাথমিক",en:"Elementary"},n3:{bn:"মাঝারি",en:"Intermediate"},n2:{bn:"উচ্চ-মাঝারি",en:"Upper-intermediate"},n1:{bn:"উচ্চ",en:"Advanced"}};
function levelTabs(L, lv, cur){
  const t = o=>o[L];
  const SUB=LVSUB;
  const pick = `<div class="lvpick" role="navigation" aria-label="JLPT">${LEVELS.map(l=>`<a href="${cur==="hub"||(cur==="lessons"&&!LS[l])||((cur==="kana"||cur==="phrases")&&l!=="n5")?l:l+"-"+cur}.html"${l===lv?' class="on" aria-current="true"':""}><b>${UP(l)}</b><small>${esc(t(SUB[l]))}</small></a>`).join("")}</div>`;
  return `${pick}<div class="tabs">${subFor(lv).map(([k,lab])=>`<a href="${lv}-${k}.html"${(cur==="lessons"?"grammar":cur)===k?' class="on" aria-current="page"':""}>${esc(t(T[lab]))}</a>`).join("")}</div>`;
}
function hub(L, lv){
  // the level page opens its first section directly (Kana for N5, Lessons for N4, Vocabulary for N3–N1)
  const R={kana:L=>kanaPage(L),phrases:L=>phrasesPage(L),lessons:L=>lessonsIndex(L,lv),vocab:L=>lvVocab(L,lv),kanji:L=>lvKanji(L,lv),grammar:L=>lvGrammar(L,lv),test:L=>lvTest(L,lv)};
  return R[subFor(lv)[0][0]](L);
  const t=o=>o[L], d=D[lv];
  const cards=[...(lv==="n5"?[["kana",T.kana,"あ"],["phrases",T.phrases,X.phrases.reduce((a,b)=>a+b.items.length,0)]]:[]),...(LS[lv]?[["lessons",T.lessons,LS[lv].list.length]]:[]),["vocab",T.vocab,d.vocab.length],["kanji",T.kanjiW,d.kanji.length],["grammar",T.grammar,d.gCount||d.grammar.length],["test",T.testW,d.test.length]];
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"hub")}
  <h1 class="h2">JLPT ${UP(lv)}</h1><p>${esc(t(d.intro))}</p>
  <div class="grid">${cards.map(([k,lab,n])=>`<a class="card tile" href="${lv}-${k}.html"><b>${esc(t(lab))}</b><span>${n}</span></a>`).join("")}
  <a class="card tile" href="reading-${lv}.html"><b>${esc(t(T.reading))}</b><span>${d.reading.length}</span></a></div>
  ${lv==="n5"?`<h2 style="margin-top:34px">${esc(t(T.tipsT))}</h2><ol class="steps">${X.tips.map(x=>`<li>${esc(t(x))}</li>`).join("")}</ol>`:""}
</div></section>`;
}
const SPLITV=new Set(process.env.NOSPLIT?[]:["n4","n3","n2","n1"]);
function vcard(L,v){const t=o=>o[L];return v.length>=6?`<article class="card vx"><p class="vw"><span class="word jp" lang="ja">${v[0]}</span>${v[0]===v[1]?"":`<span class="kana jp" lang="ja">${v[1]}</span>`}</p><p class="mean"><b>${esc(L==="en"?v[3]:v[2])}</b><br><span>${esc(L==="en"?v[2]:v[3])}</span></p><p class="vex"><span class="jp" lang="ja">${v[4]}</span><br><span class="vexbn">${esc(v[5])}</span></p>${v[6]?`<p class="vsim"><span>${L==="bn"?"কাছাকাছি":"Similar"}</span>${esc(v[6])}</p>`:""}</article>`:`<article class="card"><p class="vw"><span class="word jp" lang="ja">${v[0]}</span><span class="kana jp" lang="ja">${v[1]}</span></p><p class="mean"><span>${esc(t(T.meanW))}</span><br><b>${esc(L==="en"?v[2]:v[3])}</b>${L==="bn"?`<br><span>${esc(v[2])}</span>`:""}</p></article>`;}
function lvVocab(L, lv){
  const t=o=>o[L], d=D[lv];
  const card=v=>vcard(L,v);
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"vocab")}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.vocab))} <span class="count">${d.vocab.length}</span></h1><p>${esc(t(T.vocabP2))}</p>${FX.cardsCta(L,lv,null)}
  ${(()=>{
    if(!d.vocabGroups) return `<div class="grid">${d.vocab.map(card).join("")}</div>`;
    if(SPLITV.has(lv)) return `<div class="exgrid">${d.vocabGroups.map((g,i)=>`<a class="card vtopic" href="${lv}-vocab-${i+1}.html"><span class="eyebrow">${String(i+1).padStart(2,"0")}</span><h3>${esc(t(g.topic))}</h3><p class="note">${g.words.length} ${L==="bn"?"শব্দ":"words"} →</p></a>`).join("")}</div>`;
    return `<div class="toc" role="navigation" aria-label="Topics">${d.vocabGroups.map((g,i)=>`<a href="#t${i+1}">${esc(t(g.topic))} <span>${g.words.length}</span></a>`).join("")}</div>`+
      d.vocabGroups.map((g,i)=>`<details class="topic fold" id="t${i+1}"${i===0?" open":""}><summary><h2><span class="eyebrow">${String(i+1).padStart(2,"0")}</span>${esc(t(g.topic))} <span class="count">${g.words.length}</span></h2></summary><div class="grid vgrid">${g.words.map(card).join("")}</div></details>`).join("");})()}
</div></section>`;
}
function lvVocabTopic(L, lv, i){
  const t=o=>o[L], d=D[lv], g=d.vocabGroups[i], n=d.vocabGroups.length;
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"vocab")}
  <p class="note"><a href="${lv}-vocab.html">← ${UP(lv)} ${esc(t(T.vocab))}</a></p>
  <h1 class="h2"><span class="eyebrow">${String(i+1).padStart(2,"0")}</span> ${esc(t(g.topic))} <span class="count">${g.words.length}</span></h1>${FX.cardsCta(L,lv,i)}
  <div class="grid vgrid">${g.words.map(v=>vcard(L,v)).join("")}</div>
  <p class="links" style="margin-top:28px">${i>0?`<a class="btn" href="${lv}-vocab-${i}.html">← ${esc(t(d.vocabGroups[i-1].topic))}</a>`:""} ${i<n-1?`<a class="btn solid" href="${lv}-vocab-${i+2}.html">${esc(t(d.vocabGroups[i+1].topic))} →</a>`:""}</p>
</div></section>`;
}
// Meaning of a kanji card's example words ("悪い（わるい）"), for N5 and N4 students who cannot read the kanji yet
let WMEAN=null;
function wordMeaning(L, text){
  if(!WMEAN){ WMEAN={}; for(const lv of LEVELS) for(const v of D[lv].vocab){ const k=v[0]+"|"+v[1]; if(!WMEAN[k]) WMEAN[k]=lv==="n5"?[v[3],v[2]]:[v[2],v[3]]; } }
  const extra=require("./data/kanjiwords.js"), out=[];
  for(const m of String(text).matchAll(/([^、，・\s（(]+)[（(]([^）)]+)[)）]/g)){ const e=extra[m[1]]||WMEAN[m[1]+"|"+m[2]]; if(e) out.push(e[L==="en"?1:0]); else console.warn("kanji word without meaning:",m[1],m[2]); }
  return out.join(" · ");
}
function lvKanji(L, lv){
  const t=o=>o[L], d=D[lv], easy=lv==="n5"||lv==="n4";
  const mean=k=>String(L==="en"?k[3]:k[4]).split(/\s*[;\/]\s*/)[0].replace(/\s*\([^)]*\)/g,"");
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"kanji")}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.kanjiW))} <span class="count">${d.kanji.length}</span></h1><p>${esc(t(T.kanjiP))}</p>
  ${(()=>{const card=k=>`<article class="card kanji"><div class="big jp" lang="ja">${k[0]}</div>
    <dl><dt>${esc(t(T.meanW))}</dt><dd>${esc(L==="en"?k[3]:k[4])}</dd><dt>${esc(t(T.on))}</dt><dd class="jp" lang="ja">${k[1]}</dd><dt>${esc(t(T.kun))}</dt><dd class="jp" lang="ja">${k[2]}</dd><dt>${esc(t(T.word))}</dt><dd><span class="jp" lang="ja">${k[5]}</span>${easy?`<small class="kwm">${esc(wordMeaning(L,k[5]))}</small>`:""}</dd></dl></article>`;
    if(d.kanji.length<=60) return `<div class="grid">${d.kanji.map(card).join("")}</div>`;
    const ch=[]; for(let i=0;i<d.kanji.length;i+=50) ch.push(d.kanji.slice(i,i+50));
    return `<div class="toc" role="navigation" aria-label="Kanji">${ch.map((c,i)=>`<a href="#k${i+1}">${i*50+1}–${i*50+c.length} <span><span class="jp" lang="ja">${c[0][0]}</span> ${esc(mean(c[0]))}…</span></a>`).join("")}</div>`+
      ch.map((c,i)=>`<details class="topic fold" id="k${i+1}"${i===0?" open":""}><summary><h2><span class="eyebrow">${String(i+1).padStart(2,"0")}</span><span class="kh"><span>${L==="bn"?"কানজি":"Kanji"} ${i*50+1}–${i*50+c.length}</span><small>${c.slice(0,8).map(k=>`<span><b class="jp" lang="ja">${k[0]}</b> ${esc(mean(k))}</span>`).join("")}<span>…</span></small></span></h2></summary><div class="grid">${c.map(card).join("")}</div></details>`).join("");})()}
</div></section>`;
}
function lvGrammar(L, lv){
  const t=o=>o[L], d=D[lv];
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"grammar")}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.grammar))} <span class="count">${d.gCount||d.grammar.length}</span></h1><p>${esc(t(T.gramP2))}</p>
  ${LS[lv]?(()=>{const C=LS[lv];return `<details class="topic fold" id="lessons" open><summary><h2><span class="eyebrow">${L==="bn"?"ধাপে ধাপে":"STEP BY STEP"}</span>${esc(t(T.lessons))} ${C.start}–${C.start+C.list.length-1} <span class="count">${C.list.length}</span></h2></summary><p class="note">${L==="bn"?"প্রতিটা পাঠের সব গ্রামার এখানে, ব্যাখ্যা আর উদাহরণসহ। পাঠের নামে চাপ দিলে খুলবে। পাঠের পাতায় নতুন শব্দ আর ছোট কুইজও আছে।":"Every lesson's grammar is here, with explanations and examples. Tap a lesson to open it. Each lesson page also has new words and a short quiz."}</p>${lv==="n4"&&C.list[0].intro?`<p class="callout soft">${esc(t(C.list[0].intro))}</p>`:""}${lv==="n4"?furiBtn(L,lv):""}${C.list.map((l,i)=>`<details class="topic fold glesson" id="l${i+C.start}"${i===0?" open":""}><summary><h3><span class="ln2">${String(i+C.start).padStart(2,"0")}</span>${esc(t(l.t))} <span class="count">${l.g.length}</span></h3></summary><div class="two gtwo">${l.g.map((g,gi)=>gCard(L,g,`${i+C.start}-${gi+1}`)).join("")}</div><p><a class="btn2 ghost" href="${lv}-lesson-${i+C.start}.html">${esc(t(T.lessonW))} ${i+C.start}: ${L==="bn"?"নতুন শব্দ আর কুইজ":"new words and quiz"} →</a></p></details>`).join("")}</details>${d.grammarMore?(()=>{const lp=C.list.reduce((a,l)=>a+l.g.length,0);const hd=(bn,en,n,id)=>`<h2 class="h3" id="${id}" style="margin-top:28px">${L==="bn"?bn:en} <span class="count">${n}</span></h2>`;
    const card=(g,gi)=>`<article class="card"><span class="eyebrow">${String(gi+1).padStart(2,"0")}</span><div class="pat jp" lang="ja">${g.p}</div><div class="lbl">${esc(t(T.gExp))}</div><div>${esc(L==="en"?g.en:g.bn)}</div><div class="lbl">${esc(t(T.gEx))}</div><div class="ex jp" lang="ja">${g.j}</div><div class="kana jp" lang="ja">${g.h}</div><div>${esc(L==="en"?g.men:g.mbn)}</div></article>`;
    return (d.grammarMore.length?`<p class="note">${L==="bn"?`পাঠে ${lp}টা গ্রামার পয়েন্ট + পাঠের বাইরে আরও ${d.grammarMore.length}টা = মোট ${lp+d.grammarMore.length}টা।`:`${lp} grammar points in the lessons + ${d.grammarMore.length} more outside the lessons = ${lp+d.grammarMore.length} in all.`}</p>`+
     hd(`পাঠের বাইরে আরও ${UP(lv)} গ্রামার`,`More ${UP(lv)} grammar (not in the lessons)`,d.grammarMore.length,"more")+`<div class="two">${d.grammarMore.map(card).join("")}</div>`:"")+
     (d.grammarReview.length?hd("রিভিশন: মূল গ্রামার এক নজরে","Review: the key points at a glance",d.grammarReview.length,"review")+`<div class="two">${d.grammarReview.map(card).join("")}</div>`:"");})():`<h2 class="h3" style="margin-top:28px">${L==="bn"?"সব গ্রামার":"All grammar"}</h2>`}`;})():""}
  ${d.grammarMore?"":d.grammarGroups?(()=>{let n=0;return `<div class="toc" role="navigation" aria-label="Topics">${d.grammarGroups.map((g,i)=>`<a href="#g${i+1}">${esc(t(g))} <span>${g.items.length}</span></a>`).join("")}</div>`+
    d.grammarGroups.map((g,i)=>`<details class="topic fold" id="g${i+1}"${i===0?" open":""}><summary><h2><span class="eyebrow">${String(i+1).padStart(2,"0")}</span>${esc(t(g))} <span class="count">${g.items.length}</span></h2></summary><div class="two">${g.items.map(x=>`<article class="card"><p class="gh"><span class="eyebrow">${String(++n).padStart(3,"0")}</span><br><span class="pat jp" lang="ja">${x[0]}</span></p><p><span class="lbl">${esc(t(T.gExp))}</span><br><b>${esc(L==="en"?x[2]:x[1])}</b><br><span class="kana">${esc(L==="en"?x[1]:x[2])}</span></p><p><span class="lbl">${esc(t(T.gEx))}</span><br><span class="ex jp" lang="ja">${x[3]}</span><br>${esc(x[4])}</p>${x[5]?`<p class="vsim"><span>${L==="bn"?"কাছাকাছি":"Similar"}</span>${esc(x[5])}</p>`:""}</article>`).join("")}</div></details>`).join("");})():`<div class="two">${d.grammar.map((g,gi)=>`<article class="card"><span class="eyebrow">${String(gi+1).padStart(2,"0")}</span><div class="pat jp" lang="ja">${g.p}</div>
    <div class="lbl">${esc(t(T.gExp))}</div><div>${esc(L==="en"?g.en:g.bn)}</div>
    <div class="lbl">${esc(t(T.gEx))}</div><div class="ex jp" lang="ja">${g.j}</div><div class="kana jp" lang="ja">${g.h}</div><div>${esc(L==="en"?g.men:g.mbn)}</div></article>`).join("")}</div>`}
</div></section>`;
}
function lvTest(L, lv){
  const t=o=>o[L], d=D[lv];
  return `<section class="band"><div class="wrap narrow">${levelTabs(L,lv,"test")}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.testW))}</h1><p class="callout soft">${esc(t(T.testP).replace("{n}", L==="bn"?String(d.test.length).replace(/\d/g,c=>"০১২৩৪৫৬৭৮৯"[c]):d.test.length))}</p>
  <ol class="test">${d.test.map((q,i)=>{const s=shuf(q.o,q.a,i+lv.charCodeAt(1)*7);return `<li class="card"><div class="jp ex" lang="ja">${q.q}</div>
    <ol class="opts" type="A" data-a="${s.a}">${s.o.map(o=>`<li class="jp">${esc(o)}</li>`).join("")}</ol>
    <details class="ans"><summary>${esc(t(T.ans))}</summary><p><b>${"ABCD"[s.a]}. <span class="jp">${esc(s.o[s.a])}</span></b> — ${esc(L==="en"?q.en:q.bn)}</p></details></li>`}).join("")}</ol>
  <p><a class="btn2" href="reading-${lv}.html">${esc(t(T.next))}: ${esc(t(T.reading))} ${UP(lv)} →</a></p>
</div></section>`;
}
const RJ={
n5:[["ふたりは いつ いっしょに べんきょうしますか。",["まいしゅう どようび","まいにち","まいしゅう にちようび"]],
["みせは どこに ありますか。",["えきの ちかく","がっこうの ちかく","いえの なか"]],
["この人は なんで がっこうへ いきますか。",["でんしゃ","じてんしゃ","あるいて"]],
["マリアさんは なにを かって いきますか。",["のみもの","たべもの","なにも かわない"]]],
n4:[["雨が 降ったら、どう なりますか。",["旅行は 水曜日に なる","旅行は 中止に なる","駅に 8時に 集まる"]],
["この人は どうして アルバイトが 楽しいですか。",["日本語を 使うことが できるから","仕事が 簡単だから","店長が 厳しいから"]]],
n3:[["引っ越したら、何を したほうが いいですか。",["市役所の ホームページで 確認する","ごみを 全部 一日に 出す","プラスチックを 分けるのを やめる"]],
["この人は 今 どんな 気持ちで 生活していますか。",["自信を 持って いる","毎日 不安だ","国へ 帰りたい"]]],
n2:[["このお知らせは 何を すすめていますか。",["早めに 書類を 準備すること","期限が 切れてから 申請すること","数週間 待ってから 読むこと"]],
["文章では どんな 問題が 書かれていますか。",["仕事と 生活の 区別が 曖昧になり、働きすぎてしまう","通勤時間が 長くなる","家族と 過ごす時間が 減る"]]],
n1:[["筆者は 何が 必要だと 述べていますか。",["受け入れ体制の 抜本的な 見直し","外国人材を 減らすこと","今の 措置を 変えないこと"]],
["筆者によると、学習者ならではの 喜びとは 何ですか。",["聞き取れる言葉が 増えたことに 気づく瞬間","近道を 見つけること","週に 一度だけ 学ぶこと"]]]};
// ---------- v1.2: Reading & Listening (reading.html hub, reading-nX / listening-nX level pages) ----------
const RLX = require("./data/readlisten.js");
for (const lv of LEVELS){
  D[lv].reading.forEach(r=>{ if(!r.k) r.k="tanbun"; });
  RLX.RMORE[lv].forEach(p=>{ D[lv].reading.push({k:p.k,t:p.t,jp:p.jp,q:p.q,o:p.o.map(({en,bn})=>({en,bn})),a:0,x:p.x}); RJ[lv].push([p.jq,p.o.map(x=>x.jp)]); });
}
Object.assign(T,{readPart:{en:"Reading",bn:"রিডিং"},lisPart:{en:"Listening",bn:"লিসেনিং"},
 rlP:{en:"Practise the two JLPT skills that decide most scores. Each level has a short guide to the real question types, practice with answers and simple explanations, and tips for daily study.",bn:"JLPT-তে বেশিরভাগ নম্বর আসে এই দুই অংশ থেকে। প্রতিটা লেভেলে আছে আসল প্রশ্নের ধরনের ছোট গাইড, উত্তর আর সহজ ব্যাখ্যাসহ অনুশীলন, আর প্রতিদিনের পড়ার টিপস।"},
 rdP:{en:"Short original passages, from notices and messages to opinion essays. Read, answer, then check the explanation.",bn:"নোটিশ, মেসেজ থেকে মতামতের প্রবন্ধ পর্যন্ত নিজস্ব লেখা। পড়ুন, উত্তর দিন, তারপর ব্যাখ্যা মিলিয়ে নিন।"},
 lsP:{en:"Original conversations, recorded with two different voices for the two speakers. Listen first, then answer.",bn:"নিজস্ব কথোপকথন, দুজন বক্তার জন্য দুই রকম কণ্ঠে রেকর্ড করা। আগে শুনুন, তারপর উত্তর দিন।"},
 voiceNote:{en:"Sound comes from your browser's Japanese text-to-speech, so it sounds a little robotic. If you hear nothing, add a Japanese voice in your device settings (Chrome, Edge and Safari work best).",bn:"শব্দটা আসে আপনার ব্রাউজারের জাপানি text-to-speech থেকে, তাই একটু যান্ত্রিক শোনায়। কিছু শোনা না গেলে ডিভাইসের সেটিংসে Japanese voice যোগ করুন (Chrome, Edge আর Safari সবচেয়ে ভালো চলে)।"},
 typesT:{en:"JLPT {lv} {part} question types",bn:"JLPT {lv} {part}: প্রশ্নের ধরন"},
 howW:{en:"How to answer",bn:"কীভাবে উত্তর দেবেন"},whatW:{en:"What it is",bn:"কী থাকে"},
 perQ:{en:"Aim for about {m} min per question.",bn:"প্রতি প্রশ্নে মোটামুটি {m} মিনিট।"},
 passT:{en:"Practice passages",bn:"অনুশীলনের লেখা"},dlgT:{en:"Practice conversations",bn:"অনুশীলনের কথোপকথন"},
 rTipsT:{en:"How to practise reading",bn:"পড়ার অনুশীলন কীভাবে করবেন"},lTipsT:{en:"How to practise listening",bn:"শোনার অনুশীলন কীভাবে করবেন"},
 voiceReal:{en:"Press play and listen first, like the real exam. The script is not shown: answer by ear. Voices are made with the free Kokoro text-to-speech model.",bn:"আসল পরীক্ষার মতো আগে play চাপুন আর শুনুন। স্ক্রিপ্ট দেখানো হয় না, শুনে উত্তর দিন। কণ্ঠগুলো ফ্রি Kokoro text-to-speech দিয়ে বানানো।"},
 play:{en:"Listen",bn:"শুনুন"},script:{en:"Show script",bn:"স্ক্রিপ্ট দেখুন"},
 heardOnly:{en:"In the real exam these options are only heard, not printed. Try to answer by listening before you read them.",bn:"আসল পরীক্ষায় এই অপশনগুলো ছাপা থাকে না, শুধু শোনা যায়। পড়ার আগে শুনে উত্তর দেওয়ার চেষ্টা করুন।"},
 inLevel:{en:"{n} in this level",bn:"এই লেভেলে {n}টা"}});
const bnNum = n=>String(n).replace(/\d/g,c=>"০১২৩৪৫৬৭৮৯"[c]);
const numL = (L,n)=>L==="bn"?bnNum(n):String(n);
function rlPick(L, part, lv){
  return `<div class="lvpick" role="navigation" aria-label="JLPT">${LEVELS.map(l=>`<a href="${part}-${l}.html"${l===lv?' class="on" aria-current="true"':""}><b>${UP(l)}</b><small>${esc(LVSUB[l][L])}</small></a>`).join("")}</div>`;
}
function rlTabs(L, part, lv){
  const n={reading:D[lv].reading.length,listening:RLX.LIS[lv].length};
  return `<div class="tabs">${[["reading",T.readPart],["listening",T.lisPart]].map(([p,lab])=>`<a href="${p}-${lv}.html"${p===part?' class="on" aria-current="page"':""}>${esc(lab[L])} <span class="tabn">${numL(L,n[p])}</span></a>`).join("")}</div>`;
}
function typeCards(L, list, defs, part, lv){
  const t=o=>o[L];
  return `<h2 class="rlh">${esc(t(T.typesT).replace("{lv}",UP(lv)).replace("{part}",t(part==="reading"?T.readPart:T.lisPart)))}</h2>
  <div class="grid rtypes">${list.map(it=>{const [k,m]=Array.isArray(it)?it:[it,null], d=defs[k];
    return `<article class="card rtype"><p class="rtype-h"><span class="jp" lang="ja">${d.jp}</span><small>${esc(d[L])}</small></p>
    <p><span class="lbl">${esc(t(T.whatW))}</span><br>${esc(t(d.what))}</p><p><span class="lbl">${esc(t(T.howW))}</span><br>${esc(t(d.how))}</p>
    <p class="rtime">${esc(m?t(T.perQ).replace("{m}",L==="bn"?bnNum(m):m):t(d.time))}</p></article>`;}).join("")}</div>`;
}
const tipsBlock=(L,title,tips)=>`<section class="rltips"><h2 class="rlh">${esc(title[L])}</h2><ol class="steps">${tips.map(x=>`<li>${esc(x[L])}</li>`).join("")}</ol></section>`;
function readingHub(L){
  const t=o=>o[L];
  const part=(p,jp,lab,desc,count)=>`<article class="card rlpart"><span class="eyebrow">${jp}</span><h2>${esc(t(lab))}</h2><p>${esc(t(desc))}</p><p class="note">${esc(L==="bn"?`মোট ${bnNum(count)}টা`:`${count} in total`)}</p>
    <div class="lvpick" role="navigation" aria-label="${esc(t(lab))}">${LEVELS.map(l=>`<a href="${p}-${l}.html"><b>${UP(l)}</b><small>${esc(LVSUB[l][L])}</small></a>`).join("")}</div></article>`;
  return `<section class="band"><div class="wrap">
  <h1 class="h2">${esc(t(T.reading))}</h1><p>${esc(t(T.rlP))}</p>
  <div class="two rlhub">${part("reading","読解 · READING",T.readPart,T.rdP,LEVELS.reduce((a,l)=>a+D[l].reading.length,0))}${part("listening","聴解 · LISTENING",T.lisPart,T.lsP,LEVELS.reduce((a,l)=>a+RLX.LIS[l].length,0))}</div>
</div></section>
<script>if(/^#n[1-5]$/.test(location.hash))location.replace("reading-"+location.hash.slice(1)+".html");</script>`;
}
function readingLevel(L, lv){
  const t=o=>o[L], R=D[lv].reading;
  return `<section class="band"><div class="wrap">
  <p class="eyebrow rl-eb">${esc(t(T.reading))}</p>${rlPick(L,"reading",lv)}${rlTabs(L,"reading",lv)}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.readPart))} <span class="count">${numL(L,R.length)}</span></h1><p>${esc(t(T.rdP))}</p>
  ${typeCards(L,RLX.RL[lv],RLX.RT,"reading",lv)}
  <h2 class="rlh">${esc(t(T.passT))}</h2>
  <ul class="lessons">${R.map((r,i)=>`<li><a href="reading-${lv}-${i+1}.html"><span class="lessonno">${UP(lv)} ${esc(t(T.lesson))} ${i+1} · <span class="jp" lang="ja">${RLX.RT[r.k].jp}</span></span><b>${esc(t(r.t))}</b></a></li>`).join("")}</ul>
  ${tipsBlock(L,T.rTipsT,RLX.RTIPS)}
  <p class="pager"><a class="btn2" href="listening-${lv}.html">${esc(t(T.next))}: ${esc(t(T.lisPart))} ${UP(lv)} →</a></p>
</div></section>`;
}
// Furigana for N5–N4 reading & listening. data/furigana.json maps a Japanese string to ruby HTML;
// it is made by tools/furigana.js (kuromoji). Run "npm run furigana" after changing N5/N4 texts.
const FURI=(()=>{try{return require("./data/furigana.json")}catch(e){return {}}})();
const FURI_POST=require("./furi-core.js").post; // reading fixes also apply to the saved furigana
const FURI_NEED=new Set();
function FU(lv, s, html){
  if(!/^n[45]$/.test(lv)||!s) return html?s:esc(s);
  if(FURI[s]) return FURI_POST(FURI[s]);
  FURI_NEED.add(JSON.stringify([s,!!html])); return html?s:esc(s);
}
const furiBtn=(L,lv)=>/^n[45]$/.test(lv)?`<p class="furi-sw"><button type="button" class="btn2 ghost" data-furi aria-pressed="true"><span class="jp" lang="ja"><ruby>振<rt>ふ</rt></ruby>り<ruby>仮<rt>が</rt></ruby><ruby>名<rt>な</rt></ruby></span> ${L==="bn"?"ফুরিগানা দেখান/লুকান":"Show/hide furigana"}</button></p>`:"";
// Real voice audio for listening (audio/listening/<lv>-<n>.mp3, made by tools/listening_audio.py with Kokoro TTS).
// LIS_COLLECT=1 writes the lines each dialogue needs to data/.lis-need.json.
const LIS_NEED={}, LIS_AUDIO=fs.existsSync(path.join(__dirname,"audio/listening"))?new Set(fs.readdirSync(path.join(__dirname,"audio/listening"))):new Set();
const SPK={F:"女",F2:"女",M:"男",M2:"男",N:""};
const RATE={n5:0.85,n4:0.9,n3:0.95,n2:1,n1:1};
const KANA_NUM=["いち","に","さん","よん"];
function dlgCard(L, lv, g, i){
  const t=o=>o[L], s=shuf(g.o,0,i*7+lv.charCodeAt(1)*3+11), ask=["kadai","point","tougou"].includes(g.k);
  const audio=[...(g.s?[["N",g.s]]:[]),...g.d.map(x=>[x[0],x[1]]),...(ask||g.k==="gaiyou"?[["N",g.q]]:[]),...(g.ro?s.o.map((x,j)=>["N",KANA_NUM[j]+"。"+x.jp]):[])];
  const line=x=>`<p><b>${esc(x[2]||SPK[x[0]])}${(x[2]||SPK[x[0]])?"：":""}</b><span class="jp" lang="ja">${FU(lv,x[1])}</span></p>`;
  return `<li class="card dlg" id="l${i+1}">
  <p class="dlg-h"><span class="eyebrow">${String(i+1).padStart(2,"0")}</span><span class="pat tag jp" lang="ja">${RLX.LT[g.k].jp}</span><small>${esc(RLX.LT[g.k][L])}</small></p>
  <p class="qtr">${esc(t(g.qt))}</p>
  ${(LIS_NEED[lv+"-"+(i+1)]=audio, LIS_AUDIO.has(lv+"-"+(i+1)+".mp3"))?`<p class="lis-audio"><audio controls preload="none" src="${L==="en"?"../":""}audio/listening/${lv}-${i+1}.mp3" aria-label="${L==="bn"?"অডিও "+numL(L,i+1):"Audio "+(i+1)}"></audio></p>`:`<p><button type="button" class="play" data-dlg="${esc(JSON.stringify(audio))}" data-rate="${RATE[lv]}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5v14l11-7z" fill="currentColor"/><path class="i-stop" d="M7 7h10v10H7z" fill="currentColor"/></svg><span data-on="${esc(L==="bn"?"থামান":"Stop")}" data-off="${esc(t(T.play))}">${esc(t(T.play))}</span></button></p>`}
  ${ask||g.k==="gaiyou"?`<h3 class="jp" lang="ja">${FU(lv,g.q)}</h3>`:""}
  ${g.ro?`<p class="note heard">${esc(t(T.heardOnly))}</p>`:""}
  <ol class="opts num" data-a="${s.a}">${s.o.map(x=>`<li><span><span class="jp" lang="ja">${FU(lv,x.jp)}</span><br><small class="qtr">${esc(x[L])}</small></span></li>`).join("")}</ol>
  <details class="ans"><summary>${esc(t(T.ans))}</summary><p><b>${s.a+1}. <span class="jp" lang="ja">${FU(lv,s.o[s.a].jp)}</span></b></p><p>${esc(t(g.x))}</p></details>
</li>`;
}
function listeningLevel(L, lv){
  const t=o=>o[L], G=RLX.LIS[lv];
  return `<section class="band"><div class="wrap">
  <p class="eyebrow rl-eb">${esc(t(T.reading))}</p>${rlPick(L,"listening",lv)}${rlTabs(L,"listening",lv)}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.lisPart))} <span class="count">${numL(L,G.length)}</span></h1><p>${esc(t(T.lsP))}</p>
  <p class="callout soft">${esc(t(G.every((g,i)=>LIS_AUDIO.has(lv+"-"+(i+1)+".mp3"))?T.voiceReal:T.voiceNote))}</p>${furiBtn(L,lv)}
  ${typeCards(L,RLX.LL[lv],RLX.LT,"listening",lv)}
  <h2 class="rlh">${esc(t(T.dlgT))}</h2>
  <ol class="test dlgs">${G.map((g,i)=>dlgCard(L,lv,g,i)).join("")}</ol>
  ${tipsBlock(L,T.lTipsT,RLX.LTIPS)}
  <p class="pager"><a class="btn2 ghost" href="reading-${lv}.html">← ${esc(t(T.readPart))} ${UP(lv)}</a><a class="btn2" href="${lv}-test.html">${UP(lv)} ${esc(t(T.testW))} →</a></p>
</div></section>`;
}
function readingPage(L, lv, i){
  const t=o=>o[L], r=D[lv].reading[i];
  const jq=RJ[lv][i]; const s=shuf(r.o.map((o,k)=>({tr:o,jp:jq[1][k]})),r.a,i+3+lv.charCodeAt(1));
  const n=D[lv].reading.length;
  return `<section class="band"><div class="wrap narrow">
  <p><a href="reading-${lv}.html">← ${esc(t(T.back))}: ${UP(lv)} ${esc(t(T.readPart))}</a></p>
  <p class="lessonno">${UP(lv)} ${esc(t(T.lesson))} ${i+1} · <span class="jp" lang="ja">${RLX.RT[r.k].jp}</span></p>
  <h1 class="h2">${esc(t(r.t))}</h1>
  ${furiBtn(L,lv)}<div class="passage jp" lang="ja">${FU(lv,r.jp,true)}</div>
  <div class="card q"><div class="lbl">${esc(t(T.question))}</div><h3 class="jp" lang="ja">${FU(lv,jq[0])}</h3><p class="qtr">${esc(t(r.q))}</p>
  <ol class="opts" type="A" data-a="${s.a}">${s.o.map(o=>`<li><span><span class="jp" lang="ja">${FU(lv,o.jp)}</span><br><small class="qtr">${esc(t(o.tr))}</small></span></li>`).join("")}</ol>
  <details class="ans"><summary>${esc(t(T.ans))}</summary><p><b>${"ABC"[s.a]}. <span class="jp">${FU(lv,s.o[s.a].jp)}</span></b></p><p>${esc(t(r.x))}</p></details></div>
  <p>${i+1<n?`<a class="btn2" href="reading-${lv}-${i+2}.html">${esc(t(T.next))}: ${UP(lv)} ${esc(t(T.lesson))} ${i+2} →</a>`:`<a class="btn2" href="listening-${lv}.html">${esc(t(T.next))}: ${esc(t(T.lisPart))} ${UP(lv)} →</a>`}</p>
</div></section>`;
}
function about(L){
  const t=o=>o[L];
  return `<section class="band"><div class="wrap narrow about">
  <img class="avatar" src="${L==="en"?"../":""}images/sakline.jpg" width="200" height="200" style="width:200px;height:200px;border-radius:50%;object-fit:cover;object-position:center 20%;display:block;margin:18px auto 30px" alt="${L==="bn"?"মো. সাকলাইন মোস্তাক-এর ছবি":"Photo of Md Sakline Mostak"}">
  <h1 class="h2">${esc(t(T.aboutT))}</h1>
  ${T.aboutP.map(p=>`<p>${esc(t(p))}</p>`).join("")}
  <p class="gh"><a href="https://github.com/saklinemustak13" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>GitHub: github.com/saklinemustak13</a></p>
  <p><a class="btn2" href="n5.html">${esc(t(T.cta1))} →</a></p>
</div></section>`;
}
function lessonsIndex(L,lv){
  const t=o=>typeof o==="string"?o:o[L], C=LS[lv], LL=C.list;
  const num=i=>i+C.start;
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"lessons")}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.lessons))} <span class="count">${LL.length}</span></h1><p>${esc(t(T.lessonsP).replace("{book}",C.book).replace("{range}",L==="bn"?C.range.replace(/\d/g,c=>"০১২৩৪৫৬৭৮৯"[c]):C.range))}</p>
  <ol class="lessonlist">${LL.map((l,i)=>`<li><a href="${lv}-lesson-${num(i)}.html"><span class="ln2">${String(num(i)).padStart(2,"0")}</span><span><b>${esc(t(l.t))}</b><small class="jp">${l.g.map(x=>esc(gPat(L,x))).join(" · ")}</small></span></a></li>`).join("")}</ol>
</div></section>`;
}
function lessonPage(L,lv,i){
  const t=o=>typeof o==="string"?o:o[L], C=LS[lv], l=C.list[i], n=C.list.length, num=k=>k+C.start;
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"lessons")}
  <span class="eyebrow">LESSON ${String(num(i)).padStart(2,"0")}</span>
  <h1 class="h2">${esc(t(T.lessonW))} ${num(i)} · ${esc(t(l.t))}</h1>
  ${l.intro?`<p class="callout soft">${esc(t(l.intro))}</p>`:""}${lv==="n4"?furiBtn(L,lv):""}
  <div class="two gtwo">${l.g.map((g,gi)=>gCard(L,g,`${num(i)}-${gi+1}`)).join("")}</div>
  <h2 style="margin-top:34px">${esc(t(T.newWords))}</h2>
  <div class="grid vgrid">${l.v.map(v=>`<article class="card"><div class="word jp" lang="ja">${v[0]}</div><div class="kana jp" lang="ja">${v[1]}</div><div class="mean"><b>${esc(L==="en"?v[2]:v[3])}</b>${L==="bn"?`<span>${esc(v[2])}</span>`:""}</div></article>`).join("")}</div>
  <h2 style="margin-top:34px">${esc(t(T.check))}</h2>
  <ol class="test">${l.q.map((q,qi)=>{const s=shuf(q.o,q.a,num(i)*3+qi+5);return `<li class="card"><div class="jp ex" lang="ja">${q.q}</div><ol class="opts" type="A" data-a="${s.a}">${s.o.map(o=>`<li class="jp">${esc(o)}</li>`).join("")}</ol><details class="ans"><summary>${esc(t(T.ans))}</summary><p><b>${"ABC"[s.a]}. <span class="jp">${esc(s.o[s.a])}</span></b> — ${esc(L==="en"?q.en:q.bn)}</p></details></li>`}).join("")}</ol>
  <p class="pager">${i>0?`<a class="btn2 ghost" href="${lv}-lesson-${num(i-1)}.html">← ${esc(t(T.prev))}: ${esc(t(T.lessonW))} ${num(i-1)}</a>`:""}<a class="btn2 ghost" href="${lv}-lessons.html">${esc(t(T.allLessons))}</a>${i+1<n?`<a class="btn2" href="${lv}-lesson-${num(i+1)}.html">${esc(t(T.next))}: ${esc(t(T.lessonW))} ${num(i+1)} →</a>`:`<a class="btn2" href="${lv}-test.html">${UP(lv)} ${esc(t(T.testW))} →</a>`}</p>
</div></section>`;
}
function kanaTable(rows,kata){
  return `<table class="kana"><tbody>${rows.map(r=>`<tr>${r.map(c=>c?`<td><span class="k jp" lang="ja">${kata?X.toKata(c):c}</span><small>${X.romaji(c)}</small></td>`:`<td class="empty"></td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function kanaPage(L){
  const t=o=>typeof o==="string"?o:o[L];
  const block=(title,kata)=>`<section class="topic"><h2><span class="eyebrow">${kata?"カタカナ":"ひらがな"}</span>${title}</h2>
    <div class="two kgrid"><div><h3>${esc(t(T.basicK))}</h3>${kanaTable(X.H.basic,kata)}</div><div><h3>${esc(t(T.voicedK))}</h3>${kanaTable(X.H.voiced,kata)}<h3 style="margin-top:18px">${esc(t(T.comboK))}</h3>${kanaTable(X.H.combo,kata)}</div></div></section>`;
  return `<section class="band"><div class="wrap">${levelTabs(L,"n5","kana")}
  <h1 class="h2">Hiragana · Katakana</h1><p>${esc(t(T.kanaP))}</p><p class="callout soft">${esc(t(T.kanaTips))}</p>
  ${block("Hiragana",false)}${block("Katakana",true)}
</div></section>`;
}
function phrasesPage(L){
  const t=o=>typeof o==="string"?o:o[L];
  return `<section class="band"><div class="wrap">${levelTabs(L,"n5","phrases")}
  <h1 class="h2">${esc(t(T.phrases))}</h1><p>${esc(t(T.phrasesP))}</p>
  ${X.phrases.map((g,i)=>`<section class="topic"><h2><span class="eyebrow">${String(i+1).padStart(2,"0")}</span>${esc(t(g.t))}</h2>
  <div class="grid">${g.items.map(p=>`<article class="card"><div class="ex jp" lang="ja" style="font-size:22px;font-weight:700">${p.jp}</div>${p.jp!==p.kana?`<div class="kana jp" lang="ja">${p.kana}</div>`:""}<div class="mean"><b>${esc(L==="en"?p.en:p.bn)}</b>${L==="bn"?`<span>${esc(p.en)}</span>`:""}</div></article>`).join("")}</div></section>`).join("")}
</div></section>`;
}

// v1.5: contact / feedback, privacy and "page not found" pages
Object.assign(T,{contact:{en:"Contact & feedback",bn:"যোগাযোগ ও মতামত"},privacy:{en:"Privacy",bn:"গোপনীয়তা"},notFound:{en:"Page not found",bn:"পাতাটা পাওয়া যায়নি"}});
const CONTACT = require("./config.js").contact; // edit config.js to add an email, form or Facebook page
function contactPage(L){
  const bn=L==="bn", ways=[];
  if(CONTACT.form) ways.push(`<li><a class="btn2" href="${esc(CONTACT.form)}" target="_blank" rel="noopener">${bn?"মতামতের ফর্ম পূরণ করুন":"Fill in the feedback form"}</a></li>`);
  if(CONTACT.email) ways.push(`<li>${bn?"ইমেইল":"Email"}: <a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li>`);
  if(CONTACT.facebook) ways.push(`<li>Facebook: <a href="${esc(CONTACT.facebook)}" target="_blank" rel="noopener">${esc(CONTACT.facebook.replace(/^https?:\/\/(www\.)?/,""))}</a></li>`);
  ways.push(`<li>${bn?"GitHub (একটা GitHub account লাগবে)":"GitHub (needs a GitHub account)"}: <a href="${esc(CONTACT.github)}" target="_blank" rel="noopener">${bn?"নতুন issue খুলুন":"open a new issue"}</a></li>`);
  return `<section class="band"><div class="wrap narrow">
  <h1 class="h2">${esc(T.contact[L])}</h1>
  <p>${bn?"ভুল শব্দ, ভুল উত্তর, কাজ না করা বাটন বা নতুন কিছু চাইলে জানান। প্রতিটা মতামত পড়া হয়, আর ঠিক করা হয় পরের version-এ।":"Found a wrong word, a wrong answer or a button that does not work? Want something new? Tell me. I read every message and fix things in the next version."}</p>
  <h2 style="margin-top:28px">${bn?"কীভাবে জানাবেন":"How to reach me"}</h2>
  <ul class="contactways">${ways.join("")}</ul>
  <h2 style="margin-top:28px">${bn?"ভুল জানালে এগুলো লিখুন":"When you report a mistake, please write"}</h2>
  <ol class="steps"><li>${bn?"কোন পাতা (link বা পাতার নাম)":"Which page (the link or the page name)"}</li><li>${bn?"কোন শব্দ বা কোন প্রশ্ন":"Which word or which question"}</li><li>${bn?"কী ভুল, আর আপনার মতে ঠিক কী হবে":"What is wrong, and what you think is right"}</li><li>${bn?"Phone না computer, আর কোন browser":"Phone or computer, and which browser"}</li></ol>
  <p class="note">${bn?"পাঠানোর আগে ব্যক্তিগত তথ্য (ফোন নম্বর, ঠিকানা, পাসপোর্ট নম্বর) লিখবেন না। GitHub-এর issue সবাই দেখতে পায়।":"Please do not include personal details (phone number, address, passport number). GitHub issues are public."}</p>
</div></section>`;
}
function privacyPage(L){
  const bn=L==="bn";
  const S=[
   [bn?"সংক্ষেপে":"In short", bn?"এই সাইটে কোনো account নেই, কোনো cookie নেই, কোনো বিজ্ঞাপন বা visitor-গোনার (analytics) code নেই। আপনার নাম বা ইমেইল চাওয়া হয় না।":"This site has no accounts, no cookies, no ads and no analytics code. It does not ask for your name or email."],
   [bn?"আপনার ডিভাইসে যা থাকে":"What stays on your device", bn?"মক টেস্টের নম্বর, ফ্ল্যাশকার্ডের অগ্রগতি, লাইট/ডার্ক মোড আর ফুরিগানা চালু/বন্ধ: এগুলো শুধু আপনার browser-এর localStorage-এ থাকে। অফলাইনে চালানোর জন্য পাতাগুলোর একটা কপিও browser-এ রাখা হয় (service worker)। Browser-এর settings থেকে “site data” মুছে দিলে সব মুছে যাবে। এগুলো কোথাও পাঠানো হয় না।":"Mock-test scores, flashcard progress, light/dark mode and furigana on/off are kept only in your browser's localStorage. A copy of the pages is also kept in the browser so the site works offline (service worker). Clearing “site data” in your browser settings removes all of it. None of it is sent anywhere."],
   [bn?"ফুরিগানা স্ক্যানার":"Furigana scanner", bn?"ছবি আপনার ডিভাইসেই পড়া হয়, কোথাও upload হয় না। লেখা পড়ার (Tesseract.js) আর ফুরিগানার (kuromoji) library প্রথমবার cdn.jsdelivr.net থেকে আসে। আপনি “অনুবাদ” বাটন চাপলে শুধু তখনই লেখাটা Google Translate-এ (না পেলে MyMemory-তে) পাঠানো হয়। “Google Translate-এ খুলুন” চাপলে লেখাটা Google-এ যায়।":"Photos are read on your device and are never uploaded. The text-reading (Tesseract.js) and furigana (kuromoji) libraries load from cdn.jsdelivr.net the first time. Text is sent to Google Translate (or MyMemory as a backup) only when you press Translate. “Open in Google Translate” sends the text to Google."],
   [bn?"অন্য যেসব সেবা ব্যবহার হয়":"Other services the site uses", bn?"সাইটটা GitHub Pages-এ চলে; GitHub নিরাপত্তার জন্য visitor-দের IP address রাখতে পারে। লেখার font আসে Google Fonts থেকে। এই সেবাগুলো নিজেদের নিয়ম মেনে চলে।":"The site is hosted on GitHub Pages; GitHub may log visitors' IP addresses for security. Fonts load from Google Fonts. These services follow their own privacy policies."],
   [bn?"বাইরের link":"Links to other sites", bn?"পরীক্ষার পাতায় official website-এর link আছে (JLPT, JEES, JUAAB ইত্যাদি)। সেখানে গেলে তাদের নিয়ম প্রযোজ্য।":"The exams pages link to official websites (JLPT, JEES, JUAAB and others). Their own rules apply there."],
   [bn?"পরিবর্তন ও প্রশ্ন":"Changes and questions", bn?"এই পাতা বদলালে নিচের তারিখও বদলাবে। প্রশ্ন থাকলে যোগাযোগ পাতা থেকে জানান।":"If this page changes, the date below changes too. Questions? Use the contact page."]];
  return `<section class="band"><div class="wrap narrow">
  <h1 class="h2">${esc(T.privacy[L])}</h1>
  ${S.map(([h,p])=>`<h2 style="margin-top:26px">${esc(h)}</h2><p>${esc(p)}</p>`).join("")}
  <p><a class="btn2 ghost" href="contact.html">${esc(T.contact[L])} →</a></p>
  <p class="note">${bn?"শেষ বদল: ১১ ডিসেম্বর ২০২৬":"Last updated: 11 December 2026"}</p>
</div></section>`;
}
function notFoundPage(L){
  const B=(bn,en)=>L==="bn"?`${bn}<br><span class="note" lang="en">${en}</span>`:en;
  return `<section class="band"><div class="wrap narrow" style="text-align:center">
  <div style="max-width:180px;margin:10px auto 18px">${A.chibiTired}</div>
  <p class="jp" lang="ja" style="font-size:22px;font-weight:700">ページが みつかりません</p>
  <h1 class="h2">${B("পাতাটা পাওয়া যায়নি","Page not found")}</h1>
  <p>${B("Link-টা ভুল, অথবা পাতাটা সরানো হয়েছে।","The link is wrong, or the page has moved.")}</p>
  <form action="search.html" method="get" role="search" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:18px 0"><input type="search" name="q" aria-label="${L==="bn"?"খুঁজুন":"Search"}" placeholder="${L==="bn"?"শব্দ, kanji বা grammar খুঁজুন":"Search words, kanji or grammar"}" style="padding:10px 14px;border:1px solid var(--line);border-radius:10px;min-width:220px;font:inherit"><button class="btn2" type="submit">${L==="bn"?"খুঁজুন":"Search"}</button></form>
  <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn2" href="index.html">${L==="bn"?"হোমে যান":"Go home"}</a><a class="btn2 ghost" href="n5.html">N5 ${L==="bn"?"থেকে শুরু":"start"}</a><a class="btn2 ghost" href="jlpt-tests.html">${L==="bn"?"মক টেস্ট":"Mock tests"}</a></p>
</div></section>`;
}
const PAGESET = [["exams","jlpt-tests.html",{en:"JLPT mock tests",bn:"JLPT মক টেস্ট"},jlptIndex],["motivation","motivation.html",T.motivation,motivationPage],["levels","n5-kana.html",{en:"Hiragana & Katakana",bn:"বর্ণমালা: হিরাগানা ও কাতাকানা"},L=>kanaPage(L)],["levels","n5-phrases.html",{en:"N5 Phrases",bn:"N5 দরকারি বাক্য"},L=>phrasesPage(L)],["home","index.html","",home],["exams","exams.html",T.exams,exams],["help","help.html",T.help,help],["reading","reading.html",T.reading,readingHub],["about","about.html",T.about,about],["japan","study-in-japan.html",T.japan,studyJapan],["contact","contact.html",T.contact,contactPage],["privacy","privacy.html",T.privacy,privacyPage]];
for (const lv of Object.keys(LS)){
  PAGESET.push(["levels",`${lv}-lessons.html`,{en:`${UP(lv)} Lessons`,bn:`${UP(lv)} পাঠ`},L=>lessonsIndex(L,lv)]);
  LS[lv].list.forEach((l,i)=>PAGESET.push(["levels",`${lv}-lesson-${i+LS[lv].start}.html`,{en:`${UP(lv)} Lesson ${i+LS[lv].start}: ${l.t.en}`,bn:`${UP(lv)} পাঠ ${i+LS[lv].start}: ${l.t.bn}`},L=>lessonPage(L,lv,i)]));
}
for (const lv of LEVELS) EX[lv].forEach((_,i)=>PAGESET.push(["exams",`jlpt-${lv}-${i+1}.html`,`JLPT ${UP(lv)} 模擬試験 ${i+1}`,L=>jlptExam(L,lv,i+1)]));
for (const lv of LEVELS){
  PAGESET.push(["levels",`${lv}.html`,UP(lv),L=>hub(L,lv)]);
  PAGESET.push(["levels",`${lv}-vocab.html`,{en:UP(lv)+" "+T.vocab.en,bn:UP(lv)+" "+T.vocab.bn},L=>lvVocab(L,lv)]);
  if(SPLITV.has(lv)&&D[lv].vocabGroups) D[lv].vocabGroups.forEach((g,i)=>PAGESET.push(["levels",`${lv}-vocab-${i+1}.html`,{en:`${UP(lv)} ${g.topic.en}`,bn:`${UP(lv)} ${g.topic.bn}`},L=>lvVocabTopic(L,lv,i)]));
  PAGESET.push(["levels",`${lv}-kanji.html`,{en:UP(lv)+" Kanji",bn:UP(lv)+" কানজি"},L=>lvKanji(L,lv)]);
  PAGESET.push(["levels",`${lv}-grammar.html`,{en:UP(lv)+" Grammar",bn:UP(lv)+" গ্রামার"},L=>lvGrammar(L,lv)]);
  PAGESET.push(["levels",`${lv}-test.html`,{en:UP(lv)+" Practice test",bn:UP(lv)+" অনুশীলন পরীক্ষা"},L=>lvTest(L,lv)]);
  PAGESET.push(["reading",`reading-${lv}.html`,{en:`${UP(lv)} Reading`,bn:`${UP(lv)} রিডিং`},L=>readingLevel(L,lv)]);
  PAGESET.push(["reading",`listening-${lv}.html`,{en:`${UP(lv)} Listening`,bn:`${UP(lv)} লিসেনিং`},L=>listeningLevel(L,lv)]);
  D[lv].reading.forEach((r,i)=>PAGESET.push(["reading",`reading-${lv}-${i+1}.html`,{en:`${UP(lv)} ${r.t.en}`,bn:`${UP(lv)} ${r.t.bn}`},L=>readingPage(L,lv,i)]));
}
for (const [k,f,ti,fn] of FX.PAGES) PAGESET.push([k,f,ti,fn]);
const COUNTS = Object.fromEntries(LEVELS.map(lv=>[lv,{words:D[lv].vocab.length}]));
fs.rmSync(OUT,{recursive:true,force:true});
for (const L of ["bn","en"]) for (const [k,f,ti,fn] of PAGESET) {
  const dir = L==="bn"?OUT:path.join(OUT,"en");
  fs.mkdirSync(dir,{recursive:true});
  const title = typeof ti==="string"?ti:(ti?ti[L]:"");
  fs.writeFileSync(path.join(dir,f), shell(L,k,f,title,fn(L)));
}
{ // v1.5: 404.html for GitHub Pages. It is shown at any address, so every relative link is made absolute.
  const BASE="/nihongo-setu/";
  const abs=(html,pre)=>html.replace(/(href|src|action)="(?!https?:|\/|#|data:|mailto:)([^"]*)"/g,(m,a,u)=>`${a}="${BASE}${pre}${u}"`)
    .replace(/(href|src|action)="\/nihongo-setu\/(en\/)?\.\.\//g,(m,a)=>`${a}="${BASE}`);
  const page=L=>shell(L,"notfound","404.html",T.notFound[L],notFoundPage(L));
  fs.writeFileSync(path.join(OUT,"404.html"), abs(page("bn"),""));
  fs.writeFileSync(path.join(OUT,"en","404.html"), abs(page("en"),"en/"));
}
fs.writeFileSync(path.join(OUT,"style.css"), themeCSS(fs.readFileSync(path.join(__dirname,"style.css"),"utf8")));
fs.writeFileSync(path.join(OUT,"app.js"), "window.NSQ="+JSON.stringify(MQ.quotes)+";\n"+fs.readFileSync(path.join(__dirname,"app.js"),"utf8"));
fs.mkdirSync(path.join(OUT,"images"),{recursive:true});fs.copyFileSync(path.join(__dirname,"site_assets/sakline.jpg"), path.join(OUT,"images/sakline.jpg"));
fs.copyFileSync(path.join(__dirname,"learn.js"), path.join(OUT,"learn.js"));
if(fs.existsSync(path.join(__dirname,"audio"))) fs.cpSync(path.join(__dirname,"audio"), path.join(OUT,"audio"), {recursive:true});
// v1.4 furigana scanner: shared furigana rules (furi-core.js) + the page's own code
fs.writeFileSync(path.join(OUT,"scanner.js"), fs.readFileSync(path.join(__dirname,"furi-core.js"),"utf8")+"\n"+fs.readFileSync(path.join(__dirname,"scanner.js"),"utf8"));
{ // v1.1 extras: study data for search/flashcards, sitemap, manifest, service worker
  const pages = [];
  for (const lv of Object.keys(LS)) LS[lv].list.forEach((l,i)=>pages.push([`${UP(lv)} · ${T.lessonW.en} ${i+LS[lv].start}: ${l.t.en}`,`${UP(lv)} · ${T.lessonW.bn} ${i+LS[lv].start}: ${l.t.bn}`,`${lv}-lesson-${i+LS[lv].start}.html`]));
  for (const lv of LEVELS){ pages.push([`${UP(lv)} · Reading: question types & passages`,`${UP(lv)} · পড়া: প্রশ্নের ধরন ও অনুশীলন`,`reading-${lv}.html`]); pages.push([`${UP(lv)} · Listening practice`,`${UP(lv)} · লিসেনিং অনুশীলন`,`listening-${lv}.html`]); }
  pages.push(["Furigana scanner: photo → furigana + meaning (OCR, translate)","ফুরিগানা স্ক্যানার: ছবি থেকে ফুরিগানা ও বাংলা অর্থ (OCR, অনুবাদ)","scanner.html"]);
  for (const lv of LEVELS) D[lv].reading.forEach((r,i)=>pages.push([`${UP(lv)} · ${r.t.en}`,`${UP(lv)} · ${r.t.bn||r.t.en}`,`reading-${lv}-${i+1}.html`]));
  FX.writeExtras(OUT, PAGESET.map(p=>p[1]), FX.studyData(D, SPLITV, pages), ["og.png","icon-192.png","icon-512.png","apple-touch-icon.png"]);
}
console.log("ok");

// Light/dark switch: every "@media (prefers-color-scheme:dark){...}" block in style.css is turned into
// (a) the same rules for system-dark visitors who have not picked "light", and (b) a copy for anyone who picked "dark".
function themeCSS(css){
  const re=/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{/g; let out="", last=0, m;
  const pre=(sel,root)=>sel.split(",").map(x=>{x=x.trim(); if(/^(:root|html)\b/.test(x)) return x.replace(/^(:root|html)/,root); return root+" "+x;}).join(",");
  while((m=re.exec(css))){
    let i=re.lastIndex, d=1; while(d&&i<css.length){ if(css[i]==="{")d++; else if(css[i]==="}")d--; i++; }
    const body=css.slice(re.lastIndex,i-1), rules=[]; let j=0;
    while(j<body.length){ const o=body.indexOf("{",j); if(o<0)break; let k=o+1,dd=1; while(dd&&k<body.length){ if(body[k]==="{")dd++; else if(body[k]==="}")dd--; k++; }
      rules.push([body.slice(j,o).trim(),body.slice(o,k)]); j=k; }
    const sys=rules.map(([sel,b])=>pre(sel,':root:not([data-theme="light"])')+b).join("");
    const pick=rules.map(([sel,b])=>pre(sel,':root[data-theme="dark"]')+b).join("");
    out+=css.slice(last,m.index)+"@media (prefers-color-scheme:dark){"+sys+"}"+pick; last=re.lastIndex=i;
  }
  return out+css.slice(last)+':root[data-theme="dark"]{color-scheme:dark}:root[data-theme="light"]{color-scheme:light}';
}

if(process.env.MOCK_COLLECT) fs.writeFileSync(path.join(__dirname,"data/.mock-need.json"), JSON.stringify(MOCK_NEED));
if(process.env.LIS_COLLECT) fs.writeFileSync(path.join(__dirname,"data/.lis-need.json"), JSON.stringify(LIS_NEED));
if(process.env.FURI_COLLECT) fs.writeFileSync(path.join(__dirname,"data/.furi-need.json"), JSON.stringify([...FURI_NEED].map(x=>JSON.parse(x)),null,0));
