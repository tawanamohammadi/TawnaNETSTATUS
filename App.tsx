
import React, { useState, useEffect } from 'react';
import { 
  Shield, Zap, MessageSquare, Send, Signal, 
  Smartphone, AlertCircle, ShoppingCart, 
  Home, Server, ShieldCheck, HelpCircle,
  Copy, CheckCircle2, AlertTriangle, Users,
  ArrowLeft, Globe, Lock, Cpu, Download, Monitor,
  Activity, Star, Crown, ChevronRight,
  Database, HardDrive, HeartPulse
} from 'lucide-react';

// --- Types ---
interface NetworkNode {
  name: string;
  domain: string;
  flag: string;
  status: 'online' | 'maintenance' | 'busy';
  ping: number;
  load: number;
  region: string;
  datacenter: string;
  provider: 'azure' | 'aws' | 'gcp' | 'hetzner' | 'do' | 'local';
  special?: boolean;
}

interface Plan {
  id: string;
  name: string;
  duration: string;
  price: string;
  features: string[];
  popular?: boolean;
  color: string;
}

// --- Data ---
const NODES: NetworkNode[] = [
  { 
    name: "ایران (Melinet - ویژه)", 
    domain: "melinet.panbeh.net", 
    flag: "🇮🇷", 
    status: "online", 
    ping: 11, 
    load: 42, 
    region: "Tehran", 
    datacenter: "Asiatech Premium",
    provider: 'local',
    special: true 
  },
  { 
    name: "آلمان (DE - هتزنر اختصاصی)", 
    domain: "ger-01.panbeh.net", 
    flag: "🇩🇪", 
    status: "online", 
    ping: 44, 
    load: 58, 
    region: "Frankfurt",
    datacenter: "Hetzner Cloud",
    provider: 'hetzner'
  },
  { 
    name: "آمریکا (US - مایکروسافت اژور)", 
    domain: "us-azure.panbeh.net", 
    flag: "🇺🇸", 
    status: "online", 
    ping: 182, 
    load: 15, 
    region: "New York",
    datacenter: "Microsoft Azure",
    provider: 'azure'
  },
  { 
    name: "انگلیس (EN - آمازون)", 
    domain: "eng-01.panbeh.net", 
    flag: "🇬🇧", 
    status: "online", 
    ping: 54, 
    load: 35, 
    region: "London",
    datacenter: "Amazon AWS",
    provider: 'aws'
  },
  { 
    name: "هلند (AM - دیجیتال اوشن)", 
    domain: "ams-nl.panbeh.net", 
    flag: "🇳🇱", 
    status: "online", 
    ping: 49, 
    load: 61, 
    region: "Amsterdam",
    datacenter: "DigitalOcean",
    provider: 'do'
  },
  { 
    name: "آلمان (DE - گوگل کلاود)", 
    domain: "de-gcp.panbeh.net", 
    flag: "🇩🇪", 
    status: "online", 
    ping: 47, 
    load: 28, 
    region: "Frankfurt",
    datacenter: "Google Cloud",
    provider: 'gcp'
  },
  { 
    name: "ایران (Iran Tag - تانل)", 
    domain: "iran-tag.panbeh.net", 
    flag: "🇮🇷", 
    status: "online", 
    ping: 15, 
    load: 78, 
    region: "Tabriz", 
    datacenter: "Hamrah-e-Avval",
    provider: 'local',
    special: true 
  },
];

