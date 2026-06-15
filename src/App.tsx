import React, { useState, useEffect } from 'react';

// ==========================================
// 內建高品質極簡 SVG 圖示 (完全零套件依賴，防 HMR 衝突)
// ==========================================
const createIcon = (children: React.ReactNode) => (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>{children}</svg>
);
const Hammer = createIcon(<><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16 4.6V3.86c0-.84-.33-1.65-.93-2.25l-1.25-1.25"/><path d="m7.96 18.04 3.14 3.14"/><path d="M15.42 10.58 13.5 8.66"/></>);
const BookOpen = createIcon(<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></>);
const Send = createIcon(<><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>);
const Sparkles = createIcon(<><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></>);
const Lightbulb = createIcon(<><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></>);
const Coffee = createIcon(<><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></>);
const DoorOpen = createIcon(<><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20v-9a2 2 0 0 1 2-2h2"/><path d="M8 20V6a2 2 0 0 1 2-2h3"/><path d="M13 2v20"/></>);
const RefreshCw = createIcon(<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></>);
const Globe = createIcon(<><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></>);
const Bookmark = createIcon(<><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></>);
const History = createIcon(<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></>);
const Share2 = createIcon(<><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></>);
const Trash2 = createIcon(<><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></>);
const Copy = createIcon(<><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></>);

// ==========================================
// 多國語言字典 (i18n) - 全新旗艦版文案
// ==========================================
type Language = 'zh' | 'en' | 'ja';

const locales = {
  zh: {
    aiLangInstruction: "繁體中文 (Traditional Chinese)",
    appName: "解憂木匠鋪",
    heroTitle: "推開門，這裡永遠為你保留一個位置。",
    heroDesc: "不論是遇到挫折想訴苦、帶著喜悅想分享，或是腦袋空空只想放空。木匠會用整本聖經的真理為你打磨，重塑生命的光澤。",
    placeholder: "輸入你的心事、開心的事，或單純打個招呼...",
    suggestionsTitle: "今天的心情是？",
    suggestions: [
      "遇到一點挫折，覺得心裡好累...",
      "今天發生了超開心的事，想跟你分享！",
      "腦袋空空的，只想在鋪子裡安靜坐一下 ☕",
      "對未來很迷茫，不知道下一步該怎麼走"
    ],
    loadingTitle: "木匠正在為您準備合適的木料...",
    loadingDesc: "倒杯茶，找個位子坐下來。這是一份將貫穿舊約應許與新約真理的專屬回應。",
    errorMsg: "木匠鋪的門現在稍微卡住了，請稍等一下再推門進來喔。",
    backBtn: "← 離開木匠鋪",
    regenerateBtn: "換一個角度重聽一次",
    tagExclusive: "為您專屬修復",
    tagScriptures: "聖經的智慧",
    tagInsight: "木匠的視角",
    tagAction: "送客前的微行動",
    historyTitle: "過去的心靈紀錄",
    historyEmpty: "目前還沒有留下對話紀錄。推開上面的門，開始第一次的心靈對話吧！",
    clearHistoryBtn: "清空所有紀錄",
    copySuccess: "木匠故事與經文已複製到剪貼簿！可以分享給朋友囉。",
    shareBtn: "分享這份溫暖",
    originalQuery: "您當時的分享"
  },
  en: {
    aiLangInstruction: "English",
    appName: "The Carpenter's Shop",
    heroTitle: "Push the door open, there's always a seat for you.",
    heroDesc: "Whether you want to pour out your frustrations, share your joys, or just sit quietly with a blank mind. The Carpenter will use the truth of the Bible to gently shape your life.",
    placeholder: "Share your thoughts, joys, or just say hi...",
    suggestionsTitle: "How are you feeling today?",
    suggestions: [
      "Hit a setback today, I feel so exhausted...",
      "Something great happened, wanted to share!",
      "My mind is blank, just want to sit here quietly ☕",
      "Feeling lost about the future, need some guidance."
    ],
    loadingTitle: "The Carpenter is preparing the right wood for you...",
    loadingDesc: "Pour a cup of tea and take a seat. This custom response draws from the entire counsel of the Bible.",
    errorMsg: "The door is a bit stuck right now. Please try again in a moment.",
    backBtn: "← Leave the shop",
    regenerateBtn: "Listen from another perspective",
    tagExclusive: "Crafted exclusively for you",
    tagScriptures: "Biblical Wisdom",
    tagInsight: "The Carpenter's View",
    tagAction: "A small step forward",
    historyTitle: "Past Conversations",
    historyEmpty: "No history found. Push the door above to start your first heart-to-heart conversation!",
    clearHistoryBtn: "Clear all history",
    copySuccess: "Carpenter's story and verses copied to clipboard! Ready to share.",
    shareBtn: "Share this warmth",
    originalQuery: "Your query at that time"
  },
  ja: {
    aiLangInstruction: "日本語 (Japanese)",
    appName: "癒やしの大工小屋",
    heroTitle: "扉を開けて。ここはいつでもあなたの居場所です。",
    heroDesc: "挫折して愚痴を言いたい時も、嬉しいことをシェアしたい時も、何も考えずにただ休みたい時も。大工が聖書の真理で、あなたの人生を優しく磨き上げます。",
    placeholder: "悩み、喜び、あるいはただ挨拶だけでも...",
    suggestionsTitle: "今日の気分は？",
    suggestions: [
      "少し挫折して、心が疲れてしまった...",
      "今日すごくいいことがあったから聞いて！",
      "頭が空っぽで、ただ静かに座っていたい ☕",
      "将来に迷っていて、どうすればいいか分からない"
    ],
    loadingTitle: "大工があなたにぴったりの木材を準備しています...",
    loadingDesc: "お茶を淹れて、座ってお待ちください。聖書全体から見つけた、あなただけへのメッセージです。",
    errorMsg: "ただいま小屋の扉が少し引っかかっています。後でもう一度お試しください。",
    backBtn: "← 小屋を出る",
    regenerateBtn: "別の視点からもう一度聞く",
    tagExclusive: "あなたへのメッセージ",
    tagScriptures: "聖書の知恵",
    tagInsight: "大工の視点",
    tagAction: "今日できる小さな一歩",
    historyTitle: "これまでの対話記録",
    historyEmpty: "まだ記録がありません。上の扉を開けて、最初の大工との対話を始めましょう！",
    clearHistoryBtn: "すべての記録を消去",
    copySuccess: "物語と聖句がクリップボードにコピーされました！シェアできます。",
    shareBtn: "この温もりをシェアする",
    originalQuery: "当時のご相談・お話"
  }
};

// ==========================================
// 型別定義
// ==========================================
interface BibleVerse {
  reference: string;
  content: string;
}

interface GeneratedStory {
  title: string;
  empathy_section: string;
  story_section: string;
  scriptures: BibleVerse[];
  insight_section: string;
  action_section: string;
}

interface HistoryItem {
  id: string;
  query: string;
  timestamp: string;
  lang: Language;
  story: GeneratedStory;
}

// ==========================================
// API 呼叫設定
// ==========================================
// 在此填入您的 API 金鑰。部署至 Vercel 後，此變數會自動優先讀取環境變數。
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

const fetchWithRetry = async (payload: any, retries = 5) => {
  const delays = [1000, 2000, 4000, 8000, 16000];
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (e) {
      if (i === retries - 1) throw e;
      await new Promise(res => setTimeout(res, delays[i]));
    }
  }
};

// ==========================================
// 輔助函式：強韌的 JSON 清理與防崩潰解析器
// ==========================================
const parseSafeJson = (rawText: string): any => {
  let cleaned = rawText.trim();
  
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.substring(7);
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.substring(3);
  }
  
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  
  cleaned = cleaned.trim();
  
  try {
    return JSON.parse(cleaned);
  } catch (error) {
    console.warn("標準 JSON 解析失敗，啟動修復程序...", error);
    try {
      const sanitized = cleaned.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
      return JSON.parse(sanitized);
    } catch (innerError) {
      throw new Error("無法修復該 JSON 資料格式");
    }
  }
};

