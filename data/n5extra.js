// Kana charts and essential phrases for beginners (original content).
const H={
 basic:[["あ","い","う","え","お"],["か","き","く","け","こ"],["さ","し","す","せ","そ"],["た","ち","つ","て","と"],["な","に","ぬ","ね","の"],["は","ひ","ふ","へ","ほ"],["ま","み","む","め","も"],["や","","ゆ","","よ"],["ら","り","る","れ","ろ"],["わ","","","","を"],["ん","","","",""]],
 voiced:[["が","ぎ","ぐ","げ","ご"],["ざ","じ","ず","ぜ","ぞ"],["だ","ぢ","づ","で","ど"],["ば","び","ぶ","べ","ぼ"],["ぱ","ぴ","ぷ","ぺ","ぽ"]],
 combo:[["きゃ","きゅ","きょ"],["しゃ","しゅ","しょ"],["ちゃ","ちゅ","ちょ"],["にゃ","にゅ","にょ"],["ひゃ","ひゅ","ひょ"],["みゃ","みゅ","みょ"],["りゃ","りゅ","りょ"],["ぎゃ","ぎゅ","ぎょ"],["じゃ","じゅ","じょ"],["びゃ","びゅ","びょ"],["ぴゃ","ぴゅ","ぴょ"]]
};
// romaji only as a pronunciation key on the chart (hidden elsewhere on the site)
const R={あ:"a",い:"i",う:"u",え:"e",お:"o",か:"ka",き:"ki",く:"ku",け:"ke",こ:"ko",さ:"sa",し:"shi",す:"su",せ:"se",そ:"so",た:"ta",ち:"chi",つ:"tsu",て:"te",と:"to",な:"na",に:"ni",ぬ:"nu",ね:"ne",の:"no",は:"ha",ひ:"hi",ふ:"fu",へ:"he",ほ:"ho",ま:"ma",み:"mi",む:"mu",め:"me",も:"mo",や:"ya",ゆ:"yu",よ:"yo",ら:"ra",り:"ri",る:"ru",れ:"re",ろ:"ro",わ:"wa",を:"o (wo)",ん:"n",
が:"ga",ぎ:"gi",ぐ:"gu",げ:"ge",ご:"go",ざ:"za",じ:"ji",ず:"zu",ぜ:"ze",ぞ:"zo",だ:"da",ぢ:"ji",づ:"zu",で:"de",ど:"do",ば:"ba",び:"bi",ぶ:"bu",べ:"be",ぼ:"bo",ぱ:"pa",ぴ:"pi",ぷ:"pu",ぺ:"pe",ぽ:"po"};
const toKata=s=>[...s].map(c=>{const n=c.charCodeAt(0);return n>=0x3041&&n<=0x3096?String.fromCharCode(n+0x60):c}).join("");
const romaji=s=>{ if(R[s]) return R[s]; const a=s[0],b=s[1]; const base=R[a]; const y={ゃ:"a",ゅ:"u",ょ:"o"}[b];
  if(["shi","chi","ji"].includes(base)) return base.slice(0,-1)+y; return base.slice(0,-1)+"y"+y; };
