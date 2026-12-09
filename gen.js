// Builds the Nihongo Setu static site (Bangla at the root, English in en/) into site/. Run: npm run build
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "site");

const T = {
  home:{en:"Home",bn:"হোম"},vocab:{en:"Vocabulary",bn:"শব্দ"},grammar:{en:"Grammar",bn:"Grammar"},practice:{en:"Listening & Reading",bn:"শোনা ও পড়া"},exams:{en:"Exams",bn:"পরীক্ষা"},help:{en:"Help",bn:"সাহায্য"},
  heroT:{en:"Learn Japanese in English or simple Bangla",bn:"ইংরেজি বা সহজ বাংলায় জাপানি শিখুন"},
  heroP:{en:"From your first あ to JLPT N1. Every lesson and every exam is explained in the language you understand best.",bn:"প্রথম あ থেকে JLPT N1 পর্যন্ত। প্রতিটা পাঠ আর পরীক্ষা বোঝানো হয়েছে আপনার সবচেয়ে সহজ ভাষায়।"},
  cta1:{en:"Start learning",bn:"শেখা শুরু করুন"},cta2:{en:"Exam guide",bn:"পরীক্ষার তথ্য"},
  startT:{en:"Start here",bn:"এখান থেকে শুরু করুন"},whoT:{en:"Who this is for",bn:"কাদের জন্য"},
  lvlT:{en:"Your path: N5 to N1",bn:"আপনার পথ: N5 থেকে N1"},lvlP:{en:"Study times are rough guides for a regular learner.",bn:"সময়গুলো মোটামুটি হিসাব। সবার জন্য একরকম না।"},
  vocabT:{en:"Vocabulary cards",bn:"শব্দের কার্ড"},vocabP:{en:"Read the word and its hiragana, then read the example sentence out loud.",bn:"শব্দ আর তার hiragana পড়ুন, তারপর উদাহরণটা জোরে জোরে পড়ুন।"},
  sample:{en:"Sample N5 lessons. More words and levels are coming.",bn:"এগুলো N5-এর নমুনা পাঠ। আরও শব্দ ও লেভেল আসছে।"},
  gramT:{en:"Grammar lessons",bn:"Grammar পাঠ"},gramP:{en:"Each point: the pattern, a short explanation, an example, common mistakes, and practice.",bn:"প্রতিটা পাঠে আছে: Pattern, ছোট ব্যাখ্যা, উদাহরণ, সাধারণ ভুল আর অনুশীলন।"},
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
  foot:{en:"Nihongo Setu · Exam information checked November 2026. Dates, fees and rules can change, so always confirm on the official websites.",bn:"নিহোঙ্গো সেতু · পরীক্ষার তথ্য নভেম্বর ২০২৬-এ মিলিয়ে দেখা। তারিখ, ফি আর নিয়ম বদলাতে পারে, তাই সবসময় official website-এ মিলিয়ে নিন।"}
};
const STEPS=[{en:"Choose English or বাংলা at the top.",bn:"উপরে English বা বাংলা বেছে নিন।"},{en:"Learn a few new words every day.",bn:"প্রতিদিন কয়েকটা নতুন শব্দ শিখুন।"},{en:"Read one grammar point, then answer its questions.",bn:"একটা Grammar পড়ুন, তারপর প্রশ্নগুলোর উত্তর দিন।"},{en:"Practice listening and reading.",bn:"শোনা আর পড়া অনুশীলন করুন।"},{en:"Pick your exam and plan your date.",bn:"কোন পরীক্ষা দেবেন ঠিক করুন, তারিখ ঠিক করুন।"}];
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
{n:"JLPT",s:"Japanese-Language Proficiency Test",l:[["jlpt.jp","https://www.jlpt.jp/e/"]],d:{
what:{en:"The best-known Japanese test in the world. It checks how well you read and listen. Levels go from N5 (easiest) to N1 (hardest). Run by the Japan Foundation and JEES.",bn:"জাপানি ভাষার সবচেয়ে পরিচিত পরীক্ষা। আপনি কতটা পড়ে আর শুনে বোঝেন, সেটা দেখে। লেভেল N5 (সবচেয়ে সহজ) থেকে N1 (সবচেয়ে কঠিন)। Japan Foundation আর JEES এই পরীক্ষা নেয়।"},
why:{en:"Schools, companies and immigration in Japan know this certificate best.",bn:"জাপানের স্কুল, কোম্পানি আর immigration এই certificate সবচেয়ে বেশি চেনে।"},
who:{en:"Anyone whose first language is not Japanese.",bn:"যাদের মাতৃভাষা জাপানি না, সবাই।"},
use:{en:"Language school admission (N5 or higher), university, jobs, and SSW (N4 or higher meets the Japanese rule).",bn:"ভাষা স্কুলে ভর্তি (N5 বা বেশি), university, চাকরি, আর SSW (N4 বা বেশি হলে ভাষার শর্ত পূরণ হয়)।"},
hard:{en:"N5 is fine for beginners after a few months. N3 is middle level. N1 is hard even for students living in Japan. You must pass the total score and a minimum in each section.",bn:"কয়েক মাস পড়লে N5 পারা যায়। N3 মাঝামাঝি। N1 জাপানে থাকা ছাত্রদের জন্যও কঠিন। মোট নম্বর আর প্রতিটা অংশে নির্দিষ্ট নম্বর, দুটোই পেতে হবে।"},
parts:{en:"N5–N4: Vocabulary · Grammar & Reading · Listening. N3–N1: Language knowledge & Reading · Listening. Multiple choice on paper.",bn:"N5–N4: শব্দ · Grammar ও পড়া · শোনা। N3–N1: ভাষার জ্ঞান ও পড়া · শোনা। কাগজে MCQ পরীক্ষা।"},
reg:{en:"Bangladesh: apply through JUAAB, which runs the JLPT in Dhaka with the Japan Foundation and the Embassy of Japan. Japan: apply online on the official JLPT site during the registration period.",bn:"বাংলাদেশে: JUAAB-এর মাধ্যমে আবেদন করুন। তারা Japan Foundation আর জাপান দূতাবাসের সাথে ঢাকায় JLPT নেয়। জাপানে: registration-এর সময় official JLPT site-এ online-এ আবেদন করুন।"},
where:{en:"Twice a year, in July and December. Bangladesh: Dhaka (JUAAB, 28 Indira Road, Farmgate, 02-914-5288). Japan: many cities.",bn:"বছরে দুইবার, জুলাই আর ডিসেম্বরে। বাংলাদেশে: ঢাকা (JUAAB, ২৮ ইন্দিরা রোড, ফার্মগেট, 02-914-5288)। জাপানে: অনেক শহরে।"}}},
{n:"NAT-TEST",s:"Japanese Language NAT-TEST",l:[["nat-test.com","https://www.nat-test.com/en/"]],d:{
what:{en:"A Japanese test in the same style as the JLPT, with 5 levels: 5 (easiest) to 1 (hardest). Level 5 is like N5.",bn:"JLPT-এর মতোই একটা জাপানি পরীক্ষা। ৫টা লেভেল: ৫ (সহজ) থেকে ১ (কঠিন)। লেভেল ৫ মোটামুটি N5-এর মতো।"},
why:{en:"It is held 6 times a year, so you can get a certificate sooner than waiting for the JLPT.",bn:"বছরে ৬ বার হয়। তাই JLPT-এর জন্য অপেক্ষা না করে আগেই certificate পাওয়া যায়।"},
who:{en:"Anyone whose first language is not Japanese.",bn:"যাদের মাতৃভাষা জাপানি না, সবাই।"},
use:{en:"Admission to many Japanese language schools, and checking your level before the JLPT.",bn:"অনেক জাপানি ভাষা স্কুলে ভর্তির জন্য, আর JLPT-এর আগে নিজের লেভেল দেখে নিতে।"},
hard:{en:"About the same as the JLPT level. To pass, you need more than 25% in each section and around 60% in total.",bn:"JLPT-এর সমান লেভেলের মতোই। পাস করতে প্রতিটা অংশে ২৫%-এর বেশি আর মোটে প্রায় ৬০% লাগে।"},
parts:{en:"Like the JLPT: vocabulary, grammar & reading, listening.",bn:"JLPT-এর মতো: শব্দ, Grammar ও পড়া, শোনা।"},
reg:{en:"Apply at a Bangladesh test center before its deadline. One Dhaka center lists the fee as BDT 4,000. On test day, bring the same original ID you applied with (NID, passport or birth registration).",bn:"শেষ তারিখের আগে বাংলাদেশের test center-এ আবেদন করুন। ঢাকার একটা center ফি লিখেছে ৪,০০০ টাকা। পরীক্ষার দিন যে ID দিয়ে আবেদন করেছেন, সেটার আসল কপি আনবেন (NID, passport বা জন্ম নিবন্ধন)।"},
where:{en:"Bangladesh: Dhaka test center, and Khulna University since 2026 (the first center outside Dhaka). Check the official site for the current list before you pay.",bn:"বাংলাদেশে: ঢাকার test center, আর ২০২৬ থেকে খুলনা বিশ্ববিদ্যালয় (ঢাকার বাইরে প্রথম center)। টাকা দেওয়ার আগে official site-এ এখনকার তালিকা দেখে নিন।"}}},
{n:"JFT-Basic",s:"Japan Foundation Test for Basic Japanese",l:[["jpf.go.jp/jft-basic","https://www.jpf.go.jp/jft-basic/e/"]],d:{
what:{en:"A computer test by the Japan Foundation. It checks the Japanese you need for daily life and work in Japan, at level A1 or A2.",bn:"Japan Foundation-এর computer-এ দেওয়া পরীক্ষা। জাপানে রোজকার জীবন আর কাজের জন্য যতটুকু জাপানি লাগে, সেটা দেখে। লেভেল A1 বা A2।"},
why:{en:"It is the main Japanese test for the SSW (Specified Skilled Worker) visa. 200 points or more means A2, which meets the SSW rule.",bn:"SSW (Specified Skilled Worker) visa-র জন্য এটাই প্রধান পরীক্ষা। ২০০ বা বেশি নম্বর মানে A2, এতে SSW-এর শর্ত পূরণ হয়।"},
who:{en:"People whose first language is not Japanese. To take it inside Japan, you need a Japanese residence status.",bn:"যাদের মাতৃভাষা জাপানি না। জাপানে বসে দিতে চাইলে জাপানের residence status লাগবে।"},
use:{en:"SSW work visa. From August 2026, A1 or higher also counts like JLPT N5 for language school applications.",bn:"SSW কাজের visa। আগস্ট ২০২৬ থেকে A1 বা বেশি থাকলে ভাষা স্কুলে আবেদনের জন্য JLPT N5-এর মতো ধরা হয়।"},
hard:{en:"Easier than the JLPT for most people, because it tests practical, daily Japanese. Your result shows on screen right after the test.",bn:"বেশিরভাগ মানুষের কাছে JLPT-এর চেয়ে সহজ লাগে, কারণ এটা রোজকার কাজের জাপানি দেখে। পরীক্ষা শেষ হলেই screen-এ ফলাফল দেখা যায়।"},
parts:{en:"Script & vocabulary · Conversation & expression · Listening · Reading. All on a computer with headphones.",bn:"লেখা ও শব্দ · কথা ও প্রকাশ · শোনা · পড়া। সব computer-এ, headphone দিয়ে।"},
reg:{en:"Make a Prometric ID on Prometric's website, choose a date and center, then pay. You must wait 45 days between tests. After you score 200+, you cannot take it again.",bn:"Prometric-এর website-এ Prometric ID খুলুন, তারিখ আর center বেছে নিন, তারপর টাকা দিন। দুইবার পরীক্ষার মাঝে ৪৫ দিন অপেক্ষা করতে হয়। ২০০+ পেলে আর দেওয়া যায় না।"},
where:{en:"Bangladesh: Prometric test center in Dhaka, many dates each year. Japan: many cities, fee ¥10,000.",bn:"বাংলাদেশে: ঢাকার Prometric test center, বছরে অনেক তারিখ। জাপানে: অনেক শহরে, ফি ১০,০০০ ইয়েন।"}}}];
E.push(
{n:"EJU",s:"Examination for Japanese University Admission for International Students (日本留学試験)",l:[["jasso.go.jp/en/ryugaku/eju","https://www.jasso.go.jp/en/ryugaku/eju/index.html"]],d:{
what:{en:"A test run by JASSO for international students who want to enter a Japanese university at the undergraduate (bachelor's) level. It checks your Japanese and basic school subjects.",bn:"JASSO-এর পরীক্ষা, বিদেশি ছাত্রছাত্রীরা যারা জাপানের university-তে bachelor's-এ ভর্তি হতে চান তাদের জন্য। এতে জাপানি ভাষা আর স্কুলের মূল বিষয়গুলো দেখা হয়।"},
why:{en:"Many Japanese universities ask for EJU scores when you apply. Some even let you apply and get accepted from your home country using EJU scores. Students with high scores may get a scholarship chance.",bn:"অনেক university ভর্তির আবেদনে EJU-র নম্বর চায়। কিছু university দেশে বসেই EJU-র নম্বর দিয়ে ভর্তির সুযোগ দেয়। ভালো নম্বর পেলে scholarship-এর সুযোগও থাকে।"},
who:{en:"Anyone. There is no eligibility rule, and you can take it as many times as you want.",bn:"যে কেউ। কোনো যোগ্যতার শর্ত নেই, যতবার ইচ্ছা দেওয়া যায়।"},
use:{en:"University (bachelor's) admission in Japan. Scores stay valid for two years.",bn:"জাপানের university-তে bachelor's ভর্তি। নম্বর দুই বছর পর্যন্ত চলে।"},
hard:{en:"It is not pass/fail. Each university sets the score it wants. The Japanese part also includes writing a short essay.",bn:"পাস-ফেল নেই। প্রতিটা university নিজের চাওয়া নম্বর ঠিক করে। জাপানি অংশে ছোট একটা রচনাও লিখতে হয়।"},
parts:{en:"Choose 1–3 subjects your university asks for: Japanese as a Foreign Language (125 min), Science, Japan and the World, and Mathematics (80 min each, 0–200 points each). You cannot take both Science and Japan and the World.",bn:"University যা চায় সেই অনুযায়ী ১–৩টা বিষয় বেছে নিন: Japanese as a Foreign Language (১২৫ মিনিট), Science, Japan and the World, আর Mathematics (প্রতিটা ৮০ মিনিট, ০–২০০ নম্বর)। Science আর Japan and the World একসাথে দেওয়া যায় না।"},
reg:{en:"In Japan: apply online on the JASSO website. For 2026, the June test took applications from Feb 16 to Mar 12, and the November test from Jul 6 to Jul 30. Outside Japan: through the EJU Overseas Representative in each country.",bn:"জাপানে: JASSO-র website-এ online আবেদন। ২০২৬ সালে জুনের পরীক্ষার আবেদন ছিল ১৬ ফেব্রুয়ারি থেকে ১২ মার্চ, নভেম্বরেরটা ৬ থেকে ৩০ জুলাই। জাপানের বাইরে: প্রতিটা দেশের EJU Overseas Representative-এর মাধ্যমে।"},
where:{en:"Twice a year, June and November. 2027 dates: June 20 and November 14. Held in many Japanese cities and in some Asian cities abroad (for example New Delhi). Check JASSO's list of overseas sites to see if there is one near you.",bn:"বছরে দুইবার, জুন আর নভেম্বরে। ২০২৭ সালের তারিখ: ২০ জুন আর ১৪ নভেম্বর। জাপানের অনেক শহরে আর বিদেশে এশিয়ার কিছু শহরে হয় (যেমন নয়াদিল্লি)। আপনার কাছে center আছে কিনা JASSO-র তালিকায় দেখে নিন।"}}},
{n:"BJT",s:"BJT Business Japanese Proficiency Test (ビジネス日本語能力テスト)",l:[["kanken.or.jp/bjt/english","https://www.kanken.or.jp/bjt/english/"]],d:{
what:{en:"A test of how well you can communicate in Japanese at work: emails, meetings, phone calls, charts and so on. Run by the Japan Kanji Aptitude Testing Foundation.",bn:"অফিসে জাপানিতে কতটা ভালো যোগাযোগ করতে পারেন তার পরীক্ষা: email, meeting, ফোন, চার্ট ইত্যাদি। Japan Kanji Aptitude Testing Foundation এই পরীক্ষা নেয়।"},
why:{en:"Shows companies your real business Japanese. More companies now use BJT scores when hiring and training staff.",bn:"কোম্পানিকে আপনার কাজের জাপানির আসল লেভেল দেখায়। এখন অনেক কোম্পানি চাকরি দিতে আর ট্রেনিংয়ে BJT-র নম্বর দেখে।"},
who:{en:"Anyone. There is no eligibility rule.",bn:"যে কেউ। কোনো শর্ত নেই।"},
use:{en:"Job hunting and work in Japanese companies. A score of 300 or more can also be shown as Japanese ability (JLPT N5 level or higher) in a Certificate of Eligibility application.",bn:"জাপানি কোম্পানিতে চাকরি খোঁজা আর কাজ। ৩০০ বা বেশি নম্বর থাকলে Certificate of Eligibility আবেদনে জাপানি ভাষার প্রমাণ (JLPT N5 বা বেশি) হিসেবেও দেখানো যায়।"},
hard:{en:"There is no pass or fail. You get a score from 0 to 800 and a level: J5 (lowest), J4, J3, J2, J1, J1+ (600–800, highest).",bn:"পাস-ফেল নেই। ০ থেকে ৮০০ নম্বর আর একটা লেভেল পাবেন: J5 (সবচেয়ে নিচে), J4, J3, J2, J1, J1+ (৬০০–৮০০, সবচেয়ে উপরে)।"},
parts:{en:"About 2 hours, 80 questions, on a computer: listening, listening and reading, and reading.",bn:"প্রায় ২ ঘণ্টা, ৮০টা প্রশ্ন, computer-এ: শোনা, শোনা ও পড়া, আর পড়া।"},
reg:{en:"Book online on the Pearson VUE website and choose a test center and date. In Japan the fee is ¥8,000 (from April 2026). Fees outside Japan differ by country.",bn:"Pearson VUE-এর website-এ online-এ book করুন, center আর তারিখ বেছে নিন। জাপানে ফি ৮,০০০ ইয়েন (এপ্রিল ২০২৬ থেকে)। জাপানের বাইরে দেশ অনুযায়ী ফি আলাদা।"},
where:{en:"Year-round at Pearson VUE test centers, in Japan and some other countries. The date depends on the center. Check Pearson VUE's center search for Bangladesh before you plan.",bn:"সারা বছর Pearson VUE test center-এ, জাপানে আর আরও কিছু দেশে। তারিখ center অনুযায়ী। বাংলাদেশে center আছে কিনা আগে Pearson VUE-তে খুঁজে দেখুন।"}}},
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
[{en:"Is there audio?",bn:"শব্দ (audio) আছে?"},{en:"Yes. Words, examples and the listening practice under “Reading & Listening” are read by your device's own Japanese voice. If you hear nothing, add a Japanese voice in your phone or computer settings.",bn:"হ্যাঁ। শব্দ, উদাহরণ আর “রিডিং ও লিসেনিং”-এর লিসেনিং অনুশীলন আপনার ডিভাইসের নিজস্ব জাপানি ভয়েসে শোনা যায়। কিছু শোনা না গেলে ফোন বা কম্পিউটারের সেটিংসে Japanese voice যোগ করুন।"}],
[{en:"Which exam should I take first?",bn:"প্রথমে কোন পরীক্ষা দেব?"},{en:"Going to a language school: JLPT N5, NAT-TEST level 5, or JFT-Basic A1. Going to work on SSW: JFT-Basic (A2) or JLPT N4.",bn:"ভাষা স্কুলে যেতে চাইলে: JLPT N5, NAT-TEST লেভেল ৫, বা JFT-Basic A1। SSW-তে কাজে যেতে চাইলে: JFT-Basic (A2) বা JLPT N4।"}]];