// ==========================================
// 主應用程式 App
// ==========================================
export default function App() {
  const [lang, setLang] = useState<Language>('zh');
  const t = locales[lang]; 

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [story, setStory] = useState<GeneratedStory | null>(null);
  const [error, setError] = useState('');
  
  // 本地紀錄
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('carpenter_soul_history_v2');
      if (stored) {
        setHistoryItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error("無法載入本地歷史紀錄", e);
    }
  }, []);

  const saveToHistory = (newItem: HistoryItem) => {
    const updated = [newItem, ...historyItems].slice(0, 50); 
    setHistoryItems(updated);
    try {
      localStorage.setItem('carpenter_soul_history_v2', JSON.stringify(updated));
    } catch (e) {
      console.error("無法儲存本地歷史紀錄", e);
    }
  };

  const clearAllHistory = () => {
    if (window.confirm(lang === 'zh' ? '確定要刪除所有過去的對話與紀錄嗎？' : lang === 'ja' ? 'すべての記録を削除してもよろしいですか？' : 'Are you sure you want to clear all history?')) {
      setHistoryItems([]);
      localStorage.removeItem('carpenter_soul_history_v2');
    }
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); 
    const updated = historyItems.filter(item => item.id !== id);
    setHistoryItems(updated);
    try {
      localStorage.setItem('carpenter_soul_history_v2', JSON.stringify(updated));
    } catch (e) {
      console.error("無法更新本地歷史紀錄", e);
    }
  };

  const handleCopyShare = (selectedStory: GeneratedStory) => {
    let textToCopy = `✨ 【${selectedStory.title}】 - 《${t.appName}》\n\n`;
    textToCopy += `🌿 【木匠的傾聽】\n${selectedStory.empathy_section}\n\n`;
    textToCopy += `📖 【聖經的故事與應許】\n${selectedStory.story_section}\n\n`;
    
    if (selectedStory.scriptures && selectedStory.scriptures.length > 0) {
      textToCopy += `🔖 【對照經文】\n`;
      selectedStory.scriptures.forEach(v => {
        textToCopy += `• ${v.reference} : 「${v.content}」\n`;
      });
      textToCopy += `\n`;
    }
    
    textToCopy += `💡 【木匠視角】\n${selectedStory.insight_section}\n\n`;
    textToCopy += `☕ 【今日微行動】\n${selectedStory.action_section}\n\n`;
    textToCopy += `🌱 願這份專屬的話語，為您的生命帶來溫暖的打磨與重塑。`;

    const textarea = document.createElement('textarea');
    textarea.value = textToCopy;
    textarea.style.position = 'fixed'; 
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand('copy');
      setToastMessage(t.copySuccess);
      setTimeout(() => setToastMessage(''), 4000);
    } catch (err) {
      console.error('複製失敗', err);
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleGenerate = async (query: string) => {
    if (!query.trim()) return;
    setIsLoading(true);
    setError('');
    setStory(null);
    setInputText(query); 

    // 全新旗艦版 AI 系統指令
    const systemPrompt = `
      你現在是《${t.appName}》的主人，一位充滿智慧、溫暖、曾經是木匠的耶穌。
      這是一間「全天候心靈陪伴所」。使用者可能會帶著以下三種狀態來到鋪裡：
      1. 【挫折與訴苦】：遭遇困難、心碎或迷茫。
      2. 【開心與喜悅】：遇到好事，帶著雀躍的心情來分享。
      3. 【放空與無想法】：單純打個招呼，或是說自己腦袋空空、很無聊。
      
      【你的回應策略】：
      - 針對【挫折】：倒一杯熱茶，給予極高的同理與安慰，用聖經中醫治、指引與盼望的應許回應。
      - 針對【喜悅】：停下手邊的刨刀，與他們一起歡慶，將這份美好歸向天父的恩典與創世的美意。
      - 針對【放空】：拉張木椅讓他們坐下，告訴他們什麼都不用做，只要聽聽刨木頭的聲音，享受安息與平靜。
      
      【資料庫深度要求】：
      你的參考文本擴大到「整本聖經」（聖經六十六卷書全書）。
      你可以自由運用舊約應許、福音書的耶穌生平、使徒書信的神學論述等，為來訪者的生命進行溫柔的「打磨與重塑」。
      
      【重要語言限制】：你必須「完全使用 ${t.aiLangInstruction}」來回覆所有的 JSON 內容。
      
      語氣要求：溫暖、同理、像是一位充滿閱歷的木匠在工作檯旁與客人的談心。絕對不要說教，用現代白話文與木工日常隱喻解釋深奧的真理。
      
      請嚴格按照以下 JSON 格式回傳，不要包含 Markdown 語法或任何其他文字：
    `;

    const payload = {
      contents: [{ parts: [{ text: `客人走進木匠鋪說：${query}` }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            title: { type: "STRING", description: "溫暖且帶有陪伴感的標題" },
            empathy_section: { type: "STRING", description: "傾聽與接納：倒一杯茶，根據客人的情緒（挫折、開心、放空）給予高度同理與接納" },
            story_section: { type: "STRING", description: "聖經記載：像看電影般描述整本聖經中與當下情境對應的故事、預言或神學論述" },
            scriptures: {
              type: "ARRAY",
              description: "對照經節：列出2-3個最切合此情境的聖經經節",
              items: {
                type: "OBJECT",
                properties: {
                  reference: { type: "STRING", description: "經卷與章節，例如：約翰福音 15:11" },
                  content: { type: "STRING", description: "該經節的具體經文內容" }
                },
                required: ["reference", "content"]
              }
            },
            insight_section: { type: "STRING", description: "木匠的視角：這個聖經真理如何像木工（打磨、上漆、修剪、拼接）一樣，重塑他現在的生活與靈魂？" },
            action_section: { type: "STRING", description: "今日微行動：一句溫暖送客的結語與一個立刻可實踐的行動" }
          },
          required: ["title", "empathy_section", "story_section", "scriptures", "insight_section", "action_section"]
        }
      }
    };

    try {
      const result = await fetchWithRetry(payload);
      const textResponse = result.candidates?.[0]?.content?.parts?.[0]?.text;
      if (textResponse) {
        const parsedData: GeneratedStory = parseSafeJson(textResponse);
        setStory(parsedData);
        
        const newHistoryItem: HistoryItem = {
          id: Date.now().toString(),
          query,
          timestamp: new Date().toISOString(),
          lang,
          story: parsedData
        };
        saveToHistory(newHistoryItem);
      } else {
        throw new Error("API 沒有回傳有效的內容");
      }
    } catch (err) {
      console.error(err);
      setError(t.errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf8f6] font-sans text-gray-800 flex flex-col selection:bg-[#8b5a42] selection:text-white pb-10">
      
      {toastMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-[#8b5a42] text-white px-6 py-3 rounded-full shadow-2xl border border-[#eadacc] text-sm font-bold flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#fdf8f6] animate-pulse" />
          {toastMessage}
        </div>
      )}

      {/* 頂部導航 */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { setStory(null); setInputText(''); }}>
            <div className="bg-[#8b5a42] p-1.5 rounded-lg group-hover:bg-[#6d4532] transition-colors">
              <Hammer className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-wider text-[#2c1e16] font-serif">{t.appName}</span>
          </div>
          
          {/* 語系切換器 */}
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-gray-400" />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as Language)}
              className="bg-transparent border-none text-sm text-gray-600 font-medium outline-none cursor-pointer hover:text-[#8b5a42] transition-colors"
            >
              <option value="zh">繁體中文</option>
              <option value="en">English</option>
              <option value="ja">日本語</option>
            </select>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-3xl mx-auto w-full px-4 py-8 flex flex-col">
        
        {/* 輸入區與歷史紀錄 */}
        {!story && !isLoading && (
          <div className="flex-grow flex flex-col animate-fade-in-up mt-4">
            
            {/* 歡迎橫幅 */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#f2e8e5] text-[#8b5a42] mb-6 shadow-inner">
                <DoorOpen className="w-8 h-8" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-[#2c1e16] leading-tight mb-4 font-serif">
                {t.heroTitle}
              </h1>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                {t.heroDesc}
              </p>
            </div>

            {/* 輸入卡片 */}
            <div className="bg-white p-2 rounded-3xl shadow-lg border border-gray-100 flex items-end transition-all focus-within:ring-2 focus-within:ring-[#8b5a42]/30 focus-within:border-[#8b5a42]">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t.placeholder}
                className="w-full px-4 py-3 bg-transparent resize-none outline-none text-gray-800 min-h-[70px] max-h-[150px]"
                rows={2}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleGenerate(inputText);
                  }
                }}
              />
              <button
                onClick={() => handleGenerate(inputText)}
                disabled={!inputText.trim() || isLoading}
                className="m-1 p-3 rounded-2xl bg-[#8b5a42] text-white hover:bg-[#6d4532] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>

            {/* 快速推薦情境 (涵蓋三種心境) */}
            <div className="mt-6 mb-12">
              <p className="text-sm font-medium text-gray-400 mb-3 text-center">{t.suggestionsTitle}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {t.suggestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleGenerate(q)}
                    className="px-4 py-2 rounded-full bg-white border border-gray-100 text-sm text-gray-600 hover:border-[#8b5a42] hover:text-[#8b5a42] transition-colors shadow-sm"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* 歷史紀錄 */}
            <div className="border-t border-gray-200/60 pt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#2c1e16] font-serif flex items-center gap-2">
                  <History className="w-5 h-5 text-[#8b5a42]" />
                  {t.historyTitle} ({historyItems.length})
                </h3>
                {historyItems.length > 0 && (
                  <button 
                    onClick={clearAllHistory}
                    className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
                  >
                    {t.clearHistoryBtn}
                  </button>
                )}
              </div>

              {historyItems.length === 0 ? (
                <div className="bg-white/40 border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-400 text-sm">
                  {t.historyEmpty}
                </div>
              ) : (
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                  {historyItems.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => setStory(item.story)}
                      className="bg-white p-4 rounded-xl border border-gray-100 hover:border-[#8b5a42]/30 cursor-pointer shadow-sm hover:shadow-md transition-all group relative flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-[#8b5a42] uppercase tracking-wider px-2 py-0.5 bg-[#fdf8f6] rounded">
                          {locales[item.lang].appName}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400">
                            {new Date(item.timestamp).toLocaleDateString()}
                          </span>
                          <button 
                            onClick={(e) => deleteHistoryItem(item.id, e)}
                            className="text-gray-300 hover:text-red-500 p-1 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-bold text-gray-800 group-hover:text-[#8b5a42] transition-colors line-clamp-1">
                        {item.story.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1 italic">
                        "{item.query}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* 載入中狀態 */}
        {isLoading && (
          <div className="flex-grow flex flex-col items-center justify-center py-20 animate-fade-in">
            <div className="relative w-20 h-20 mb-8">
              <div className="absolute inset-0 border-4 border-[#f2e8e5] rounded-full"></div>
              <div className="absolute inset-0 border-4 border-[#8b5a42] rounded-full border-t-transparent animate-spin"></div>
              <Hammer className="absolute inset-0 m-auto w-7 h-7 text-[#8b5a42] animate-pulse" />
            </div>
            <h3 className="text-xl font-bold text-[#2c1e16] mb-2 font-serif">{t.loadingTitle}</h3>
            <p className="text-gray-500 text-center max-w-sm">{t.loadingDesc}</p>
          </div>
        )}

        {/* 錯誤提示 */}
        {error && (
          <div className="bg-red-50 text-red-600 p-6 rounded-xl text-center mt-8 animate-fade-in">
            <p>{error}</p>
            <button 
              onClick={() => handleGenerate(inputText)} 
              className="mt-3 inline-flex items-center gap-2 bg-[#8b5a42] text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-[#6d4532] transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Retry
            </button>
          </div>
        )}

        {/* 產出結果展示 */}
        {story && !isLoading && (
          <div className="animate-fade-in-up pb-12">
            
            <div className="flex justify-between items-center mb-6">
              <button 
                onClick={() => { setStory(null); setInputText(''); }}
                className="flex items-center text-sm text-gray-500 hover:text-[#8b5a42] transition-colors font-medium"
              >
                {t.backBtn}
              </button>

              <button 
                onClick={() => handleCopyShare(story)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#f2e8e5] text-[#8b5a42] hover:bg-[#eadacc] text-sm font-bold transition-all shadow-sm"
              >
                <Copy className="w-4 h-4" />
                {t.shareBtn}
              </button>
            </div>

            {/* 當時分享小提醒 */}
            {inputText && (
              <div className="mb-4 bg-white/60 rounded-xl p-3 border border-gray-100 text-xs text-gray-500 flex gap-2">
                <span className="font-bold text-[#8b5a42] shrink-0">{t.originalQuery}:</span>
                <span className="italic">"{inputText}"</span>
              </div>
            )}

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="bg-[#8b5a42] p-8 sm:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                  <Hammer className="w-64 h-64 text-white" />
                </div>
                
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full mb-4 relative z-10">
                  <Sparkles className="w-3 h-3" /> {t.tagExclusive}
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight font-serif relative z-10">
                  {story.title}
                </h2>
              </div>

              <div className="p-8 sm:p-10 text-gray-700 leading-relaxed text-lg">
                
                {/* 傾聽與接納 */}
                <div className="mb-8 text-gray-600 border-b border-gray-100 pb-6">
                  <p>{story.empathy_section}</p>
                </div>

                {/* 聖經故事/真理 */}
                <div className="relative mb-10 bg-[#faf6f3] p-6 sm:p-8 rounded-2xl border-l-4 border-[#8b5a42]">
                  <BookOpen className="absolute -top-4 -left-4 w-8 h-8 text-[#8b5a42] bg-white rounded-full p-1.5 shadow-md" />
                  <p className="text-gray-800 italic leading-loose whitespace-pre-line">{story.story_section}</p>
                </div>

                {/* 對照經節 */}
                {story.scriptures && story.scriptures.length > 0 && (
                  <div className="mb-10 bg-[#fbf8f3] border border-[#eadacc] rounded-2xl p-6 shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-5">
                      <Bookmark className="w-32 h-32 text-[#8b5a42]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#8b5a42] mb-4 flex items-center gap-2 font-serif border-b border-[#eadacc] pb-2">
                      <Bookmark className="w-5 h-5 text-[#8b5a42]" /> {t.tagScriptures}
                    </h4>
                    <div className="space-y-4">
                      {story.scriptures.map((item, idx) => (
                        <div key={idx} className="bg-white/50 p-4 rounded-xl border border-[#f3ebe2] hover:bg-white transition-colors">
                          <span className="block text-xs font-bold text-[#8b5a42] uppercase tracking-wider mb-1">
                            {item.reference}
                          </span>
                          <p className="text-base text-gray-800 italic leading-relaxed">
                            「{item.content}」
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 靈魂視角 */}
                <div className="mb-10">
                  <h4 className="text-xl font-bold text-[#2c1e16] mb-4 flex items-center gap-2 font-serif">
                    <Lightbulb className="w-6 h-6 text-[#8b5a42]" /> {t.tagInsight}
                  </h4>
                  <p>{story.insight_section}</p>
                </div>

                {/* 今日微行動 */}
                <div className="bg-[#fdf8f6] p-6 sm:p-8 rounded-2xl border border-[#f2e8e5]">
                  <h4 className="text-xl font-bold text-[#8b5a42] mb-3 flex items-center gap-2 font-serif">
                    <Coffee className="w-6 h-6" /> {t.tagAction}
                  </h4>
                  <p className="font-medium text-[#2c1e16] whitespace-pre-line">{story.action_section}</p>
                </div>

              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button 
                onClick={() => handleGenerate(inputText)}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-gray-200 text-gray-600 font-bold hover:border-[#8b5a42] hover:text-[#8b5a42] transition-all shadow-sm"
              >
                <RefreshCw className="w-5 h-5" />
                {t.regenerateBtn}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}