const P=(jp,kana,en,bn)=>({jp,kana,en,bn});
const phrases=[
 {t:{en:"Greetings",bn:"শুভেচ্ছা"},items:[
  P("おはようございます","おはようございます","Good morning","সুপ্রভাত"),P("こんにちは","こんにちは","Hello / Good afternoon","শুভ দুপুর / হ্যালো"),P("こんばんは","こんばんは","Good evening","শুভ সন্ধ্যা"),P("おやすみなさい","おやすみなさい","Good night","শুভ রাত্রি"),
  P("はじめまして","はじめまして","Nice to meet you (first time)","প্রথম পরিচয়ে বলা হয়"),P("よろしくお願いします","よろしく おねがいします","Please treat me well (after introducing yourself)","পরিচয়ের পরে বলা হয়, ‘আপনার সাথে কাজ করতে ভালো লাগবে’"),
  P("ありがとうございます","ありがとうございます","Thank you","ধন্যবাদ"),P("すみません","すみません","Excuse me / Sorry","মাফ করবেন / শুনছেন"),P("ごめんなさい","ごめんなさい","I'm sorry","দুঃখিত"),P("さようなら","さようなら","Goodbye","বিদায়")]},
 {t:{en:"At school / in class",bn:"স্কুলে / ক্লাসে"},items:[
  P("分かりました","わかりました","I understand / Understood","বুঝেছি"),P("分かりません","わかりません","I don't understand","বুঝিনি"),P("もう一度お願いします","もう いちど おねがいします","Once more, please","আরেকবার বলুন"),P("ゆっくりお願いします","ゆっくり おねがいします","Slowly, please","আস্তে বলুন"),
  P("質問があります","しつもんが あります","I have a question","একটা প্রশ্ন আছে"),P("～は日本語で何ですか","～は にほんごで なんですか","What is ~ in Japanese?","~-কে জাপানিতে কী বলে?"),P("遅れてすみません","おくれて すみません","Sorry I'm late","দেরি হওয়ার জন্য দুঃখিত"),P("お先に失礼します","おさきに しつれいします","Excuse me for leaving first","আগে চলে যাচ্ছি, মাফ করবেন")]},
 {t:{en:"Daily life & help",bn:"দৈনন্দিন জীবন ও সাহায্য"},items:[
  P("いただきます","いただきます","(said before eating)","খাওয়ার আগে বলা হয়"),P("ごちそうさまでした","ごちそうさまでした","(said after eating)","খাওয়ার পরে বলা হয়"),P("いくらですか","いくらですか","How much is it?","দাম কত?"),P("これをください","これを ください","This one, please","এটা দিন"),
  P("トイレはどこですか","といれは どこですか","Where is the toilet?","টয়লেট কোথায়?"),P("駅はどこですか","えきは どこですか","Where is the station?","স্টেশন কোথায়?"),P("助けてください","たすけて ください","Help me, please!","সাহায্য করুন!"),P("救急車を呼んでください","きゅうきゅうしゃを よんで ください","Please call an ambulance","অ্যাম্বুলেন্স ডাকুন"),
  P("大丈夫です","だいじょうぶです","I'm OK / It's fine","ঠিক আছি / সমস্যা নেই"),P("お願いします","おねがいします","Please (request)","অনুগ্রহ করে")]},
 {t:{en:"At work / part-time job",bn:"কাজে / পার্ট-টাইম চাকরিতে"},items:[
  P("おはようございます","おはようございます","Used as a greeting at the start of a shift, any time of day","কাজে ঢোকার সময় দিনের যেকোনো সময় বলা হয়"),P("いらっしゃいませ","いらっしゃいませ","Welcome (to customers)","স্বাগতম (গ্রাহককে)"),P("少々お待ちください","しょうしょう おまち ください","Please wait a moment","একটু অপেক্ষা করুন"),P("かしこまりました","かしこまりました","Certainly (polite 'understood')","অবশ্যই / বুঝেছি (খুব ভদ্র)"),
  P("お疲れさまです","おつかれさまです","Thanks for your hard work (to coworkers)","সহকর্মীদের ধন্যবাদ জানাতে"),P("失礼します","しつれいします","Excuse me (entering/leaving a room)","ঢোকা/বের হওয়ার সময় ‘মাফ করবেন’")]},
 {t:{en:"Shopping & convenience store",bn:"কেনাকাটা ও কনবিনি"},items:[
  P("袋はいりません","ふくろは いりません","I don't need a bag","ব্যাগ লাগবে না"),P("温めてください","あたためて ください","Please heat it up","গরম করে দিন"),P("カードで払えますか","カードで はらえますか","Can I pay by card?","কার্ডে টাকা দেওয়া যাবে?"),P("試着してもいいですか","しちゃくしても いいですか","May I try it on?","পরে দেখতে পারি?"),
  P("もう少し安いのはありますか","もう すこし やすいのは ありますか","Do you have a slightly cheaper one?","আরেকটু সস্তা কিছু আছে?"),P("別々にお願いします","べつべつに おねがいします","Separately, please (paying)","আলাদা আলাদা বিল করুন"),P("領収書をください","りょうしゅうしょを ください","A receipt, please (with the shop's stamp)","রশিদ দিন")]},
 {t:{en:"Station & getting around",bn:"স্টেশন ও পথ চলা"},items:[
  P("～までいくらですか","～まで いくらですか","How much is it to ~?","~ পর্যন্ত ভাড়া কত?"),P("この電車は～に止まりますか","この でんしゃは ～に とまりますか","Does this train stop at ~?","এই ট্রেন কি ~-এ থামে?"),P("～へ行きたいんですが","～へ いきたいんですが","I'd like to go to ~ (asking the way)","আমি ~-এ যেতে চাই (পথ জানতে)"),
  P("乗り換えはどこですか","のりかえは どこですか","Where do I change trains?","কোথায় ট্রেন বদলাতে হবে?"),P("道に迷いました","みちに まよいました","I'm lost","পথ হারিয়ে ফেলেছি"),P("ここに書いてください","ここに かいて ください","Please write it here","এখানে লিখে দিন")]},
 {t:{en:"City office, bank & home",bn:"সিটি অফিস, ব্যাংক ও বাসা"},items:[
  P("転入届を出したいんですが","てんにゅうとどけを だしたいんですが","I'd like to register my new address","নতুন ঠিকানা নিবন্ধন করতে চাই"),P("在留カードです","ざいりゅうカードです","Here is my residence card","এই যে আমার রেসিডেন্স কার্ড"),P("口座を作りたいんですが","こうざを つくりたいんですが","I'd like to open a bank account","একটা ব্যাংক অ্যাকাউন্ট খুলতে চাই"),
  P("書き方を教えてください","かきかたを おしえて ください","Please tell me how to fill this in","কীভাবে পূরণ করব বলে দিন"),P("はんこを持っていません","はんこを もって いません","I don't have a name stamp (hanko)","আমার হাঙ্কো (নামের সিল) নেই"),P("ごみの日はいつですか","ごみの ひは いつですか","Which day is garbage day?","কোন দিন ময়লা ফেলার দিন?")]},
 {t:{en:"Hospital & emergency",bn:"হাসপাতাল ও জরুরি অবস্থা"},items:[
  P("気分が悪いです","きぶんが わるいです","I feel sick","শরীর খারাপ লাগছে"),P("熱があります","ねつが あります","I have a fever","জ্বর আছে"),P("ここが痛いです","ここが いたいです","It hurts here","এখানে ব্যথা"),P("保険証を持っています","ほけんしょうを もって います","I have my health insurance card","আমার স্বাস্থ্য বীমা কার্ড আছে"),
  P("薬のアレルギーがあります","くすりの アレルギーが あります","I'm allergic to some medicine","কিছু ওষুধে আমার অ্যালার্জি আছে"),P("火事です","かじです","Fire!","আগুন লেগেছে!"),P("警察を呼んでください","けいさつを よんで ください","Please call the police","পুলিশ ডাকুন"),P("英語が話せる人はいますか","えいごが はなせる ひとは いますか","Is there anyone who speaks English?","ইংরেজি বলতে পারে এমন কেউ আছেন?")]}
];
const tips=[
 {en:"Learn hiragana first (1–2 weeks), then katakana. Don't rely on romaji.",bn:"প্রথমে hiragana শিখুন (১–২ সপ্তাহ), তারপর katakana। Romaji-র উপর ভরসা করবেন না।"},
 {en:"Study a little every day: 10 new words, 2–3 kanji and one grammar point is enough.",bn:"প্রতিদিন অল্প অল্প পড়ুন: ১০টা নতুন শব্দ, ২–৩টা কানজি আর একটা গ্রামার যথেষ্ট।"},
 {en:"Say every example sentence out loud. Speaking helps you remember.",bn:"প্রতিটা উদাহরণ জোরে জোরে বলুন। বললে মনে থাকে বেশি।"},
 {en:"Review yesterday's words before learning new ones.",bn:"নতুন শব্দ শেখার আগে গতকালের শব্দগুলো একবার দেখে নিন।"},
 {en:"Listen to easy Japanese every day: anime with Japanese subtitles, NHK News Web Easy, or YouTube.",bn:"প্রতিদিন সহজ জাপানি শুনুন: জাপানি সাবটাইটেলসহ anime, NHK News Web Easy বা YouTube।"},
 {en:"Take a practice test at the end of each level and study the questions you got wrong.",bn:"প্রতিটা লেভেল শেষে অনুশীলন পরীক্ষা দিন, আর ভুল হওয়া প্রশ্নগুলো আবার পড়ুন।"}];
module.exports={H,toKata,romaji,phrases,tips};