const LEVELS = ["n5","n4","n3","n2","n1"];
const A = Object.assign({}, require("./art.js"), require("./art2.js"));
const FX = require("./features.js"); // v1.1: search, flashcards, progress, SEO, offline
const D = Object.fromEntries(LEVELS.map(l=>[l, require("./data/"+l+".js")]));
{ // N3 & N2: categorized vocab (word, reading, bn, en, example, example-bn) and grammar groups
  const CATS={
   n3:[["n3v1","Daily Life","দৈনন্দিন জীবন"],["n3v2","School & Study","স্কুল ও পড়াশোনা"],["n3v3","Work & Part-time Job","কাজ ও পার্ট-টাইম জব"],["n3v4","Communication","যোগাযোগ"],["n3v5","Common Verbs & Adjectives","প্রচলিত ক্রিয়া ও বিশেষণ"]],
   n1:[["n1v1","Advanced Daily Life & Society","উন্নত দৈনন্দিন জীবন ও সমাজ"],["n1v2","Business & Professional Japanese","ব্যবসা ও পেশাগত জাপানি"],["n1v3","Politics & Economy","রাজনীতি ও অর্থনীতি"],["n1v4","News & Media","খবর ও গণমাধ্যম"],["n1v5","Academic & Formal Japanese","একাডেমিক ও আনুষ্ঠানিক জাপানি"],["n1v6","Abstract Words & Expressions","বিমূর্ত শব্দ ও প্রকাশ"],["n1v7","Idioms & 四字熟語","বাগধারা ও চার-কানজির প্রবাদ"],["n1v8","Synonyms & Similar Words","সমার্থক ও কাছাকাছি শব্দ"],["n1v9","Advanced Verbs & Adjectives","উন্নত ক্রিয়া ও বিশেষণ"]],
   n2:[["n2v1","Daily Life & Social Life","দৈনন্দিন ও সামাজিক জীবন"],["n2v2","School & Education","স্কুল ও শিক্ষা"],["n2v3","Business & Workplace","ব্যবসা ও কর্মস্থল"],["n2v4","News & Society","খবর ও সমাজ"],["n2v5","Feelings & Opinions","অনুভূতি ও মতামত"],["n2v6","Common Kanji Compounds","প্রচলিত কানজি যৌগশব্দ"],["n2v7","Important Verbs & Adjectives","গুরুত্বপূর্ণ ক্রিয়া ও বিশেষণ"]]};
  for(const lv in CATS){
    D[lv].vocabGroups=CATS[lv].map(([f,en,bn])=>({topic:{en,bn},words:require("./data/"+f+".js")}));
    D[lv].vocab=D[lv].vocabGroups.flatMap(g=>g.words);
    D[lv].grammarGroups=require("./data/"+lv+"grammar.js");
    D[lv].grammar=D[lv].grammarGroups.flatMap(g=>g.items);
  }
}
Object.assign(T,{
  levels:{en:"Study",bn:"পড়াশোনা"},reading:{en:"Reading & Listening",bn:"রিডিং ও লিসেনিং"},about:{en:"About",bn:"আমার কথা"},
  kanjiW:{en:"Kanji",bn:"Kanji"},testW:{en:"Practice test",bn:"অনুশীলন পরীক্ষা"},
  on:{en:"On reading",bn:"On reading"},kun:{en:"Kun reading",bn:"Kun reading"},word:{en:"Word",bn:"শব্দ"},
  readLib:{en:"JLPT reading passages",bn:"JLPT পড়ার অনুশীলন"},
  readLibP:{en:"Short original passages for each level, with a question and answer. Start with your level and move up.",bn:"প্রতিটা লেভেলের জন্য ছোট নিজস্ব লেখা, সাথে প্রশ্ন আর উত্তর। নিজের লেভেল থেকে শুরু করে উপরে যান।"},
  lesson:{en:"Lesson",bn:"পাঠ"},question:{en:"Question",bn:"প্রশ্ন"},
  testP:{en:"{n} questions. Answer all of them on paper first, then open each answer to check. This is practice, not an official JLPT score.",bn:"{n}টা প্রশ্ন। আগে কাগজে সব উত্তর লিখুন, তারপর একটা একটা করে উত্তর খুলে মিলিয়ে নিন। এটা শুধু অনুশীলন, JLPT-র আসল নম্বর না।"},
  vocabP2:{en:"Read the word and its hiragana. Say it out loud, then cover the meaning and test yourself.",bn:"শব্দ আর তার hiragana পড়ুন। জোরে বলুন, তারপর অর্থ ঢেকে নিজেকে পরীক্ষা করুন।"},
  kanjiP:{en:"On reading is usually used in words with two or more kanji. Kun reading is often used when the kanji stands alone.",bn:"On reading সাধারণত দুই বা বেশি kanji মিলে তৈরি শব্দে লাগে। Kun reading প্রায়ই kanji একা থাকলে লাগে।"},
  gramP2:{en:"Pattern, simple explanation and an example with hiragana.",bn:"Pattern, সহজ ব্যাখ্যা আর hiragana-সহ উদাহরণ।"},
  back:{en:"Back to",bn:"ফিরে যান"},next:{en:"Next",bn:"পরের অংশ"},
  aboutT:{en:"About me",bn:"আমার কথা"},
  aboutP:[
    {en:"Assalamu alaikum!",bn:"আসসালামু আলাইকুম!"},
    {en:"I am Md Sakline Mostak (মো. সাকলাইন মোস্তাক). I currently live in Tokyo, Japan.",bn:"আমি মো. সাকলাইন মোস্তাক (Md Sakline Mostak)। বর্তমানে জাপানের টোকিওতে থাকছি।"},
    {en:"My journey began after I came to Japan and started learning Japanese at Kobe World Gakuin. Now I am studying in the Web Engineer course at Tokyo Multi-AI Senmon Gakko.",bn:"জাপানে আসার পর Kobe World Gakuin-এ জাপানি ভাষা শেখার মাধ্যমে আমার এই যাত্রা শুরু। বর্তমানে Tokyo Multi-AI Senmon Gakko-তে Web Engineer কোর্সে পড়াশোনা করছি।"},
    {en:"While learning Japanese, I understood one thing from my own experience: many students in Bangladesh want to learn Japanese, but they often struggle because of difficult words, complicated explanations and a lack of learning materials that are easy to understand.",bn:"জাপানি ভাষা শিখতে গিয়ে একটা বিষয় নিজের অভিজ্ঞতা থেকেই বুঝেছি—বাংলাদেশের অনেক শিক্ষার্থী জাপানি শিখতে আগ্রহী, কিন্তু কঠিন শব্দ, জটিল ব্যাখ্যা আর সহজে বোঝার মতো শেখার উপকরণের অভাবে অনেক সময় সমস্যায় পড়ে।"},
    {en:"With this in mind, I started my small initiative, 「Nihongo Setu」.",bn:"এই বিষয়টি মাথায় রেখেই শুরু করেছি আমার ছোট্ট উদ্যোগ 「Nihongo Setu」।"},
    {en:"I want students in Bangladesh to be able to learn Japanese through simple Bangla or English, with everything from vocabulary, kanji and grammar to JLPT preparation in one place, explained simply.",bn:"আমি চাই, বাংলাদেশের শিক্ষার্থীরা যেন সহজ বাংলা অথবা ইংরেজির মাধ্যমে জাপানি ভাষা শিখতে পারে। শব্দভান্ডার, কানজি, ব্যাকরণ থেকে শুরু করে JLPT পরীক্ষার প্রস্তুতি—সবকিছু যেন এক জায়গায়, সহজভাবে শিখতে পারে।"},
    {en:"My dream is to make the path to learning Japanese easier for students in Bangladesh.",bn:"আমার স্বপ্ন, জাপানি ভাষা শেখার পথটা বাংলাদেশের শিক্ষার্থীদের জন্য আরও সহজ করে তোলা।"}]
});
T.japan={en:"Study in Japan",bn:"জাপানে পড়া"};
const LS = {n5:{list:require("./data/n5lessons.js"),start:1,book:"Minna no Nihongo Shokyu I",range:"1–25"},n4:{list:require("./data/n4lessons.js"),start:26,book:"Minna no Nihongo Shokyu II",range:"26–50"}};
Object.assign(T,{lessons:{en:"Lessons",bn:"পাঠ"},lessonW:{en:"Lesson",bn:"পাঠ"},
 lessonsP:{en:"25 lessons that follow the same order as {book} (Lessons {range}). Study each lesson here alongside your textbook: grammar, new words and a quick check. All explanations, examples and questions on this site are our own.",bn:"২৫টা পাঠ, {book} (পাঠ {range})-এর একই ক্রমে সাজানো। বইয়ের পাশাপাশি এখানে প্রতিটা পাঠ পড়ুন: Grammar, নতুন শব্দ আর ছোট পরীক্ষা। এই সাইটের সব ব্যাখ্যা, উদাহরণ আর প্রশ্ন আমাদের নিজেদের লেখা।"},
 newWords:{en:"New words",bn:"নতুন শব্দ"},check:{en:"Quick check",bn:"ছোট পরীক্ষা"},prev:{en:"Previous",bn:"আগের"},
 allLessons:{en:"All lessons",bn:"সব পাঠ"}});
