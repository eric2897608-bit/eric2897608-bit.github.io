// 1. 占卜結果資料集 (方便日後修改主題)
const fortuneData = [
    {
        name: "🌟 大吉・星辰指路",
        work: "創意爆發，提案將獲得上司一致好評。",
        study: "思緒清晰，難解的題目今日迎刃而解。",
        love: "與心儀對象有意外的共鳴，火花四射。",
        money: "偏財運極佳，隨手買張發票或許有驚喜。",
        quote: "宇宙正在背後推你一把，勇敢前行吧！"
    },
    {
        name: "🌙 中吉・月光溫潤",
        work: "按部就班即可完成任務，適合團隊協作。",
        study: "適合複習舊知識，基礎會打得更穩固。",
        love: "平穩的一天，適合一起吃頓簡單的晚餐。",
        money: "收支平衡，適合規劃下個月的理財目標。",
        quote: "平淡的幸福，也是一種深厚的運氣。"
    },
    {
        name: "🍀 小吉・微風輕拂",
        work: "會有小小的插曲，但最終能順利解決。",
        study: "學習效率一般，建議適度休息再出發。",
        love: "主動傳個簡訊關心，能增加彼此好感。",
        money: "可能會有一筆小支出，但花得很值得。",
        quote: "微笑是今日最好的開運符。"
    },
    {
        name: "🍵 平・歲月靜好",
        work: "例行公事較多，保持耐心就能平安度過。",
        study: "適合整理筆記，不宜挑戰過於困難的新領域。",
        love: "給彼此一點空間，距離產生美感。",
        money: "今日宜守不宜攻，看緊錢包為妙。",
        quote: "安靜沉澱，是為了下一次的跳躍。"
    },
    {
        name: "🔮 末吉・隱現之光",
        work: "事情看似停滯，其實轉機就在轉角處。",
        study: "不要急於求成，緩慢的進步也是進步。",
        love: "若有誤會，今日是開誠布公的好時機。",
        money: "別人的建議聽聽就好，要有自己的判斷。",
        quote: "光芒雖然微弱，但從未熄滅。"
    },
    {
        name: "🌊 凶・水銀逆行",
        work: "溝通容易產生誤解，發信前多確認兩遍。",
        study: "容易分心，建議關掉手機專注一小時。",
        love: "避免情緒化言論，冷靜是唯一的解藥。",
        money: "容易衝動消費，買東西前先默數十秒。",
        quote: "低潮只是暫時的，那是為了讓你蹲得更低、跳得更高。"
    },
    {
        name: "🔥 大吉・烈火乾坤",
        work: "有機會主導重要計畫，展現領導力。",
        study: "適合參加考試或競賽，競爭力點滿。",
        love: "感情進展神速，直球對決會有好結果。",
        money: "眼光精準，之前的投資開始見到回報。",
        quote: "你的熱情將會感染身邊的所有人！"
    },
    {
        name: "🍃 小吉・森林吐息",
        work: "適合處理文書或整理環境，心情會變好。",
        study: "多跟同學討論，會得到意想不到的啟發。",
        love: "老朋友可能會帶來新對象的消息。",
        money: "撿到小錢或獲得免費招待的小確幸。",
        quote: "放慢腳步，感受生活中的小美好。"
    },
    {
        name: "💎 中吉・寶石閃耀",
        work: "你的才華被看見了，適合爭取加薪或升遷。",
        study: "記憶力提升，背誦類科目事半功倍。",
        love: "充滿魅力的一天，路人回頭率上升。",
        money: "適合購買高品質的耐用品，能提升生活質感。",
        quote: "你是獨一無二的寶石，別吝嗇發光。"
    },
    {
        name: "☁️ 平・雲淡風輕",
        work: "瑣碎的事多，但都不難處理，耐心即可。",
        study: "精神稍顯疲憊，聽點輕音樂能幫助集中。",
        love: "適合靜靜陪伴，不需要過多的言語。",
        money: "適合清理不必要的自動扣款項目。",
        quote: "心靈的平靜，才是最大的財富。"
    }
];

// 2. DOM 元素選取
const ballTrigger = document.getElementById('ball-trigger');
const drawBtn = document.getElementById('draw-btn');
const resetBtn = document.getElementById('reset-btn');
const divinationArea = document.getElementById('divination-area');
const resultArea = document.getElementById('result-area');

const fortuneType = document.getElementById('fortune-type');
const workDesc = document.getElementById('work-desc');
const studyDesc = document.getElementById('study-desc');
const loveDesc = document.getElementById('love-desc');
const moneyDesc = document.getElementById('money-desc');
const closingQuote = document.getElementById('closing-quote');

// 3. 占卜邏輯
function performDivination() {
    // 簡單的動畫效果：讓球震動一下
    ballTrigger.style.animation = "none";
    void ballTrigger.offsetWidth; // 觸發重繪
    ballTrigger.style.animation = "shake 0.5s ease-in-out";

    // 延遲一點點顯示結果，營造「算命感」
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * fortuneData.length);
        const result = fortuneData[randomIndex];

        // 填充資料
        fortuneType.innerText = result.name;
        workDesc.innerText = result.work;
        studyDesc.innerText = result.study;
        loveDesc.innerText = result.love;
        moneyDesc.innerText = result.money;
        closingQuote.innerText = result.quote;

        // 切換顯示區塊
        divinationArea.classList.add('hidden');
        resultArea.classList.remove('hidden');
    }, 600);
}

// 4. 事件監聽
drawBtn.addEventListener('click', performDivination);
ballTrigger.addEventListener('click', performDivination);

resetBtn.addEventListener('click', () => {
    resultArea.classList.add('hidden');
    divinationArea.classList.remove('hidden');
});

// CSS 震動動畫邏輯 (透過 JS 動態加入 style 避免 CSS 檔案太亂)
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
    0% { transform: translate(1px, 1px) rotate(0deg); }
    10% { transform: translate(-1px, -2px) rotate(-1deg); }
    20% { transform: translate(-3px, 0px) rotate(1deg); }
    30% { transform: translate(3px, 2px) rotate(0deg); }
    40% { transform: translate(1px, -1px) rotate(1deg); }
    50% { transform: translate(-1px, 2px) rotate(-1deg); }
    60% { transform: translate(-3px, 1px) rotate(0deg); }
    70% { transform: translate(3px, 1px) rotate(-1deg); }
    80% { transform: translate(-1px, -1px) rotate(1deg); }
    90% { transform: translate(1px, 2px) rotate(0deg); }
    100% { transform: translate(1px, -2px) rotate(-1deg); }
}`;
document.head.appendChild(style);