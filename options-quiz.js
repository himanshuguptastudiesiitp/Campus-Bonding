/*
 * Campus Bonding — Options Strategy Workbook Quiz v2
 * 50 questions | 10 topic sets | 5 questions per set
 * Source: Trading Strategy using Options.xlsx (uploaded workbook)
 * Progress is stored only in the current browser's localStorage.
 */
(() => {
  'use strict';

  const STORAGE_PREFIX = 'campusBondingOptionsWorkbookQuiz.v2:';
  const WORKBOOK_URL = './Trading%20Strategy%20using%20Options.xlsx';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const TOPICS = [
    { id: 'call-buy', title: 'Naked Call Buy', tab: 'Naked Call Buy' },
    { id: 'call-sell', title: 'Naked Call Sell', tab: 'Naked Call Sell' },
    { id: 'put-buy', title: 'Naked Put Buy', tab: 'Naked Put Buy' },
    { id: 'put-sell', title: 'Naked Put Sell', tab: 'Naked Put Sell' },
    { id: 'covered-call', title: 'Covered Call', tab: 'Covered Call' },
    { id: 'protective-put-audit', title: 'Protective Put — Workbook Check', tab: 'Protective Put' },
    { id: 'strips', title: 'Strips', tab: 'Strips' },
    { id: 'straddle', title: 'Straddle', tab: 'Straddle' },
    { id: 'straps', title: 'Straps', tab: 'Straps' },
    { id: 'strangle', title: 'Strangle', tab: 'Strangle' }
  ];

  // Every numeric value below is taken from the uploaded workbook's Tata Motors examples,
  // or is a direct calculation from those exact inputs.
  const BANK = [
    // SET 1 — Naked Call Buy
    { id: 'NCB-01', topic: 'call-buy', question: 'Naked Call Buy sheet: Strike ₹265, premium ₹5. Expiry पर Spot ₹260 हो, तो Call Buyer का net payoff क्या होगा?', options: ['₹5 profit', '₹5 loss', '₹0', '₹10 loss'], answer: 1, hint: 'पहले Max(Spot − Strike, 0) निकालो; फिर ₹5 premium घटाओ।', explanation: 'Intrinsic value = max(260 − 265, 0) = ₹0. Net payoff = ₹0 − ₹5 = −₹5.' },
    { id: 'NCB-02', topic: 'call-buy', question: 'उसी Naked Call Buy में expiry Spot ₹270 है। Buyer का net payoff कितना है?', options: ['₹5 profit', '₹5 loss', '₹0', '₹10 profit'], answer: 2, hint: '₹270 − ₹265 = ₹5 intrinsic value; अब शुरुआत में दिया premium घटाओ।', explanation: 'Call intrinsic value = ₹270 − ₹265 = ₹5. Net payoff = ₹5 − ₹5 = ₹0. यह break-even point है.' },
    { id: 'NCB-03', topic: 'call-buy', question: 'Naked Call Buy में expiry Spot ₹285 हो, तो workbook के formula के अनुसार net payoff कितना होगा?', options: ['₹5', '₹10', '₹15', '₹20'], answer: 2, hint: 'Intrinsic value ₹285 − ₹265 है। उसमें से ₹5 premium घटाना है।', explanation: 'Intrinsic value = ₹20. Buyer net payoff = ₹20 − ₹5 = ₹15.' },
    { id: 'NCB-04', topic: 'call-buy', question: 'Tata Motors के इस Call Buyer को expiry Spot ₹250 मिलने पर option payoff (premium के बाद) क्या दिखता है?', options: ['₹15 profit', '₹5 profit', '₹5 loss', '₹0'], answer: 2, hint: '₹250, ₹265 strike से नीचे है; Call intrinsic value कितनी होगी?', explanation: 'Spot strike से नीचे है, इसलिए Call intrinsic value ₹0 है. Buyer ने ₹5 premium दिया था, इसलिए net payoff −₹5 है.' },
    { id: 'NCB-05', topic: 'call-buy', question: 'Naked Call Buy sheet के inputs (Strike ₹265, Call premium ₹5) से expiry break-even Spot कितना निकलेगा?', options: ['₹260', '₹265', '₹270', '₹275'], answer: 2, hint: 'Call Buyer का break-even = Strike + premium.', explanation: 'Break-even = ₹265 + ₹5 = ₹270. इसी Spot पर intrinsic value ₹5 premium को पूरा offset करती है.' },

    // SET 2 — Naked Call Sell
    { id: 'NCS-01', topic: 'call-sell', question: 'Naked Call Sell sheet: Strike ₹265 और received premium ₹5. Expiry Spot ₹260 होने पर Seller का net payoff?', options: ['₹5 profit', '₹5 loss', '₹0', '₹10 loss'], answer: 0, hint: 'Call intrinsic value zero होगी; Seller premium receive करता है।', explanation: 'Intrinsic value = max(260 − 265, 0) = ₹0. Seller payoff = ₹5 − ₹0 = +₹5.' },
    { id: 'NCS-02', topic: 'call-sell', question: 'Expiry Spot ₹275 होने पर Naked Call Seller का payoff कितना है?', options: ['₹10 profit', '₹5 profit', '₹5 loss', '₹10 loss'], answer: 2, hint: 'Call intrinsic value ₹10 है; received premium ₹5 है।', explanation: 'Seller payoff = premium received − Call intrinsic value = ₹5 − ₹10 = −₹5.' },
    { id: 'NCS-03', topic: 'call-sell', question: 'Naked Call Sell table में expiry Spot ₹290 पर Seller का payoff क्या दिया है?', options: ['₹20 profit', '₹20 loss', '₹25 loss', '₹5 profit'], answer: 1, hint: '₹290 − ₹265 intrinsic value है; उसमें ₹5 premium offset होगा।', explanation: 'Call intrinsic value = ₹25. Seller payoff = ₹5 − ₹25 = −₹20.' },
    { id: 'NCS-04', topic: 'call-sell', question: 'Expiry Spot ठीक Strike ₹265 के बराबर हो, तो Naked Call Seller का net payoff क्या होगा?', options: ['₹5 profit', '₹5 loss', '₹0', '₹10 profit'], answer: 0, hint: 'At-the-money expiry पर Call intrinsic value zero है।', explanation: 'Intrinsic value = max(265 − 265, 0) = ₹0. Seller पूरा ₹5 premium रखता है.' },
    { id: 'NCS-05', topic: 'call-sell', question: 'Naked Call Sell में Spot ₹270 और Strike ₹265 है। Seller का P&L zero क्यों है?', options: ['Premium और intrinsic value दोनों ₹5 हैं', 'Premium ₹0 है', 'Intrinsic value ₹0 है', 'Spot strike से नीचे है'], answer: 0, hint: '₹270 − ₹265 निकालकर ₹5 premium से compare करो।', explanation: 'Call intrinsic value = ₹5 और received premium = ₹5. इसलिए Seller payoff = ₹5 − ₹5 = ₹0.' },

    // SET 3 — Naked Put Buy
    { id: 'NPB-01', topic: 'put-buy', question: 'Naked Put Buy sheet: Strike ₹265, premium ₹5 और expiry Spot ₹240. Buyer का net payoff कितना है?', options: ['₹20 profit', '₹25 profit', '₹20 loss', '₹5 loss'], answer: 0, hint: 'Put intrinsic = Strike − Spot; फिर ₹5 premium घटाओ।', explanation: 'Put intrinsic = ₹265 − ₹240 = ₹25. Buyer net payoff = ₹25 − ₹5 = +₹20.' },
    { id: 'NPB-02', topic: 'put-buy', question: 'उसी Naked Put Buy में expiry Spot ₹260 हो, तो Buyer का payoff?', options: ['₹5 profit', '₹0', '₹5 loss', '₹10 loss'], answer: 1, hint: 'Intrinsic value ₹265 − ₹260 है; premium भी ₹5 है।', explanation: 'Put intrinsic = ₹5. Net payoff = ₹5 − ₹5 = ₹0.' },
    { id: 'NPB-03', topic: 'put-buy', question: 'Expiry Spot ₹265 यानी Strike के बराबर होने पर Put Buyer का net payoff क्या होगा?', options: ['₹5 profit', '₹0', '₹5 loss', '₹10 loss'], answer: 2, hint: 'Strike और Spot बराबर हैं, इसलिए Put intrinsic value zero है।', explanation: 'Put intrinsic = max(265 − 265, 0) = ₹0. Premium ₹5 था, इसलिए net payoff −₹5.' },
    { id: 'NPB-04', topic: 'put-buy', question: 'Naked Put Buy table में expiry Spot ₹250 पर Buyer का net payoff क्या है?', options: ['₹15 profit', '₹10 profit', '₹5 profit', '₹10 loss'], answer: 1, hint: '₹265 − ₹250 = ₹15 intrinsic value; premium ₹5 घटाओ।', explanation: 'Put intrinsic = ₹15. Net payoff = ₹15 − ₹5 = +₹10.' },
    { id: 'NPB-05', topic: 'put-buy', question: 'Strike ₹265 और Put premium ₹5 से Put Buyer का break-even Spot क्या निकलता है?', options: ['₹270', '₹265', '₹260', '₹255'], answer: 2, hint: 'Put Buyer का break-even = Strike − premium.', explanation: 'Break-even = ₹265 − ₹5 = ₹260.' },

    // SET 4 — Naked Put Sell
    { id: 'NPS-01', topic: 'put-sell', question: 'Naked Put Sell sheet: Strike ₹265, premium received ₹5. Expiry Spot ₹240 पर Seller का net payoff?', options: ['₹20 loss', '₹20 profit', '₹25 loss', '₹5 profit'], answer: 0, hint: 'Put intrinsic ₹25 है; received premium ₹5 उससे घटेगा।', explanation: 'Put intrinsic = ₹265 − ₹240 = ₹25. Seller payoff = ₹5 − ₹25 = −₹20.' },
    { id: 'NPS-02', topic: 'put-sell', question: 'Expiry Spot ₹250 पर Naked Put Seller का payoff क्या होगा?', options: ['₹10 profit', '₹10 loss', '₹5 loss', '₹0'], answer: 1, hint: 'Put intrinsic ₹15 है। Seller ने ₹5 premium लिया है।', explanation: 'Seller payoff = ₹5 − (₹265 − ₹250) = ₹5 − ₹15 = −₹10.' },
    { id: 'NPS-03', topic: 'put-sell', question: 'Naked Put Sell table में expiry Spot ₹260 पर Seller का net payoff कितना है?', options: ['₹5 profit', '₹5 loss', '₹0', '₹10 loss'], answer: 2, hint: 'Put intrinsic ₹5 है और received premium भी ₹5 है।', explanation: 'Put intrinsic = ₹265 − ₹260 = ₹5. Seller payoff = ₹5 − ₹5 = ₹0.' },
    { id: 'NPS-04', topic: 'put-sell', question: 'Expiry Spot ₹265 हो, यानी Put Strike के बराबर हो, तो Seller का payoff?', options: ['₹5 profit', '₹5 loss', '₹0', '₹10 profit'], answer: 0, hint: 'Strike पर Put intrinsic value zero है।', explanation: 'Put intrinsic = ₹0. Seller पूरा ₹5 received premium रखता है, इसलिए payoff +₹5.' },
    { id: 'NPS-05', topic: 'put-sell', question: 'Naked Put Sell table में Spot ₹290 पर Seller का payoff कितना है?', options: ['₹25 profit', '₹5 profit', '₹5 loss', '₹0'], answer: 1, hint: 'Spot strike से ऊपर है; Put intrinsic value zero रहेगी।', explanation: '₹290 > ₹265, इसलिए Put intrinsic value ₹0. Seller का payoff +₹5 premium है.' },

    // SET 5 — Covered Call
    { id: 'CC-01', topic: 'covered-call', question: 'Covered Call sheet में stock ₹262 पर खरीदा गया है। Expiry Spot ₹240 पर stock position का payoff कितना है?', options: ['₹22 profit', '₹22 loss', '₹17 loss', '₹5 profit'], answer: 1, hint: 'Stock payoff = Spot at Expiry − Spot at Start.', explanation: 'Stock payoff = ₹240 − ₹262 = −₹22.' },
    { id: 'CC-02', topic: 'covered-call', question: 'Covered Call में Strike ₹265, Call premium ₹5 और expiry Spot ₹280 है। Short Call leg का payoff?', options: ['₹10 profit', '₹10 loss', '₹15 loss', '₹5 profit'], answer: 1, hint: 'Short Call payoff = premium received − max(Spot − Strike, 0).', explanation: 'Call intrinsic = ₹280 − ₹265 = ₹15. Short Call payoff = ₹5 − ₹15 = −₹10.' },
    { id: 'CC-03', topic: 'covered-call', question: 'Covered Call table में expiry Spot ₹250 पर stock payoff −₹12 और Call Seller payoff +₹5 है। Net payoff?', options: ['₹17 profit', '₹7 loss', '₹7 profit', '₹12 loss'], answer: 1, hint: 'दोनों legs के payoff जोड़ो: −12 + 5.', explanation: 'Net payoff = stock payoff (−₹12) + Call Seller payoff (+₹5) = −₹7.' },
    { id: 'CC-04', topic: 'covered-call', question: 'Covered Call sheet में expiry Spot ₹265 पर stock payoff +₹3 और Call Seller payoff +₹5 है। Combined net payoff?', options: ['₹2', '₹5', '₹8', '₹10'], answer: 2, hint: 'Stock leg और short Call leg के payoffs add करो।', explanation: 'Net payoff = +₹3 + +₹5 = +₹8.' },
    { id: 'CC-05', topic: 'covered-call', question: 'Covered Call table में expiry Spot ₹280 और ₹290 दोनों पर net payoff ₹8 दिखता है। इसका सही निष्कर्ष क्या है?', options: ['Net payoff हर ₹10 rise पर ₹10 बढ़ता है', 'इस table में upside payoff ₹8 पर capped दिखता है', 'Stock position का payoff zero हो जाता है', 'Short Call payoff हमेशा positive रहता है'], answer: 1, hint: '₹270 से ऊपर के table rows में Net Payoff column compare करो।', explanation: 'Workbook में Spot ₹270 से ₹290 तक Net Payoff ₹8 ही रहता है. Short Call के बढ़ते loss से stock के अतिरिक्त gains offset होते हैं.' },

    // SET 6 — Protective Put workbook audit
    { id: 'PPA-01', topic: 'protective-put-audit', question: 'Workbook के “Protective Put” tab में futures row किस input को दिखाती है?', options: ['Long Buy at Futures ₹263', 'Short Sell at Futures ₹263', 'Long Stock at ₹265', 'Short Call at ₹263'], answer: 1, hint: 'Tab के input section में “Short Sell at Futures” label पढ़ो।', explanation: 'Sheet में input स्पष्ट रूप से “Short Sell at Futures” = ₹263 लिखा है.' },
    { id: 'PPA-02', topic: 'protective-put-audit', question: 'इसी “Protective Put” tab के payoff headings में Put की कौन-सी side लिखी है?', options: ['Payoff of Put Buyer', 'Payoff of Put Seller', 'Payoff of Call Buyer', 'Payoff of Stock Buyer'], answer: 1, hint: 'Table के payoff column heading को ज्यों का त्यों पढ़ो।', explanation: 'Sheet में heading “Payoff Of Put Seller” दी गई है.' },
    { id: 'PPA-03', topic: 'protective-put-audit', question: 'Protective Put tab में expiry Spot ₹240 पर Put Seller payoff कितना दिया है?', options: ['₹20 profit', '₹20 loss', '₹23 profit', '₹3 profit'], answer: 1, hint: 'Put intrinsic ₹265 − ₹240 है; seller payoff premium ₹5 minus intrinsic है।', explanation: 'Put intrinsic = ₹25. Put Seller payoff = ₹5 − ₹25 = −₹20, जैसा table में है.' },
    { id: 'PPA-04', topic: 'protective-put-audit', question: 'उसी row में short futures position का payoff expiry Spot ₹240 पर कितना है?', options: ['₹23 profit', '₹23 loss', '₹3 profit', '₹20 loss'], answer: 0, hint: 'Short futures payoff = opening sell price ₹263 − closing/expiry Spot ₹240.', explanation: 'Futures payoff = ₹263 − ₹240 = +₹23.' },
    { id: 'PPA-05', topic: 'protective-put-audit', question: 'Protective Put tab में Spot ₹240 पर Put Seller और futures payoffs का Net Payoff कितना दिखता है?', options: ['₹3 profit', '₹3 loss', '₹20 loss', '₹23 profit'], answer: 0, hint: '−₹20 और +₹23 को जोड़ो।', explanation: 'Net payoff = −₹20 + ₹23 = +₹3. ध्यान दें: tab का नाम “Protective Put” है, लेकिन inputs “Short Sell at Futures” और “Put Seller” दिखाते हैं. Classic protective put की संरचना से यह मेल नहीं खाती; इसे Sir से verify कराना चाहिए.' },

    // SET 7 — Strips
    { id: 'STRP-01', topic: 'strips', question: 'Workbook के Strips tab में ATM options की exact quantity क्या है?', options: ['1 Call BUY + 2 Put BUY', '2 Call BUY + 1 Put BUY', '1 Call SELL + 2 Put SELL', '1 Call BUY + 1 Put BUY'], answer: 0, hint: 'Inputs में “Buy Call at ATM” और “Buy 2 Put at ATM” लिखा है।', explanation: 'Strips sheet में एक ATM Call BUY और दो ATM Put BUY किए गए हैं.' },
    { id: 'STRP-02', topic: 'strips', question: 'Strips tab में Call premium ₹10 है। Expiry Spot ₹220 पर Call Buyer leg का P&L कितना है?', options: ['₹10 profit', '₹10 loss', '₹45 profit', '₹0'], answer: 1, hint: 'Spot ₹220, Strike ₹265 से नीचे है; Call intrinsic zero है।', explanation: 'Call intrinsic = ₹0. Call Buyer P&L = ₹0 − ₹10 = −₹10.' },
    { id: 'STRP-03', topic: 'strips', question: 'Strips में Strike ₹265, Put premium ₹5 और expiry Spot ₹220 है। दो खरीदे गए Puts का combined P&L?', options: ['₹40', '₹45', '₹80', '₹90'], answer: 2, hint: 'एक Put का intrinsic ₹45 है; एक Put का net P&L ₹40. दो contracts हैं।', explanation: 'एक Put P&L = (₹265 − ₹220) − ₹5 = ₹40. दो Puts का P&L = 2 × ₹40 = +₹80.' },
    { id: 'STRP-04', topic: 'strips', question: 'Strips table में expiry Spot ₹220 पर Call leg −₹10 और दोनों Put legs +₹80 हैं। Total net payoff?', options: ['₹70', '₹80', '₹90', '₹10 loss'], answer: 0, hint: 'दोनों legs के payoffs जोड़ो।', explanation: 'Net payoff = −₹10 + ₹80 = +₹70.' },
    { id: 'STRP-05', topic: 'strips', question: 'Strips में expiry Spot ठीक Strike ₹265 हो, तो सभी options expire worthless होने पर net payoff क्या होगा?', options: ['₹20 profit', '₹10 loss', '₹20 loss', '₹0'], answer: 2, hint: 'Call ₹10 और दो Puts ₹5 + ₹5 का total premium debit निकालो।', explanation: 'Total premium paid = ₹10 + 2 × ₹5 = ₹20. Strike पर intrinsic value zero है, इसलिए net payoff −₹20.' },

    // SET 8 — Straddle
    { id: 'STD-01', topic: 'straddle', question: 'Workbook के Straddle tab में कौन-सी positions खरीदी गई हैं?', options: ['ATM Call और ATM Put, दोनों BUY', 'OTM Call और OTM Put, दोनों SELL', 'दो Calls BUY और एक Put BUY', 'एक Call SELL और एक Put BUY'], answer: 0, hint: 'दोनों input rows में “Buy … at ATM” लिखा है।', explanation: 'Straddle sheet में ATM Call BUY और ATM Put BUY हैं; दोनों का strike ₹265 है.' },
    { id: 'STD-02', topic: 'straddle', question: 'Straddle tab में Call premium ₹10 और Put premium ₹5 है। Total initial debit कितना है?', options: ['₹5', '₹10', '₹15', '₹20'], answer: 2, hint: 'दोनों long options के premiums जोड़ो।', explanation: 'Total debit = ₹10 + ₹5 = ₹15.' },
    { id: 'STD-03', topic: 'straddle', question: 'Expiry Spot ठीक Strike ₹265 पर हो, तो Straddle का net payoff क्या है?', options: ['₹15 profit', '₹15 loss', '₹5 loss', '₹0'], answer: 1, hint: 'दोनों options की intrinsic value zero है; paid premiums बचेंगे नहीं।', explanation: 'दोनों options का intrinsic payoff ₹0 है. Net payoff = −₹10 − ₹5 = −₹15.' },
    { id: 'STD-04', topic: 'straddle', question: 'Straddle table में expiry Spot ₹250 पर Call Buyer payoff −₹10 और Put Buyer payoff +₹10 है। Net payoff?', options: ['₹20 profit', '₹10 profit', '₹0', '₹15 loss'], answer: 2, hint: '−₹10 + ₹10 कितना होगा?', explanation: 'Net payoff = −₹10 + ₹10 = ₹0. Spot ₹250 lower break-even के बराबर है.' },
    { id: 'STD-05', topic: 'straddle', question: 'उसी Straddle में expiry Spot ₹280 पर Call leg +₹5 और Put leg −₹5 है। Net payoff?', options: ['₹10 profit', '₹5 profit', '₹0', '₹10 loss'], answer: 2, hint: 'दोनों legs को जोड़ो; एक positive और एक equal negative है।', explanation: 'Net payoff = +₹5 − ₹5 = ₹0. Spot ₹280 upper break-even है.' },

    // SET 9 — Straps
    { id: 'STP-01', topic: 'straps', question: 'Workbook के Straps tab में exact strategy structure क्या है?', options: ['2 ATM Calls BUY + 1 ATM Put BUY', '1 ATM Call BUY + 2 ATM Puts BUY', '2 ATM Calls SELL + 1 Put SELL', '1 OTM Call BUY + 1 OTM Put BUY'], answer: 0, hint: 'Inputs में “Buy 2 Call at ATM” और “Buy Put at ATM” है।', explanation: 'Straps tab में दो ATM Calls BUY और एक ATM Put BUY है.' },
    { id: 'STP-02', topic: 'straps', question: 'Straps में Call premium ₹10 per Call और Put premium ₹5 है। Total premium debit कितना है?', options: ['₹15', '₹20', '₹25', '₹30'], answer: 2, hint: 'दो Calls के premiums और एक Put का premium जोड़ो।', explanation: 'Total debit = 2 × ₹10 + ₹5 = ₹25.' },
    { id: 'STP-03', topic: 'straps', question: 'Straps table में expiry Spot ₹265 यानी Strike पर net payoff कितना है?', options: ['₹25 profit', '₹25 loss', '₹15 loss', '₹0'], answer: 1, hint: 'तीनों bought options की intrinsic value zero है; total paid premium याद करो।', explanation: 'सभी options की intrinsic value zero है. Net payoff = −(₹10 + ₹10 + ₹5) = −₹25.' },
    { id: 'STP-04', topic: 'straps', question: 'Straps में expiry Spot ₹240 पर Call leg का combined P&L −₹20 और Put leg का P&L +₹20 है। Net payoff?', options: ['₹40 profit', '₹20 profit', '₹0', '₹20 loss'], answer: 2, hint: 'दोनों legs के payoffs जोड़ो।', explanation: 'Net payoff = −₹20 + ₹20 = ₹0.' },
    { id: 'STP-05', topic: 'straps', question: 'Straps table में expiry Spot ₹310 पर Call Buyer leg +₹70 और Put Buyer leg −₹5 है। Net payoff?', options: ['₹65 profit', '₹75 profit', '₹65 loss', '₹70 profit'], answer: 0, hint: '₹70 में से Put leg का ₹5 loss घटाओ।', explanation: 'Net payoff = +₹70 − ₹5 = +₹65.' },

    // SET 10 — Strangle
    { id: 'STG-01', topic: 'strangle', question: 'Workbook के Strangle tab में Call और Put के strikes/premiums कौन-से हैं?', options: ['Call K ₹275 premium ₹5; Put K ₹255 premium ₹2', 'Call K ₹265 premium ₹10; Put K ₹265 premium ₹5', 'Call K ₹255 premium ₹2; Put K ₹275 premium ₹5', 'Call K ₹275 premium ₹2; Put K ₹255 premium ₹5'], answer: 0, hint: 'Strangle input rows में Call OTM और Put OTM के अलग strikes देखो।', explanation: 'Sheet में OTM Call strike ₹275 premium ₹5 और OTM Put strike ₹255 premium ₹2 है.' },
    { id: 'STG-02', topic: 'strangle', question: 'Strangle में ₹5 Call premium और ₹2 Put premium दोनों pay किए गए। Total debit?', options: ['₹2', '₹5', '₹7', '₹10'], answer: 2, hint: 'Long Call और Long Put के premiums जोड़ो।', explanation: 'Total debit = ₹5 + ₹2 = ₹7.' },
    { id: 'STG-03', topic: 'strangle', question: 'Strangle का lower break-even, Put strike ₹255 और total debit ₹7 से कितना है?', options: ['₹248', '₹250', '₹255', '₹262'], answer: 0, hint: 'Lower BEP = lower Put strike − total premium debit.', explanation: 'Lower break-even = ₹255 − ₹7 = ₹248.' },
    { id: 'STG-04', topic: 'strangle', question: 'Strangle का upper break-even, Call strike ₹275 और total debit ₹7 से कितना है?', options: ['₹268', '₹275', '₹280', '₹282'], answer: 3, hint: 'Upper BEP = higher Call strike + total premium debit.', explanation: 'Upper break-even = ₹275 + ₹7 = ₹282.' },
    { id: 'STG-05', topic: 'strangle', question: 'Expiry Spot ₹245 पर Strangle table का net payoff कितना दिखता है?', options: ['₹3 profit', '₹2 loss', '₹7 loss', '₹8 profit'], answer: 0, hint: 'Put leg: (₹255 − ₹245) − ₹2 = ₹8. Call leg का loss ₹5 है।', explanation: 'Put Buyer payoff = ₹10 − ₹2 = +₹8. Call Buyer payoff = −₹5. Net payoff = +₹3.' }
  ];

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const shuffle = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const slug = (value) => value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'student';
  const totalQuestions = BANK.length;
  const groups = TOPICS.map((topic) => ({
    ...topic,
    questions: BANK.filter((question) => question.topic === topic.id)
  }));

  // Fail loudly in the console rather than showing a partially-built quiz.
  if (totalQuestions !== 50 || groups.some((group) => group.questions.length !== 5)) {
    console.error('Options quiz data check failed: expected 50 questions in ten sets of five.');
    return;
  }
  if (document.getElementById('cbq-workbook-quiz')) return;

  const root = document.createElement('section');
  root.id = 'cbq-workbook-quiz';
  root.className = 'cbq';
  root.setAttribute('aria-labelledby', 'cbq-title');
  root.innerHTML = `
    <div class="cbq__accent" aria-hidden="true"></div>
    <div class="cbq__inner">
      <div class="cbq__eyebrow">CDA 207 · OPTIONS STRATEGY REVISION</div>
      <h2 id="cbq-title">Options Trading — 50 Question Practice</h2>
      <p class="cbq__lead">पहले Excel workbook को ध्यान से पढ़ो, फिर यह quiz attempt करो। कुल 50 नए questions हैं — 10 topic-wise sets, हर set में 5 questions. हर answer के बाद सही जवाब और explanation मिलेगा।</p>

      <div class="cbq__study">
        <h3>📘 Class-recording revision sequence: Workbook → calculations → quiz</h3>
        <ol>
          <li><strong>Workbook खोलो:</strong> हर worksheet में Spot, Strike, Premium और Expiry Spot inputs समझो।</li>
          <li><strong>Numbers खुद calculate करो:</strong> Intrinsic value, option buyer/seller payoff और combined Net Payoff को table से मिलाओ।</li>
          <li><strong>Company scenarios:</strong> हर tab के Tata Motors sample को पढ़ो। उपलब्ध workbook में दूसरी companies के numerical examples नहीं हैं, इसलिए इस quiz में कोई fabricated market price नहीं जोड़ा गया है।</li>
          <li><strong>फिर quiz दो:</strong> जिस topic में 4/5 से कम आए, उसी worksheet को दोबारा revise करके उसी 5-question set को retake करो।</li>
        </ol>
        <a class="cbq__workbook-link" href="${WORKBOOK_URL}" target="_blank" rel="noopener noreferrer">⬇ Open / Download Trading Strategy using Options.xlsx</a>
        <p class="cbq__source-note"><strong>Workbook check:</strong> “Protective Put” tab में “Short Sell at Futures = 263” और “Payoff of Put Seller” लिखा है। यह standard Protective Put (long underlying + long put) से अलग दिखता है; इस sheet को Sir से verify करना चाहिए।</p>
      </div>

      <div class="cbq__notice"><span><strong>Scoring:</strong> First attempt में हर सही answer = 1 mark. हर set = 5 marks; full quiz = 50 marks. Hints लेने पर marks नहीं कटेंगे। Retakes अलग record होंगे और original 50-mark score नहीं बदलेंगे।</span><span class="cbq__pill">10 × 5 questions</span></div>

      <div class="cbq__profile" id="cbq-profile">
        <label for="cbq-name">अपना नाम / nickname डालो</label>
        <div class="cbq__profile-row"><input id="cbq-name" maxlength="40" autocomplete="nickname" placeholder="जैसे: Student 01"><button class="cbq__btn cbq__btn--primary" id="cbq-start" type="button">Start / Continue</button></div>
        <small id="cbq-name-error" class="cbq__name-error" role="alert"></small>
        <small>नाम, first-attempt scores और retake scores सिर्फ इसी browser/device में save होंगे। कोई account या server upload नहीं है।</small>
      </div>

      <div class="cbq__app" id="cbq-app" hidden>
        <div class="cbq__stats">
          <div><span>Participant</span><strong id="cbq-user">—</strong></div>
          <div><span>Current set</span><strong id="cbq-set">1 / 10</strong></div>
          <div><span>First-attempt score</span><strong id="cbq-score">0 / 50</strong></div>
        </div>
        <div class="cbq__progress"><div id="cbq-progress-fill"></div></div>
        <div class="cbq__topic-line" id="cbq-topic-line">Topic 1 of 10</div>

        <div class="cbq__card" id="cbq-card">
          <div class="cbq__question-meta"><span id="cbq-topic" class="cbq__topic">Naked Call Buy</span><span id="cbq-qcount">Question 1 of 5</span></div>
          <div class="cbq__question" id="cbq-question"></div>
          <div class="cbq__hintbox" id="cbq-hintbox" hidden></div>
          <div class="cbq__options" id="cbq-options"></div>
          <div class="cbq__feedback" id="cbq-feedback" hidden aria-live="polite"></div>
          <div class="cbq__tools"><button class="cbq__btn cbq__btn--hint" id="cbq-hint" type="button">💡 Get a hint</button></div>
          <div class="cbq__nextrow"><span id="cbq-live" role="status">एक option चुनो; answer के बाद explanation दिखाई देगी।</span><button class="cbq__btn cbq__btn--primary" id="cbq-next" type="button" disabled>Next question →</button></div>
        </div>
        <div class="cbq__results" id="cbq-results" hidden aria-live="polite"></div>
      </div>
    </div>
    <div class="cbq__footer">Study practice only · Workbook-derived examples · यह live trading signal या investment recommendation नहीं है।</div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .cbq{--ink:#142b4a;--blue:#2463eb;--muted:#64748b;--line:#e2e9f2;grid-column:1/-1;width:100%;min-width:0;margin:0 0 8px;border:1px solid var(--line);border-radius:24px;background:#fff;box-shadow:0 18px 48px rgba(20,43,74,.09);color:#172338;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",Arial,sans-serif}
    .cbq__accent{height:7px;background:linear-gradient(90deg,#142b4a,#2463eb,#8b5cf6)}.cbq__inner{padding:clamp(18px,3.5vw,34px)}
    .cbq__eyebrow{font-size:11px;letter-spacing:.15em;font-weight:900;color:#2463eb}.cbq h2{margin:9px 0 8px;color:var(--ink);font-size:clamp(24px,3.4vw,35px);line-height:1.15}.cbq__lead{color:#506078;line-height:1.65;margin:0 0 18px;font-size:15px}
    .cbq__study{padding:17px 19px;border:1px solid #d7e4ff;border-radius:16px;background:linear-gradient(135deg,#f7faff,#f1f6ff);margin-bottom:14px}.cbq__study h3{margin:0 0 9px;color:#193d72;font-size:16px}.cbq__study ol{margin:0 0 13px;padding-left:22px;color:#334b68;font-size:13px;line-height:1.65}.cbq__study li+li{margin-top:3px}.cbq__workbook-link{display:inline-flex;align-items:center;gap:7px;padding:10px 13px;border-radius:10px;background:#2463eb;color:#fff;text-decoration:none;font-size:13px;font-weight:850}.cbq__workbook-link:hover{background:#1749bd}.cbq__source-note{margin:12px 0 0;padding:11px 12px;border-left:4px solid #d69b24;border-radius:8px;background:#fff9e8;color:#6b5318;font-size:12px;line-height:1.55}
    .cbq__notice{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 15px;border:1px solid #d9e5f5;border-radius:13px;background:#f8fbff;color:#29466e;line-height:1.55;font-size:13px;margin-bottom:17px}.cbq__pill{flex:0 0 auto;padding:6px 10px;border-radius:99px;background:#eaf1ff;color:#2456b7;font-size:11px;font-weight:900}
    .cbq__profile{padding:17px;border:1px solid var(--line);border-radius:15px;background:#fbfdff}.cbq__profile label{display:block;font-size:13px;font-weight:850;margin-bottom:8px;color:var(--ink)}.cbq__profile-row{display:flex;gap:10px;align-items:center}.cbq input{width:100%;min-width:0;border:1px solid #cbd5e1;border-radius:10px;padding:12px 13px;font:inherit;font-size:15px;color:#172338;background:#fff}.cbq__profile small{display:block;color:#64748b;font-size:11px;line-height:1.5;margin-top:8px}.cbq__profile .cbq__name-error{color:#b42318;font-weight:800;margin-top:0}
    .cbq__app{margin-top:19px}.cbq__stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.cbq__stats>div{padding:11px 13px;border:1px solid var(--line);border-radius:12px;background:#fbfcff;min-width:0}.cbq__stats span{display:block;color:#64748b;font-size:10px;margin-bottom:4px}.cbq__stats strong{display:block;color:var(--ink);font-size:15px;overflow-wrap:anywhere}.cbq__progress{height:8px;margin:12px 0 8px;background:#e9eef7;border-radius:99px;overflow:hidden}.cbq__progress>div{height:100%;width:0;background:linear-gradient(90deg,#2463eb,#16a36a);transition:width .2s ease}.cbq__topic-line{margin:0 0 12px;color:#64748b;font-size:11px;font-weight:800}
    .cbq__card{padding:clamp(15px,2.8vw,24px);border:1px solid #dbe5f4;border-radius:17px;background:linear-gradient(160deg,#fff,#fbfdff)}.cbq__question-meta{display:flex;justify-content:space-between;gap:9px;align-items:center;margin-bottom:13px;color:#64748b;font-size:11px}.cbq__topic{display:inline-flex;padding:6px 10px;border-radius:99px;background:#edf3ff;color:#244e9b;font-weight:850}.cbq__question{font-size:clamp(16px,1.8vw,20px);font-weight:800;line-height:1.55;color:#142b4a;margin:0 0 16px;white-space:pre-line}.cbq__options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.cbq__option{width:100%;min-width:0;text-align:left;display:flex;gap:10px;align-items:flex-start;padding:12px;border:1px solid #d8e1ee;border-radius:12px;background:#fff;color:#23344c;font:inherit;font-size:13px;line-height:1.5;cursor:pointer;transition:border-color .15s,background .15s}.cbq__option:hover:not(:disabled){border-color:#80a5f5;background:#f8fbff}.cbq__option:focus-visible,.cbq button:focus-visible,.cbq input:focus-visible{outline:3px solid #9bb9ff;outline-offset:2px}.cbq__option:disabled{cursor:default}.cbq__letter{width:25px;height:25px;flex:0 0 25px;display:grid;place-items:center;border-radius:7px;background:#eef3fb;color:#29466e;font-weight:900}.cbq__option.is-correct{border-color:#4caf7a;background:#effcf4;color:#14532d}.cbq__option.is-correct .cbq__letter{background:#c9f2d8;color:#14532d}.cbq__option.is-wrong{border-color:#e58b8b;background:#fff4f4;color:#8e2424}.cbq__option.is-wrong .cbq__letter{background:#ffe0e0;color:#8e2424}
    .cbq__hintbox{padding:11px 13px;border-radius:11px;background:#fff9e8;border:1px solid #f1dfaa;color:#6b5318;font-size:13px;line-height:1.55;margin:13px 0 0}.cbq__feedback{margin-top:13px;padding:13px 15px;border-radius:12px;font-size:13px;line-height:1.65}.cbq__feedback.is-good{background:#effcf4;border:1px solid #b6e6c7;color:#14532d}.cbq__feedback.is-bad{background:#fff5f5;border:1px solid #f1c5c5;color:#842a2a}
    .cbq__tools{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}.cbq__btn{border:1px solid #d3ddea;border-radius:10px;padding:10px 13px;font:inherit;font-size:12px;font-weight:850;cursor:pointer;min-height:40px}.cbq__btn:disabled{opacity:.45;cursor:not-allowed}.cbq__btn--hint{background:#fff8e5;border-color:#f1dda3;color:#70530c}.cbq__btn--primary{background:#2463eb;color:#fff;border-color:#2463eb}.cbq__btn--primary:hover:not(:disabled){background:#1749bd}.cbq__btn--soft{background:#f8fafc;color:#31455f}.cbq__nextrow{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-top:14px}.cbq__nextrow span{font-size:11px;color:#64748b;line-height:1.45}
    .cbq__results{margin-top:15px;padding:18px;border:1px solid #cfe0ff;border-radius:15px;background:#f5f8ff}.cbq__results h3{margin:0 0 7px;color:#142b4a;font-size:20px}.cbq__results p{margin:7px 0;color:#42536b;font-size:13px;line-height:1.6}.cbq__recommend{padding:12px 13px;margin:12px 0;border:1px solid #f0d48d;border-radius:11px;background:#fff9e8;color:#6b5318;font-size:13px;line-height:1.6}.cbq__recommend.is-mastered{border-color:#b8e5c8;background:#effcf4;color:#14532d}.cbq__actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}.cbq__score-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:13px 0}.cbq__score-item{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 11px;border:1px solid #e0e7f2;border-radius:10px;background:#fff;font-size:12px}.cbq__score-item strong{white-space:nowrap;color:#173b70}.cbq__score-item button{border:0;background:transparent;color:#245ac3;text-decoration:underline;font:inherit;font-size:11px;font-weight:850;cursor:pointer}
    .cbq__footer{padding:13px 18px;border-top:1px solid var(--line);font-size:10px;color:#7b8798;line-height:1.5}.cbq [hidden]{display:none!important}
    @media(max-width:700px){.cbq__notice{align-items:flex-start;flex-direction:column}.cbq__pill{align-self:flex-start}.cbq__stats{gap:6px}.cbq__stats>div{padding:9px}.cbq__stats strong{font-size:12px}.cbq__options{grid-template-columns:1fr}.cbq__profile-row{align-items:stretch;flex-direction:column}.cbq__profile-row .cbq__btn{width:100%}.cbq__nextrow{align-items:stretch;flex-direction:column}.cbq__nextrow .cbq__btn{width:100%}.cbq__score-list{grid-template-columns:1fr}.cbq__actions .cbq__btn{flex:1 1 100%}}
    @media(prefers-reduced-motion:reduce){.cbq *{transition:none!important;scroll-behavior:auto!important}}
  `;
  document.head.appendChild(style);

  // Place the quiz immediately after the Extra Class Announcement block.
  const announcement = document.querySelector('.class-announcement');
  const layout = document.querySelector('.site-layout');
  if (announcement) announcement.insertAdjacentElement('afterend', root);
  else if (layout) layout.insertAdjacentElement('afterbegin', root);
  else document.body.appendChild(root);

  const $ = (selector, scope = root) => scope.querySelector(selector);
  const el = {
    profile: $('#cbq-profile'), name: $('#cbq-name'), nameError: $('#cbq-name-error'), start: $('#cbq-start'), app: $('#cbq-app'),
    user: $('#cbq-user'), set: $('#cbq-set'), score: $('#cbq-score'), progress: $('#cbq-progress-fill'),
    topicLine: $('#cbq-topic-line'), card: $('#cbq-card'), topic: $('#cbq-topic'), qcount: $('#cbq-qcount'),
    question: $('#cbq-question'), hint: $('#cbq-hint'), hintbox: $('#cbq-hintbox'), options: $('#cbq-options'),
    feedback: $('#cbq-feedback'), next: $('#cbq-next'), live: $('#cbq-live'), results: $('#cbq-results')
  };

  const freshState = (name, cycle = 1) => ({
    name,
    cycle,
    completedSets: [],
    scores: {},
    retryScores: {},
    updatedAt: Date.now()
  });
  let state = null;
  let storageKey = '';
  let activeGroupIndex = 0;
  let activeQuestions = [];
  let questionIndex = 0;
  let activeScore = 0;
  let selected = false;
  let currentMode = 'main'; // main | retry
  let returnTarget = 'main-results'; // main-results | summary
  let displayedOptions = [];

  const save = () => {
    try {
      state.updatedAt = Date.now();
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      console.warn('Quiz progress could not be saved in this browser:', error);
      el.live.textContent = 'Progress save नहीं हो पाया; browser storage setting check करें।';
    }
  };
  const firstAttemptTotal = () => Object.values(state.scores).reduce((sum, score) => sum + Number(score || 0), 0);
  const completedCount = () => state.completedSets.length;
  const getNextMainIndex = () => groups.findIndex((group) => !state.completedSets.includes(group.id));

  const renderStats = () => {
    el.user.textContent = state.name;
    el.set.textContent = `${Math.min(completedCount() + (currentMode === 'main' && completedCount() < 10 ? 1 : 0), 10)} / 10`;
    el.score.textContent = `${firstAttemptTotal()} / 50`;
    el.progress.style.width = `${(completedCount() / 10) * 100}%`;
  };

  const renderQuestion = () => {
    const group = groups[activeGroupIndex];
    const q = activeQuestions[questionIndex];
    selected = false;
    displayedOptions = shuffle(q.options.map((text, index) => ({ text, correct: index === q.answer })));
    el.topic.textContent = group.title;
    el.qcount.textContent = `Question ${questionIndex + 1} of 5`;
    el.topicLine.textContent = `Topic ${activeGroupIndex + 1} of 10 · ${currentMode === 'retry' ? 'Topic retake' : 'First attempt'}`;
    el.question.textContent = q.question;
    el.hintbox.hidden = true;
    el.hintbox.textContent = '';
    el.hint.disabled = false;
    el.feedback.hidden = true;
    el.feedback.textContent = '';
    el.feedback.className = 'cbq__feedback';
    el.options.innerHTML = '';
    displayedOptions.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cbq__option';
      button.innerHTML = `<span class="cbq__letter">${LETTERS[index]}</span><span>${escapeHTML(option.text)}</span>`;
      button.addEventListener('click', () => answer(index));
      el.options.appendChild(button);
    });
    el.next.disabled = true;
    el.next.textContent = questionIndex === 4 ? 'See topic result →' : 'Next question →';
    el.live.textContent = 'एक option चुनो; answer के बाद explanation दिखाई देगी।';
    renderStats();
  };

  const launchSet = (groupIndex, mode = 'main', backTo = 'main-results') => {
    activeGroupIndex = groupIndex;
    currentMode = mode;
    returnTarget = backTo;
    activeQuestions = shuffle([...groups[groupIndex].questions]);
    questionIndex = 0;
    activeScore = 0;
    el.card.hidden = false;
    el.results.hidden = true;
    renderQuestion();
    el.card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const answer = (optionIndex) => {
    if (selected) return;
    selected = true;
    const q = activeQuestions[questionIndex];
    const correct = displayedOptions[optionIndex].correct;
    if (correct) activeScore += 1;

    [...el.options.children].forEach((button, index) => {
      button.disabled = true;
      if (displayedOptions[index].correct) button.classList.add('is-correct');
      if (index === optionIndex && !correct) button.classList.add('is-wrong');
    });

    const correctOption = displayedOptions.find((option) => option.correct);
    const selectedOption = displayedOptions[optionIndex];
    el.feedback.hidden = false;
    el.feedback.className = `cbq__feedback ${correct ? 'is-good' : 'is-bad'}`;
    el.feedback.innerHTML = `<strong>${correct ? '✅ सही जवाब!' : '❌ यह जवाब सही नहीं है।'}</strong><br>` +
      `तुम्हारा चयन: <b>${LETTERS[optionIndex]}. ${escapeHTML(selectedOption.text)}</b><br>` +
      `सही उत्तर: <b>${escapeHTML(correctOption.text)}</b><br><br>${escapeHTML(q.explanation)}`;
    el.next.disabled = false;
    el.live.textContent = correct ? 'बहुत बढ़िया — explanation पढ़कर आगे बढ़ो।' : 'इस concept को revision list में mark किया जाएगा।';
    el.hint.disabled = true;
  };

  const showMainSetResults = () => {
    const group = groups[activeGroupIndex];
    const score = Number(state.scores[group.id] || 0);
    const weak = score < 4;
    const recommendation = weak
      ? `📌 Personal revision recommendation: ${escapeHTML(group.tab)} worksheet एक बार फिर खोलो। Spot, Strike, Premium और Expiry Spot वाली rows को खुद calculate करके payoff columns से मिलाओ। फिर इसी topic का 5-question set दोबारा attempt करो।`
      : `✅ ${escapeHTML(group.tab)} में अच्छा command दिख रहा है (${score}/5). जिस question में गलती हुई हो, उसका calculation workbook में एक बार फिर verify करो और अगला topic शुरू करो।`;

    el.card.hidden = true;
    el.results.hidden = false;
    el.results.innerHTML = `
      <h3>${escapeHTML(group.title)} — ${score}/5</h3>
      <p><strong>${score * 20}% accuracy.</strong> First-attempt score अभी ${firstAttemptTotal()}/50 है।</p>
      <div class="cbq__recommend ${weak ? '' : 'is-mastered'}">${recommendation}</div>
      ${group.id === 'protective-put-audit' ? '<p><strong>Source accuracy alert:</strong> इस worksheet का title और उसके position labels आपस में inconsistent दिखते हैं। Quiz ने sheet में लिखे actual labels/payoffs को test किया है; इसे textbook Protective Put मानकर याद न करें।</p>' : ''}
      <div class="cbq__actions">
        <button class="cbq__btn cbq__btn--hint" id="cbq-retake-main" type="button">↻ Retake this 5-question topic</button>
        <button class="cbq__btn cbq__btn--primary" id="cbq-continue-main" type="button">${completedCount() === 10 ? 'View final report →' : 'Continue to next set →'}</button>
      </div>`;

    $('#cbq-retake-main').addEventListener('click', () => launchSet(activeGroupIndex, 'retry', 'main-results'));
    $('#cbq-continue-main').addEventListener('click', () => {
      const nextIndex = getNextMainIndex();
      if (nextIndex === -1) showSummary();
      else launchSet(nextIndex, 'main', 'main-results');
    });
    el.results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const showRetryResults = () => {
    const group = groups[activeGroupIndex];
    const initial = Number(state.scores[group.id] || 0);
    const attempts = state.retryScores[group.id] || [];
    const latest = attempts[attempts.length - 1];
    const best = Math.max(initial, ...attempts);
    const improved = latest > initial;
    const advice = latest >= 4
      ? `✅ Retake में ${latest}/5 आए — इस topic पर अब अच्छी पकड़ बन रही है। Workbook की calculations एक बार scan करके आगे बढ़ो.`
      : `📌 अभी भी ${latest}/5 आए हैं। ${escapeHTML(group.tab)} को फिर से step-by-step पढ़ो: inputs → intrinsic value → buyer/seller payoff → net payoff. उसके बाद retake करो.`;

    el.card.hidden = true;
    el.results.hidden = false;
    el.results.innerHTML = `
      <h3>Retake result · ${escapeHTML(group.title)}</h3>
      <p>First attempt: <strong>${initial}/5</strong> · Latest retake: <strong>${latest}/5</strong> · Best score: <strong>${best}/5</strong>${improved ? ' · Improvement दर्ज हुई 🎯' : ''}</p>
      <div class="cbq__recommend ${latest >= 4 ? 'is-mastered' : ''}">${advice}</div>
      <div class="cbq__actions">
        <button class="cbq__btn cbq__btn--hint" id="cbq-retake-again" type="button">↻ Retake this topic again</button>
        <button class="cbq__btn cbq__btn--primary" id="cbq-back-results" type="button">Back to ${returnTarget === 'summary' ? 'final report' : 'topic result'} →</button>
      </div>`;
    $('#cbq-retake-again').addEventListener('click', () => launchSet(activeGroupIndex, 'retry', returnTarget));
    $('#cbq-back-results').addEventListener('click', () => {
      if (returnTarget === 'summary') showSummary();
      else showMainSetResults();
    });
    el.results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const finishSet = () => {
    const group = groups[activeGroupIndex];
    if (currentMode === 'main') {
      if (!state.completedSets.includes(group.id)) state.completedSets.push(group.id);
      state.scores[group.id] = activeScore;
      save();
      renderStats();
      showMainSetResults();
    } else {
      if (!Array.isArray(state.retryScores[group.id])) state.retryScores[group.id] = [];
      state.retryScores[group.id].push(activeScore);
      save();
      showRetryResults();
    }
  };

  const scorecardText = () => {
    const total = firstAttemptTotal();
    const pct = Math.round((total / 50) * 100);
    const pageURL = `${window.location.origin}${window.location.pathname}`;
    return [
      'Campus Bonding — Options Trading 50 Question Practice',
      `Participant: ${state.name}`,
      `Score: ${total}/50 (${pct}%)`,
      '',
      'Topic-wise first-attempt scores:',
      ...groups.map((group) => `${group.title}: ${Number(state.scores[group.id] || 0)}/5`),
      '',
      `Practice page: ${pageURL}`
    ].join('\n');
  };

  const downloadScorecard = () => {
    const status = $('#cbq-scorecard-status');
    try {
      const blob = new Blob([scorecardText()], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${slug(state.name)}-options-quiz-scorecard.txt`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Scorecard download shuru ho gaya.';
    } catch (error) {
      console.error('Scorecard download failed:', error);
      status.textContent = 'Download nahi ho paya. Browser download settings check karke dobara try karein.';
    }
  };

  const shareScorecard = async () => {
    const status = $('#cbq-scorecard-status');
    const text = scorecardText();
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({ title: 'Options quiz scorecard', text });
        status.textContent = 'Scorecard share ho gaya.';
        return;
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Scorecard copy ho gaya. Ab ise message mein paste karke share karein.';
        return;
      }
      status.textContent = 'Is browser mein direct sharing available nahi hai. Scorecard download karke share karein.';
    } catch (error) {
      if (error.name === 'AbortError') {
        status.textContent = 'Share cancel kar diya gaya.';
        return;
      }
      console.error('Scorecard sharing failed:', error);
      status.textContent = 'Share nahi ho paya. Scorecard download karke share karein.';
    }
  };

  const showSummary = () => {
    const total = firstAttemptTotal();
    const pct = Math.round((total / 50) * 100);
    const weakGroups = groups.filter((group) => Number(state.scores[group.id] || 0) < 4);
    const allRows = groups.map((group) => {
      const score = Number(state.scores[group.id] || 0);
      const mastered = score >= 4;
      return `<div class="cbq__score-item"><span>${escapeHTML(group.title)}</span><strong>${score}/5</strong>${mastered ? '<span>✓</span>' : `<button type="button" data-retake="${escapeHTML(group.id)}">Revise & retake</button>`}</div>`;
    }).join('');
    const recommendation = weakGroups.length
      ? `📌 Start with <strong>${escapeHTML(weakGroups[0].tab)}</strong> (${state.scores[weakGroups[0].id]}/5). फिर नीचे दिए गए weak topics को एक-एक करके revise और retake करो। 4/5 या उससे अधिक को topic mastery माना गया है।`
      : '🏆 सभी 10 topics में कम-से-कम 4/5 आए। Workbook की final review कर लो — इस 50-question cycle में हर topic पर target accuracy हासिल हुई।';

    el.card.hidden = true;
    el.results.hidden = false;
    el.topicLine.textContent = 'All 10 topic sets completed';
    el.results.innerHTML = `
      <h3>🎉 50-question revision complete!</h3>
      <p><strong>${total}/50 (${pct}%).</strong> First-attempt score — 10 topic sets × 5 questions.</p>
      <div class="cbq__recommend ${weakGroups.length ? '' : 'is-mastered'}">${recommendation}</div>
      <h4>Topic-wise performance</h4>
      <div class="cbq__score-list">${allRows}</div>
      <p><strong>Recommendation rule:</strong> 4/5 या 5/5 = strong for this practice round. 0–3/5 = worksheet revise करके retake करना चाहिए. Retake scores original /50 score को change नहीं करते.</p>
      <div class="cbq__actions">
        <button class="cbq__btn cbq__btn--primary" id="cbq-share-scorecard" type="button">Share scorecard</button>
        <button class="cbq__btn cbq__btn--soft" id="cbq-download-scorecard" type="button">Download scorecard</button>
        <button class="cbq__btn cbq__btn--soft" id="cbq-new-cycle" type="button">Start a fresh 50-question cycle ↻</button>
      </div>
      <p id="cbq-scorecard-status" role="status" aria-live="polite"></p>`;

    el.results.querySelectorAll('[data-retake]').forEach((button) => {
      button.addEventListener('click', () => {
        const index = groups.findIndex((group) => group.id === button.dataset.retake);
        if (index >= 0) launchSet(index, 'retry', 'summary');
      });
    });
    $('#cbq-share-scorecard').addEventListener('click', shareScorecard);
    $('#cbq-download-scorecard').addEventListener('click', downloadScorecard);
    $('#cbq-new-cycle').addEventListener('click', () => {
      const nextCycle = (state.cycle || 1) + 1;
      state = freshState(state.name, nextCycle);
      save();
      launchSet(0, 'main', 'main-results');
    });
    el.results.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  el.start.addEventListener('click', () => {
    const name = (el.name.value || '').trim();
    if (!name) {
      el.name.focus();
      el.nameError.textContent = 'Quiz start करने से पहले नाम / nickname लिखो।';
      return;
    }
    el.nameError.textContent = '';
    storageKey = STORAGE_PREFIX + slug(name);
    try {
      const raw = localStorage.getItem(storageKey);
      state = raw ? JSON.parse(raw) : freshState(name);
      if (!state || !Array.isArray(state.completedSets) || !state.scores) state = freshState(name);
      if (!state.retryScores) state.retryScores = {};
      state.name = name;
    } catch (error) {
      state = freshState(name);
    }
    save();
    el.profile.hidden = true;
    el.app.hidden = false;
    renderStats();
    const nextIndex = getNextMainIndex();
    if (nextIndex === -1) showSummary();
    else launchSet(nextIndex, 'main', 'main-results');
  });

  el.name.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') el.start.click();
  });
  el.hint.addEventListener('click', () => {
    const q = activeQuestions[questionIndex];
    if (!q || selected) return;
    el.hintbox.textContent = `💡 Hint: ${q.hint}`;
    el.hintbox.hidden = false;
    el.hint.disabled = true;
  });
  el.next.addEventListener('click', () => {
    if (!selected) return;
    if (questionIndex < 4) {
      questionIndex += 1;
      renderQuestion();
    } else {
      finishSet();
    }
  });
})();
