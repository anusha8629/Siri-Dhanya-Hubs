/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  ChefHat, 
  HeartPulse, 
  Store, 
  ChevronLeft, 
  Globe, 
  User, 
  Search, 
  Heart, 
  ArrowUpRight, 
  ArrowDownRight,
  Loader2,
  Sprout,
  Info,
  MapPin,
  Phone
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Language, UserRole, Millet, MandiPrice } from './types';
import { MILLETS, MANDI_PRICES, FPOS, TRANSLATIONS } from './constants';
import { cn, formatCurrency } from './lib/utils';
import { generateMilletRecipe, GeneratedRecipe, getFarmingTips, generateRecipeImage } from './services/geminiService';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [role, setRole] = useState<UserRole | null>(null);
  const [currentModule, setCurrentModule] = useState<string>('home');
  const [favorites, setFavorites] = useState<string[]>([]);

  const t = TRANSLATIONS[lang];

  // Persist favorites
  useEffect(() => {
    const saved = localStorage.getItem('millet_favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (id: string) => {
    const newFavs = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('millet_favorites', JSON.stringify(newFavs));
  };

  const navTo = (mod: string) => setCurrentModule(mod);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-[#E0E0E0]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-750 bg-[#111]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div 
            className="flex cursor-pointer items-center gap-2"
            onClick={() => navTo('home')}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-600 text-white shadow-lg shadow-blue-900/20">
              <Sprout size={24} />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold leading-none tracking-tight text-white">SIRI-DHANYA</h1>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">Hub Karnataka</p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
             <button 
              onClick={() => setLang(l => l === 'en' ? 'kn' : 'en')}
              className="group flex items-center gap-2 rounded border border-[#222] bg-[#1a1a1a] px-3 py-1.5 text-xs font-medium text-[#888] transition-all hover:bg-[#222] hover:text-white"
            >
              <Globe size={14} className="text-[#555] group-hover:text-blue-400" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>
            {role && (
               <button 
                onClick={() => setRole(null)}
                className="flex items-center gap-2 rounded bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-all hover:bg-blue-700"
              >
                <User size={14} />
                <span className="hidden sm:inline capitalize">{role}</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
        <AnimatePresence mode="wait">
          {!role ? (
            <motion.div 
              key="onboarding"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Onboarding
                lang={lang}
                onSelect={(r: UserRole) => setRole(r)}
              />
            </motion.div>
          ) : (
            <div key="content">
               {currentModule !== 'home' && (
                <button 
                  onClick={() => navTo('home')}
                  className="mb-6 flex items-center gap-2 text-sm font-medium text-earth-600 transition-colors hover:text-millet-600"
                >
                  <ChevronLeft size={16} />
                  {t.back}
                </button>
              )}

              {currentModule === 'home' && <Dashboard lang={lang} role={role} navTo={navTo} />}
              {currentModule === 'mandi' && <MandiWatch lang={lang} />}
              {currentModule === 'recipe' && <RecipeLab lang={lang} favorites={favorites} toggleFavorite={toggleFavorite} />}
              {currentModule === 'health' && <HealthBenefits lang={lang} />}
              {currentModule === 'fpo' && <FPODirectory lang={lang} />}
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-750 bg-[#111] px-4 py-8 text-center">
        <p className="font-display text-sm font-medium text-[#555]">
           © 2024 Siri-Dhanya Hub • Dedicated to Millet Farmers of Karnataka
        </p>
      </footer>
    </div>
  );
}

function Onboarding({ lang, onSelect }: { lang: Language; onSelect: (role: UserRole) => void }) {
  const t = TRANSLATIONS[lang];
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex min-h-[60vh] flex-col items-center justify-center text-center"
    >
      <div className="mb-12">
        <h2 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          {t.welcome}
        </h2>
        <p className="mt-4 text-lg font-medium text-[#888] sm:text-xl">
          {t.tagline}
        </p>
      </div>

      <div className="grid w-full max-w-2xl gap-6 md:grid-cols-2">
        <RoleCard 
          icon={<TrendingUp size={32} />}
          title={t.farmerRole}
          description={lang === 'en' ? 'Get market prices and farming tips.' : 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಮತ್ತು ಕೃಷಿ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ.'}
          onClick={() => onSelect('farmer')}
          variant="primary"
        />
        <RoleCard 
          icon={<ChefHat size={32} />}
          title={t.consumerRole}
          description={lang === 'en' ? 'Discover healthy recipes and benefits.' : 'ಆರೋಗ್ಯಕರ ಇವುಗಳು ಮತ್ತು ಪ್ರಯೋಜನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.'}
          onClick={() => onSelect('consumer')}
          variant="secondary"
        />
      </div>
    </motion.div>
  );
}

function RoleCard({ icon, title, description, onClick, variant }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "group flex flex-col items-center rounded-lg border border-[#222] p-8 transition-all hover:border-[#333] hover:bg-[#1a1a1a] active:scale-[0.98]",
        variant === 'primary' 
          ? "bg-[#111]" 
          : "bg-[#111]"
      )}
    >
      <div className={cn(
        "mb-6 flex h-16 w-16 items-center justify-center rounded transition-transform group-hover:rotate-12",
        variant === 'primary' ? "bg-blue-600 text-white" : "bg-[#222] text-[#888]"
      )}>
        {icon}
      </div>
      <h3 className="font-display text-xl font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm text-[#888] leading-relaxed">{description}</p>
    </button>
  );
}

function Dashboard({ lang, role, navTo }: { lang: Language; role: UserRole; navTo: (m: string) => void }) {
  const t = TRANSLATIONS[lang];
  
  const modules = [
    { id: 'mandi', title: t.mandiWatch, icon: <TrendingUp size={20} />, color: 'bg-emerald-900/30 text-emerald-400 border border-emerald-800', roles: ['farmer', 'fpo'] },
    { id: 'recipe', title: t.recipeLab, icon: <ChefHat size={20} />, color: 'bg-amber-900/30 text-amber-400 border border-amber-800', roles: ['consumer'] },
    { id: 'health', title: t.healthBenefits, icon: <HeartPulse size={20} />, color: 'bg-rose-900/30 text-rose-400 border border-rose-800', roles: ['consumer', 'farmer'] },
    { id: 'fpo', title: t.directBuy, icon: <Store size={20} />, color: 'bg-sky-900/30 text-sky-400 border border-sky-800', roles: ['farmer', 'consumer', 'fpo'] },
  ];

  const filteredModules = modules.filter(m => m.roles.includes(role));

  return (
    <div className="py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold text-white">Home Dashboard</h2>
          <p className="text-[#888]">Access your tools and millet insights.</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredModules.map((mod, idx) => (
          <motion.button
            key={mod.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => navTo(mod.id)}
            className="group relative flex flex-col gap-4 rounded bg-[#111] p-6 text-left border border-[#222] transition-colors hover:bg-[#181818]"
          >
            <div className={cn("flex h-10 w-10 items-center justify-center rounded px-2 py-0.5 text-xs font-medium", mod.color)}>
              {mod.icon}
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{mod.title}</h3>
              <p className="mt-1 text-sm text-[#555]">
                {mod.id === 'mandi' && 'Live prices & trends'}
                {mod.id === 'recipe' && 'AI Cooking guide'}
                {mod.id === 'health' && 'Nutritional wisdom'}
                {mod.id === 'fpo' && 'Connect with organizations'}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function MandiWatch({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const [selectedMillet, setSelectedMillet] = useState(MILLETS[0].id);
  const [tips, setTips] = useState<string>('');
  const [loadingTips, setLoadingTips] = useState(false);

  useEffect(() => {
    async function loadTips() {
      setLoadingTips(true);
      try {
        const res = await getFarmingTips(selectedMillet, lang);
        setTips(res);
      } finally {
        setLoadingTips(false);
      }
    }
    loadTips();
  }, [selectedMillet, lang]);

  const prices = MANDI_PRICES.filter(p => p.milletId === selectedMillet);

  // Generate mock trend data
  const trendData = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => ({
      date: `May ${10 + i}`,
      price: Math.floor(Math.random() * 500) + 4000
    }));
  }, [selectedMillet]);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Left: Price List */}
        <div className="flex-1 space-y-6">
          <div className="rounded bg-[#111] p-6 border border-[#222]">
            <h3 className="mb-6 font-display text-xl font-bold text-white">{t.mandiWatch}</h3>
            
            <div className="mb-6 flex flex-wrap gap-2">
              {MILLETS.map(m => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMillet(m.id)}
                  className={cn(
                    "rounded px-4 py-2 text-sm font-bold transition-all",
                    selectedMillet === m.id 
                      ? "bg-blue-600 text-white shadow-md shadow-blue-900/20" 
                      : "bg-[#181818] text-[#888] hover:bg-[#222] hover:text-white border border-[#222]"
                  )}
                >
                  {m.name[lang]}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {prices.map(price => (
                <div key={price.id} className="flex items-center justify-between rounded border border-[#222] p-4 bg-[#0A0A0A] hover:bg-[#151515]">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-[#181818] text-[#555]">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-white">{price.city[lang]}</p>
                      <p className="text-[10px] uppercase tracking-wider text-[#555]">{price.lastUpdated}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-lg font-bold text-blue-400">{formatCurrency(price.price)}</p>
                    <div className={cn("mt-0.5 flex items-center justify-end gap-1 text-[10px] font-bold", 
                      price.trend === 'up' ? "text-emerald-500" : price.trend === 'down' ? "text-rose-500" : "text-amber-500"
                    )}>
                      {price.trend === 'up' ? <ArrowUpRight size={10} /> : price.trend === 'down' ? <ArrowDownRight size={10} /> : null}
                      {price.trend.toUpperCase()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Farming Tips (Extra Feature) */}
          <div className="rounded bg-[#1A1A1A] p-6 text-[#E0E0E0] border border-[#333]">
            <div className="mb-4 flex items-center gap-2">
              <Info size={20} className="text-blue-400" />
              <h4 className="font-display font-bold uppercase tracking-widest text-[#555]">Farmer Intelligence</h4>
            </div>
            {loadingTips ? (
              <div className="flex h-20 items-center justify-center">
                <Loader2 className="animate-spin text-blue-400" />
              </div>
            ) : (
              <div className="text-sm text-[#888] leading-relaxed italic">
                {tips}
              </div>
            )}
          </div>
        </div>

        {/* Right: Charts */}
        <div className="w-full lg:w-[400px]">
          <div className="h-full rounded bg-[#111] p-6 border border-[#222]">
            <h3 className="mb-6 font-display text-xl font-bold text-white">{t.priceTrend}</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#555' }} 
                  />
                  <YAxis 
                    hide 
                    domain={['dataMin - 100', 'dataMax + 100']} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', borderRadius: '4px', border: '1px solid #333', boxShadow: 'none' }}
                    itemStyle={{ color: '#E0E0E0' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#2563eb" 
                    strokeWidth={2} 
                    dot={{ fill: '#2563eb', strokeWidth: 0, r: 3 }} 
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 rounded bg-[#0A0A0A] p-4 border border-[#222]">
               <div className="text-center">
                 <p className="text-xs font-bold uppercase tracking-widest text-[#555]">{t.currentPrice}</p>
                 <p className="mt-1 font-display text-3xl font-extrabold text-blue-400">{formatCurrency(prices[0]?.price || 0)}</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecipeLab({ lang, favorites, toggleFavorite }: { lang: Language; favorites: string[]; toggleFavorite: (id: string) => void }) {
  const t = TRANSLATIONS[lang];
  const [selectedMillet, setSelectedMillet] = useState(MILLETS[0].id);
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState<GeneratedRecipe | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await generateMilletRecipe(selectedMillet, lang);
      const imageUrl = await generateRecipeImage(res.title, res.milletType);
      setRecipe({ ...res, imageUrl: imageUrl || undefined });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-20">
       <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-4xl font-bold text-white">{t.recipeLab}</h2>
          <p className="text-[#888]">AI-powered cooking with Karnataka's superfoods.</p>
        </div>
        
        <div className="flex gap-2">
            <select 
              value={selectedMillet}
              onChange={(e) => setSelectedMillet(e.target.value)}
              className="rounded border border-[#333] bg-[#111] px-4 py-2 font-bold text-white focus:ring-1 focus:ring-blue-500 outline-none"
            >
              {MILLETS.map(m => (
                <option key={m.id} value={m.id}>{m.name[lang]}</option>
              ))}
            </select>
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="flex items-center gap-2 rounded bg-blue-600 px-6 py-2 font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : <ChefHat size={20} />}
              {t.generateRecipe}
            </button>
        </div>
      </div>

      <AnimatePresence>
        {recipe ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="overflow-hidden rounded border border-[#222] bg-[#0F0F0F]"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-video lg:aspect-auto">
                <img 
                  src={recipe.imageUrl || `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800`} 
                  alt={recipe.title} 
                  className="h-full w-full object-cover grayscale opacity-50 transition-all hover:grayscale-0 hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute left-6 top-6 flex gap-2">
                  <span className="rounded bg-[#1a1a1a]/90 px-3 py-1 text-xs font-bold text-[#888] border border-[#333]">
                    {recipe.milletType}
                  </span>
                  <span className="rounded bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                    {recipe.prepTime}
                  </span>
                </div>
              </div>

              <div className="p-8 lg:p-12">
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-4xl font-extrabold tracking-tight text-white">{recipe.title}</h3>
                  <button 
                    onClick={() => toggleFavorite(recipe.title)}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded border transition-all",
                      favorites.includes(recipe.title) ? "border-blue-900/30 bg-blue-900/20 text-blue-400" : "border-[#222] bg-[#111] text-[#555]"
                    )}
                  >
                    <Heart size={20} fill={favorites.includes(recipe.title) ? "currentColor" : "none"} />
                  </button>
                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest text-[#555] flex items-center gap-2">
                      {t.ingredients}
                    </h4>
                    <ul className="space-y-3">
                      {recipe.ingredients.map((ing, i) => (
                        <li key={i} className="flex gap-3 text-sm text-[#888]">
                          <span className="font-bold text-blue-600">•</span>
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest text-[#555] flex items-center gap-2">
                      {t.instructions}
                    </h4>
                    <ol className="space-y-4">
                      {recipe.instructions.map((step, i) => (
                        <li key={i} className="flex gap-4 text-sm leading-relaxed text-[#888]">
                          <span className="text-xs font-bold text-[#555]">
                            {String(i + 1).padStart(2, '0')}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center rounded border border-dashed border-[#222] bg-[#111]/30 text-center">
            <div className="mb-4 rounded bg-[#181818] p-4 text-[#333]">
              <ChefHat size={48} />
            </div>
            <p className="text-sm font-medium text-[#555]">Ready to cook? Select a millet and start the AI Lab.</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HealthBenefits({ lang }: { lang: Language }) {
  return (
    <div className="space-y-8 pb-20">
      <div>
        <h2 className="font-display text-4xl font-bold text-white">Millet Wisdom</h2>
        <p className="text-[#888]">Why millets are the future of nutrition.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {MILLETS.map(m => (
          <div key={m.id} className="rounded border border-[#222] bg-[#111] p-6">
            <h3 className="font-display text-xl font-bold text-white">{m.name[lang]}</h3>
            <p className="mt-2 text-[10px] font-semibold italic text-blue-500/80 uppercase tracking-widest">{m.scientificName}</p>
            <p className="mt-4 text-sm text-[#888] leading-relaxed">{m.description[lang]}</p>
            
            <div className="mt-6 flex flex-wrap gap-2">
              {m.benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-2 rounded bg-[#0A0A0A] px-3 py-1.5 text-[10px] font-bold text-[#666] border border-[#222]">
                  <HeartPulse size={10} className="text-blue-500" />
                  {b[lang]}
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 border-t border-[#222] pt-6">
              <Nutrient metric="Protein" value={m.nutritionalInfo.protein} />
              <Nutrient metric="Fiber" value={m.nutritionalInfo.fiber} />
              <Nutrient metric="GI Index" value={String(m.nutritionalInfo.giIndex)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Nutrient({ metric, value }: { metric: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-[9px] font-bold uppercase tracking-widest text-[#555]">{metric}</p>
      <p className="font-display text-sm font-bold text-[#E0E0E0]">{value}</p>
    </div>
  );
}

function FPODirectory({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  return (
    <div className="space-y-8 pb-20">
      <div>
        <h2 className="font-display text-4xl font-bold text-white">FPO Hub</h2>
        <p className="text-[#888]">Direct farm-to-organization connections in Karnataka.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {FPOS.map(fpo => (
          <div key={fpo.id} className="rounded border border-[#222] bg-[#111] p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">{fpo.name}</h3>
                <p className="flex items-center gap-1 text-sm font-medium text-blue-500">
                  <MapPin size={14} />
                  {fpo.location[lang]}
                </p>
              </div>
              <div className="rounded bg-[#1a1a1a] p-3 text-[#555] border border-[#333]">
                <Store size={24} />
              </div>
            </div>

            <div className="mb-8 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#555]">Available Stock</p>
              {fpo.stock.map((s, i) => (
                <div key={i} className="flex items-center justify-between rounded bg-[#0A0A0A] px-4 py-2 border border-[#222]">
                  <span className="text-sm font-bold text-[#888]">{MILLETS.find(m => m.id === s.milletId)?.name[lang]}</span>
                  <span className="text-xs font-medium text-blue-400">{s.quantity}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button className="flex-1 rounded bg-blue-600 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700">
                {t.requestToBuy}
              </button>
              <a 
                href={`tel:${fpo.contact}`}
                className="flex h-12 w-12 items-center justify-center rounded border border-[#333] text-[#555] transition-all hover:border-blue-500 hover:text-blue-400"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

