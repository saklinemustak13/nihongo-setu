// Shared instructions for N4 mock tests (original questions, real N4 layout: 28 + 21 + 8 + 28 = 85)
const I={
moji1:"＿＿＿の ことばは ひらがなで どう 書きますか。",
moji2:"＿＿＿の ことばは どう 書きますか。",
moji3:"（　　）に 何を 入れますか。いちばん いい ものを 一つ えらんで ください。",
moji4:"＿＿＿の 文と だいたい 同じ いみの 文が あります。いちばん いい ものを えらんで ください。",
moji5:"つぎの ことばの 使い方で いちばん いい ものを 一つ えらんで ください。",
bunpo1:"（　　）に 何を 入れますか。いちばん いい ものを 一つ えらんで ください。",
bunpo2:"＿★＿に 入る ものは どれですか。",
bunpo3:"文章を 読んで、[1]から[4]に 何を 入れますか。",
dokkai4:"つぎの 文章を 読んで、質問に 答えて ください。",
dokkai5:"つぎの 文章を 読んで、質問に 答えて ください。",
dokkai6:"つぎの 案内を 見て、質問に 答えて ください。",
choukai1:"話を 読んで、正しい 答えを 一つ えらんで ください。（課題理解・スクリプト）",
choukai2:"話を 読んで、質問の 答えを 一つ えらんで ください。（ポイント理解）",
choukai3:"場面を 読んで、何と 言いますか。（発話表現）",
choukai4:"文を 読んで、いちばん いい 返事を えらんで ください。（即時応答）"};
const P=(sec,no,items,extra)=>Object.assign({sec,no,ins:I[sec+no],items},extra||{});
const R=(no,text,items)=>P("dokkai",no,items,{type:"read",text});
const C=(no,items)=>P("choukai",no,items,{type:"listen"});
module.exports={P,R,C};