const MQ = require("./data/quotes.js");
T.motivation={en:"Motivation",bn:"অনুপ্রেরণা"};
const NAV = [["home","index.html"],["levels","n5.html"],["reading","reading.html"],["exams","exams.html"],["japan","study-in-japan.html"],["about","about.html"]];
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
  <h1 class="h2">${esc(t(J.routeT))}</h1><p>${esc(t(J.routeP))}</p>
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
function shell(L, key, file, ptitle, body){
  const t = o => typeof o==="string"?o:o[L];
  const other = L==="bn" ? "en/"+file : "../"+file;
  const navKey = (key==="motivation"||key==="help")?"about":key;
  const nav = NAV.map(([k,f])=>`<a href="${f}"${k===navKey?' class="on" aria-current="page"':""}>${esc(t(T[k]))}</a>`).join("");
  const subtabs = navKey==="about" ? `<div class="wrap"><nav class="subtabs" aria-label="${L==="bn"?"আমার কথা":"About"}">${[["about","about.html"],["motivation","motivation.html"],["help","help.html"]].map(([k,f])=>`<a href="${f}"${k===key?' class="on" aria-current="page"':""}>${esc(t(T[k]))}</a>`).join("")}</nav></div>` : "";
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
  <nav aria-label="${L==="bn"?"মেনু":"Main"}">${nav}</nav>
</header>
<main id="main">
${key!=="home"&&key!=="about"?`<div class="scenebar" aria-hidden="true">${[A.sceneFuji,A.sceneSakura,A.sceneTrain,A.sceneCity][hash(file)%4]}<div class="scene-chibi">${[A.chibiBoy,A.chibiHijab,A.mascot][hash(file+"c")%3]}</div></div>`:""}
${subtabs}
${body}
${key!=="motivation"?motiCard(L,file):""}
</main>
<footer class="band"><div class="wrap">${esc(t(T.foot))} · v${FX.VERSION}</div></footer>
<script src="${L==="en"?"../":""}app.js" defer></script>
<script src="${L==="en"?"../":""}learn.js" defer></script>
</body>
</html>
`;
}

function home(L){
  const t = o => typeof o==="string"?o:o[L];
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
  <div><span class="eyebrow">START</span><h2>${esc(t(T.startT))}</h2><ol class="steps">${STEPS.map(s=>`<li>${esc(t(s))}</li>`).join("")}</ol></div>
  <div><span class="eyebrow">FOR YOU</span><h2>${esc(t(T.whoT))}</h2><ul class="who">${WHO.map(s=>`<li>${esc(t(s))}</li>`).join("")}</ul></div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap">
  <span class="eyebrow">LEVELS</span><h2>${esc(t(T.lvlT))}</h2><p class="note">${esc(t(T.lvlP))}</p>
  <div class="lvl">${LV.map(l=>`<a href="${l[0].toLowerCase()}.html"><b>${l[0]}</b>${esc(t(l[1]))}</a>`).join("")}</div>
</div></section>
<section class="band values"><div class="wrap">
  <span class="eyebrow">VALUES</span><h2>${L==="bn"?"কেন নিহোঙ্গো সেতু?":"Why Nihongo Setu?"}</h2>
  <div class="vgrid3">${[
   [A.iconBook,{en:"In simple Bangla",bn:"সহজ বাংলায়"},{en:"Every word, kanji and grammar point is explained in simple Bangla or English. No difficult words, no Romaji crutch.",bn:"প্রতিটা শব্দ, kanji আর Grammar সহজ বাংলা বা ইংরেজিতে বোঝানো। কোনো কঠিন শব্দ নেই, Romaji-র উপর নির্ভরতাও নেই।"}],
   [A.iconExam,{en:"Ready for the exam",bn:"পরীক্ষার জন্য তৈরি"},{en:"Lessons in textbook order, practice tests for every level, and a clear guide to JLPT, NAT, JFT-Basic and more.",bn:"বইয়ের ক্রমে পাঠ, প্রতিটা লেভেলের অনুশীলন পরীক্ষা, আর JLPT, NAT, JFT-Basic সহ সব পরীক্ষার পরিষ্কার গাইড।"}],
   [A.iconLife,{en:"For life in Japan",bn:"জাপানের জীবনের জন্য"},{en:"Not just exams: the phrases, rules and daily-life tips you need from the first day you land.",bn:"শুধু পরীক্ষা না: জাপানে নামার প্রথম দিন থেকে যেসব বাক্য, নিয়ম আর দৈনন্দিন টিপস লাগবে।"}]
  ].map((v,i)=>`<article class="vcard"><div class="vhead"><span class="vnum">0${i+1}</span><div class="vicon">${v[0]}</div></div><h3>${esc(t(v[1]))}</h3><p>${esc(t(v[2]))}</p></article>`).join("")}</div>
</div></section>
<section class="band lcp"><div class="wrap">
  <div class="lcp-box">
    <p class="lcp-kicker">${L==="bn"?"নিহোঙ্গো সেতু দিয়ে আপনি পারবেন":"With Nihongo Setu, you can"}</p>
    ${[
     [A.personStudent,{en:"The Language",bn:"ভাষা"},{en:"Understand, speak, and be understood.",bn:"বুঝুন, বলুন, আর অন্যকে বোঝাতে পারুন।"}],
     [A.personHijab,{en:"The Culture",bn:"সংস্কৃতি"},{en:"Know the rules and manners of daily life in Japan.",bn:"জাপানের দৈনন্দিন জীবনের নিয়ম আর আদব-কায়দা জানুন।"}],
     [A.personCheer,{en:"The People",bn:"মানুষ"},{en:"Make friends, find work, and feel at home.",bn:"বন্ধু বানান, কাজ খুঁজুন, আর নিজেকে আপন মনে করুন।"}]
    ].map((x,i)=>`<div class="lcp-row ${i%2?"rev":""}"><div class="bubble"><h3>${esc(t(x[1]))}</h3><p>${esc(t(x[2]))}</p></div><div class="lcp-person">${x[0]}</div></div>`).join("")}
  </div>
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
function exams(L){
  const t = o => typeof o==="string"?o:o[L];
  return `<section class="band"><div class="wrap">
  <h1 class="h2">${esc(t(T.examT))}</h1><p>${esc(t(T.examP))}</p>
  <a class="card jlptpromo" href="jlpt-tests.html"><span class="eyebrow">JLPT 模擬試験</span><h2 style="margin:4px 0">${L==="bn"?"জেএলপিটি মক টেস্ট: N5–N1, প্রতিটা ১৮০ নম্বর":"JLPT mock tests: N5–N1, 180 points each"}</h2><p class="note" style="margin:0">${L==="bn"?"পূর্ণ পরীক্ষা, শেষে উত্তর ও বাংলায় ব্যাখ্যা →":"Full tests with answers and explanations →"}</p></a>
  <div class="callout"><b>${esc(t(T.newsT))}</b> ${esc(t(T.newsP))}</div>
  <div class="stack">${E.map(e=>`<details class="card exam" id="${e.n.toLowerCase().replace(/[^a-z0-9]+/g,"-")}"><summary><span><b class="exname">${e.n}</b><small class="note">${esc(t(e.s))}</small></span><i class="chev" aria-hidden="true"></i></summary>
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
const SECN={moji:{bn:"ভাষাজ্ঞান (অক্ষর ও শব্দ)",en:"Vocabulary"},bunpo:{bn:"ভাষাজ্ঞান (ব্যাকরণ)",en:"Grammar"},dokkai:{bn:"রিডিং",en:"Reading"},choukai:{bn:"শ্রবণ (স্ক্রিপ্ট)",en:"Listening (script)"}};
const SECS={moji:{bn:"শব্দ",en:"Vocab"},bunpo:{bn:"ব্যাকরণ",en:"Grammar"},dokkai:{bn:"রিডিং",en:"Reading"},choukai:{bn:"শ্রবণ",en:"Listening"}};
const SECJ={moji:"げんごちしき（もじ・ごい）",bunpo:"げんごちしき（ぶんぽう）",dokkai:"どっかい",choukai:"ちょうかい"};
const EX={};
for(const lv of LEVELS){EX[lv]=[];if(process.env.NOEX)continue;for(let i=1;i<=5;i++){const f=path.join(__dirname,"data/exams",`${lv}-${i}.js`);if(fs.existsSync(f))EX[lv].push(require(f));}}
const exQ=ex=>ex.parts.reduce((a,p)=>a+p.items.length,0);
const exSecCount=(ex,secs)=>ex.parts.filter(p=>secs.includes(p.sec)).reduce((a,p)=>a+p.items.length,0);
const br=s=>esc(s).replace(/\n/g,"<br>");
const rich=s=>s.replace(/\n/g,"<br>"); // trusted authored text (may contain <u>)
function jlptIndex(L){
  const t=o=>typeof o==="string"?o:o[L];
  return `<section class="band"><div class="wrap">
  <span class="eyebrow">JLPT 模擬試験</span>
  <h1 class="h2">${L==="bn"?"জেএলপিটি মক টেস্ট (N5–N1)":"JLPT mock tests (N5–N1)"}</h1>
  <p>${L==="bn"?"প্রতিটা লেভেলে ৫টা করে পূর্ণ পরীক্ষা, আসল জেএলপিটির মতো প্রশ্নের ধরন আর সংখ্যা, মোট ১৮০ নম্বর। পরীক্ষা শেষে নিচে উত্তর আর বাংলায় ব্যাখ্যা দেখতে পাবেন। শ্রবণ অংশে আপাতত অডিওর বদলে কথোপকথনের স্ক্রিপ্ট দেওয়া আছে।":"Five full tests per level with real JLPT question types and counts, scored out of 180. Answers and explanations (in Bangla) are at the end of each test. Listening uses written scripts for now instead of audio."}</p>
  ${LEVELS.map(lv=>{const cfg=EXAM_LV[lv];return `<h2 class="h3" style="margin-top:34px">${UP(lv)}</h2>
  <div class="exgrid">${[1,2,3,4,5].map(i=>{const ex=EX[lv][i-1];
   if(!ex) return `<article class="excard soon"><h3>${UP(lv)}【模擬試験】${i}</h3><p class="note">${L==="bn"?"শীঘ্রই আসছে":"Coming soon"}</p></article>`;
   return `<article class="excard"><h3>${UP(lv)}【模擬試験】${i}</h3>
   <div class="extags"><span>⏱ ${cfg.time.reduce((a,b)=>a+b,0)}m</span><span>${UP(lv)}</span><span>180</span></div>
   <div class="exstat">${cfg.sec.map((g,gi)=>`<div><small>${g.map(x=>esc(t(SECS[x]))).join(" + ")}</small><b>${exSecCount(ex,g)} ${L==="bn"?"প্রশ্ন":"Q"} · ${cfg.max[gi]}</b></div>`).join("")}<div><small>${L==="bn"?"মোট":"Total"}</small><b>${exQ(ex)} ${L==="bn"?"প্রশ্ন":"Q"} · 180</b></div></div>
   <p class="exlast" data-last="${lv}-${i}" hidden></p><a class="btn solid" href="jlpt-${lv}-${i}.html">${L==="bn"?"পরীক্ষা শুরু করুন":"Start test"}</a></article>`;}).join("")}</div>`;}).join("")}
  </div></section>`;
}
function jlptExam(L,lv,i){
  const t=o=>typeof o==="string"?o:o[L]; const ex=EX[lv][i-1]; const cfg=EXAM_LV[lv];
  let n=0; const key=[];
  const opts=(o,a)=>`<ol class="opts exopts" data-a="${a}">${o.map(x=>`<li class="jp" lang="ja">${esc(x)}</li>`).join("")}</ol>`;
  let curSec="";
  const PER=cfg.time.length===3?[["moji"],["bunpo","dokkai"],["choukai"]]:[["moji","bunpo","dokkai"],["choukai"]];
  const body=ex.parts.map(p=>{
    let head="";
    const pi=PER.findIndex(g=>g.includes(p.sec));
    if(p.sec!==curSec){curSec=p.sec;
      if(PER[pi][0]===p.sec) head+=`${pi>0?"</section>":""}<section class="expart" data-p="${pi}"><div class="extimer" data-p="${pi}" data-sec="${cfg.time[pi]*60}"><div><span class="eyebrow">${L==="bn"?`অংশ ${pi+1} / ${PER.length}`:`Part ${pi+1} of ${PER.length}`}</span><b>${PER[pi].map(x=>esc(t(SECS[x]))).join(" + ")}</b><small>${L==="bn"?`সময়: ${cfg.time[pi]} মিনিট`:`Time: ${cfg.time[pi]} min`}</small></div><span class="extime">${String(cfg.time[pi]).padStart(2,"0")}:00</span></div>`;
      head+=`<h2 class="exsec"><span class="jp" lang="ja">${SECJ[p.sec]}</span> · ${esc(t(SECN[p.sec]))}</h2>`;}
    const intro=`<div class="exmon"><b>もんだい${p.no}</b> <span class="jp" lang="ja">${esc(p.ins.replace(/^もんだい\s*\d+\s*[：:]\s*/,""))}</span></div>`+
      (p.text?`<div class="expass jp" lang="ja">${rich(p.text)}</div>`:"");
    const gi=cfg.sec.findIndex(g=>g.includes(p.sec));
    const qs=p.items.map(it=>{n++;
      if(p.type==="listen"){const [sc,q,o0,a0,e]=it;const {o,a}=shuf(o0,a0,n*31+i*97+lv.charCodeAt(1));key.push([n,o[a],e,a]);
        return `<div class="exq" data-g="${gi}" data-p="${pi}" data-n="${n}"><div class="exn">${n}</div><div><div class="exscript jp" lang="ja">${br(sc)}</div><p class="jp" lang="ja"><b>${esc(q)}</b></p>${opts(o,a)}<p class="exfb" hidden>${esc(e)}</p></div></div>`;}
      const [q,o0,a0,e]=it;const {o,a}=shuf(o0,a0,n*31+i*97+lv.charCodeAt(1));key.push([n,o[a],e,a]);
      return `<div class="exq" data-g="${gi}" data-p="${pi}" data-n="${n}"><div class="exn">${n}</div><div><p class="jp exqt" lang="ja">${rich(q)}</p>${opts(o,a)}<p class="exfb" hidden>${esc(e)}</p></div></div>`;}).join("");
    return head+intro+qs;}).join("")+"</section>";
  const groups=cfg.sec.map((g,gi)=>({g,cnt:exSecCount(ex,g),max:cfg.max[gi],pass:cfg.pass[gi]}));
  const scoreT=`<table class="extbl"><tr><th>${L==="bn"?"অংশ":"Section"}</th><th>${L==="bn"?"প্রশ্ন":"Questions"}</th><th>${L==="bn"?"পূর্ণ নম্বর":"Max"}</th><th>${L==="bn"?"ন্যূনতম":"Min."}</th></tr>${groups.map(x=>`<tr><td>${x.g.map(s=>esc(t(SECN[s]))).join(" + ")}</td><td>${x.cnt}</td><td>${x.max}</td><td>${x.pass}</td></tr>`).join("")}<tr><td><b>${L==="bn"?"মোট":"Total"}</b></td><td>${exQ(ex)}</td><td>180</td><td>${cfg.total}</td></tr></table>`;
  return `<section class="band"><div class="wrap narrow">
  <p class="note"><a href="jlpt-tests.html">← ${L==="bn"?"সব মক টেস্ট":"All mock tests"}</a></p>
  <span class="eyebrow">JLPT ${UP(lv)}</span>
  <h1 class="h2">${UP(lv)}【模擬試験】${i}</h1>
  <div class="callout">${L==="bn"?`সময়: ${cfg.time.join(" + ")} মিনিট, ${PER.length}টা অংশে। পেজ খুললেই প্রথম অংশের টাইমার শুরু হয়। উত্তরে ক্লিক করুন; অংশ শেষ হলে "পরের অংশ" চাপুন (সময় শেষ হলে নিজে থেকেই পরের অংশে যাবে)। আগের অংশে আর ফেরা যাবে না, আসল পরীক্ষার মতো। শেষ অংশের পরে "ফলাফল দেখুন"।`:`Time: ${cfg.time.join(" + ")} min in ${PER.length} parts. The part 1 timer starts when the page opens. Tap your answers; press "Next part" when done (it moves on by itself when time runs out). You can't go back to an earlier part, like the real test. After the last part, press "See my score".`}</div>
  <div class="exam-run" data-exam="${lv}-${i}" data-max="${cfg.max.join(",")}" data-pass="${cfg.pass.join(",")}" data-total="${cfg.total}" data-names="${esc(cfg.sec.map(g=>g.map(x=>t(SECS[x])).join(" + ")).join("|"))}">
  ${body}
  <div class="exresult" hidden aria-live="polite"></div>
  <div class="exbar" hidden><span class="exprog"></span><span class="exclock" hidden></span><button type="button" class="btn2 ghost" data-reset>${L==="bn"?"আবার শুরু":"Reset"}</button><button type="button" class="btn2" data-next>${L==="bn"?"পরের অংশ →":"Next part →"}</button><button type="button" class="btn2" data-submit>${L==="bn"?"ফলাফল দেখুন":"See my score"}</button></div>
  </div>
  <h2 class="exsec">${L==="bn"?"নম্বর হিসাব":"Scoring"}</h2>
  <p>${L==="bn"?"প্রতিটা অংশে: (সঠিক উত্তর ÷ মোট প্রশ্ন) × পূর্ণ নম্বর। যেমন উপরের টেবিলে দেখানো। আসল পরীক্ষায় নম্বর আলাদা পদ্ধতিতে হিসাব হয়, তাই এটা আনুমানিক।":"For each section: (correct ÷ questions) × max points, as in the table above. The real JLPT uses scaled scoring, so this is an estimate."}</p>
  <p>${L==="bn"?`পাস করতে মোট ${cfg.total} নম্বর আর প্রতিটা অংশে ন্যূনতম নম্বর লাগবে।`:`To pass you need ${cfg.total} in total and the minimum in every section.`}</p>
  <details class="exkey"><summary>${L==="bn"?"উত্তর ও ব্যাখ্যা দেখুন (পরীক্ষা শেষে)":"Show answers & explanations (after the test)"}</summary>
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
Object.assign(T,{kana:{en:"Kana",bn:"Kana (অক্ষর)"},phrases:{en:"Phrases",bn:"দরকারি বাক্য"},
 kanaP:{en:"Japanese uses two sound alphabets. Hiragana is for Japanese words and grammar; katakana is for foreign words like コンビニ and バングラデシュ. Each character is one sound. The small letters under each one show the sound only to help you start. Stop using them as soon as you can.",bn:"জাপানিতে দুইটা শব্দ-বর্ণমালা আছে। Hiragana জাপানি শব্দ আর Grammar-এর জন্য; Katakana বিদেশি শব্দের জন্য, যেমন コンビニ, バングラデシュ। প্রতিটা অক্ষর একটা শব্দ। নিচের ছোট লেখা শুধু শুরুতে উচ্চারণ বোঝার জন্য। যত তাড়াতাড়ি পারেন, ওগুলো ছাড়া পড়ার অভ্যাস করুন।"},
 basicK:{en:"Basic sounds",bn:"মূল অক্ষর"},voicedK:{en:"With ゛ and ゜ (voiced sounds)",bn:"゛ আর ゜ সহ (নরম/ভারী শব্দ)"},comboK:{en:"Combined sounds (small ゃ ゅ ょ)",bn:"যুক্ত শব্দ (ছোট ゃ ゅ ょ)"},
 kanaTips:{en:"Two small rules: a small っ doubles the next sound (きって = kitte). A long sound adds a vowel in hiragana (おかあさん) and a ー in katakana (コーヒー).",bn:"দুইটা ছোট নিয়ম: ছোট っ পরের শব্দকে দ্বিগুণ করে (きって = kitte)। লম্বা শব্দে hiragana-য় স্বরবর্ণ যোগ হয় (おかあさん), আর katakana-য় ー (コーヒー)।"},
 phrasesP:{en:"Phrases you will use from your first day in Japan: at school, at work and in daily life.",bn:"জাপানে প্রথম দিন থেকেই যেসব বাক্য লাগবে: স্কুলে, কাজে আর দৈনন্দিন জীবনে।"},
 tipsT:{en:"How to study",bn:"কীভাবে পড়বেন"}});
const subFor = lv => lv==="n5" ? [["kana","kana"],["phrases","phrases"],["lessons","lessons"],...SUB] : LS[lv] ? [["lessons","lessons"],...SUB] : SUB;
const LVSUB={n5:{bn:"শুরু",en:"Beginner"},n4:{bn:"প্রাথমিক",en:"Elementary"},n3:{bn:"মাঝারি",en:"Intermediate"},n2:{bn:"উচ্চ-মাঝারি",en:"Upper-intermediate"},n1:{bn:"উচ্চ",en:"Advanced"}};
function levelTabs(L, lv, cur){
  const t = o=>o[L];
  const SUB=LVSUB;
  const pick = `<div class="lvpick" role="navigation" aria-label="JLPT">${LEVELS.map(l=>`<a href="${cur==="hub"||(cur==="lessons"&&!LS[l])||((cur==="kana"||cur==="phrases")&&l!=="n5")?l:l+"-"+cur}.html"${l===lv?' class="on" aria-current="true"':""}><b>${UP(l)}</b><small>${esc(t(SUB[l]))}</small></a>`).join("")}</div>`;
  return `${pick}<div class="tabs">${subFor(lv).map(([k,lab])=>`<a href="${lv}-${k}.html"${cur===k?' class="on" aria-current="page"':""}>${esc(t(T[lab]))}</a>`).join("")}</div>`;
}
function hub(L, lv){
  // the level page opens its first section directly (Kana for N5, Lessons for N4, Vocabulary for N3–N1)
  const R={kana:L=>kanaPage(L),phrases:L=>phrasesPage(L),lessons:L=>lessonsIndex(L,lv),vocab:L=>lvVocab(L,lv),kanji:L=>lvKanji(L,lv),grammar:L=>lvGrammar(L,lv),test:L=>lvTest(L,lv)};
  return R[subFor(lv)[0][0]](L);
  const t=o=>o[L], d=D[lv];
  const cards=[...(lv==="n5"?[["kana",T.kana,"あ"],["phrases",T.phrases,X.phrases.reduce((a,b)=>a+b.items.length,0)]]:[]),...(LS[lv]?[["lessons",T.lessons,LS[lv].list.length]]:[]),["vocab",T.vocab,d.vocab.length],["kanji",T.kanjiW,d.kanji.length],["grammar",T.grammar,d.grammar.length],["test",T.testW,d.test.length]];
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"hub")}
  <h1 class="h2">JLPT ${UP(lv)}</h1><p>${esc(t(d.intro))}</p>
  <div class="grid">${cards.map(([k,lab,n])=>`<a class="card tile" href="${lv}-${k}.html"><b>${esc(t(lab))}</b><span>${n}</span></a>`).join("")}
  <a class="card tile" href="reading-${lv}.html"><b>${esc(t(T.reading))}</b><span>${d.reading.length}</span></a></div>
  ${lv==="n5"?`<h2 style="margin-top:34px">${esc(t(T.tipsT))}</h2><ol class="steps">${X.tips.map(x=>`<li>${esc(t(x))}</li>`).join("")}</ol>`:""}
</div></section>`;
}
const SPLITV=new Set(process.env.NOSPLIT?[]:["n3","n2","n1"]);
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
      d.vocabGroups.map((g,i)=>`<section class="topic" id="t${i+1}"><h2><span class="eyebrow">${String(i+1).padStart(2,"0")}</span>${esc(t(g.topic))}</h2><div class="grid vgrid">${g.words.map(card).join("")}</div></section>`).join("");})()}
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
function lvKanji(L, lv){
  const t=o=>o[L], d=D[lv];
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"kanji")}
  <h1 class="h2">${UP(lv)} · Kanji <span class="count">${d.kanji.length}</span></h1><p>${esc(t(T.kanjiP))}</p>
  <div class="grid">${d.kanji.map(k=>`<article class="card kanji"><div class="big jp" lang="ja">${k[0]}</div>
    <dl><dt>${esc(t(T.meanW))}</dt><dd>${esc(L==="en"?k[3]:k[4])}</dd><dt>${esc(t(T.on))}</dt><dd class="jp" lang="ja">${k[1]}</dd><dt>${esc(t(T.kun))}</dt><dd class="jp" lang="ja">${k[2]}</dd><dt>${esc(t(T.word))}</dt><dd class="jp" lang="ja">${k[5]}</dd></dl></article>`).join("")}</div>
</div></section>`;
}
function lvGrammar(L, lv){
  const t=o=>o[L], d=D[lv];
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"grammar")}
  <h1 class="h2">${UP(lv)} · Grammar <span class="count">${d.grammar.length}</span></h1><p>${esc(t(T.gramP2))}</p>
  ${d.grammarGroups?(()=>{let n=0;return `<div class="toc" role="navigation" aria-label="Topics">${d.grammarGroups.map((g,i)=>`<a href="#g${i+1}">${esc(t(g))} <span>${g.items.length}</span></a>`).join("")}</div>`+
    d.grammarGroups.map((g,i)=>`<section class="topic" id="g${i+1}"><h2><span class="eyebrow">${String(i+1).padStart(2,"0")}</span>${esc(t(g))}</h2><div class="two">${g.items.map(x=>`<article class="card"><p class="gh"><span class="eyebrow">${String(++n).padStart(3,"0")}</span><br><span class="pat jp" lang="ja">${x[0]}</span></p><p><span class="lbl">${esc(t(T.gExp))}</span><br><b>${esc(L==="en"?x[2]:x[1])}</b><br><span class="kana">${esc(L==="en"?x[1]:x[2])}</span></p><p><span class="lbl">${esc(t(T.gEx))}</span><br><span class="ex jp" lang="ja">${x[3]}</span><br>${esc(x[4])}</p>${x[5]?`<p class="vsim"><span>${L==="bn"?"কাছাকাছি":"Similar"}</span>${esc(x[5])}</p>`:""}</article>`).join("")}</div></section>`).join("");})():`<div class="two">${d.grammar.map((g,gi)=>`<article class="card"><span class="eyebrow">${String(gi+1).padStart(2,"0")}</span><div class="pat jp" lang="ja">${g.p}</div>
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
 lsP:{en:"Original conversations read aloud by your device's Japanese voice, with two different voices for the two speakers. Listen first, answer, then open the script.",bn:"নিজস্ব কথোপকথন, আপনার ডিভাইসের জাপানি ভয়েসে পড়া হয়; দুজন বক্তার জন্য দুই রকম কণ্ঠ। আগে শুনুন, উত্তর দিন, তারপর স্ক্রিপ্ট খুলুন।"},
 voiceNote:{en:"Sound comes from your browser's Japanese text-to-speech, so it sounds a little robotic. If you hear nothing, add a Japanese voice in your device settings (Chrome, Edge and Safari work best).",bn:"শব্দটা আসে আপনার ব্রাউজারের জাপানি text-to-speech থেকে, তাই একটু যান্ত্রিক শোনায়। কিছু শোনা না গেলে ডিভাইসের সেটিংসে Japanese voice যোগ করুন (Chrome, Edge আর Safari সবচেয়ে ভালো চলে)।"},
 typesT:{en:"JLPT {lv} {part} question types",bn:"JLPT {lv} {part}: প্রশ্নের ধরন"},
 howW:{en:"How to answer",bn:"কীভাবে উত্তর দেবেন"},whatW:{en:"What it is",bn:"কী থাকে"},
 perQ:{en:"Aim for about {m} min per question.",bn:"প্রতি প্রশ্নে মোটামুটি {m} মিনিট।"},
 passT:{en:"Practice passages",bn:"অনুশীলনের লেখা"},dlgT:{en:"Practice conversations",bn:"অনুশীলনের কথোপকথন"},
 rTipsT:{en:"How to practise reading",bn:"পড়ার অনুশীলন কীভাবে করবেন"},lTipsT:{en:"How to practise listening",bn:"শোনার অনুশীলন কীভাবে করবেন"},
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
const FURI_NEED=new Set();
function FU(lv, s, html){
  if(!/^n[45]$/.test(lv)||!s) return html?s:esc(s);
  if(FURI[s]) return FURI[s];
  FURI_NEED.add(JSON.stringify([s,!!html])); return html?s:esc(s);
}
const furiBtn=(L,lv)=>/^n[45]$/.test(lv)?`<p class="furi-sw"><button type="button" class="btn2 ghost" data-furi aria-pressed="true"><span class="jp" lang="ja"><ruby>振<rt>ふ</rt></ruby>り<ruby>仮<rt>が</rt></ruby><ruby>名<rt>な</rt></ruby></span> ${L==="bn"?"ফুরিগানা দেখান/লুকান":"Show/hide furigana"}</button></p>`:"";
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
  <p><button type="button" class="play" data-dlg="${esc(JSON.stringify(audio))}" data-rate="${RATE[lv]}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5v14l11-7z" fill="currentColor"/><path class="i-stop" d="M7 7h10v10H7z" fill="currentColor"/></svg><span data-on="${esc(L==="bn"?"থামান":"Stop")}" data-off="${esc(t(T.play))}">${esc(t(T.play))}</span></button></p>
  ${ask||g.k==="gaiyou"?`<h3 class="jp" lang="ja">${FU(lv,g.q)}</h3>`:""}
  ${g.ro?`<p class="note heard">${esc(t(T.heardOnly))}</p>`:""}
  <ol class="opts num" data-a="${s.a}">${s.o.map(x=>`<li><span><span class="jp" lang="ja">${FU(lv,x.jp)}</span><br><small class="qtr">${esc(x[L])}</small></span></li>`).join("")}</ol>
  <details class="ans"><summary>${esc(t(T.ans))}</summary><p><b>${s.a+1}. <span class="jp" lang="ja">${FU(lv,s.o[s.a].jp)}</span></b></p><p>${esc(t(g.x))}</p></details>
  <details class="script"><summary>${esc(t(T.script))}</summary><div class="scr">${g.s?`<p class="scr-n jp" lang="ja">${FU(lv,g.s)}</p>`:""}${g.d.map(line).join("")}${ask||g.k==="gaiyou"?`<p class="scr-n jp" lang="ja">${FU(lv,g.q)}</p>`:""}${g.ro?`<p class="scr-n jp" lang="ja">${s.o.map((x,j)=>`${j+1}. ${FU(lv,x.jp)}`).join("<br>")}</p>`:""}</div></details>
</li>`;
}
function listeningLevel(L, lv){
  const t=o=>o[L], G=RLX.LIS[lv];
  return `<section class="band"><div class="wrap">
  <p class="eyebrow rl-eb">${esc(t(T.reading))}</p>${rlPick(L,"listening",lv)}${rlTabs(L,"listening",lv)}
  <h1 class="h2">${UP(lv)} · ${esc(t(T.lisPart))} <span class="count">${numL(L,G.length)}</span></h1><p>${esc(t(T.lsP))}</p>
  <p class="callout soft">${esc(t(T.voiceNote))}</p>${furiBtn(L,lv)}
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
  <ol class="lessonlist">${LL.map((l,i)=>`<li><a href="${lv}-lesson-${num(i)}.html"><span class="ln2">${String(num(i)).padStart(2,"0")}</span><span><b>${esc(t(l.t))}</b><small class="jp">${l.g.map(x=>x.p).slice(0,3).join(" · ")}</small></span></a></li>`).join("")}</ol>
</div></section>`;
}
function lessonPage(L,lv,i){
  const t=o=>typeof o==="string"?o:o[L], C=LS[lv], l=C.list[i], n=C.list.length, num=k=>k+C.start;
  return `<section class="band"><div class="wrap">${levelTabs(L,lv,"lessons")}
  <span class="eyebrow">LESSON ${String(num(i)).padStart(2,"0")}</span>
  <h1 class="h2">${esc(t(T.lessonW))} ${num(i)} · ${esc(t(l.t))}</h1>
  <div class="two">${l.g.map((g,gi)=>`<article class="card"><span class="eyebrow">${num(i)}-${gi+1}</span><div class="pat jp" lang="ja">${g.p}</div>
    <div class="lbl">${esc(t(T.gExp))}</div><div>${esc(L==="en"?g.en:g.bn)}</div>
    <div class="lbl">${esc(t(T.gEx))}</div><div class="ex jp" lang="ja">${g.j}</div><div class="kana jp" lang="ja">${g.h}</div><div>${esc(L==="en"?g.men:g.mbn)}</div></article>`).join("")}</div>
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
const PAGESET = [["exams","jlpt-tests.html",{en:"JLPT mock tests",bn:"জেএলপিটি মক টেস্ট"},jlptIndex],["motivation","motivation.html",T.motivation,motivationPage],["levels","n5-kana.html","Hiragana & Katakana",L=>kanaPage(L)],["levels","n5-phrases.html","N5 Phrases",L=>phrasesPage(L)],["home","index.html","",home],["exams","exams.html",T.exams,exams],["help","help.html",T.help,help],["reading","reading.html",T.reading,readingHub],["about","about.html",T.about,about],["japan","study-in-japan.html",T.japan,studyJapan]];
for (const lv of Object.keys(LS)){
  PAGESET.push(["levels",`${lv}-lessons.html`,`${UP(lv)} Lessons`,L=>lessonsIndex(L,lv)]);
  LS[lv].list.forEach((l,i)=>PAGESET.push(["levels",`${lv}-lesson-${i+LS[lv].start}.html`,`${UP(lv)} Lesson ${i+LS[lv].start} ${l.t.en}`,L=>lessonPage(L,lv,i)]));
}
for (const lv of LEVELS) EX[lv].forEach((_,i)=>PAGESET.push(["exams",`jlpt-${lv}-${i+1}.html`,`JLPT ${UP(lv)} 模擬試験 ${i+1}`,L=>jlptExam(L,lv,i+1)]));
for (const lv of LEVELS){
  PAGESET.push(["levels",`${lv}.html`,UP(lv),L=>hub(L,lv)]);
  PAGESET.push(["levels",`${lv}-vocab.html`,UP(lv)+" "+T.vocab.en,L=>lvVocab(L,lv)]);
  if(SPLITV.has(lv)&&D[lv].vocabGroups) D[lv].vocabGroups.forEach((g,i)=>PAGESET.push(["levels",`${lv}-vocab-${i+1}.html`,`${UP(lv)} ${g.topic.en}`,L=>lvVocabTopic(L,lv,i)]));
  PAGESET.push(["levels",`${lv}-kanji.html`,UP(lv)+" Kanji",L=>lvKanji(L,lv)]);
  PAGESET.push(["levels",`${lv}-grammar.html`,UP(lv)+" Grammar",L=>lvGrammar(L,lv)]);
  PAGESET.push(["levels",`${lv}-test.html`,UP(lv)+" Practice test",L=>lvTest(L,lv)]);
  PAGESET.push(["reading",`reading-${lv}.html`,{en:`${UP(lv)} Reading`,bn:`${UP(lv)} রিডিং`},L=>readingLevel(L,lv)]);
  PAGESET.push(["reading",`listening-${lv}.html`,{en:`${UP(lv)} Listening`,bn:`${UP(lv)} লিসেনিং`},L=>listeningLevel(L,lv)]);
  D[lv].reading.forEach((r,i)=>PAGESET.push(["reading",`reading-${lv}-${i+1}.html`,`${UP(lv)} ${r.t.en}`,L=>readingPage(L,lv,i)]));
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
fs.writeFileSync(path.join(OUT,"style.css"), themeCSS(fs.readFileSync(path.join(__dirname,"style.css"),"utf8")));
fs.writeFileSync(path.join(OUT,"app.js"), "window.NSQ="+JSON.stringify(MQ.quotes)+";\n"+fs.readFileSync(path.join(__dirname,"app.js"),"utf8"));
fs.mkdirSync(path.join(OUT,"images"),{recursive:true});fs.copyFileSync(path.join(__dirname,"site_assets/sakline.jpg"), path.join(OUT,"images/sakline.jpg"));
fs.copyFileSync(path.join(__dirname,"learn.js"), path.join(OUT,"learn.js"));
{ // v1.1 extras: study data for search/flashcards, sitemap, manifest, service worker
  const pages = [];
  for (const lv of Object.keys(LS)) LS[lv].list.forEach((l,i)=>pages.push([`${UP(lv)} · ${T.lessonW.en} ${i+LS[lv].start}: ${l.t.en}`,`${UP(lv)} · ${T.lessonW.bn} ${i+LS[lv].start}: ${l.t.bn}`,`${lv}-lesson-${i+LS[lv].start}.html`]));
  for (const lv of LEVELS){ pages.push([`${UP(lv)} · Reading: question types & passages`,`${UP(lv)} · পড়া: প্রশ্নের ধরন ও অনুশীলন`,`reading-${lv}.html`]); pages.push([`${UP(lv)} · Listening practice`,`${UP(lv)} · লিসেনিং অনুশীলন`,`listening-${lv}.html`]); }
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

if(process.env.FURI_COLLECT) fs.writeFileSync(path.join(__dirname,"data/.furi-need.json"), JSON.stringify([...FURI_NEED].map(x=>JSON.parse(x)),null,0));