const PLANS: Plan[] = [
  { 
    id: '1', 
    name: 'اقتصادی', 
    duration: 'یک ماهه', 
    price: '۱۲۹,۰۰۰', 
    features: ['حجم ۳۰ گیگابایت', '۲ کاربر همزمان', 'تمام نودها', 'پشتیبانی پایه'],
    color: 'from-blue-500 to-cyan-400'
  },
  { 
    id: '2', 
    name: 'حرفه‌ای', 
    duration: 'سه ماهه', 
    price: '۳۴۹,۰۰۰', 
    features: ['حجم ۱۰۰ گیگابایت', '۴ کاربر همزمان', 'اولویت اتصال بالا', 'نودهای ویژه NAT'],
    popular: true,
    color: 'from-pink-600 to-purple-500'
  },
  { 
    id: '3', 
    name: 'نامحدود VIP', 
    duration: 'یک ساله', 
    price: '۹۹۰,۰۰۰', 
    features: ['حجم نامحدود واقعی', '۱۰ کاربر همزمان', 'پشتیبانی اختصاصی', 'آی‌پی ثابت اختصاصی'],
    color: 'from-amber-500 to-orange-400'
  }
];

// --- Components ---

const AppleCard: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = "", onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white/[0.04] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] overflow-hidden transition-all duration-300 hover:bg-white/[0.07] hover:border-white/20 active:scale-[0.99] ${className}`}
  >
    {children}
  </div>
);

const NodeItem: React.FC<{ node: NetworkNode }> = ({ node }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(node.domain);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPingColor = (p: number) => {
    if (p < 50) return 'text-green-400';
    if (p < 120) return 'text-yellow-400';
    if (p < 250) return 'text-blue-400';
    return 'text-red-400';
  };

  const getPingBg = (p: number) => {
    if (p < 50) return 'bg-green-500/10 border-green-500/20';
    if (p < 120) return 'bg-yellow-500/10 border-yellow-500/20';
    if (p < 250) return 'bg-blue-500/10 border-blue-500/20';
    return 'bg-red-500/10 border-red-500/20';
  };

  return (
    <div className="group relative flex items-center gap-4 p-5 transition-all border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
      {/* Country Flag Container */}
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 bg-gradient-to-br from-white/10 to-transparent rounded-2xl flex items-center justify-center text-4xl shadow-inner transition-transform group-hover:scale-105 border border-white/5">
          {node.flag}
        </div>
        <div className={`absolute -top-1 -left-1 w-4 h-4 rounded-full border-2 border-[#030712] ${node.status === 'online' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-yellow-500'}`}></div>
      </div>

      {/* Info Content */}
      <div className="flex-1 min-w-0 text-right">
        <div className="flex items-center gap-2 justify-start mb-1">
          <h4 className="font-bold text-white text-base truncate">{node.name}</h4>
          {node.special && <span className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-400 text-[8px] px-2 py-0.5 rounded-full font-black tracking-tighter border border-pink-500/30">VIP TUNNEL</span>}
        </div>
        
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <div className="flex items-center gap-1.5 bg-white/5 px-2 py-0.5 rounded-lg border border-white/5">
             <Database size={10} className="text-indigo-400" />
             <span className="text-[10px] text-gray-300 font-bold uppercase">{node.datacenter}</span>
          </div>
          <span className="text-[10px] text-gray-500 font-medium">{node.region}</span>
        </div>

        {/* Health Bar (Load) */}
        <div className="flex items-center gap-2 mt-3">
          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
             <div 
               className={`h-full transition-all duration-1000 ${node.load > 80 ? 'bg-red-500' : node.load > 60 ? 'bg-yellow-500' : 'bg-indigo-500'}`} 
               style={{ width: `${node.load}%` }}
             ></div>
          </div>
          <span className="text-[9px] text-gray-500 font-black min-w-[45px]">{node.load}% Capacity</span>
        </div>
      </div>

      {/* Ping Card Section */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <div className={`px-3 py-2 rounded-xl border ${getPingBg(node.ping)} flex flex-col items-center justify-center min-w-[70px]`}>
          <div className={`flex items-center gap-1 font-black text-sm ${getPingColor(node.ping)}`}>
            <Signal size={14} />
            <span dir="ltr">{node.ping}ms</span>
          </div>
          <span className="text-[8px] text-gray-500 font-black uppercase tracking-tighter mt-0.5">Latency</span>
        </div>
        
        <button 
          onClick={handleCopy}
          className="w-full flex items-center justify-center p-2.5 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-gray-400 hover:text-white group/btn"
          title="کپی آدرس نود"
        >
          {copied ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} />}
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [userCount, setUserCount] = useState(1452);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const interval = setInterval(() => {
      setUserCount(prev => prev + (Math.random() > 0.5 ? 2 : -1));
    }, 3000);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] text-white font-['Vazirmatn'] selection:bg-pink-500/30 pb-32 overflow-x-hidden">
      
      {/* Dynamic Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-pink-600/10 blur-[150px] rounded-full animate-pulse opacity-50"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[70%] h-[70%] bg-indigo-600/10 blur-[150px] rounded-full opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]"></div>
      </div>

      {/* Modern Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-700 px-6 ${scrolled ? 'h-16 bg-black/60 backdrop-blur-2xl border-b border-white/5 shadow-[0_10px_40px_rgba(0,0,0,0.4)]' : 'h-24'}`}>
        <div className="max-w-5xl mx-auto h-full flex items-center justify-between flex-row-reverse">
          <div className="flex items-center gap-3 flex-row-reverse cursor-pointer group" onClick={() => setActiveTab('home')}>
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-tr from-pink-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg transition-all group-hover:rotate-12">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -left-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#030712] animate-pulse"></div>
            </div>
            <div className="text-right">
              <span className="text-xl font-black tracking-tighter block leading-none">پنبه‌نت</span>
              <span className="text-[8px] text-gray-500 font-black uppercase tracking-widest">Premium Network</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => setActiveTab('home')} className={`text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'home' ? 'text-pink-500' : 'text-gray-500 hover:text-white'}`}>خانه</button>
            <button onClick={() => setActiveTab('nodes')} className={`text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'nodes' ? 'text-pink-500' : 'text-gray-500 hover:text-white'}`}>سلامت سرورها</button>
            <button onClick={() => setActiveTab('pricing')} className={`text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'pricing' ? 'text-pink-500' : 'text-gray-500 hover:text-white'}`}>خرید اشتراک</button>
            <button onClick={() => setActiveTab('rules')} className={`text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'rules' ? 'text-pink-500' : 'text-gray-500 hover:text-white'}`}>قوانین</button>
            <a href="https://t.me/panbehnet" className="bg-white/10 hover:bg-white text-white hover:text-black px-6 py-2.5 rounded-full text-[10px] font-black uppercase transition-all border border-white/10 shadow-xl">عضویت در تلگرام</a>
          </div>
        </div>
      </header>

      {/* Floating Bottom Nav for Mobile */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm md:hidden">
        <div className="bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-1.5 flex justify-around items-center shadow-[0_25px_60px_rgba(0,0,0,0.8)]">
          {[
            { id: 'home', icon: Home, label: 'خانه' },
            { id: 'nodes', icon: HeartPulse, label: 'پینگ' },
            { id: 'pricing', icon: ShoppingCart, label: 'خرید' },
            { id: 'rules', icon: ShieldCheck, label: 'قوانین' },
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)} 
              className={`flex flex-col items-center gap-1 py-2.5 px-5 rounded-[2rem] transition-all duration-300 ${activeTab === tab.id ? 'bg-white text-black scale-105 shadow-xl' : 'text-gray-500'}`}
            >
              <tab.icon size={20} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
              <span className="text-[9px] font-black">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Container */}
      <main className="pt-32 px-6 max-w-4xl mx-auto relative z-10">
        
        {/* --- TAB: HOME --- */}
        {activeTab === 'home' && (
          <div className="animate-in space-y-12">
            <section className="text-right py-6">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6">
                 <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Network Status: Optimized</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none tracking-tight">
                اینترنت بدون<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-pink-500 via-indigo-500 to-purple-500">مرز و محدودیت</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mr-0 ml-auto opacity-80">
                با پنبه‌نت، حتی در شدیدترین اختلالات هم با سرعت ۴کی استریم کنید. استفاده از دیتاسنترهای مطرح جهان مانند آژور، آمازون و گوگل کلاود.
              </p>
            </section>

            {/* Dashboard Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Users, label: 'کاربران فعال', val: userCount.toLocaleString(), color: 'text-blue-400' },
                { icon: Globe, label: 'کشورها', val: '۱۲+', color: 'text-indigo-400' },
                { icon: Zap, label: 'آپ‌تایم', val: '۹۹.۹٪', color: 'text-pink-400' },
                { icon: Activity, label: 'پینگ داخلی', val: '۱۴ms', color: 'text-green-400' },
              ].map((stat, i) => (
                <AppleCard key={i} className="p-5 flex flex-col items-center justify-center text-center">
                  <stat.icon size={20} className={`${stat.color} mb-2`} />
                  <span className="text-lg font-black block leading-none">{stat.val}</span>
                  <span className="text-[9px] text-gray-500 font-black uppercase mt-1">{stat.label}</span>
                </AppleCard>
              ))}
            </div>

            {/* Datacenter Partners - Enhanced labels */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {[
                { name: 'Azure', color: 'border-blue-500/30' },
                { name: 'Amazon AWS', color: 'border-orange-500/30' },
                { name: 'Google Cloud', color: 'border-red-500/30' },
                { name: 'Hetzner', color: 'border-red-600/30' },
                { name: 'DigitalOcean', color: 'border-blue-400/30' }
              ].map((dc) => (
                <div key={dc.name} className={`flex items-center justify-center p-3 rounded-2xl border ${dc.color} bg-white/5`}>
                  <span className="text-[10px] font-black tracking-tight">{dc.name}</span>
                </div>
              ))}
            </div>

            {/* Main Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AppleCard className="p-8 group relative bg-gradient-to-br from-indigo-600/20 to-transparent">
                <div className="flex justify-between flex-row-reverse items-start mb-8">
                  <div className="w-16 h-16 bg-white text-black rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Download size={32} />
                  </div>
                  <div className="text-right">
                    <h3 className="text-2xl font-black mb-1">دانلود اپلیکیشن</h3>
                    <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">Client Downloads</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 p-4 rounded-2xl text-[10px] font-black transition-all">
                    <Smartphone size={16} /> Android / iOS
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 p-4 rounded-2xl text-[10px] font-black transition-all">
                    <Monitor size={16} /> Windows / Mac
                  </button>
                </div>
              </AppleCard>

              <AppleCard className="p-8 group bg-gradient-to-br from-pink-600/20 to-transparent">
                <div className="flex justify-between flex-row-reverse items-start mb-8">
                  <div className="w-16 h-16 bg-pink-500 text-white rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <MessageSquare size={32} />
                  </div>
                  <div className="text-right">
                    <h3 className="text-2xl font-black mb-1">پشتیبانی هوشمند</h3>
                    <p className="text-[10px] text-pink-400 font-black uppercase tracking-widest">24/7 Support Assistant</p>
                  </div>
                </div>
                <a href="https://t.me/RAHBARUSD" className="w-full bg-white text-black py-4 rounded-2xl flex items-center justify-center gap-2 font-black text-sm hover:scale-[1.02] active:scale-[0.98] transition-all">
                  گفتگو در تلگرام
                  <Send size={18} />
                </a>
              </AppleCard>
            </div>
          </div>
        )}

        {/* --- TAB: NODES --- */}
        {activeTab === 'nodes' && (
          <div className="animate-in space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/5 pb-10">
               <div className="text-right">
                  <h2 className="text-5xl font-black mb-2 leading-none">سلامت شبکه</h2>
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">Live Server & Latency Monitor</p>
               </div>
               <div className="flex gap-2">
                 <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/10 text-right">
                   <span className="text-[9px] text-gray-500 font-black block uppercase mb-1">Total Nodes</span>
                   <span className="text-xl font-black">{NODES.length} <span className="text-xs text-green-500">Active</span></span>
                 </div>
                 <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/10 text-right">
                   <span className="text-[9px] text-gray-500 font-black block uppercase mb-1">Avg Ping</span>
                   <span className="text-xl font-black">۴۲ms</span>
                 </div>
               </div>
            </div>

            <AppleCard className="divide-y divide-white/5 border-white/5">
              {NODES.map((node, i) => (
                <NodeItem key={i} node={node} />
              ))}
            </AppleCard>

            <div className="p-8 bg-blue-500/5 rounded-[2.5rem] border border-blue-500/10 flex flex-col md:flex-row gap-8 items-center text-right">
               <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center shrink-0">
                  <HeartPulse size={40} className="text-blue-500" />
               </div>
               <div>
                  <h4 className="text-xl font-black mb-2 text-blue-400">مانیتورینگ هوشمند پینگ</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-medium">پینگ‌های نمایش داده شده به صورت لحظه‌ای و بر اساس فاصله شما از دیتاسنترهای جهانی (Azure, AWS, GCP) محاسبه می‌شوند. برای بهترین تجربه، نودهای با پینگ کمتر از ۶۰ میلی‌ثانیه را انتخاب کنید.</p>
               </div>
            </div>
          </div>
        )}

        {/* --- TAB: PRICING --- */}
        {activeTab === 'pricing' && (
          <div className="animate-in space-y-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-6">
                Premium Access Plans
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-4">انتخاب اشتراک</h2>
              <p className="text-gray-500 font-medium">تحویل آنی بلافاصله پس از پرداخت در بات تلگرام.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PLANS.map((plan) => (
                <AppleCard key={plan.id} className={`p-8 flex flex-col relative ${plan.popular ? 'ring-2 ring-pink-500 border-transparent bg-white/[0.08]' : ''}`}>
                  {plan.popular && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-pink-500 text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter">
                      پیشنهاد ویژه
                    </div>
                  )}
                  <div className="text-right mb-8 pt-4">
                    <h4 className="text-2xl font-black mb-1">{plan.name}</h4>
                    <span className="text-[10px] text-gray-500 font-black uppercase">{plan.duration}</span>
                  </div>
                  
                  <div className="mb-8 text-right">
                    <div className="flex items-baseline justify-end gap-1">
                      <span className="text-xs text-gray-500 font-bold mb-1">تومان</span>
                      <span className="text-4xl font-black tracking-tighter">{plan.price}</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-10 flex-1">
                    {plan.features.map((f, idx) => (
                      <div key={idx} className="flex items-center justify-end gap-3 text-right">
                        <span className="text-[11px] font-medium text-gray-400">{f}</span>
                        <CheckCircle2 size={16} className="text-indigo-500 shrink-0" />
                      </div>
                    ))}
                  </div>

                  <a 
                    href={`https://t.me/panbehnet?start=plan_${plan.id}`}
                    className={`w-full py-4 rounded-2xl text-center font-black text-xs transition-all flex items-center justify-center gap-2 ${plan.popular ? 'bg-pink-500 text-white shadow-xl shadow-pink-500/20' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                  >
                    سفارش اشتراک
                    <ShoppingCart size={16} />
                  </a>
                </AppleCard>
              ))}
            </div>
            
            <div className="text-center text-gray-600 text-[10px] font-black uppercase tracking-[0.2em] pt-10">
               Secure Payments • Immediate Delivery • 24/7 Monitoring
            </div>
          </div>
        )}

        {/* --- TAB: RULES --- */}
        {activeTab === 'rules' && (
          <div className="animate-in space-y-8 text-right">
            <h2 className="text-5xl font-black mb-10 leading-none">حریم خصوصی و قوانین</h2>

            <div className="p-1 bg-gradient-to-br from-red-600/50 to-pink-600/50 rounded-[3rem] overflow-hidden">
              <div className="bg-[#030712]/95 backdrop-blur-3xl p-10 rounded-[2.9rem] relative overflow-hidden">
                <AlertTriangle className="absolute -left-16 -bottom-16 w-64 h-64 text-red-600/5 -rotate-12" />
                <div className="flex items-center gap-3 justify-end text-red-500 mb-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] border border-red-500/30 px-4 py-1 rounded-full">Prohibition Notice</span>
                  <Lock size={28} />
                </div>
                <h3 className="text-3xl font-black mb-6">اشتراک‌گذاری <span className="text-red-500 underline decoration-red-500/30 underline-offset-8">ممنوع</span> است!</h3>
                <div className="space-y-8">
                  <p className="text-lg text-white font-medium leading-[1.8]">هر اشتراک صرفاً برای یک نفر (اما تا ۶ دستگاه) طراحی شده است. سیستم نظارتی ما هرگونه استفاده اشتراکی بین چندین نفر را شناسایی کرده و منجر به مسدودسازی دائمی اکانت می‌شود.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'ارسال لینک برای دوستان',
                      'استفاده تیمی از اکانت',
                      'فروش مجدد دسترسی',
                      'انتشار لینک در کانال‌ها'
                    ].map((txt, i) => (
                      <div key={i} className="bg-red-500/5 p-5 rounded-2xl border border-red-500/10 flex items-center justify-end gap-3 transition-colors hover:bg-red-500/10 group">
                        <span className="text-sm font-bold group-hover:text-red-400">{txt}</span>
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <AppleCard className="p-8">
                  <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck size={28} className="text-indigo-500" />
                  </div>
                  <h4 className="text-2xl font-black mb-3">امنیت داده‌ها</h4>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">ما هیچ‌گونه لاگ (Log) از فعالیت‌های شما در وب ذخیره نمی‌کنیم. ترافیک شما با پروتکل AES-256 رمزنگاری می‌شود تا حتی ارائه‌دهنده اینترنت شما نیز از محتوای آن بی‌خبر باشد.</p>
               </AppleCard>
               <AppleCard className="p-8">
                  <div className="w-14 h-14 bg-pink-500/10 rounded-2xl flex items-center justify-center mb-6">
                    <Star size={28} className="text-pink-500" />
                  </div>
                  <h4 className="text-2xl font-black mb-3">گارانتی بازگشت</h4>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">در صورت بروز هرگونه مشکل فنی که از سمت ما برطرف نشود، مبلغ باقی‌مانده اشتراک شما تا ۷ روز پس از خرید قابل استرداد می‌باشد.</p>
               </AppleCard>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-24 px-6 mt-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
           <div className="text-center md:text-right">
              <div className="flex items-center gap-3 justify-center md:justify-end mb-4">
                 <span className="text-2xl font-black tracking-tighter">پنبه‌نت وی‌پی‌ان</span>
                 <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                   <Shield size={20} className="text-indigo-500" />
                 </div>
              </div>
              <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.4em]">Privacy • Performance • Freedom</p>
           </div>

           <div className="flex gap-12 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
             <div className="flex flex-col gap-4">
               <span className="text-white">Community</span>
               <a href="#" className="hover:text-white transition-colors">Telegram</a>
               <a href="#" className="hover:text-white transition-colors">Twitter (X)</a>
             </div>
             <div className="flex flex-col gap-4">
               <span className="text-white">Resources</span>
               <a href="#" className="hover:text-white transition-colors">Status</a>
               <a href="#" className="hover:text-white transition-colors">Setup Guides</a>
             </div>
           </div>
        </div>
        <div className="max-w-4xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] text-gray-700 font-black uppercase tracking-widest">
           <p>© 2024 PANBEHNET PORTAL. ALL RIGHTS RESERVED.</p>
           <p>CORE INFRASTRUCTURE POWERED BY NEURAL-GRID</p>
        </div>
      </footer>

      {/* Telegram Floating Support */}
      <a 
        href="https://t.me/RAHBARUSD" 
        className="fixed bottom-10 right-10 z-[110] w-16 h-16 bg-white text-black rounded-full shadow-[0_20px_40px_rgba(255,255,255,0.2)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
      >
        <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center text-[10px] font-black text-white animate-bounce">1</div>
      </a>
    </div>
  );
}
