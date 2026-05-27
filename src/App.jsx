import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Plus, Trash2, Settings, X, TrendingUp, TrendingDown, Wallet, Download, Upload, BarChart3, Home, PieChart as PieIcon, Check, ChevronDown, ChevronUp, Repeat, Calendar, Tag, Pencil, SlidersHorizontal, ArrowLeft, PiggyBank, AlertTriangle, Sparkles, Target, Search, Camera, FileText, Calculator, Split, Pause, Play, Moon, Sun, Info, ListChecks, Link2, Clock, Lightbulb, Keyboard } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Sector } from 'recharts';

// ============================================================
// CONSTANTS
// ============================================================
const DEFAULT_CATS = [
  { name: 'Salaris', type: 'inkomst', color: '#10b981', emoji: '💰', order: 0, budget: 0 },
  { name: 'Bijverdienste', type: 'inkomst', color: '#34d399', emoji: '💼', order: 1, budget: 0 },
  { name: 'Overig inkomen', type: 'inkomst', color: '#6ee7b7', emoji: '✨', order: 2, budget: 0 },
  { name: 'Boodschappen', type: 'uitgave', color: '#ef4444', emoji: '🛒', order: 3, budget: 350 },
  { name: 'Wonen', type: 'uitgave', color: '#f97316', emoji: '🏠', order: 4, budget: 950 },
  { name: 'Vervoer', type: 'uitgave', color: '#eab308', emoji: '🚗', order: 5, budget: 150 },
  { name: 'Uitgaan', type: 'uitgave', color: '#a855f7', emoji: '🍽️', order: 6, budget: 100 },
  { name: 'Abonnementen', type: 'uitgave', color: '#3b82f6', emoji: '📱', order: 7, budget: 60 },
  { name: 'Gezondheid', type: 'uitgave', color: '#06b6d4', emoji: '💊', order: 8, budget: 50 },
  { name: 'Cadeaus', type: 'uitgave', color: '#ec4899', emoji: '🎁', order: 9, budget: 30 },
  { name: 'Kleding', type: 'uitgave', color: '#8b5cf6', emoji: '👕', order: 10, budget: 50 },
  { name: 'Overig', type: 'uitgave', color: '#6b7280', emoji: '📦', order: 11, budget: 0 },
  { name: 'Sparen', type: 'sparen', color: '#6366f1', emoji: '🐖', order: 12, budget: 0 },
];

const EMOJI_OPTIONS = ['🛒','🏠','🚗','🍽️','📱','💊','🎁','👕','📦','⚡','✈️','🎬','☕','🐖','🎮','💪','📚','🏦','💇','🚌'];
const COLOR_OPTIONS = ['#ef4444','#f97316','#f59e0b','#eab308','#84cc16','#10b981','#14b8a6','#06b6d4','#3b82f6','#6366f1','#a855f7','#ec4899','#f43f5e','#6b7280'];
const GOAL_EMOJIS = ['🏖️','🏠','🚗','💍','🎓','🎁','💻','📷','🎸','🛫','🏥','🐶'];

const FALLBACK_CAT = { name: 'Overig', type: 'uitgave', color: '#6b7280', emoji: '📦', order: 999 };

const MONTHS_NL = ['Januari','Februari','Maart','April','Mei','Juni','Juli','Augustus','September','Oktober','November','December'];
const MONTHS_SHORT = ['Jan','Feb','Mrt','Apr','Mei','Jun','Jul','Aug','Sep','Okt','Nov','Dec'];

const TYPE_LABEL = { inkomst: 'Inkomst', uitgave: 'Uitgave', sparen: 'Sparen' };

const ACCENT_THEMES = {
  emerald: { name: 'Smaragd', from: 'from-emerald-600', to: 'to-emerald-800', solid: 'bg-emerald-600', solidActive: 'active:bg-emerald-700', text: 'text-emerald-600', textDark: 'text-emerald-400', bgLight: 'bg-emerald-50', bgLightDark: 'bg-emerald-900', border: 'border-emerald-500', ring: 'ring-emerald-500', hex: '#059669' },
  blue: { name: 'Blauw', from: 'from-blue-600', to: 'to-indigo-800', solid: 'bg-blue-600', solidActive: 'active:bg-blue-700', text: 'text-blue-600', textDark: 'text-blue-400', bgLight: 'bg-blue-50', bgLightDark: 'bg-blue-900', border: 'border-blue-500', ring: 'ring-blue-500', hex: '#2563eb' },
  violet: { name: 'Paars', from: 'from-violet-600', to: 'to-purple-800', solid: 'bg-violet-600', solidActive: 'active:bg-violet-700', text: 'text-violet-600', textDark: 'text-violet-400', bgLight: 'bg-violet-50', bgLightDark: 'bg-violet-900', border: 'border-violet-500', ring: 'ring-violet-500', hex: '#7c3aed' },
  rose: { name: 'Roos', from: 'from-rose-600', to: 'to-pink-800', solid: 'bg-rose-600', solidActive: 'active:bg-rose-700', text: 'text-rose-600', textDark: 'text-rose-400', bgLight: 'bg-rose-50', bgLightDark: 'bg-rose-900', border: 'border-rose-500', ring: 'ring-rose-500', hex: '#e11d48' },
  amber: { name: 'Amber', from: 'from-amber-500', to: 'to-orange-700', solid: 'bg-amber-600', solidActive: 'active:bg-amber-700', text: 'text-amber-600', textDark: 'text-amber-400', bgLight: 'bg-amber-50', bgLightDark: 'bg-amber-900', border: 'border-amber-500', ring: 'ring-amber-500', hex: '#d97706' },
  slate: { name: 'Grafiet', from: 'from-slate-700', to: 'to-slate-900', solid: 'bg-slate-700', solidActive: 'active:bg-slate-800', text: 'text-slate-700', textDark: 'text-slate-300', bgLight: 'bg-slate-100', bgLightDark: 'bg-slate-800', border: 'border-slate-700', ring: 'ring-slate-700', hex: '#334155' },
};

const CURRENCIES = [
  { code: 'EUR', symbol: '€', locale: 'nl-NL' },
  { code: 'USD', symbol: '$', locale: 'en-US' },
  { code: 'GBP', symbol: '£', locale: 'en-GB' },
  { code: 'CHF', symbol: 'CHF', locale: 'de-CH' },
  { code: 'JPY', symbol: '¥', locale: 'ja-JP' },
];

// Bottom-safe-area + extra buffer (~0.5cm tilt) so iPhone home indicator zone is never hit
const SAFE_BOTTOM = 'calc(env(safe-area-inset-bottom, 0px) + 0.5rem)';
const FAB_BOTTOM = 'calc(5rem + env(safe-area-inset-bottom, 0px) + 0.5rem)';
const TOAST_BOTTOM = 'calc(9rem + env(safe-area-inset-bottom, 0px) + 0.5rem)';
const MAIN_PB = 'calc(6rem + env(safe-area-inset-bottom, 0px) + 0.5rem)';

// ============================================================
// HOOKS
// ============================================================
function useLocalStorage(key, initial, migrate) {
  const [value, setValue] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      if (s) {
        const parsed = JSON.parse(s);
        return migrate ? migrate(parsed) : parsed;
      }
    } catch (e) {}
    return typeof initial === 'function' ? initial() : initial;
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }, [key, value]);
  return [value, setValue];
}

function useKeyboardShortcuts(handlers, deps) {
  useEffect(() => {
    const onKey = (e) => {
      const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName);
      if (inField) {
        if (e.key === 'Escape') e.target.blur();
        return;
      }
      const cmd = e.metaKey || e.ctrlKey;
      for (const [combo, fn] of Object.entries(handlers)) {
        const parts = combo.toLowerCase().split('+');
        const wantCmd = parts.includes('cmd') || parts.includes('ctrl');
        const wantShift = parts.includes('shift');
        const key = parts[parts.length - 1];
        if (e.key.toLowerCase() === key && (!!wantCmd === !!cmd) && (!!wantShift === !!e.shiftKey)) {
          e.preventDefault();
          fn(e);
          return;
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, deps);
}

// ============================================================
// HELPERS
// ============================================================
const fmtFactory = (settings) => (n) => {
  const cur = CURRENCIES.find(c => c.code === settings.currency) || CURRENCIES[0];
  return new Intl.NumberFormat(cur.locale, { style: 'currency', currency: cur.code, minimumFractionDigits: 2 }).format(n);
};
const fmtShortFactory = (settings) => (n) => {
  const cur = CURRENCIES.find(c => c.code === settings.currency) || CURRENCIES[0];
  return new Intl.NumberFormat(cur.locale, { style: 'currency', currency: cur.code, maximumFractionDigits: 0 }).format(Math.round(n));
};
const fmtAxis = (n) => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 0 }).format(n);

const todayStr = () => new Date().toISOString().split('T')[0];
const yesterdayStr = () => {
  const d = new Date(); d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
};
const findCat = (name, cats) => cats.find(c => c.name === name) || cats[cats.length - 1] || FALLBACK_CAT;
const uid = () => Date.now() + Math.floor(Math.random() * 10000);

const getBudgetMonth = (dateStr, startDay) => {
  const d = new Date(dateStr);
  const day = d.getDate();
  let month = d.getMonth();
  let year = d.getFullYear();
  if (day < startDay) {
    month -= 1;
    if (month < 0) { month = 11; year -= 1; }
  }
  return { month, year };
};

const getBudgetMonthRange = (year, month, startDay) => {
  const start = new Date(year, month, startDay);
  const end = new Date(year, month + 1, startDay);
  end.setDate(end.getDate() - 1);
  return { start, end };
};

const getWeekRange = (date, weekStart) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day - weekStart + 7) % 7;
  const start = new Date(d); start.setDate(d.getDate() - diff); start.setHours(0,0,0,0);
  const end = new Date(start); end.setDate(start.getDate() + 6); end.setHours(23,59,59,999);
  return { start, end };
};

const getTransactionsForBudgetMonth = (transactions, month, year, startDay) => {
  const real = transactions.filter(t => {
    const bm = getBudgetMonth(t.date, startDay);
    return bm.month === month && bm.year === year;
  });

  const virtual = [];
  const curIdx = year * 12 + month;

  transactions.forEach(t => {
    if (!t.recurring || t.recurringPaused) return;
    const origBm = getBudgetMonth(t.date, startDay);
    const origIdx = origBm.year * 12 + origBm.month;
    if (curIdx <= origIdx) return;

    const origDate = new Date(t.date);
    const origDay = origDate.getDate();

    let calMonth = month;
    let calYear = year;
    if (origDay < startDay) {
      calMonth += 1;
      if (calMonth > 11) { calMonth = 0; calYear += 1; }
    }

    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const day = Math.min(origDay, daysInMonth);
    const virtualDate = `${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;

    virtual.push({
      ...t,
      id: `${t.id}-v-${year}-${month}`,
      date: virtualDate,
      virtual: true,
      parentId: t.id,
    });
  });

  return [...real, ...virtual];
};

const detectOutliers = (transactions, cats) => {
  const byCat = {};
  transactions.forEach(t => {
    const c = findCat(t.cat, cats);
    if (c.type !== 'uitgave') return;
    if (!byCat[t.cat]) byCat[t.cat] = [];
    byCat[t.cat].push(t.amount);
  });
  const thresholds = {};
  Object.entries(byCat).forEach(([cat, amounts]) => {
    if (amounts.length < 3) return;
    const avg = amounts.reduce((s, a) => s + a, 0) / amounts.length;
    thresholds[cat] = avg * 2.5;
  });
  const set = new Set();
  transactions.forEach(t => {
    const th = thresholds[t.cat];
    if (th && t.amount > th) set.add(t.id);
  });
  return set;
};

const suggestCategory = (desc, transactions, cats, type) => {
  if (!desc || !desc.trim()) return null;
  const q = desc.toLowerCase().trim();
  if (q.length < 2) return null;
  const scores = {};
  transactions.forEach(t => {
    const c = findCat(t.cat, cats);
    if (c.type !== type) return;
    const td = t.desc.toLowerCase();
    let score = 0;
    if (td === q) score = 100;
    else if (td.startsWith(q) || q.startsWith(td)) score = 50;
    else if (td.includes(q) || q.includes(td)) score = 20;
    else {
      const qw = new Set(q.split(/\s+/).filter(w => w.length > 2));
      const tw = new Set(td.split(/\s+/).filter(w => w.length > 2));
      let hits = 0;
      qw.forEach(w => { if (tw.has(w)) hits++; });
      if (hits > 0) score = 10 * hits;
    }
    if (score > 0) scores[t.cat] = (scores[t.cat] || 0) + score;
  });
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return sorted[0]?.[0] || null;
};

const getGoalBalance = (goal, transactions, cats, startDay) => {
  let total = goal.saved || 0;
  const today = new Date(); today.setHours(23,59,59,999);
  const todayBm = getBudgetMonth(todayStr(), startDay);
  const todayIdx = todayBm.year * 12 + todayBm.month;

  transactions.forEach(t => {
    if (t.goalId !== goal.id) return;
    const c = findCat(t.cat, cats);
    if (c.type !== 'sparen') return;
    const txDate = new Date(t.date);
    if (txDate > today) return;
    total += t.amount;
    if (t.recurring && !t.recurringPaused) {
      const bm = getBudgetMonth(t.date, startDay);
      const origIdx = bm.year * 12 + bm.month;
      const months = Math.max(0, todayIdx - origIdx);
      total += months * t.amount;
    }
  });
  return total;
};

const getLinkedTransactions = (goalId, transactions, cats, startDay) => {
  const result = [];
  const todayBm = getBudgetMonth(todayStr(), startDay);
  const todayIdx = todayBm.year * 12 + todayBm.month;
  const today = new Date(); today.setHours(23,59,59,999);

  transactions.forEach(t => {
    if (t.goalId !== goalId) return;
    const c = findCat(t.cat, cats);
    if (c.type !== 'sparen') return;
    const isFuture = new Date(t.date) > today;
    result.push({ ...t, scheduled: isFuture });
    if (t.recurring && !t.recurringPaused) {
      const bm = getBudgetMonth(t.date, startDay);
      const origIdx = bm.year * 12 + bm.month;
      for (let i = origIdx + 1; i <= todayIdx; i++) {
        const year = Math.floor(i / 12);
        const month = i % 12;
        const origDate = new Date(t.date);
        const origDay = origDate.getDate();
        let calMonth = month, calYear = year;
        if (origDay < startDay) { calMonth += 1; if (calMonth > 11) { calMonth = 0; calYear += 1; } }
        const dim = new Date(calYear, calMonth + 1, 0).getDate();
        const day = Math.min(origDay, dim);
        result.push({
          ...t,
          id: `${t.id}-gv-${year}-${month}`,
          date: `${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`,
          virtual: true, parentId: t.id, scheduled: false,
        });
      }
    }
  });
  return result.sort((a, b) => b.date.localeCompare(a.date));
};

const generateInsights = ({ prevStats, currentStats, transactions, cats, goals, fmt, fmtShort, startDay, isCurrent }) => {
  const insights = [];

  Object.entries(currentStats.catTotals).forEach(([cat, amount]) => {
    const c = findCat(cat, cats);
    if (c.type !== 'uitgave' || amount < 30) return;
    const prev = prevStats.catTotals[cat] || 0;
    if (prev > 0 && amount > prev * 1.3) {
      const pct = Math.round((amount / prev - 1) * 100);
      insights.push({
        priority: 3, type: 'warning', icon: '📈',
        title: `${c.emoji} ${cat} stijgt`,
        text: `${pct}% meer dan vorige periode (${fmtShort(amount)} vs ${fmtShort(prev)})`,
        color: '#f59e0b',
      });
    } else if (prev > amount * 1.5 && amount > 0) {
      const pct = Math.round((1 - amount / prev) * 100);
      insights.push({
        priority: 1, type: 'positive', icon: '📉',
        title: `${c.emoji} ${cat} omlaag`,
        text: `${pct}% minder dan vorige periode — keep it up!`,
        color: '#10b981',
      });
    }
  });

  if (isCurrent) {
    cats.filter(c => c.type === 'uitgave' && c.budget > 0).forEach(c => {
      const spent = currentStats.catTotals[c.name] || 0;
      const pct = (spent / c.budget) * 100;
      const today = new Date();
      const dayOfMonth = today.getDate();
      const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
      const monthProgress = dayOfMonth / daysInMonth;
      
      if (pct > 100) {
        insights.push({
          priority: 4, type: 'warning', icon: '⚠️',
          title: `${c.emoji} ${c.name} over budget`,
          text: `${fmtShort(spent - c.budget)} over (${Math.round(pct)}%)`,
          color: '#ef4444',
        });
      } else if (pct > 80) {
        insights.push({
          priority: 3, type: 'warning', icon: '⚡',
          title: `${c.emoji} ${c.name} bijna op`,
          text: `${Math.round(pct)}% van budget gebruikt`,
          color: '#f59e0b',
        });
      } else if (spent > 0 && monthProgress > 0.2 && spent / monthProgress > c.budget * 1.2) {
        const projected = spent / monthProgress;
        insights.push({
          priority: 2, type: 'info', icon: '🔮',
          title: `${c.emoji} ${c.name}: voorspelling`,
          text: `Op dit tempo eindig je op ~${fmtShort(projected)}`,
          color: '#3b82f6',
        });
      }
    });
  }

  const recurringExpenses = transactions.filter(t => t.recurring && !t.recurringPaused && findCat(t.cat, cats).type === 'uitgave');
  if (recurringExpenses.length >= 3) {
    const total = recurringExpenses.reduce((s, t) => s + t.amount, 0);
    insights.push({
      priority: 1, type: 'info', icon: '🔁',
      title: `${recurringExpenses.length} vaste lasten`,
      text: `Samen ${fmt(total)} per maand`,
      color: '#6366f1',
    });
  }

  goals.forEach(g => {
    if (!g.deadline) return;
    const balance = getGoalBalance(g, transactions, cats, startDay);
    const remaining = g.target - balance;
    if (remaining <= 0) {
      insights.push({
        priority: 2, type: 'positive', icon: '🎉',
        title: `${g.emoji} ${g.name} gehaald!`,
        text: 'Streefbedrag bereikt',
        color: '#10b981',
      });
      return;
    }
    const daysLeft = Math.ceil((new Date(g.deadline) - new Date()) / 86400000);
    if (daysLeft <= 0) return;
    const monthsLeft = Math.max(0.5, daysLeft / 30);
    const neededPerMonth = remaining / monthsLeft;
    
    const recentInleg = transactions
      .filter(t => t.goalId === g.id && findCat(t.cat, cats).type === 'sparen')
      .reduce((s, t) => s + t.amount, 0);
    const months = Math.max(1, transactions.length > 0 ? 3 : 1);
    const avgPerMonth = recentInleg / months;
    
    if (avgPerMonth > 0 && avgPerMonth < neededPerMonth * 0.7) {
      insights.push({
        priority: 3, type: 'warning', icon: '🎯',
        title: `${g.emoji} ${g.name} achter`,
        text: `Nodig: ${fmtShort(neededPerMonth)}/m, huidig: ${fmtShort(avgPerMonth)}/m`,
        color: '#f59e0b',
      });
    } else if (avgPerMonth >= neededPerMonth) {
      insights.push({
        priority: 1, type: 'positive', icon: '✨',
        title: `${g.emoji} ${g.name} op koers`,
        text: 'Je haalt het doel ruim op tijd',
        color: '#10b981',
      });
    }
  });

  const saldoDiff = currentStats.saldo - prevStats.saldo;
  if (prevStats.inkomst > 0 && Math.abs(saldoDiff) > 50) {
    if (saldoDiff > 0) {
      insights.push({
        priority: 2, type: 'positive', icon: '💚',
        title: 'Beter dan vorige periode',
        text: `${fmtShort(saldoDiff)} meer overgehouden`,
        color: '#10b981',
      });
    } else {
      insights.push({
        priority: 2, type: 'warning', icon: '💸',
        title: 'Minder over dan vorige periode',
        text: `${fmtShort(Math.abs(saldoDiff))} minder saldo`,
        color: '#f59e0b',
      });
    }
  }

  return insights.sort((a, b) => b.priority - a.priority).slice(0, 4);
};

// ============================================================
// SAMPLE DATA
// ============================================================
const SAMPLE = [
  { id: 1, date: '2026-05-01', desc: 'Salaris mei', cat: 'Salaris', amount: 2800, recurring: true },
  { id: 2, date: '2026-05-02', desc: 'Albert Heijn', cat: 'Boodschappen', amount: 67.45 },
  { id: 3, date: '2026-05-03', desc: 'Huur', cat: 'Wonen', amount: 950, recurring: true },
  { id: 4, date: '2026-05-05', desc: 'Tankbeurt', cat: 'Vervoer', amount: 65.20 },
  { id: 5, date: '2026-05-07', desc: 'Restaurant', cat: 'Uitgaan', amount: 42.50 },
  { id: 6, date: '2026-05-10', desc: 'Jumbo', cat: 'Boodschappen', amount: 54.80 },
  { id: 7, date: '2026-05-12', desc: 'Netflix', cat: 'Abonnementen', amount: 13.99, recurring: true },
  { id: 8, date: '2026-05-15', desc: 'Freelance', cat: 'Bijverdienste', amount: 350 },
  { id: 9, date: '2026-05-18', desc: 'Sportschool', cat: 'Gezondheid', amount: 29.95, recurring: true },
  { id: 10, date: '2026-05-25', desc: 'Lidl', cat: 'Boodschappen', amount: 48.30 },
  { id: 16, date: '2026-05-02', desc: 'Maandelijks sparen', cat: 'Sparen', amount: 300, recurring: true },
  { id: 11, date: '2026-04-01', desc: 'Salaris april', cat: 'Salaris', amount: 2800 },
  { id: 12, date: '2026-04-15', desc: 'Boodschappen', cat: 'Boodschappen', amount: 180 },
  { id: 13, date: '2026-04-03', desc: 'Huur april', cat: 'Wonen', amount: 950 },
  { id: 17, date: '2026-04-02', desc: 'Sparen april', cat: 'Sparen', amount: 300 },
  { id: 14, date: '2026-03-01', desc: 'Salaris maart', cat: 'Salaris', amount: 2800 },
  { id: 15, date: '2026-03-15', desc: 'Boodschappen', cat: 'Boodschappen', amount: 220 },
  { id: 18, date: '2026-03-02', desc: 'Sparen maart', cat: 'Sparen', amount: 250 },
];

const SAMPLE_GOALS = [
  { id: 1, name: 'Vakantie 2026', target: 1500, saved: 0, deadline: '2026-08-01', emoji: '🏖️', color: '#06b6d4' },
];

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [transactions, setTransactions] = useLocalStorage('bt_tx', SAMPLE);
  const [cats, setCats] = useLocalStorage('bt_cats', DEFAULT_CATS, (parsed) => {
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_CATS;
    parsed.forEach((c, i) => {
      if (c.order === undefined) c.order = i;
      if (c.budget === undefined) c.budget = 0;
    });
    if (!parsed.some(c => c.type === 'sparen')) {
      parsed.push({ name: 'Sparen', type: 'sparen', color: '#6366f1', emoji: '🐖', order: parsed.length, budget: 0 });
    }
    return parsed;
  });
  const [goals, setGoals] = useLocalStorage('bt_goals', SAMPLE_GOALS);
  const [recentDescs, setRecentDescs] = useLocalStorage('bt_recent', {});
  const [settings, setSettings] = useLocalStorage('bt_settings', { startDay: 1, weekStart: 1, currency: 'EUR', accent: 'emerald', darkMode: false, onboarded: false, showInsights: true });

  const [tab, setTab] = useState('home');
  const [periodMode, setPeriodMode] = useState('month');

  const init = getBudgetMonth(todayStr(), settings.startDay);
  const [curMonth, setCurMonth] = useState(init.month);
  const [curYear, setCurYear] = useState(init.year);
  const [yearView, setYearView] = useState(init.year);
  const [weekAnchor, setWeekAnchor] = useState(new Date());

  const [showAdd, setShowAdd] = useState(false);
  const [addPrefill, setAddPrefill] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showCatManager, setShowCatManager] = useState(false);
  const [showRecurring, setShowRecurring] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showSplit, setShowSplit] = useState(null);
  const [selectedTx, setSelectedTx] = useState(null);
  const [showKbdHelp, setShowKbdHelp] = useState(false);
  const [toast, setToast] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(null);
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkSelected, setBulkSelected] = useState([]);

  const accent = ACCENT_THEMES[settings.accent] || ACCENT_THEMES.emerald;
  const dark = settings.darkMode;
  const fmt = useMemo(() => fmtFactory(settings), [settings.currency]);
  const fmtShort = useMemo(() => fmtShortFactory(settings), [settings.currency]);

  const toastTimer = useRef(null);
  const showToast = useCallback((msg, undoAction = null) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, undoAction, id: uid() });
    toastTimer.current = setTimeout(() => setToast(null), undoAction ? 5000 : 2200);
  }, []);

  const sortedCats = useMemo(() => cats.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)), [cats]);

  const isCurrentBudgetMonth = useMemo(() => {
    if (periodMode !== 'month') return false;
    const bm = getBudgetMonth(todayStr(), settings.startDay);
    return curMonth === bm.month && curYear === bm.year;
  }, [periodMode, curMonth, curYear, settings.startDay]);

  const periodInfo = useMemo(() => {
    if (periodMode === 'week') {
      const { start, end } = getWeekRange(weekAnchor, settings.weekStart);
      const label = `${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} – ${end.getDate()} ${MONTHS_SHORT[end.getMonth()]}`;
      return { start, end, label, title: 'Deze week' };
    }
    const range = getBudgetMonthRange(curYear, curMonth, settings.startDay);
    const label = `${range.start.getDate()} ${MONTHS_SHORT[range.start.getMonth()]} – ${range.end.getDate()} ${MONTHS_SHORT[range.end.getMonth()]}`;
    return { start: range.start, end: range.end, label, title: `${MONTHS_NL[curMonth]} ${curYear}` };
  }, [periodMode, weekAnchor, curMonth, curYear, settings.startDay, settings.weekStart]);

  const periodTx = useMemo(() => {
    if (periodMode === 'week') {
      return transactions.filter(t => {
        const d = new Date(t.date);
        return d >= periodInfo.start && d <= periodInfo.end;
      }).sort((a, b) => b.date.localeCompare(a.date));
    }
    return getTransactionsForBudgetMonth(transactions, curMonth, curYear, settings.startDay)
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, periodMode, periodInfo, curMonth, curYear, settings.startDay]);

  const prevPeriodTx = useMemo(() => {
    if (periodMode === 'week') {
      const prev = new Date(periodInfo.start); prev.setDate(prev.getDate() - 7);
      const { start, end } = getWeekRange(prev, settings.weekStart);
      return transactions.filter(t => {
        const d = new Date(t.date);
        return d >= start && d <= end;
      });
    }
    let pm = curMonth - 1, py = curYear;
    if (pm < 0) { pm = 11; py -= 1; }
    return getTransactionsForBudgetMonth(transactions, pm, py, settings.startDay);
  }, [transactions, periodMode, periodInfo, curMonth, curYear, settings.startDay, settings.weekStart]);

  const periodStats = useMemo(() => {
    let inkomst = 0, uitgave = 0, gespaard = 0;
    const catTotals = {};
    periodTx.forEach(t => {
      const c = findCat(t.cat, cats);
      if (c.type === 'inkomst') inkomst += t.amount;
      else if (c.type === 'sparen') gespaard += t.amount;
      else uitgave += t.amount;
      catTotals[t.cat] = (catTotals[t.cat] || 0) + t.amount;
    });
    return { inkomst, uitgave, gespaard, saldo: inkomst - (uitgave + gespaard), catTotals };
  }, [periodTx, cats]);

  const prevStats = useMemo(() => {
    let inkomst = 0, uitgave = 0, gespaard = 0;
    const catTotals = {};
    prevPeriodTx.forEach(t => {
      const c = findCat(t.cat, cats);
      if (c.type === 'inkomst') inkomst += t.amount;
      else if (c.type === 'sparen') gespaard += t.amount;
      else uitgave += t.amount;
      catTotals[t.cat] = (catTotals[t.cat] || 0) + t.amount;
    });
    return { inkomst, uitgave, gespaard, saldo: inkomst - (uitgave + gespaard), catTotals };
  }, [prevPeriodTx, cats]);

  const insights = useMemo(() => {
    if (!settings.showInsights) return [];
    return generateInsights({
      prevStats, currentStats: periodStats, transactions, cats: sortedCats, goals,
      fmt, fmtShort, startDay: settings.startDay, isCurrent: isCurrentBudgetMonth,
    });
  }, [settings.showInsights, prevStats, periodStats, transactions, sortedCats, goals, fmt, fmtShort, settings.startDay, isCurrentBudgetMonth]);

  const availableBalance = useMemo(() => {
    if (!isCurrentBudgetMonth) return null;
    const today = new Date(); today.setHours(23, 59, 59, 999);
    let upcoming = 0;
    periodTx.forEach(t => {
      if (!t.virtual && !t.recurring) return;
      const c = findCat(t.cat, cats);
      if (c.type === 'inkomst') return;
      const d = new Date(t.date);
      if (d > today) upcoming += t.amount;
    });
    return periodStats.saldo - upcoming;
  }, [periodTx, periodStats, isCurrentBudgetMonth, cats]);

  const pieData = useMemo(() => {
    return Object.entries(periodStats.catTotals)
      .filter(([cat]) => {
        const t = findCat(cat, cats).type;
        return t === 'uitgave' || t === 'sparen';
      })
      .map(([name, value]) => {
        const c = findCat(name, cats);
        return { name, value, color: c.color, emoji: c.emoji, type: c.type };
      })
      .sort((a, b) => b.value - a.value);
  }, [periodStats, cats]);

  const visibleTx = useMemo(() => {
    let list = periodTx;
    if (categoryFilter) list = list.filter(t => t.cat === categoryFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(t =>
        t.desc.toLowerCase().includes(q) ||
        (t.note || '').toLowerCase().includes(q) ||
        t.cat.toLowerCase().includes(q)
      );
    }
    return list;
  }, [periodTx, categoryFilter, searchQuery]);

  const outlierIds = useMemo(() => detectOutliers(periodTx, cats), [periodTx, cats]);

  const yearData = useMemo(() => {
    const months = MONTHS_SHORT.map((m, i) => ({ month: m, inkomst: 0, uitgave: 0, gespaard: 0, saldo: 0, idx: i }));
    for (let i = 0; i < 12; i++) {
      const txs = getTransactionsForBudgetMonth(transactions, i, yearView, settings.startDay);
      txs.forEach(t => {
        const c = findCat(t.cat, cats);
        if (c.type === 'inkomst') months[i].inkomst += t.amount;
        else if (c.type === 'sparen') months[i].gespaard += t.amount;
        else months[i].uitgave += t.amount;
      });
    }
    months.forEach(m => m.saldo = m.inkomst - (m.uitgave + m.gespaard));
    return months;
  }, [transactions, yearView, settings.startDay, cats]);

  const yearStats = useMemo(() => yearData.reduce((a, m) => ({
    inkomst: a.inkomst + m.inkomst,
    uitgave: a.uitgave + m.uitgave,
    gespaard: a.gespaard + m.gespaard,
    saldo: a.saldo + m.saldo,
  }), { inkomst: 0, uitgave: 0, gespaard: 0, saldo: 0 }), [yearData]);

  const yearIsEmpty = yearStats.inkomst === 0 && yearStats.uitgave === 0 && yearStats.gespaard === 0;

  const navMonth = useCallback((d) => {
    setCurMonth(m => {
      let nm = m + d;
      if (nm > 11) { setCurYear(y => y + 1); nm = 0; }
      if (nm < 0) { setCurYear(y => y - 1); nm = 11; }
      return nm;
    });
  }, []);
  const navWeek = useCallback((d) => {
    setWeekAnchor(prev => {
      const next = new Date(prev); next.setDate(next.getDate() + d * 7);
      return next;
    });
  }, []);

  const anySheetOpen = showAdd || showSettings || showMonthPicker || showCatManager || showRecurring || showSearch || showSplit || selectedTx || showKbdHelp;

  useKeyboardShortcuts({
    'cmd+k': () => { if (!anySheetOpen) setShowSearch(true); },
    'cmd+n': () => { if (!anySheetOpen) { setAddPrefill(null); setShowAdd(true); } },
    'cmd+,': () => { if (!anySheetOpen) setShowSettings(true); },
    'arrowleft': () => { if (!anySheetOpen && tab === 'home') periodMode === 'month' ? navMonth(-1) : navWeek(-1); },
    'arrowright': () => { if (!anySheetOpen && tab === 'home') periodMode === 'month' ? navMonth(1) : navWeek(1); },
    '1': () => { if (!anySheetOpen) setTab('home'); },
    '2': () => { if (!anySheetOpen) setTab('year'); },
    '3': () => { if (!anySheetOpen) setTab('budget'); },
    '4': () => { if (!anySheetOpen) setTab('goals'); },
    'shift+?': () => setShowKbdHelp(s => !s),
    'escape': () => {
      if (selectedTx) setSelectedTx(null);
      else if (showSplit) setShowSplit(null);
      else if (showAdd) { setShowAdd(false); setAddPrefill(null); }
      else if (showSettings) setShowSettings(false);
      else if (showMonthPicker) setShowMonthPicker(false);
      else if (showCatManager) setShowCatManager(false);
      else if (showRecurring) setShowRecurring(false);
      else if (showSearch) setShowSearch(false);
      else if (showKbdHelp) setShowKbdHelp(false);
      else if (bulkMode) { setBulkMode(false); setBulkSelected([]); }
    },
  }, [anySheetOpen, tab, periodMode, navMonth, navWeek, selectedTx, showSplit, showAdd, showSettings, showMonthPicker, showCatManager, showRecurring, showSearch, showKbdHelp, bulkMode]);

  const handleAdd = (txData) => {
    const newTx = { ...txData, id: uid() };
    setTransactions(prev => [...prev, newTx]);

    if (newTx.desc && newTx.cat) {
      setRecentDescs(prev => {
        const arr = (prev[newTx.cat] || []).filter(d => d !== newTx.desc);
        return { ...prev, [newTx.cat]: [newTx.desc, ...arr].slice(0, 5) };
      });
    }

    setShowAdd(false);
    setAddPrefill(null);
    const bm = getBudgetMonth(newTx.date, settings.startDay);
    if (periodMode === 'month' && (bm.month !== curMonth || bm.year !== curYear)) {
      setCurMonth(bm.month);
      setCurYear(bm.year);
      setTab('home');
      showToast(`Toegevoegd in ${MONTHS_NL[bm.month]} ${bm.year}`);
    } else {
      const goal = newTx.goalId ? goals.find(g => g.id === newTx.goalId) : null;
      showToast(goal ? `Toegevoegd aan ${goal.emoji} ${goal.name}` : 'Toegevoegd');
    }
  };

  const handleDelete = (tx) => {
    if (tx.virtual) {
      setTransactions(prev => prev.map(t => t.id === tx.parentId ? { ...t, recurring: false } : t));
      showToast('Herhaling gestopt', () => {
        setTransactions(prev => prev.map(t => t.id === tx.parentId ? { ...t, recurring: true } : t));
      });
    } else {
      const removed = tx;
      setTransactions(prev => prev.filter(t => t.id !== tx.id));
      const msg = tx.recurring ? 'Verwijderd (herhaling gestopt)' : 'Verwijderd';
      showToast(msg, () => setTransactions(prev => [...prev, removed]));
    }
    setSelectedTx(null);
  };

  const handleUpdate = (tx, patch) => {
    const targetId = tx.virtual ? tx.parentId : tx.id;
    setTransactions(prev => prev.map(t => t.id === targetId ? { ...t, ...patch } : t));
    setSelectedTx(prev => prev ? { ...prev, ...patch } : prev);
  };

  const handleSplit = (originalTx, parts) => {
    const newTxs = parts.map(p => {
      const partCat = findCat(p.cat, cats);
      return {
        ...originalTx, id: uid(),
        desc: p.desc, cat: p.cat, amount: p.amount, note: p.note,
        goalId: partCat.type === 'sparen' ? originalTx.goalId : undefined,
        virtual: undefined, parentId: undefined,
      };
    });
    const targetId = originalTx.virtual ? originalTx.parentId : originalTx.id;
    setTransactions(prev => [...prev.filter(t => t.id !== targetId), ...newTxs]);
    setShowSplit(null);
    setSelectedTx(null);
    showToast(`Gesplitst in ${parts.length} delen`);
  };

  const handleBulkDelete = () => {
    const realSelected = bulkSelected.filter(id => transactions.some(t => t.id === id));
    if (realSelected.length === 0) {
      showToast('Geen geldige transacties geselecteerd');
      setBulkSelected([]); setBulkMode(false);
      return;
    }
    const removed = transactions.filter(t => realSelected.includes(t.id));
    setTransactions(prev => prev.filter(t => !realSelected.includes(t.id)));
    showToast(`${removed.length} verwijderd`, () => setTransactions(prev => [...prev, ...removed]));
    setBulkSelected([]); setBulkMode(false);
  };

  const handleBulkCategorize = (catName) => {
    const realSelected = bulkSelected.filter(id => transactions.some(t => t.id === id));
    if (realSelected.length === 0) return;
    setTransactions(prev => prev.map(t => realSelected.includes(t.id) ? { ...t, cat: catName } : t));
    showToast(`${realSelected.length} verplaatst`);
    setBulkSelected([]); setBulkMode(false);
  };

  const saveCategory = (data, originalName) => {
    if (originalName) {
      setCats(prev => prev.map(c => c.name === originalName ? { ...c, ...data } : c));
      if (data.name && data.name !== originalName) {
        setTransactions(prev => prev.map(t => t.cat === originalName ? { ...t, cat: data.name } : t));
      }
      showToast('Opgeslagen');
    } else {
      const maxOrder = Math.max(0, ...cats.map(c => c.order ?? 0));
      setCats(prev => [...prev, { name: data.name, emoji: data.emoji, color: data.color, type: data.type || 'uitgave', order: maxOrder + 1, budget: data.budget || 0 }]);
      showToast('Categorie toegevoegd');
    }
  };

  const deleteCategory = (catName) => {
    const cat = cats.find(c => c.name === catName);
    if (!cat) return;
    const remaining = cats.filter(c => c.name !== catName && c.type === cat.type);
    if (remaining.length === 0) return;
    const fallback = remaining[0].name;
    setTransactions(prev => prev.map(t => t.cat === catName ? { ...t, cat: fallback } : t));
    setCats(prev => prev.filter(c => c.name !== catName));
    showToast('Categorie verwijderd');
  };

  const moveCategoryOrder = (name, dir) => {
    setCats(prev => {
      const sorted = prev.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      const idx = sorted.findIndex(c => c.name === name);
      const newIdx = idx + dir;
      if (newIdx < 0 || newIdx >= sorted.length) return prev;
      const tmp = sorted[idx].order;
      sorted[idx].order = sorted[newIdx].order;
      sorted[newIdx].order = tmp;
      return [...sorted];
    });
  };

  const resetAllData = () => {
    setTransactions([]); setCats(DEFAULT_CATS); setGoals([]); setRecentDescs({});
    setShowSettings(false);
    showToast('Alles gewist');
  };

  const restoreSample = () => {
    setTransactions(SAMPLE); setCats(DEFAULT_CATS); setGoals(SAMPLE_GOALS);
    setShowSettings(false);
    showToast('Voorbeelddata hersteld');
  };

  const exportBackup = () => {
    const data = { version: 2, transactions, cats, goals, settings, recentDescs };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `budget-backup-${todayStr()}.json`; a.click();
    URL.revokeObjectURL(url);
    showToast('Backup gedownload');
  };

  const importBackup = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const d = JSON.parse(e.target.result);
        if (d.transactions) setTransactions(d.transactions);
        if (d.cats) setCats(d.cats);
        if (d.goals) setGoals(d.goals);
        if (d.settings) setSettings(s => ({ ...s, ...d.settings }));
        if (d.recentDescs) setRecentDescs(d.recentDescs);
        showToast('Backup hersteld');
      } catch (err) { showToast('Ongeldig backup-bestand'); }
    };
    reader.readAsText(file);
  };

  const importCSV = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) { showToast('CSV is leeg'); return; }
      const newTx = [];
      const parseLine = (line) => {
        const res = []; let cur = '', inQ = false;
        for (const ch of line) {
          if (ch === '"') inQ = !inQ;
          else if (ch === ',' && !inQ) { res.push(cur); cur = ''; }
          else cur += ch;
        }
        res.push(cur); return res;
      };
      const header = parseLine(lines[0]).map(h => h.toLowerCase().trim());
      const dateIdx = header.findIndex(h => h.includes('datum') || h.includes('date'));
      const descIdx = header.findIndex(h => h.includes('beschrij') || h.includes('desc'));
      const catIdx = header.findIndex(h => h.includes('categ'));
      const amtIdx = header.findIndex(h => h.includes('bedrag') || h.includes('amount'));
      if (dateIdx < 0 || amtIdx < 0) { showToast('CSV mist datum of bedrag-kolom'); return; }
      for (let i = 1; i < lines.length; i++) {
        const cols = parseLine(lines[i]);
        const amtStr = (cols[amtIdx] || '').replace(/[€$£¥]/g, '').replace(',', '.').trim();
        const amount = parseFloat(amtStr);
        if (!isFinite(amount) || amount === 0) continue;
        let catName = catIdx >= 0 ? cols[catIdx]?.trim() : null;
        if (!catName || !cats.find(c => c.name === catName)) {
          catName = amount < 0
            ? cats.find(c => c.type === 'uitgave')?.name || 'Overig'
            : cats.find(c => c.type === 'inkomst')?.name || 'Overig inkomen';
        }
        newTx.push({
          id: uid() + i,
          date: cols[dateIdx]?.trim() || todayStr(),
          desc: descIdx >= 0 ? cols[descIdx]?.trim() || 'Geïmporteerd' : 'Geïmporteerd',
          cat: catName, amount: Math.abs(amount),
        });
      }
      setTransactions(prev => [...prev, ...newTx]);
      showToast(`${newTx.length} transacties geïmporteerd`);
    };
    reader.readAsText(file);
  };

  const saveGoal = (data, originalId) => {
    if (originalId) {
      setGoals(prev => prev.map(g => g.id === originalId ? { ...g, ...data } : g));
      showToast('Doel bijgewerkt');
    } else {
      setGoals(prev => [...prev, { ...data, id: uid(), saved: data.saved || 0 }]);
      showToast('Doel toegevoegd');
    }
  };
  const deleteGoal = (id) => {
    setTransactions(prev => prev.map(t => t.goalId === id ? { ...t, goalId: undefined } : t));
    setGoals(prev => prev.filter(g => g.id !== id));
    showToast('Doel verwijderd');
  };

  const openAddForGoal = (goalId) => {
    const goal = goals.find(g => g.id === goalId);
    const sparenCat = sortedCats.find(c => c.type === 'sparen');
    setAddPrefill({
      type: 'sparen',
      cat: sparenCat?.name || '',
      goalId,
      desc: goal ? `Inleg ${goal.name}` : '',
    });
    setShowAdd(true);
  };

  if (!settings.onboarded) {
    return <Onboarding accent={accent} onDone={() => setSettings(s => ({ ...s, onboarded: true }))} />;
  }

  const bgClass = dark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';

  return (
    <div
      className={`min-h-screen ${bgClass} max-w-md mx-auto relative transition-colors overflow-x-hidden`}
      style={{ paddingBottom: MAIN_PB }}
    >
      {tab === 'home' && (
        <HomeView
          accent={accent} dark={dark} fmt={fmt} fmtShort={fmtShort}
          periodMode={periodMode} setPeriodMode={setPeriodMode}
          periodInfo={periodInfo} stats={periodStats} prevStats={prevStats}
          availableBalance={availableBalance}
          curMonth={curMonth} curYear={curYear}
          navMonth={navMonth} navWeek={navWeek}
          onPickMonth={() => setShowMonthPicker(true)}
          onSettings={() => setShowSettings(true)}
          onManageCats={() => setShowCatManager(true)}
          onShowRecurring={() => setShowRecurring(true)}
          onShowSearch={() => setShowSearch(true)}
          insights={insights}
          showInsights={settings.showInsights}
          onDismissInsights={() => setSettings(s => ({ ...s, showInsights: false }))}
          pieData={pieData} prevCatTotals={prevStats.catTotals}
          txs={visibleTx} cats={sortedCats} goals={goals} allTx={transactions}
          categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          outlierIds={outlierIds}
          bulkMode={bulkMode} setBulkMode={setBulkMode}
          bulkSelected={bulkSelected} setBulkSelected={setBulkSelected}
          onBulkDelete={handleBulkDelete} onBulkCategorize={handleBulkCategorize}
          onSelectTx={(tx) => setSelectedTx(tx)}
          onDelete={(tx) => handleDelete(tx)}
        />
      )}
      {tab === 'year' && (
        <YearView
          accent={accent} dark={dark} fmt={fmt} fmtShort={fmtShort}
          year={yearView} setYear={setYearView}
          data={yearData} stats={yearStats} startDay={settings.startDay}
          isEmpty={yearIsEmpty}
          onPickMonth={(idx) => { setCurMonth(idx); setCurYear(yearView); setTab('home'); setPeriodMode('month'); }}
          onSettings={() => setShowSettings(true)}
          onAdd={() => setShowAdd(true)}
        />
      )}
      {tab === 'budget' && (
        <BudgetView
          accent={accent} dark={dark} fmt={fmt} fmtShort={fmtShort}
          cats={sortedCats} setCats={setCats}
          stats={periodStats} periodLabel={periodInfo.title}
          onSettings={() => setShowSettings(true)}
        />
      )}
      {tab === 'goals' && (
        <GoalsView
          accent={accent} dark={dark} fmt={fmt} fmtShort={fmtShort}
          goals={goals} transactions={transactions} cats={sortedCats}
          startDay={settings.startDay}
          saveGoal={saveGoal} deleteGoal={deleteGoal}
          onAddDeposit={(goalId) => openAddForGoal(goalId)}
          onSelectTx={(tx) => setSelectedTx(tx)}
          onSettings={() => setShowSettings(true)}
        />
      )}

      {!bulkMode && (
        <button
          aria-label="Nieuwe transactie toevoegen"
          onClick={() => { setAddPrefill(null); setShowAdd(true); }}
          className={`fixed right-4 w-14 h-14 rounded-full ${accent.solid} ${accent.solidActive} active:scale-95 transition shadow-lg flex items-center justify-center z-30`}
          style={{ bottom: FAB_BOTTOM }}
        >
          <Plus className="w-7 h-7 text-white" strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}

      <nav
        aria-label="Hoofdnavigatie"
        className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto ${dark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-t z-20`}
        style={{ paddingBottom: SAFE_BOTTOM }}
      >
        <div className="grid grid-cols-4 h-16">
          {[
            { id: 'home', icon: Home, label: 'Maand' },
            { id: 'year', icon: BarChart3, label: 'Jaar' },
            { id: 'budget', icon: Target, label: 'Budget' },
            { id: 'goals', icon: PiggyBank, label: 'Doelen' },
          ].map(t => {
            const active = tab === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                aria-label={`${t.label}-overzicht`}
                aria-current={active ? 'page' : undefined}
                onClick={() => setTab(t.id)}
                className={`flex flex-col items-center justify-center gap-1 transition ${active ? (dark ? accent.textDark : accent.text) : 'text-slate-400'}`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} aria-hidden="true" />
                <span className="text-xs font-medium">{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {showAdd && (
        <AddSheet
          accent={accent} dark={dark} settings={settings}
          cats={sortedCats} goals={goals} recentDescs={recentDescs}
          transactions={transactions}
          prefill={addPrefill}
          onClose={() => { setShowAdd(false); setAddPrefill(null); }}
          onAdd={handleAdd}
        />
      )}
      {showSettings && (
        <SettingsSheet
          accent={accent} dark={dark}
          settings={settings} setSettings={setSettings}
          transactions={transactions} cats={cats}
          onResetAll={resetAllData} onRestoreSample={restoreSample}
          onExportBackup={exportBackup} onImportBackup={importBackup}
          onImportCSV={importCSV}
          onReplayOnboarding={() => setSettings(s => ({ ...s, onboarded: false }))}
          onShowKbdHelp={() => { setShowSettings(false); setShowKbdHelp(true); }}
          onClose={() => setShowSettings(false)}
        />
      )}
      {showMonthPicker && (
        <MonthPickerSheet accent={accent} dark={dark} curMonth={curMonth} curYear={curYear} startDay={settings.startDay} onPick={(m, y) => { setCurMonth(m); setCurYear(y); setShowMonthPicker(false); }} onClose={() => setShowMonthPicker(false)} />
      )}
      {showCatManager && (
        <CategoryManagerSheet
          accent={accent} dark={dark}
          cats={cats} transactions={transactions}
          onSave={saveCategory} onDelete={deleteCategory}
          onMoveOrder={moveCategoryOrder}
          onClose={() => setShowCatManager(false)}
        />
      )}
      {showRecurring && (
        <RecurringSheet
          accent={accent} dark={dark} fmt={fmt}
          transactions={transactions} setTransactions={setTransactions}
          cats={cats}
          onClose={() => setShowRecurring(false)}
        />
      )}
      {showSearch && (
        <SearchSheet
          accent={accent} dark={dark} fmt={fmt} fmtShort={fmtShort}
          transactions={transactions} cats={cats}
          query={searchQuery} setQuery={setSearchQuery}
          onSelectTx={(tx) => { setSelectedTx(tx); setShowSearch(false); }}
          onClose={() => setShowSearch(false)}
        />
      )}
      {showSplit && (
        <SplitSheet
          accent={accent} dark={dark} fmt={fmt}
          tx={showSplit} cats={sortedCats}
          onClose={() => setShowSplit(null)}
          onSave={(parts) => handleSplit(showSplit, parts)}
        />
      )}
      {selectedTx && (
        <TransactionDetailSheet
          accent={accent} dark={dark} fmt={fmt}
          tx={selectedTx} cats={sortedCats} goals={goals}
          settings={settings} recentDescs={recentDescs}
          transactions={transactions}
          onClose={() => setSelectedTx(null)}
          onUpdate={(patch) => handleUpdate(selectedTx, patch)}
          onDelete={() => handleDelete(selectedTx)}
          onSplit={() => setShowSplit(selectedTx)}
        />
      )}
      {showKbdHelp && (
        <KeyboardHelpSheet accent={accent} dark={dark} onClose={() => setShowKbdHelp(false)} />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2 rounded-full text-sm shadow-lg z-50 flex items-center gap-3"
          style={{ bottom: TOAST_BOTTOM }}
        >
          <Check className="w-4 h-4" aria-hidden="true" /> <span>{toast.msg}</span>
          {toast.undoAction && (
            <button onClick={() => { toast.undoAction(); setToast(null); }} className="font-semibold underline text-xs">Ongedaan</button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// ONBOARDING
// ============================================================
function Onboarding({ accent, onDone }) {
  const [step, setStep] = useState(0);
  const slides = [
    { emoji: '👋', title: 'Welkom bij BudgetTracker', desc: 'Houd je inkomsten, uitgaven en spaargeld bij in één app. Volledig privé — alles staat lokaal in je browser.' },
    { emoji: '📅', title: 'Budgetmaand op maat', desc: 'Stel de begindag van je maand in (bijv. dag 25 = salarisdag). Je budgetmaand loopt dan van salaris tot salaris.' },
    { emoji: '🔁', title: 'Vaste lasten automatisch', desc: 'Markeer terugkerende transacties — ze verschijnen automatisch in volgende maanden.' },
    { emoji: '💡', title: 'Slimme inzichten', desc: 'De app analyseert je uitgaven en geeft tips over budgetten, vaste lasten en spaardoelen.' },
    { emoji: '🎨', title: 'Pas alles aan', desc: 'Categorieën, accentkleur, donkere modus, valuta — alles via Instellingen.' },
  ];
  const s = slides[step];
  const last = step === slides.length - 1;
  return (
    <div className="min-h-screen max-w-md mx-auto bg-white flex flex-col items-center justify-center px-6 py-10">
      <div className="text-7xl mb-6" aria-hidden="true">{s.emoji}</div>
      <h2 className="text-2xl font-bold mb-3 text-center">{s.title}</h2>
      <p className="text-sm text-slate-600 text-center max-w-xs mb-8">{s.desc}</p>
      <div className="flex gap-1.5 mb-8" role="progressbar" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={step + 1}>
        {slides.map((_, i) => (
          <div key={i} className={`h-1.5 rounded-full transition-all ${i === step ? `w-6 ${accent.solid}` : 'w-1.5 bg-slate-300'}`} />
        ))}
      </div>
      <div className="flex gap-2 w-full max-w-xs">
        {step > 0 && (<button onClick={() => setStep(step - 1)} className="flex-1 py-3 rounded-xl bg-slate-100 active:bg-slate-200 font-semibold text-sm">Terug</button>)}
        <button onClick={() => last ? onDone() : setStep(step + 1)} className={`flex-1 py-3 rounded-xl ${accent.solid} ${accent.solidActive} text-white font-semibold text-sm`}>
          {last ? 'Beginnen' : 'Volgende'}
        </button>
      </div>
      {!last && (<button onClick={onDone} className="mt-4 text-xs text-slate-500">Overslaan</button>)}
    </div>
  );
}

// ============================================================
// INSIGHTS CARD
// ============================================================
function InsightsCard({ insights, dark, onDismiss }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => { setIdx(0); }, [insights.length]);
  if (insights.length === 0) return null;
  const cardBg = dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100';
  return (
    <div className={`${cardBg} rounded-2xl shadow-sm border overflow-hidden mb-4`}>
      <div className={`flex items-center justify-between px-4 py-2.5 border-b ${dark ? 'border-slate-700' : 'border-slate-100'}`}>
        <div className="flex items-center gap-2 min-w-0">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Inzichten</span>
          <span className="text-xs text-slate-400">{idx + 1}/{insights.length}</span>
        </div>
        <button aria-label="Inzichten verbergen" onClick={onDismiss} className="text-slate-400 active:text-slate-600 p-1 flex-shrink-0">
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
      <div className="flex items-center px-2 py-3">
        <button aria-label="Vorig inzicht" disabled={idx === 0} onClick={() => setIdx(i => Math.max(0, i - 1))} className="p-2 disabled:opacity-30 flex-shrink-0">
          <ChevronLeft className="w-4 h-4 text-slate-400" aria-hidden="true" />
        </button>
        <div className="flex-1 flex items-center gap-3 px-1 min-h-12 min-w-0">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0" style={{ backgroundColor: insights[idx].color + '20' }} aria-hidden="true">
            {insights[idx].icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{insights[idx].title}</div>
            <div className="text-xs text-slate-500 leading-snug">{insights[idx].text}</div>
          </div>
        </div>
        <button aria-label="Volgend inzicht" disabled={idx === insights.length - 1} onClick={() => setIdx(i => Math.min(insights.length - 1, i + 1))} className="p-2 disabled:opacity-30 flex-shrink-0">
          <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
        </button>
      </div>
      <div className="flex gap-1 justify-center pb-2">
        {insights.map((_, i) => (
          <button key={i} aria-label={`Inzicht ${i + 1}`} onClick={() => setIdx(i)} className={`h-1 rounded-full transition-all ${i === idx ? `w-4 ${dark ? 'bg-slate-400' : 'bg-slate-700'}` : 'w-1 bg-slate-300'}`} />
        ))}
      </div>
    </div>
  );
}

// ============================================================
// HOME VIEW
// ============================================================
function HomeView({
  accent, dark, fmt, fmtShort,
  periodMode, setPeriodMode, periodInfo, stats, prevStats, availableBalance,
  curMonth, curYear, navMonth, navWeek,
  onPickMonth, onSettings, onManageCats, onShowRecurring, onShowSearch,
  insights, showInsights, onDismissInsights,
  pieData, prevCatTotals,
  txs, cats, goals, allTx,
  categoryFilter, setCategoryFilter, searchQuery, setSearchQuery,
  outlierIds,
  bulkMode, setBulkMode, bulkSelected, setBulkSelected,
  onBulkDelete, onBulkCategorize,
  onSelectTx, onDelete,
}) {
  const [showAllTx, setShowAllTx] = useState(false);
  const TX_PREVIEW = 5;
  const visibleTxList = showAllTx ? txs : txs.slice(0, TX_PREVIEW);
  const hiddenTxCount = txs.length - TX_PREVIEW;

  const saldoDiff = stats.saldo - prevStats.saldo;
  const hasFilter = categoryFilter || searchQuery.trim();

  return (
    <>
      <div className={`bg-gradient-to-br ${accent.from} ${accent.to} text-white px-5 pt-6 pb-8 rounded-b-3xl`}>
        <div className="flex items-center justify-between mb-4">
          <div className="min-w-0">
            <p className="text-white text-opacity-70 text-xs">Mijn budget</p>
            <h1 className="text-xl font-bold">Overzicht</h1>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button aria-label="Zoeken" onClick={onShowSearch} className="w-10 h-10 rounded-full bg-white bg-opacity-20 active:bg-opacity-30 flex items-center justify-center">
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>
            <button aria-label="Vaste lasten" onClick={onShowRecurring} className="w-10 h-10 rounded-full bg-white bg-opacity-20 active:bg-opacity-30 flex items-center justify-center">
              <Repeat className="w-5 h-5" aria-hidden="true" />
            </button>
            <button aria-label="Instellingen" onClick={onSettings} className="w-10 h-10 rounded-full bg-white bg-opacity-20 active:bg-opacity-30 flex items-center justify-center">
              <Settings className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex gap-1 p-1 bg-white bg-opacity-15 rounded-lg mb-4 text-xs" role="tablist" aria-label="Periode">
          {[
            { id: 'month', label: 'Maand' },
            { id: 'week', label: 'Week' },
          ].map(p => (
            <button key={p.id} role="tab" aria-selected={periodMode === p.id} onClick={() => setPeriodMode(p.id)} className={`flex-1 py-1.5 rounded-md font-semibold transition ${periodMode === p.id ? 'bg-white text-slate-900' : 'text-white text-opacity-80'}`}>{p.label}</button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-5">
          <button aria-label="Vorige periode" onClick={() => periodMode === 'month' ? navMonth(-1) : navWeek(-1)} className="w-10 h-10 rounded-full bg-white bg-opacity-20 active:bg-opacity-30 flex items-center justify-center flex-shrink-0">
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button onClick={periodMode === 'month' ? onPickMonth : undefined} className="text-center px-3 py-1 active:bg-white active:bg-opacity-10 rounded-lg min-w-0">
            <div className="text-lg font-bold">{periodInfo.title}</div>
            <div className="text-xs text-white text-opacity-80">{periodInfo.label}</div>
          </button>
          <button aria-label="Volgende periode" onClick={() => periodMode === 'month' ? navMonth(1) : navWeek(1)} className="w-10 h-10 rounded-full bg-white bg-opacity-20 active:bg-opacity-30 flex items-center justify-center flex-shrink-0">
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur rounded-2xl p-4">
          <p className="text-white text-opacity-80 text-xs mb-1">Saldo deze {periodMode === 'month' ? 'maand' : 'week'}</p>
          <p className={`text-3xl font-bold ${stats.saldo < 0 ? 'text-rose-200' : ''}`}>{fmt(stats.saldo)}</p>
          {prevStats.inkomst + prevStats.uitgave > 0 && (
            <p className="text-xs text-white text-opacity-80 mt-1 flex items-center gap-1">
              {saldoDiff >= 0 ? '▲' : '▼'} {fmtShort(Math.abs(saldoDiff))} vs vorige {periodMode === 'month' ? 'maand' : 'week'}
            </p>
          )}
          {availableBalance !== null && Math.abs(availableBalance - stats.saldo) > 0.01 && (
            <div className="mt-3 bg-white bg-opacity-10 rounded-lg p-2 text-xs flex items-start gap-1.5">
              <Info className="w-3 h-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>Beschikbaar na vaste lasten: <span className="font-semibold">{fmt(availableBalance)}</span></div>
            </div>
          )}
          <p className="text-xs text-white text-opacity-70 mt-2 mb-3">inkomsten − uitgaven − sparen</p>
          <div className="grid grid-cols-3 gap-2">
            <StatTile icon={<TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />} bg="bg-emerald-400" label="In" value={fmtShort(stats.inkomst)} />
            <StatTile icon={<TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />} bg="bg-rose-400" label="Uit" value={fmtShort(stats.uitgave)} />
            <StatTile icon={<PiggyBank className="w-3.5 h-3.5" aria-hidden="true" />} bg="bg-indigo-400" label="Spaar" value={fmtShort(stats.gespaard)} />
          </div>
        </div>
      </div>

      <div className="px-4 -mt-2">
        {showInsights && insights.length > 0 && (
          <InsightsCard insights={insights} dark={dark} onDismiss={onDismissInsights} />
        )}

        {searchQuery && (
          <div className={`${dark ? 'bg-slate-800' : 'bg-white'} rounded-xl shadow-sm border ${dark ? 'border-slate-700' : 'border-slate-200'} p-2 mb-3 flex items-center gap-2 text-xs`}>
            <Search className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" aria-hidden="true" />
            <span className="flex-1 truncate">Zoekresultaten voor "<span className="font-semibold">{searchQuery}</span>"</span>
            <span className="text-slate-400 flex-shrink-0">{txs.length}</span>
            <button aria-label="Zoekopdracht wissen" onClick={() => setSearchQuery('')} className="text-slate-400 active:text-slate-600 p-0.5 flex-shrink-0">
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 mb-2 scrollbar-hide">
          <button onClick={() => setCategoryFilter(null)} className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition ${!categoryFilter ? `${accent.solid} text-white` : (dark ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-white text-slate-600 border border-slate-200')}`}>Alles</button>
          {cats.map(c => (
            <button key={c.name} onClick={() => setCategoryFilter(prev => prev === c.name ? null : c.name)} className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition flex items-center gap-1 ${categoryFilter === c.name ? `${accent.solid} text-white` : (dark ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-white text-slate-600 border border-slate-200')}`}>
              <span aria-hidden="true">{c.emoji}</span>{c.name}
            </button>
          ))}
        </div>

        {pieData.length > 0 ? (
          <CategoryChart
            key={`${periodMode}-${curMonth}-${curYear}`}
            accent={accent} dark={dark} fmt={fmt} fmtShort={fmtShort}
            pieData={pieData} prevCatTotals={prevCatTotals}
            transactions={txs} cats={cats}
            onSelectTx={onSelectTx}
            onManageCats={onManageCats}
          />
        ) : (
          <div className={`${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} rounded-2xl shadow-sm border p-8 mb-4 text-center`}>
            <div className={`w-16 h-16 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} mx-auto mb-3 flex items-center justify-center`}>
              <PieIcon className="w-7 h-7 text-slate-400" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold mb-1">Nog geen uitgaven</p>
            <p className="text-xs text-slate-500">Voeg een uitgave toe om de verdeling te zien</p>
          </div>
        )}

        {bulkMode && (
          <div className={`${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-900'} text-white rounded-xl p-3 mb-3 flex items-center justify-between gap-2 sticky top-2 z-10`}>
            <span className="text-sm font-semibold">{bulkSelected.length} geselecteerd</span>
            <div className="flex gap-2">
              <select aria-label="Bulk: verplaatsen naar categorie" onChange={e => { if (e.target.value) onBulkCategorize(e.target.value); e.target.value=''; }} className="bg-slate-700 text-white text-xs px-2 py-1 rounded" defaultValue="">
                <option value="" disabled>Categorie...</option>
                {cats.map(c => <option key={c.name} value={c.name}>{c.emoji} {c.name}</option>)}
              </select>
              <button onClick={onBulkDelete} className="bg-rose-500 active:bg-rose-600 px-3 py-1 rounded text-xs font-semibold">Verwijder</button>
              <button aria-label="Bulk-modus sluiten" onClick={() => { setBulkMode(false); setBulkSelected([]); }} className="bg-slate-600 px-2 py-1 rounded">
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <div className={`${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} rounded-2xl shadow-sm border overflow-hidden`}>
          <div className={`px-4 py-3 border-b ${dark ? 'border-slate-700' : 'border-slate-100'} flex items-center justify-between`}>
            <h2 className="font-semibold text-sm">Transacties</h2>
            <span className="text-xs text-slate-500">
              {showAllTx || txs.length <= TX_PREVIEW ? `${txs.length} items` : `${TX_PREVIEW} van ${txs.length}`}
            </span>
          </div>
          {txs.length === 0 ? (
            <div className="p-8 text-center">
              <div className={`w-16 h-16 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} mx-auto mb-3 flex items-center justify-center`}>
                <Wallet className="w-7 h-7 text-slate-400" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-500 mb-1">{hasFilter ? 'Geen resultaten' : 'Nog geen transacties'}</p>
              <p className="text-xs text-slate-400 mb-3">{hasFilter ? 'Pas je filter aan' : 'Tik op + om te beginnen'}</p>
              {hasFilter && (
                <button onClick={() => { setCategoryFilter(null); setSearchQuery(''); }} className={`inline-flex items-center gap-1.5 ${dark ? 'bg-slate-700 text-slate-200' : 'bg-slate-100 text-slate-700'} px-3 py-1.5 rounded-lg text-xs font-semibold`}>
                  <X className="w-3 h-3" aria-hidden="true" /> Filter wissen
                </button>
              )}
            </div>
          ) : (
            <>
              <div className={`divide-y ${dark ? 'divide-slate-700' : 'divide-slate-100'}`}>
                {visibleTxList.map(t => (
                  <SwipeRow
                    key={t.id}
                    tx={t} cats={cats} goals={goals} fmt={fmt} dark={dark} accent={accent}
                    isOutlier={outlierIds.has(t.id)}
                    bulkMode={bulkMode}
                    selected={bulkSelected.includes(t.id)}
                    onLongPress={() => {
                      if (!bulkMode && !t.virtual) { setBulkMode(true); setBulkSelected([t.id]); }
                    }}
                    onDelete={() => onDelete(t)}
                    onSelect={() => {
                      if (bulkMode) {
                        if (t.virtual) return;
                        setBulkSelected(prev => prev.includes(t.id) ? prev.filter(x => x !== t.id) : [...prev, t.id]);
                      } else { onSelectTx(t); }
                    }}
                  />
                ))}
              </div>
              {hiddenTxCount > 0 && (
                <button onClick={() => setShowAllTx(!showAllTx)} className={`w-full flex items-center justify-center gap-1.5 py-3 text-sm font-medium ${dark ? accent.textDark : accent.text} active:bg-slate-50 border-t ${dark ? 'border-slate-700' : 'border-slate-100'}`}>
                  {showAllTx ? (<>Minder tonen <ChevronUp className="w-4 h-4" aria-hidden="true" /></>) : (<>Toon {hiddenTxCount} {hiddenTxCount === 1 ? 'transactie' : 'transacties'} meer <ChevronDown className="w-4 h-4" aria-hidden="true" /></>)}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

function StatTile({ icon, bg, label, value }) {
  return (
    <div className="flex flex-col items-center text-center min-w-0">
      <div className={`w-7 h-7 rounded-full ${bg} bg-opacity-30 flex items-center justify-center mb-1`}>{icon}</div>
      <p className="text-xs text-white text-opacity-80 leading-tight">{label}</p>
      <p className="text-xs font-semibold truncate max-w-full">{value}</p>
    </div>
  );
}

// ============================================================
// CATEGORY CHART
// ============================================================
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius - 3} outerRadius={outerRadius + 8} startAngle={startAngle} endAngle={endAngle} fill={fill} />
    </g>
  );
};

function CategoryChart({ accent, dark, fmt, fmtShort, pieData, prevCatTotals, transactions, cats, onSelectTx, onManageCats }) {
  const [pinnedIdx, setPinnedIdx] = useState(null);
  const [hoverIdx, setHoverIdx] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef(null);
  const interactiveRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) setPinnedIdx(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, []);

  const handleCardClick = (e) => {
    if (interactiveRef.current && !interactiveRef.current.contains(e.target)) setPinnedIdx(null);
  };

  const activeIdx = hoverIdx !== null ? hoverIdx : pinnedIdx;
  const totalAmount = useMemo(() => pieData.reduce((s, d) => s + d.value, 0), [pieData]);
  const active = activeIdx !== null && activeIdx < pieData.length ? pieData[activeIdx] : null;
  const activePct = active ? (active.value / totalAmount * 100).toFixed(0) : null;

  const pinnedCat = pinnedIdx !== null && pinnedIdx < pieData.length ? pieData[pinnedIdx] : null;
  const pinnedTxs = useMemo(() => {
    if (!pinnedCat) return [];
    return transactions.filter(t => t.cat === pinnedCat.name).sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, pinnedCat]);

  const COLLAPSED_COUNT = 4;
  const visibleData = expanded ? pieData : pieData.slice(0, COLLAPSED_COUNT);
  const hiddenCount = pieData.length - COLLAPSED_COUNT;

  const cardBg = dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100';
  const textCol = dark ? 'text-slate-300' : 'text-slate-700';

  return (
    <div ref={cardRef} onClick={handleCardClick} className={`${cardBg} rounded-2xl shadow-sm border p-4 mb-4`}>
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-sm flex items-center gap-2">
          <PieIcon className="w-4 h-4 text-slate-500" aria-hidden="true" /> Uitgaven & sparen
        </h2>
        <button aria-label="Categorieën beheren" onClick={onManageCats} className={`w-7 h-7 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} flex items-center justify-center`}>
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
        </button>
      </div>

      <div ref={interactiveRef}>
        {!expanded ? (
          <div className="flex items-center gap-3">
            <div className="relative w-32 h-32 flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData} dataKey="value" cx="50%" cy="50%"
                    outerRadius={56} innerRadius={34} stroke="none"
                    activeIndex={activeIdx === null ? -1 : activeIdx}
                    activeShape={renderActiveShape}
                    onClick={(_, idx) => setPinnedIdx(prev => prev === idx ? null : idx)}
                    onMouseEnter={(_, idx) => setHoverIdx(idx)}
                    onMouseLeave={() => setHoverIdx(null)}
                    isAnimationActive={false}
                  >
                    {pieData.map((e, i) => <Cell key={i} fill={e.color} style={{ outline: 'none', cursor: 'pointer' }} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                {active ? (
                  <>
                    <span className="text-lg leading-none">{active.emoji}</span>
                    <span className="text-sm font-bold mt-1">{activePct}%</span>
                    <span className="text-xs text-slate-500 leading-tight">{fmtShort(active.value)}</span>
                  </>
                ) : (
                  <>
                    <span className="text-xs text-slate-400">Totaal</span>
                    <span className="text-sm font-bold">{fmtShort(totalAmount)}</span>
                  </>
                )}
              </div>
            </div>
            <div className="flex-1 min-w-0 space-y-1.5">
              {visibleData.map((d, i) => {
                const pct = (d.value / totalAmount * 100).toFixed(0);
                const isActive = activeIdx === i;
                return (
                  <button key={d.name} onClick={() => setPinnedIdx(prev => prev === i ? null : i)} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)} className={`w-full flex items-center gap-2 rounded-lg px-1 py-0.5 transition ${isActive ? (dark ? 'bg-slate-700' : 'bg-slate-100') : ''}`}>
                    <span className="text-base flex-shrink-0" aria-hidden="true">{d.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between text-xs">
                        <span className="truncate font-medium flex items-center gap-1">
                          {d.name}
                          {d.type === 'sparen' && <span className="text-indigo-500" aria-label="Sparen">🐖</span>}
                        </span>
                        <span className="text-slate-500 ml-1 flex-shrink-0">{pct}%</span>
                      </div>
                      <div className={`h-1 ${dark ? 'bg-slate-700' : 'bg-slate-100'} rounded-full overflow-hidden mt-0.5`}>
                        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: d.color }} />
                      </div>
                    </div>
                  </button>
                );
              })}
              {hiddenCount > 0 && (
                <button onClick={() => setExpanded(true)} className={`flex items-center gap-1 text-xs font-medium pt-1 ${dark ? accent.textDark : accent.text}`}>
                  +{hiddenCount} meer <ChevronDown className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-col items-center mb-4">
              <div className="relative w-44 h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData} dataKey="value" cx="50%" cy="50%"
                      outerRadius={80} innerRadius={50} stroke="none"
                      activeIndex={activeIdx === null ? -1 : activeIdx}
                      activeShape={renderActiveShape}
                      onClick={(_, idx) => setPinnedIdx(prev => prev === idx ? null : idx)}
                      onMouseEnter={(_, idx) => setHoverIdx(idx)}
                      onMouseLeave={() => setHoverIdx(null)}
                      isAnimationActive={false}
                    >
                      {pieData.map((e, i) => <Cell key={i} fill={e.color} style={{ outline: 'none', cursor: 'pointer' }} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  {active ? (
                    <>
                      <span className="text-2xl leading-none">{active.emoji}</span>
                      <span className="text-lg font-bold mt-1 leading-none">{activePct}%</span>
                    </>
                  ) : (
                    <>
                      <span className="text-xs text-slate-400 leading-none">Totaal</span>
                      <span className="text-lg font-bold mt-1 leading-none">{fmtShort(totalAmount)}</span>
                    </>
                  )}
                </div>
              </div>
              <div className="mt-3 text-center min-h-10">
                {active ? (
                  <>
                    <div className={`text-sm font-semibold ${textCol}`}>{active.name}</div>
                    <div className="text-xs text-slate-500">{fmt(active.value)}</div>
                  </>
                ) : (
                  <div className="text-xs text-slate-400">{pieData.length} categorieën · tik voor details</div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {pieData.map((d, i) => {
                const pct = (d.value / totalAmount * 100).toFixed(0);
                const isActive = activeIdx === i;
                return (
                  <button key={d.name} onClick={() => setPinnedIdx(prev => prev === i ? null : i)} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)} className={`w-full flex items-center gap-3 rounded-xl px-2 py-2 ${isActive ? (dark ? 'bg-slate-700' : 'bg-slate-100') : ''}`}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0" style={{ backgroundColor: d.color + '20' }} aria-hidden="true">{d.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline text-sm mb-1">
                        <span className="truncate font-medium">{d.name}</span>
                        <span className={`${textCol} font-semibold ml-2 whitespace-nowrap`}>{fmtShort(d.value)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`flex-1 h-1.5 ${dark ? 'bg-slate-700' : 'bg-slate-100'} rounded-full overflow-hidden`}>
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: d.color }} />
                        </div>
                        <span className="text-xs text-slate-500 w-8 text-right flex-shrink-0">{pct}%</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <button onClick={() => { setExpanded(false); setPinnedIdx(null); setHoverIdx(null); }} className={`w-full flex items-center justify-center gap-1 text-xs text-slate-500 font-medium pt-3 mt-2 border-t ${dark ? 'border-slate-700' : 'border-slate-100'}`}>
              Minder tonen <ChevronUp className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        )}

        {pinnedCat && pinnedTxs.length > 0 && (
          <div className={`mt-4 pt-3 border-t ${dark ? 'border-slate-700' : 'border-slate-100'}`}>
            <div className="flex items-center justify-between mb-2 px-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold min-w-0">
                <span aria-hidden="true">{pinnedCat.emoji}</span>
                <span className="truncate">{pinnedCat.name}</span>
                <span className="text-slate-400 font-normal flex-shrink-0">· {pinnedTxs.length}</span>
              </div>
              <span className="text-xs font-semibold flex-shrink-0" style={{ color: pinnedCat.color }}>{fmt(pinnedCat.value)}</span>
            </div>
            <div className="space-y-0.5 max-h-64 overflow-y-auto">
              {pinnedTxs.map(t => {
                const dateObj = new Date(t.date);
                const dayLabel = `${dateObj.getDate()} ${MONTHS_SHORT[dateObj.getMonth()]}`;
                const isRecurring = t.recurring || t.virtual;
                return (
                  <button key={t.id} onClick={() => onSelectTx(t)} className="w-full flex items-center gap-2 py-1.5 px-2 rounded-lg text-left">
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate flex items-center gap-1">
                        {t.desc}
                        {isRecurring && <Repeat className="w-2.5 h-2.5 text-emerald-600 flex-shrink-0" strokeWidth={2.5} aria-label="Terugkerend" />}
                      </div>
                      <div className="text-xs text-slate-500">{dayLabel}</div>
                    </div>
                    <div className="text-xs font-semibold whitespace-nowrap">{fmtShort(t.amount)}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// SWIPE ROW — met tap-vertraging tegen per-ongeluk-selecties
// ============================================================
function SwipeRow({ tx, cats, goals, fmt, dark, accent, isOutlier, bulkMode, selected, onLongPress, onDelete, onSelect }) {
  const [offset, setOffset] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const moved = useRef(false);
  const draggingRef = useRef(false);
  const offsetRef = useRef(0);
  const directionLocked = useRef(null);
  const longPressTimer = useRef(null);
  const touchStartTime = useRef(0);
  const isTouchInput = useRef(false);

  const DEADZONE = 20;
  const CLOSE_THRESHOLD = 80;
  const MAX_OFFSET = 110;
  const REVEAL_OFFSET = 96;
  const MIN_TAP_MS = 70;  // FIX 1: minimum tikduur tegen per-ongeluk-selecties
  const MOVE_THRESHOLD = 5;

  useEffect(() => { offsetRef.current = offset; }, [offset]);
  useEffect(() => () => { if (longPressTimer.current) clearTimeout(longPressTimer.current); }, []);

  const cat = findCat(tx.cat, cats);
  const isInkomst = cat.type === 'inkomst';
  const isSparen = cat.type === 'sparen';
  const isRecurring = tx.recurring || tx.virtual;
  const linkedGoal = tx.goalId && goals ? goals.find(g => g.id === tx.goalId) : null;
  const isVirtual = !!tx.virtual;
  const bulkLocked = bulkMode && isVirtual;

  const startDrag = (clientX, clientY, fromTouch) => {
    touchStartTime.current = Date.now();
    isTouchInput.current = !!fromTouch;
    startX.current = clientX;
    startY.current = clientY;
    moved.current = false;
    draggingRef.current = true;
    directionLocked.current = null;
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    longPressTimer.current = setTimeout(() => {
      if (!moved.current && draggingRef.current && onLongPress && !isVirtual) {
        onLongPress(); draggingRef.current = false;
      }
    }, 500);
  };

  const moveDrag = (clientX, clientY) => {
    if (!draggingRef.current) return;
    const diffX = clientX - startX.current;
    const diffY = clientY - startY.current;
    const absX = Math.abs(diffX);
    const absY = Math.abs(diffY);

    // FIX 1: ELKE significante beweging (X of Y) telt als "moved" — voorkomt
    // dat een tap aan het einde van scrollen onbedoeld de transactie opent
    if (absX > MOVE_THRESHOLD || absY > MOVE_THRESHOLD) {
      moved.current = true;
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
    }

    if (directionLocked.current === null) {
      if (absX < 8 && absY < 8) return;
      if (absX > absY * 1.5) directionLocked.current = 'horizontal';
      else { directionLocked.current = 'vertical'; return; }
    }

    if (directionLocked.current === 'vertical') return;

    if (diffX < 0) {
      const adjusted = Math.min(0, diffX + DEADZONE);
      setOffset(Math.max(adjusted, -MAX_OFFSET));
    } else if (offsetRef.current < 0) {
      setOffset(Math.min(0, -REVEAL_OFFSET + diffX));
    }
  };

  const endDrag = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    if (!draggingRef.current) return;
    draggingRef.current = false;
    directionLocked.current = null;
    if (offsetRef.current < -CLOSE_THRESHOLD) {
      setOffset(-REVEAL_OFFSET); setConfirming(true);
    } else {
      setOffset(0); setConfirming(false);
    }
  };

  const handleClick = () => {
    if (moved.current) return;
    // FIX 1: minimum tikduur — alleen voor touch input (muis op desktop kan
    // sneller zijn). Dit blokkeert per-ongeluk-tikjes tijdens scrollen.
    if (isTouchInput.current) {
      const elapsed = Date.now() - touchStartTime.current;
      if (touchStartTime.current > 0 && elapsed < MIN_TAP_MS) return;
    }
    if (confirming) { setOffset(0); setConfirming(false); }
    else onSelect();
  };

  const dateObj = new Date(tx.date);
  const dayLabel = dateObj.getDate() + ' ' + MONTHS_SHORT[dateObj.getMonth()];

  const amountColor = isInkomst ? 'text-emerald-600' : isSparen ? 'text-indigo-600' : (dark ? 'text-slate-200' : 'text-slate-700');
  const amountSign = isInkomst ? '+' : '−';
  const outlierBorder = isOutlier ? 'border-l-4 border-amber-400' : '';

  return (
    <div className="relative overflow-hidden">
      <button aria-label={`${tx.desc} verwijderen`} onClick={(e) => { e.stopPropagation(); onDelete(); }} className="absolute right-0 top-0 bottom-0 w-24 bg-rose-500 active:bg-rose-600 flex items-center justify-center text-white">
        <Trash2 className="w-5 h-5" aria-hidden="true" />
      </button>
      <div
        role="button"
        tabIndex={0}
        aria-label={`${tx.desc}, ${tx.cat}, ${dayLabel}, ${amountSign}${fmt(tx.amount)}`}
        className={`${dark ? 'bg-slate-800' : 'bg-white'} ${outlierBorder} relative flex items-center gap-3 px-4 py-3 transition-transform cursor-pointer select-none ${selected ? (dark ? accent.bgLightDark : accent.bgLight) : ''} ${bulkLocked ? 'opacity-50' : ''}`}
        style={{ transform: `translateX(${offset}px)`, transitionDuration: draggingRef.current ? '0ms' : '180ms' }}
        onTouchStart={(e) => startDrag(e.touches[0].clientX, e.touches[0].clientY, true)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={endDrag}
        onTouchCancel={endDrag}
        onMouseDown={(e) => startDrag(e.clientX, e.clientY, false)}
        onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onClick={handleClick}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(); } }}
      >
        {bulkMode && (
          isVirtual ? (
            <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center" title="Herhalingen niet bulk-bewerkbaar">
              <Repeat className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
            </div>
          ) : (
            <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${selected ? `${accent.solid} ${accent.border}` : 'border-slate-300'}`}>
              {selected && <Check className="w-3 h-3 text-white" aria-hidden="true" />}
            </div>
          )
        )}
        <div className="relative flex-shrink-0">
          <div className="w-11 h-11 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: cat.color + '20' }} aria-hidden="true">{cat.emoji}</div>
          {isRecurring && (
            <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full ${dark ? 'bg-slate-800 border-slate-600' : 'bg-white border-slate-200'} border flex items-center justify-center`}>
              <Repeat className="w-2.5 h-2.5 text-emerald-600" strokeWidth={2.5} aria-hidden="true" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-sm truncate flex items-center gap-1">
            {tx.desc}
            {isOutlier && <AlertTriangle className="w-3 h-3 text-amber-500 flex-shrink-0" aria-label="Uitschieter" />}
            {tx.note && <FileText className="w-3 h-3 text-slate-400 flex-shrink-0" aria-label="Heeft notitie" />}
            {tx.photo && <Camera className="w-3 h-3 text-slate-400 flex-shrink-0" aria-label="Heeft foto" />}
          </div>
          <div className="text-xs text-slate-500 flex items-center gap-1 flex-wrap">
            <span>{dayLabel}</span>
            <span>•</span>
            <span className="truncate">{tx.cat}</span>
            {linkedGoal && (
              <span className="bg-indigo-100 text-indigo-700 px-1.5 rounded text-xs font-semibold inline-flex items-center gap-0.5 flex-shrink-0">
                <Target className="w-2.5 h-2.5" aria-hidden="true" />{linkedGoal.emoji} {linkedGoal.name}
              </span>
            )}
            {isSparen && !linkedGoal && (
              <span className="bg-indigo-100 text-indigo-700 px-1.5 rounded text-xs font-semibold uppercase tracking-wide flex-shrink-0">spaar</span>
            )}
          </div>
        </div>
        <div className={`font-semibold text-sm whitespace-nowrap flex-shrink-0 ${amountColor}`}>
          {amountSign}{fmt(tx.amount)}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// YEAR VIEW
// ============================================================
function YearView({ accent, dark, fmt, fmtShort, year, setYear, data, stats, startDay, isEmpty, onPickMonth, onSettings, onAdd }) {
  const cardBg = dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100';
  const currentBm = useMemo(() => getBudgetMonth(todayStr(), startDay), [startDay]);

  return (
    <>
      <div className={`bg-gradient-to-br ${accent.from} ${accent.to} text-white px-5 pt-6 pb-8 rounded-b-3xl`}>
        <div className="flex items-center justify-between mb-5">
          <div className="min-w-0">
            <p className="text-white text-opacity-70 text-xs">Jaaroverzicht</p>
            <h1 className="text-xl font-bold">{year}</h1>
          </div>
          <button aria-label="Instellingen" onClick={onSettings} className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center flex-shrink-0">
            <Settings className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-5">
          <button aria-label="Vorig jaar" onClick={() => setYear(year - 1)} className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center flex-shrink-0">
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <p className="text-sm text-white text-opacity-80">Begindag: dag {startDay}</p>
          <button aria-label="Volgend jaar" onClick={() => setYear(year + 1)} className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center flex-shrink-0">
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur rounded-2xl p-4">
          <p className="text-white text-opacity-80 text-xs mb-1">Totaal saldo</p>
          <p className="text-3xl font-bold mb-3">{fmt(stats.saldo)}</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="min-w-0"><p className="text-xs text-white text-opacity-80">Inkomsten</p><p className="text-sm font-semibold truncate">{fmtShort(stats.inkomst)}</p></div>
            <div className="min-w-0"><p className="text-xs text-white text-opacity-80">Uitgaven</p><p className="text-sm font-semibold truncate">{fmtShort(stats.uitgave)}</p></div>
            <div className="min-w-0"><p className="text-xs text-white text-opacity-80">Gespaard</p><p className="text-sm font-semibold truncate">{fmtShort(stats.gespaard)}</p></div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-2">
        {isEmpty ? (
          <div className={`${cardBg} rounded-2xl shadow-sm border p-8 text-center`}>
            <div className={`w-16 h-16 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} mx-auto mb-3 flex items-center justify-center`}>
              <BarChart3 className="w-7 h-7 text-slate-400" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold mb-1">Nog geen transacties in {year}</p>
            <button onClick={onAdd} className={`mt-3 inline-flex items-center gap-1.5 ${accent.solid} text-white px-4 py-2.5 rounded-xl text-sm font-semibold`}>
              <Plus className="w-4 h-4" aria-hidden="true" /> Transactie toevoegen
            </button>
          </div>
        ) : (
          <>
            <div className={`${cardBg} rounded-2xl shadow-sm border p-4 mb-4`}>
              <h2 className="font-semibold text-sm mb-3">Per maand</h2>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 5, right: 0, left: -10, bottom: 0 }}>
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={fmtAxis} width={45} />
                    <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12, backgroundColor: dark ? '#1e293b' : '#fff' }} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
                    <Bar dataKey="inkomst" fill="#10b981" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="uitgave" fill="#ef4444" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="gespaard" fill="#6366f1" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className={`${cardBg} rounded-2xl shadow-sm border overflow-hidden mb-4`}>
              <h2 className={`font-semibold text-sm px-4 py-3 border-b ${dark ? 'border-slate-700' : 'border-slate-100'}`}>Per maand (tik om te bekijken)</h2>
              <div className={`divide-y ${dark ? 'divide-slate-700' : 'divide-slate-100'}`}>
                {data.map((m) => {
                  const isNow = m.idx === currentBm.month && year === currentBm.year;
                  return (
                    <button key={m.idx} onClick={() => onPickMonth(m.idx)} className={`w-full flex items-center gap-3 px-4 py-3 text-left ${isNow ? (dark ? accent.bgLightDark : accent.bgLight) : ''}`}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isNow ? `${accent.solid} text-white` : (dark ? 'bg-slate-700' : 'bg-slate-100')}`}>
                        <span className="text-xs font-semibold">{m.month}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium flex items-center gap-1.5">
                          {MONTHS_NL[m.idx]}
                          {isNow && <span className={`text-xs font-bold uppercase px-1.5 py-0.5 rounded ${dark ? accent.bgLightDark : 'bg-white'} ${dark ? accent.textDark : accent.text} border ${accent.border}`}>Nu</span>}
                        </div>
                        <div className="text-xs text-slate-500 truncate flex items-center gap-1.5">
                          <span className="text-emerald-600">+{fmtShort(m.inkomst)}</span><span>·</span>
                          <span className="text-rose-600">−{fmtShort(m.uitgave)}</span><span>·</span>
                          <span className="text-indigo-600">🐖{fmtShort(m.gespaard)}</span>
                        </div>
                      </div>
                      <div className={`text-sm font-semibold ${m.saldo >= 0 ? '' : 'text-rose-600'} flex-shrink-0`}>{fmtShort(m.saldo)}</div>
                      <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

// ============================================================
// BUDGET VIEW
// ============================================================
function BudgetView({ accent, dark, fmt, fmtShort, cats, setCats, stats, periodLabel, onSettings }) {
  const expenseCats = cats.filter(c => c.type === 'uitgave');
  const cardBg = dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100';

  const totalBudget = expenseCats.reduce((s, c) => s + (c.budget || 0), 0);
  const totalSpent = expenseCats.reduce((s, c) => s + (stats.catTotals[c.name] || 0), 0);
  const overallPct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const updateBudget = (catName, value) => {
    setCats(prev => prev.map(c => c.name === catName ? { ...c, budget: parseFloat(value) || 0 } : c));
  };

  return (
    <>
      <div className={`bg-gradient-to-br ${accent.from} ${accent.to} text-white px-5 pt-6 pb-8 rounded-b-3xl`}>
        <div className="flex items-center justify-between mb-5">
          <div className="min-w-0">
            <p className="text-white text-opacity-70 text-xs">Budgetten</p>
            <h1 className="text-xl font-bold truncate">{periodLabel}</h1>
          </div>
          <button aria-label="Instellingen" onClick={onSettings} className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center flex-shrink-0">
            <Settings className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur rounded-2xl p-4">
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-white text-opacity-80 text-xs">Totaal besteed</p>
            <p className="text-xs text-white text-opacity-80">van {fmt(totalBudget)}</p>
          </div>
          <p className="text-3xl font-bold mb-3">{fmt(totalSpent)}</p>
          {totalBudget > 0 && (
            <div className="h-2.5 bg-white bg-opacity-20 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${overallPct > 100 ? 'bg-rose-300' : overallPct > 80 ? 'bg-amber-300' : 'bg-emerald-300'}`} style={{ width: `${Math.min(overallPct, 100)}%` }} />
            </div>
          )}
        </div>
      </div>

      <div className="px-4 -mt-2 space-y-2">
        {expenseCats.length === 0 ? (
          <div className={`${cardBg} rounded-2xl shadow-sm border p-8 text-center`}>
            <Target className="w-10 h-10 text-slate-400 mx-auto mb-2" aria-hidden="true" />
            <p className="text-sm text-slate-500">Geen uitgave-categorieën</p>
          </div>
        ) : expenseCats.map(c => {
          const spent = stats.catTotals[c.name] || 0;
          const budget = c.budget || 0;
          const pct = budget > 0 ? (spent / budget) * 100 : 0;
          const over = pct > 100;
          const warning = pct > 80 && !over;
          return (
            <div key={c.name} className={`${cardBg} rounded-2xl shadow-sm border p-4`}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0" style={{ backgroundColor: c.color + '20' }} aria-hidden="true">{c.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{c.name}</div>
                  <div className="text-xs text-slate-500">{fmt(spent)} {budget > 0 && <>/ {fmt(budget)}</>}</div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-slate-400 text-sm" aria-hidden="true">€</span>
                  <input aria-label={`Budget voor ${c.name}`} type="number" value={budget || ''} onChange={e => updateBudget(c.name, e.target.value)} placeholder="0" className={`w-20 px-2 py-1.5 rounded-lg text-right text-sm ${dark ? 'bg-slate-700 text-slate-100' : 'bg-slate-100'} focus:outline-none focus:ring-2 ${accent.ring}`} />
                </div>
              </div>
              {budget > 0 && (
                <>
                  <div className={`h-2 ${dark ? 'bg-slate-700' : 'bg-slate-100'} rounded-full overflow-hidden`}>
                    <div className={`h-full rounded-full ${over ? 'bg-rose-500' : warning ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                  </div>
                  <div className="flex justify-between mt-1.5 text-xs">
                    <span className="text-slate-500">{pct.toFixed(0)}% gebruikt</span>
                    {over ? (<span className="text-rose-600 font-semibold flex items-center gap-1"><AlertTriangle className="w-3 h-3" aria-hidden="true" /> {fmt(spent - budget)} over</span>) : (<span className="text-emerald-600">{fmt(budget - spent)} resterend</span>)}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ============================================================
// GOALS VIEW
// ============================================================
function GoalsView({ accent, dark, fmt, fmtShort, goals, transactions, cats, startDay, saveGoal, deleteGoal, onAddDeposit, onSelectTx, onSettings }) {
  const [editing, setEditing] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const cardBg = dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100';

  const goalData = useMemo(() => {
    const map = {};
    goals.forEach(g => {
      map[g.id] = {
        balance: getGoalBalance(g, transactions, cats, startDay),
        linked: getLinkedTransactions(g.id, transactions, cats, startDay),
      };
    });
    return map;
  }, [goals, transactions, cats, startDay]);

  const totalSaved = Object.values(goalData).reduce((s, v) => s + v.balance, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);

  return (
    <>
      <div className={`bg-gradient-to-br ${accent.from} ${accent.to} text-white px-5 pt-6 pb-8 rounded-b-3xl`}>
        <div className="flex items-center justify-between mb-5">
          <div className="min-w-0">
            <p className="text-white text-opacity-70 text-xs">Spaardoelen</p>
            <h1 className="text-xl font-bold">{goals.length} {goals.length === 1 ? 'doel' : 'doelen'}</h1>
          </div>
          <button aria-label="Instellingen" onClick={onSettings} className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center flex-shrink-0">
            <Settings className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur rounded-2xl p-4">
          <p className="text-white text-opacity-80 text-xs mb-1">Totaal gespaard voor doelen</p>
          <p className="text-3xl font-bold">{fmt(totalSaved)}</p>
          {totalTarget > 0 && <p className="text-xs text-white text-opacity-80 mt-1">van {fmt(totalTarget)} totaal</p>}
        </div>
      </div>

      <div className="px-4 -mt-2 space-y-3">
        <button onClick={() => setEditing('new')} className={`w-full ${cardBg} rounded-2xl border-2 border-dashed ${dark ? 'border-slate-700' : 'border-slate-300'} p-4 flex items-center justify-center gap-2 ${dark ? accent.textDark : accent.text} font-semibold text-sm`}>
          <Plus className="w-4 h-4" aria-hidden="true" /> Nieuw spaardoel
        </button>

        {goals.length === 0 ? (
          <div className={`${cardBg} rounded-2xl shadow-sm border p-8 text-center`}>
            <PiggyBank className="w-10 h-10 text-slate-400 mx-auto mb-2" aria-hidden="true" />
            <p className="text-sm text-slate-500">Nog geen spaardoelen</p>
            <p className="text-xs text-slate-400 mt-1">Voeg er een toe om gericht te sparen</p>
          </div>
        ) : goals.map(g => {
          const { balance, linked } = goalData[g.id] || { balance: 0, linked: [] };
          const pct = g.target > 0 ? (balance / g.target) * 100 : 0;
          const done = pct >= 100;
          const remaining = Math.max(0, g.target - balance);
          const daysLeft = g.deadline ? Math.ceil((new Date(g.deadline) - new Date()) / (1000 * 60 * 60 * 24)) : null;
          const scheduledCount = linked.filter(t => t.scheduled).length;
          const expanded = expandedId === g.id;
          return (
            <div key={g.id} className={`${cardBg} rounded-2xl shadow-sm border p-4`}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0" style={{ backgroundColor: (g.color || '#6366f1') + '20' }} aria-hidden="true">{g.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold flex items-center gap-1.5 truncate">
                    {g.name}
                    {done && <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" aria-label="Doel bereikt" />}
                  </div>
                  <div className="text-xs text-slate-500 truncate">{fmt(balance)} / {fmt(g.target)} · {pct.toFixed(0)}%</div>
                  {g.deadline && (
                    <div className="text-xs text-slate-400 mt-0.5">
                      {daysLeft > 0 ? `Nog ${daysLeft} dagen` : daysLeft === 0 ? 'Vandaag' : `${Math.abs(daysLeft)} dagen geleden`}
                    </div>
                  )}
                </div>
                <button aria-label={`${g.name} bewerken`} onClick={() => setEditing(g)} className="p-1.5 text-slate-400 flex-shrink-0">
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className={`h-2 ${dark ? 'bg-slate-700' : 'bg-slate-100'} rounded-full overflow-hidden mb-3`}>
                <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: g.color || '#6366f1' }} />
              </div>
              {!done && (<div className="text-xs text-slate-500 mb-2">Nog {fmt(remaining)} te gaan</div>)}
              {scheduledCount > 0 && (
                <div className={`text-xs mb-2 flex items-center gap-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <Clock className="w-3 h-3" aria-hidden="true" /> {scheduledCount} geplande {scheduledCount === 1 ? 'inleg' : 'inleggen'} (nog niet meegeteld)
                </div>
              )}

              <button onClick={() => onAddDeposit(g.id)} className={`w-full py-2.5 rounded-lg ${accent.solid} ${accent.solidActive} text-white font-semibold text-sm mb-2 flex items-center justify-center gap-1.5`}>
                <Plus className="w-4 h-4" aria-hidden="true" /> Inleg toevoegen
              </button>

              {linked.length > 0 && (
                <>
                  <button
                    onClick={() => setExpandedId(prev => prev === g.id ? null : g.id)}
                    className={`w-full text-xs ${dark ? 'text-slate-400' : 'text-slate-600'} flex items-center justify-center gap-1 py-1`}
                  >
                    <Link2 className="w-3 h-3" aria-hidden="true" />
                    {linked.length} gekoppelde {linked.length === 1 ? 'transactie' : 'transacties'}
                    {expanded ? <ChevronUp className="w-3 h-3" aria-hidden="true" /> : <ChevronDown className="w-3 h-3" aria-hidden="true" />}
                  </button>
                  {expanded && (
                    <div className={`mt-2 pt-2 border-t ${dark ? 'border-slate-700' : 'border-slate-100'} space-y-1 max-h-48 overflow-y-auto`}>
                      {linked.map(t => {
                        const d = new Date(t.date);
                        return (
                          <button key={t.id} onClick={() => onSelectTx(t)} className={`w-full flex items-center gap-2 py-1.5 px-2 rounded-lg text-left ${dark ? 'active:bg-slate-700' : 'active:bg-slate-50'} ${t.scheduled ? 'opacity-70' : ''}`}>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-medium truncate flex items-center gap-1">
                                {t.desc}
                                {(t.recurring || t.virtual) && <Repeat className="w-2.5 h-2.5 text-emerald-600 flex-shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                                {t.scheduled && <Clock className="w-2.5 h-2.5 text-amber-500 flex-shrink-0" aria-hidden="true" />}
                              </div>
                              <div className="text-xs text-slate-500">
                                {d.getDate()} {MONTHS_SHORT[d.getMonth()]} {d.getFullYear()}
                                {t.scheduled && <span className="ml-1 text-amber-600">· gepland</span>}
                              </div>
                            </div>
                            <div className={`text-xs font-semibold whitespace-nowrap flex-shrink-0 ${t.scheduled ? 'text-slate-400' : 'text-indigo-600'}`}>+{fmtShort(t.amount)}</div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {editing && (
        <GoalEditSheet
          accent={accent} dark={dark}
          goal={editing === 'new' ? null : editing}
          onSave={(data) => { saveGoal(data, editing === 'new' ? null : editing.id); setEditing(null); }}
          onDelete={() => { deleteGoal(editing.id); setEditing(null); }}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}

function GoalEditSheet({ accent, dark, goal, onSave, onDelete, onClose }) {
  const [name, setName] = useState(goal?.name || '');
  const [target, setTarget] = useState(goal?.target ? String(goal.target) : '');
  const [initialSaved, setInitialSaved] = useState(goal ? String(goal.saved || 0) : '0');
  const [deadline, setDeadline] = useState(goal?.deadline || '');
  const [emoji, setEmoji] = useState(goal?.emoji || '🎯');
  const [color, setColor] = useState(goal?.color || '#6366f1');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const valid = name.trim() && parseFloat(target) > 0;
  const inputBase = dark ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-slate-50 border-slate-200';

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title={goal ? 'Doel bewerken' : 'Nieuw doel'}>
      <div className="flex flex-col items-center mb-4">
        <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl" style={{ backgroundColor: color + '20' }} aria-hidden="true">{emoji}</div>
      </div>
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="goal-name">Naam</label>
        <input id="goal-name" value={name} onChange={e => setName(e.target.value)} placeholder="Bijv. Vakantie 2026" className={`w-full ${inputBase} border rounded-xl px-4 py-3`} />
      </div>
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="goal-target">Streefbedrag</label>
        <input id="goal-target" type="number" value={target} onChange={e => setTarget(e.target.value)} placeholder="1500" className={`w-full ${inputBase} border rounded-xl px-4 py-3`} />
      </div>
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="goal-saved">Startbedrag (al gespaard)</label>
        <input id="goal-saved" type="number" value={initialSaved} onChange={e => setInitialSaved(e.target.value)} placeholder="0" className={`w-full ${inputBase} border rounded-xl px-4 py-3`} />
        <p className="text-xs text-slate-400 mt-1">Eventuele bestaande spaargeld dat al niet via transacties is geregistreerd.</p>
      </div>
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="goal-deadline">Deadline (optioneel)</label>
        <input id="goal-deadline" type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className={`w-full ${inputBase} border rounded-xl px-4 py-3`} />
      </div>
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-2">Icoon</label>
        <div className="grid grid-cols-6 gap-2">
          {GOAL_EMOJIS.map(e => (
            <button key={e} aria-label={`Icoon ${e}`} aria-pressed={emoji === e} onClick={() => setEmoji(e)} className={`aspect-square rounded-xl text-2xl border-2 ${emoji === e ? `${accent.border} ${dark ? accent.bgLightDark : accent.bgLight}` : (dark ? 'border-slate-600 bg-slate-700' : 'border-slate-200 bg-white')}`}>{e}</button>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 block mb-2">Kleur</label>
        <div className="grid grid-cols-7 gap-2">
          {COLOR_OPTIONS.map(c => (
            <button key={c} aria-label={`Kleur ${c}`} aria-pressed={color === c} onClick={() => setColor(c)} className="aspect-square rounded-full active:scale-90" style={{ backgroundColor: c, boxShadow: color === c ? `0 0 0 3px ${dark ? '#1e293b' : '#fff'}, 0 0 0 5px ${c}` : 'none' }}>
              {color === c && <Check className="w-4 h-4 text-white mx-auto" strokeWidth={3} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
      {goal && (
        <div className="mb-3">
          {confirmDelete ? (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3">
              <p className="text-xs text-rose-900 mb-3">Weet je zeker? Gekoppelde transacties blijven bestaan, maar zonder doel.</p>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setConfirmDelete(false)} className="bg-white text-slate-700 py-2.5 rounded-lg font-semibold text-sm border border-slate-200">Annuleren</button>
                <button onClick={onDelete} className="bg-rose-600 text-white py-2.5 rounded-lg font-semibold text-sm">Verwijderen</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setConfirmDelete(true)} className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 py-3 rounded-xl font-semibold text-sm border border-rose-100">
              <Trash2 className="w-4 h-4" aria-hidden="true" /> Doel verwijderen
            </button>
          )}
        </div>
      )}
      <button onClick={() => onSave({ name: name.trim(), target: parseFloat(target), saved: parseFloat(initialSaved) || 0, deadline, emoji, color })} disabled={!valid} className={`w-full ${accent.solid} ${accent.solidActive} disabled:bg-slate-300 text-white py-4 rounded-xl font-semibold`}>
        Opslaan
      </button>
    </Sheet>
  );
}

// ============================================================
// CALCULATOR
// ============================================================
function CalcKeypad({ value, onChange, accent, dark }) {
  const evalExpr = (s) => {
    try {
      const cleaned = s.replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      if (!/^[0-9+\-*/.\s()]+$/.test(cleaned)) return null;
      const r = Function(`return (${cleaned})`)();
      return isFinite(r) ? r : null;
    } catch { return null; }
  };
  const preview = evalExpr(value);
  const press = (k) => {
    if (k === 'C') onChange('');
    else if (k === '⌫') onChange(value.slice(0, -1));
    else if (k === '=') { if (preview !== null) onChange(String(preview)); }
    else onChange(value + k);
  };
  const keys = ['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','⌫','+'];
  return (
    <div>
      {value && preview !== null && String(preview) !== value && (
        <div className="text-xs text-slate-500 text-right mb-2">= {preview.toFixed(2)}</div>
      )}
      <div className="grid grid-cols-4 gap-1.5 mb-2">
        {keys.map(k => (
          <button key={k} type="button" onClick={() => press(k)} className={`py-2.5 rounded-lg text-sm font-semibold ${['÷','×','−','+'].includes(k) ? (dark ? 'bg-slate-700 text-slate-200' : 'bg-slate-200 text-slate-700') : (dark ? 'bg-slate-800 text-slate-100 border border-slate-700' : 'bg-white border border-slate-200')}`}>{k}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <button type="button" onClick={() => press('C')} className={`py-2 rounded-lg text-xs ${dark ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'}`}>Wissen</button>
        <button type="button" onClick={() => press('=')} className={`py-2 rounded-lg text-xs ${accent.solid} text-white`}>= berekenen</button>
      </div>
    </div>
  );
}

// ============================================================
// GOAL PICKER
// ============================================================
function GoalPicker({ goals, value, onChange, accent, dark, fmt, transactions, cats, startDay }) {
  if (!goals || goals.length === 0) {
    return (
      <div className={`${dark ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-500'} border rounded-xl p-3 text-center text-xs`}>
        💡 Tip: maak eerst een spaardoel aan in de Doelen-tab om transacties direct aan een doel te koppelen.
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={() => onChange(null)}
        className={`w-full flex items-center gap-3 p-2.5 rounded-xl border-2 transition ${!value ? `${accent.border} ${dark ? accent.bgLightDark : accent.bgLight}` : (dark ? 'border-slate-700 bg-slate-700' : 'border-slate-200 bg-white')}`}
      >
        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${dark ? 'bg-slate-600' : 'bg-slate-100'}`}>
          <PiggyBank className="w-4 h-4 text-slate-400" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0 text-left">
          <div className="text-sm font-medium">Algemeen sparen</div>
          <div className="text-xs text-slate-500">Niet gekoppeld aan een specifiek doel</div>
        </div>
        {!value && <Check className={`w-5 h-5 ${dark ? accent.textDark : accent.text} flex-shrink-0`} aria-hidden="true" />}
      </button>

      {goals.map(g => {
        const balance = transactions ? getGoalBalance(g, transactions, cats, startDay) : (g.saved || 0);
        const pct = g.target > 0 ? Math.min(100, (balance / g.target) * 100) : 0;
        const isSelected = value === g.id;
        return (
          <button
            key={g.id}
            type="button"
            onClick={() => onChange(g.id)}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl border-2 transition ${isSelected ? `${accent.border} ${dark ? accent.bgLightDark : accent.bgLight}` : (dark ? 'border-slate-700 bg-slate-700' : 'border-slate-200 bg-white')}`}
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0" style={{ backgroundColor: (g.color || '#6366f1') + '20' }} aria-hidden="true">{g.emoji}</div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-sm font-medium truncate">{g.name}</div>
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <span className="truncate">{fmt(balance)} / {fmt(g.target)}</span>
                <div className={`flex-1 h-1 ${dark ? 'bg-slate-600' : 'bg-slate-200'} rounded-full overflow-hidden max-w-20`}>
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: g.color || '#6366f1' }} />
                </div>
              </div>
            </div>
            {isSelected && <Check className={`w-5 h-5 ${dark ? accent.textDark : accent.text} flex-shrink-0`} aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

// ============================================================
// ADD SHEET
// ============================================================
function AddSheet({ accent, dark, settings, cats, goals, recentDescs, transactions, prefill, onClose, onAdd }) {
  const [type, setType] = useState(prefill?.type || 'uitgave');
  const [date, setDate] = useState(todayStr());
  const [desc, setDesc] = useState(prefill?.desc || '');
  const filtered = useMemo(() => cats.filter(c => c.type === type), [cats, type]);
  const [cat, setCat] = useState(() => prefill?.cat || filtered[0]?.name || '');
  const [catUserChanged, setCatUserChanged] = useState(!!prefill?.cat);
  const [amount, setAmount] = useState('');
  const [recurring, setRecurring] = useState(false);
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState(null);
  const [showCalc, setShowCalc] = useState(false);
  const [goalId, setGoalId] = useState(prefill?.goalId || null);

  useEffect(() => {
    if (!filtered.find(c => c.name === cat)) setCat(filtered[0]?.name || '');
  }, [type, cats]);

  useEffect(() => {
    if (type !== 'sparen') setGoalId(null);
  }, [type]);

  const suggestion = useMemo(() => {
    if (catUserChanged) return null;
    if (!desc.trim() || desc.trim().length < 3) return null;
    const suggested = suggestCategory(desc, transactions, cats, type);
    if (!suggested || suggested === cat) return null;
    return suggested;
  }, [desc, transactions, cats, type, cat, catUserChanged]);

  useEffect(() => {
    if (suggestion && !catUserChanged) setCat(suggestion);
  }, [suggestion]);

  const parsedAmount = parseFloat(amount.replace(',', '.'));
  const validAmount = !isNaN(parsedAmount) && parsedAmount > 0;
  const valid = desc.trim() && validAmount && cat;
  const recents = (cat && recentDescs[cat]) || [];
  const selectedGoal = goalId ? goals.find(g => g.id === goalId) : null;

  const submit = () => {
    if (!valid) return;
    const tx = { date, desc: desc.trim(), cat, amount: parsedAmount, recurring };
    if (note.trim()) tx.note = note.trim();
    if (photo) tx.photo = photo;
    if (type === 'sparen' && goalId) tx.goalId = goalId;
    onAdd(tx);
  };

  const onPhotoUpload = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => setPhoto(r.result);
    r.readAsDataURL(f);
  };

  const handleCatPick = (catName) => {
    setCat(catName);
    setCatUserChanged(true);
  };

  const typeStyles = { uitgave: 'text-rose-600', inkomst: 'text-emerald-600', sparen: 'text-indigo-600' };
  const inputBase = dark ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-slate-50 border-slate-200';

  const title = prefill?.goalId && selectedGoal
    ? `Inleg voor ${selectedGoal.emoji} ${selectedGoal.name}`
    : 'Nieuwe transactie';

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title={title}>
      <div className={`grid grid-cols-3 gap-1.5 p-1 ${dark ? 'bg-slate-700' : 'bg-slate-100'} rounded-xl mb-5`} role="tablist" aria-label="Type">
        {['uitgave', 'inkomst', 'sparen'].map(t => (
          <button key={t} role="tab" aria-selected={type === t} onClick={() => { setType(t); setCatUserChanged(false); }} className={`py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1 ${type === t ? `${dark ? 'bg-slate-900' : 'bg-white'} shadow-sm ${typeStyles[t]}` : 'text-slate-500'}`}>
            {t === 'sparen' && <PiggyBank className="w-3.5 h-3.5" aria-hidden="true" />}{TYPE_LABEL[t]}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-medium text-slate-500" htmlFor="add-amount">Bedrag</label>
          <button type="button" onClick={() => setShowCalc(s => !s)} className={`text-xs font-medium ${dark ? accent.textDark : accent.text} flex items-center gap-1`}>
            <Calculator className="w-3 h-3" aria-hidden="true" /> {showCalc ? 'Verberg' : 'Reken'}
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-slate-400 flex-shrink-0" aria-hidden="true">€</span>
          <input id="add-amount" type="text" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0,00" className="flex-1 min-w-0 text-3xl font-bold bg-transparent focus:outline-none placeholder-slate-300" autoFocus />
        </div>
        <div className={`h-px mt-2 ${amount && !validAmount ? 'bg-rose-300' : (dark ? 'bg-slate-700' : 'bg-slate-200')}`} />
        {amount && !validAmount && (<p className="text-xs text-rose-600 mt-1" role="alert">Voer een bedrag groter dan 0 in</p>)}
        {showCalc && (<div className="mt-3"><CalcKeypad value={amount} onChange={setAmount} accent={accent} dark={dark} /></div>)}
      </div>

      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="add-desc">Beschrijving</label>
        <input id="add-desc" type="text" value={desc} onChange={e => setDesc(e.target.value)} placeholder={type === 'sparen' ? (selectedGoal ? `Bijv. Inleg ${selectedGoal.name}` : 'Bijv. Maandelijks sparen') : 'Waar was dit voor?'} className={`w-full ${inputBase} border rounded-xl px-4 py-3 text-base focus:outline-none`} />
        {recents.length > 0 && (
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {recents.map(d => (
              <button key={d} type="button" onClick={() => setDesc(d)} className={`px-2.5 py-1 rounded-full text-xs ${dark ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-600'}`}>{d}</button>
            ))}
          </div>
        )}
      </div>

      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="add-date">Datum</label>
        <div className="flex gap-1.5 mb-2 flex-wrap">
          <button type="button" onClick={() => setDate(todayStr())} className={`px-3 py-1.5 rounded-full text-xs font-medium ${date === todayStr() ? `${accent.solid} text-white` : (dark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600')}`}>Vandaag</button>
          <button type="button" onClick={() => setDate(yesterdayStr())} className={`px-3 py-1.5 rounded-full text-xs font-medium ${date === yesterdayStr() ? `${accent.solid} text-white` : (dark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600')}`}>Gisteren</button>
        </div>
        <input id="add-date" type="date" value={date} onChange={e => setDate(e.target.value)} className={`w-full ${inputBase} border rounded-xl px-4 py-3 text-base focus:outline-none`} />
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-slate-500">Categorie</label>
          {suggestion && !catUserChanged && (
            <span className={`text-xs flex items-center gap-1 ${dark ? 'text-amber-300' : 'text-amber-600'}`}>
              <Sparkles className="w-3 h-3" aria-hidden="true" /> auto-gekozen
            </span>
          )}
        </div>
        {filtered.length === 0 ? (
          <div className={`${inputBase} border rounded-xl p-4 text-center text-sm text-slate-500`}>Nog geen {TYPE_LABEL[type].toLowerCase()}-categorieën.</div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {filtered.map(c => (
              <button key={c.name} aria-pressed={cat === c.name} onClick={() => handleCatPick(c.name)} className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 min-w-0 ${cat === c.name ? `${accent.border} ${dark ? accent.bgLightDark : accent.bgLight}` : (dark ? 'border-slate-600 bg-slate-700' : 'border-slate-200 bg-white')}`}>
                <span className="text-2xl" aria-hidden="true">{c.emoji}</span>
                <span className="text-xs font-medium leading-tight text-center truncate max-w-full">{c.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {type === 'sparen' && (
        <div className="mb-4">
          <label className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1">
            <Target className="w-3 h-3" aria-hidden="true" /> Koppelen aan spaardoel
          </label>
          <GoalPicker
            goals={goals} value={goalId} onChange={setGoalId}
            accent={accent} dark={dark} fmt={fmtFactory(settings)}
            transactions={transactions} cats={cats} startDay={settings.startDay}
          />
        </div>
      )}

      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 mb-1 flex items-center gap-1" htmlFor="add-note"><FileText className="w-3 h-3" aria-hidden="true" /> Notitie (optioneel)</label>
        <textarea id="add-note" value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Extra context..." className={`w-full ${inputBase} border rounded-xl px-4 py-3 text-sm focus:outline-none`} />
      </div>

      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 mb-1 flex items-center gap-1"><Camera className="w-3 h-3" aria-hidden="true" /> Foto (optioneel)</label>
        {photo ? (
          <div className="relative">
            <img src={photo} alt="Bonnetje" className="w-full max-h-40 object-contain rounded-xl bg-slate-100" />
            <button aria-label="Foto verwijderen" type="button" onClick={() => setPhoto(null)} className="absolute top-2 right-2 bg-black bg-opacity-60 text-white rounded-full p-1.5">
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <label className={`block w-full ${inputBase} border rounded-xl p-3 text-center text-sm text-slate-500 cursor-pointer`}>
            <Camera className="w-5 h-5 inline mr-1" aria-hidden="true" /> Foto toevoegen
            <input type="file" accept="image/*" onChange={onPhotoUpload} className="hidden" />
          </label>
        )}
      </div>

      <div className={`flex items-center gap-3 ${inputBase} border rounded-xl px-4 py-3 mb-5`}>
        <div className={`w-9 h-9 rounded-full ${dark ? accent.bgLightDark : accent.bgLight} flex items-center justify-center flex-shrink-0`}>
          <Repeat className={`w-4 h-4 ${dark ? accent.textDark : accent.text}`} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold">Herhaal maandelijks</div>
          <p className="text-xs text-slate-500">
            {type === 'sparen' && goalId
              ? 'Elke maand groeit je doel automatisch'
              : 'Verschijnt automatisch in volgende maanden'}
          </p>
        </div>
        <ToggleSwitch checked={recurring} onChange={setRecurring} accent={accent} label="Herhaal maandelijks" />
      </div>

      <button onClick={submit} disabled={!valid} className={`w-full ${accent.solid} ${accent.solidActive} disabled:bg-slate-300 text-white py-4 rounded-xl font-semibold text-base`}>
        Opslaan
      </button>
    </Sheet>
  );
}

// ============================================================
// TRANSACTION DETAIL + EDIT
// ============================================================
function TransactionDetailSheet({ accent, dark, fmt, tx, cats, goals, settings, recentDescs, transactions, onClose, onUpdate, onDelete, onSplit }) {
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const cat = findCat(tx.cat, cats);
  const isInkomst = cat.type === 'inkomst';
  const isSparen = cat.type === 'sparen';
  const isVirtual = !!tx.virtual;
  const isRecurring = !!tx.recurring || isVirtual;
  const linkedGoal = tx.goalId ? goals.find(g => g.id === tx.goalId) : null;

  const dateObj = new Date(tx.date);
  const dateLabel = `${dateObj.getDate()} ${MONTHS_NL[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
  const dayOfMonth = dateObj.getDate();
  const amountColor = isInkomst ? 'text-emerald-600' : isSparen ? 'text-indigo-600' : (dark ? 'text-slate-200' : 'text-slate-900');

  const handleRecurringToggle = (val) => {
    onUpdate({ recurring: val });
    if (!val && isVirtual) onClose();
  };

  if (editing) {
    return (
      <TransactionEditView
        accent={accent} dark={dark} settings={settings} recentDescs={recentDescs}
        transactions={transactions}
        tx={tx} cats={cats} goals={goals} onClose={onClose}
        onBack={() => setEditing(false)}
        onSave={(patch) => { onUpdate(patch); setEditing(false); }}
      />
    );
  }

  const deleteText = isVirtual
    ? 'Stop herhaling'
    : (tx.recurring ? 'Verwijder & stop herhaling' : 'Verwijder transactie');

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Transactie">
      <div className="flex flex-col items-center text-center mb-5">
        <div className="relative mb-3">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl" style={{ backgroundColor: cat.color + '20' }} aria-hidden="true">{cat.emoji}</div>
          {isRecurring && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center">
              <Repeat className="w-3 h-3 text-white" strokeWidth={2.8} aria-hidden="true" />
            </div>
          )}
        </div>
        <p className="text-sm text-slate-500">{tx.desc}</p>
        <p className={`text-3xl font-bold mt-1 ${amountColor}`}>{isInkomst ? '+' : '−'}{fmt(tx.amount)}</p>
        <div className="flex gap-2 mt-3 flex-wrap justify-center">
          {linkedGoal && (
            <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1.5 rounded-full">
              <Target className="w-3 h-3" aria-hidden="true" /> {linkedGoal.emoji} {linkedGoal.name}
            </div>
          )}
          {isSparen && !linkedGoal && (
            <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1.5 rounded-full">
              <PiggyBank className="w-3 h-3" aria-hidden="true" /> Sparen
            </div>
          )}
          {isVirtual && (
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1.5 rounded-full">
              <Repeat className="w-3 h-3" aria-hidden="true" /> Herhaling
            </div>
          )}
        </div>
      </div>

      <div className={`${dark ? 'bg-slate-700' : 'bg-slate-50'} rounded-xl divide-y ${dark ? 'divide-slate-600' : 'divide-slate-200'} mb-4`}>
        <div className="flex items-center gap-3 px-4 py-3">
          <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
          <span className="text-xs text-slate-500 flex-1">Datum</span>
          <span className="text-sm font-medium">{dateLabel}</span>
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <Tag className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
          <span className="text-xs text-slate-500 flex-1">Categorie</span>
          <span className="text-sm font-medium">{cat.emoji} {tx.cat}</span>
        </div>
        {linkedGoal && (
          <div className="flex items-center gap-3 px-4 py-3">
            <Target className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
            <span className="text-xs text-slate-500 flex-1">Spaardoel</span>
            <span className="text-sm font-medium truncate">{linkedGoal.emoji} {linkedGoal.name}</span>
          </div>
        )}
        {tx.note && (
          <div className="flex items-start gap-3 px-4 py-3">
            <FileText className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span className="text-xs text-slate-500 mt-0.5">Notitie</span>
            <span className="text-sm font-medium flex-1 text-right break-words">{tx.note}</span>
          </div>
        )}
        {tx.photo && (
          <div className="px-4 py-3">
            <div className="flex items-center gap-3 mb-2">
              <Camera className="w-4 h-4 text-slate-400" aria-hidden="true" />
              <span className="text-xs text-slate-500">Foto</span>
            </div>
            <img src={tx.photo} alt="Bonnetje" className="w-full max-h-48 object-contain rounded-lg" />
          </div>
        )}
      </div>

      <div className={`${dark ? 'bg-slate-700 border-slate-600' : 'bg-white border-slate-200'} border rounded-xl p-4 mb-4`}>
        <div className="flex items-start gap-3">
          <div className={`w-9 h-9 rounded-full ${dark ? accent.bgLightDark : accent.bgLight} flex items-center justify-center flex-shrink-0 mt-0.5`}>
            <Repeat className={`w-4 h-4 ${dark ? accent.textDark : accent.text}`} aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">Herhaal maandelijks</span>
              <ToggleSwitch checked={isRecurring} onChange={handleRecurringToggle} accent={accent} label="Herhaal maandelijks" />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {isRecurring
                ? `Verschijnt elke maand op de ${dayOfMonth}e${linkedGoal ? ` en groeit dan automatisch je doel.` : ' in alle volgende budgetmaanden.'}`
                : 'Zet aan om deze transactie automatisch elke maand te laten verschijnen.'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-2">
        <button onClick={() => setEditing(true)} className={`flex items-center justify-center gap-2 ${dark ? accent.bgLightDark : accent.bgLight} ${dark ? accent.textDark : accent.text} py-3 rounded-xl font-semibold text-sm border border-transparent`}>
          <Pencil className="w-4 h-4" aria-hidden="true" /> Bewerken
        </button>
        <button onClick={onSplit} className={`flex items-center justify-center gap-2 ${dark ? 'bg-slate-700 text-slate-200' : 'bg-slate-100 text-slate-700'} py-3 rounded-xl font-semibold text-sm`}>
          <Split className="w-4 h-4" aria-hidden="true" /> Splitsen
        </button>
      </div>

      {!confirmDelete ? (
        <button onClick={() => {
          if (tx.recurring || isVirtual) setConfirmDelete(true);
          else onDelete();
        }} className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 py-3.5 rounded-xl font-semibold text-sm mb-3 border border-rose-100">
          <Trash2 className="w-4 h-4" aria-hidden="true" /> {deleteText}
        </button>
      ) : (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 mb-3" role="alertdialog">
          <div className="flex gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-rose-900">
              {isVirtual
                ? 'Hiermee stop je alle toekomstige herhalingen vanaf nu. De originele transactie blijft staan.'
                : 'Dit verwijdert de transactie én stopt alle toekomstige herhalingen.'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setConfirmDelete(false)} className="bg-white text-slate-700 py-2.5 rounded-lg font-semibold text-sm border border-slate-200">Annuleren</button>
            <button onClick={onDelete} className="bg-rose-600 text-white py-2.5 rounded-lg font-semibold text-sm">Bevestigen</button>
          </div>
        </div>
      )}

      <button onClick={onClose} className={`w-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} text-slate-700 py-3.5 rounded-xl font-semibold text-sm`}>Sluiten</button>
    </Sheet>
  );
}

function TransactionEditView({ accent, dark, settings, recentDescs, transactions, tx, cats, goals, onClose, onBack, onSave }) {
  const currentCat = findCat(tx.cat, cats);
  const [type, setType] = useState(currentCat.type);
  const [desc, setDesc] = useState(tx.desc);
  const [amount, setAmount] = useState(String(tx.amount));
  const [date, setDate] = useState(tx.date);
  const [cat, setCat] = useState(tx.cat);
  const [note, setNote] = useState(tx.note || '');
  const [photo, setPhoto] = useState(tx.photo || null);
  const [showCalc, setShowCalc] = useState(false);
  const [goalId, setGoalId] = useState(tx.goalId || null);

  const isVirtual = !!tx.virtual;
  const filtered = cats.filter(c => c.type === type);

  useEffect(() => {
    if (!filtered.find(c => c.name === cat)) setCat(filtered[0]?.name || '');
  }, [type, cats]);

  useEffect(() => {
    if (type !== 'sparen') setGoalId(null);
  }, [type]);

  const parsedAmount = parseFloat(amount.replace(',', '.'));
  const validAmount = !isNaN(parsedAmount) && parsedAmount > 0;
  const valid = desc.trim() && validAmount && cat;

  const handleSubmit = () => {
    if (!valid) return;
    const patch = {
      desc: desc.trim(),
      amount: parsedAmount,
      cat,
      note: note.trim() || undefined,
      photo: photo || undefined,
      goalId: type === 'sparen' ? (goalId || undefined) : undefined,
    };
    if (!isVirtual) patch.date = date;
    onSave(patch);
  };

  const onPhotoUpload = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => setPhoto(r.result);
    r.readAsDataURL(f);
  };

  const typeStyles = { uitgave: 'text-rose-600', inkomst: 'text-emerald-600', sparen: 'text-indigo-600' };
  const inputBase = dark ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-slate-50 border-slate-200';

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Bewerken" leftAction={
      <button aria-label="Terug" onClick={onBack} className={`w-9 h-9 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} flex items-center justify-center flex-shrink-0`}>
        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
      </button>
    }>
      {isVirtual && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-900 flex gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold mb-0.5">Dit is een herhaalde transactie</p>
            <p>Wijzigingen worden toegepast op het origineel en alle volgende herhalingen. Datum is niet bewerkbaar.</p>
          </div>
        </div>
      )}

      <div className={`grid grid-cols-3 gap-1.5 p-1 ${dark ? 'bg-slate-700' : 'bg-slate-100'} rounded-xl mb-5`}>
        {['uitgave', 'inkomst', 'sparen'].map(t => (
          <button key={t} onClick={() => setType(t)} className={`py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1 ${type === t ? `${dark ? 'bg-slate-900' : 'bg-white'} shadow-sm ${typeStyles[t]}` : 'text-slate-500'}`}>
            {t === 'sparen' && <PiggyBank className="w-3.5 h-3.5" aria-hidden="true" />}{TYPE_LABEL[t]}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-medium text-slate-500" htmlFor="edit-amount">Bedrag</label>
          <button type="button" onClick={() => setShowCalc(s => !s)} className={`text-xs font-medium ${dark ? accent.textDark : accent.text} flex items-center gap-1`}>
            <Calculator className="w-3 h-3" aria-hidden="true" /> {showCalc ? 'Verberg' : 'Reken'}
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-slate-400 flex-shrink-0" aria-hidden="true">€</span>
          <input id="edit-amount" type="text" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0,00" className="flex-1 min-w-0 text-3xl font-bold bg-transparent focus:outline-none placeholder-slate-300" />
        </div>
        <div className={`h-px mt-2 ${amount && !validAmount ? 'bg-rose-300' : (dark ? 'bg-slate-700' : 'bg-slate-200')}`} />
        {showCalc && <div className="mt-3"><CalcKeypad value={amount} onChange={setAmount} accent={accent} dark={dark} /></div>}
      </div>

      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="edit-desc">Beschrijving</label>
        <input id="edit-desc" type="text" value={desc} onChange={e => setDesc(e.target.value)} className={`w-full ${inputBase} border rounded-xl px-4 py-3`} />
      </div>

      {!isVirtual && (
        <div className="mb-4">
          <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="edit-date">Datum</label>
          <input id="edit-date" type="date" value={date} onChange={e => setDate(e.target.value)} className={`w-full ${inputBase} border rounded-xl px-4 py-3`} />
        </div>
      )}

      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-2">Categorie</label>
        <div className="grid grid-cols-4 gap-2">
          {filtered.map(c => (
            <button key={c.name} onClick={() => setCat(c.name)} className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 min-w-0 ${cat === c.name ? `${accent.border} ${dark ? accent.bgLightDark : accent.bgLight}` : (dark ? 'border-slate-600 bg-slate-700' : 'border-slate-200 bg-white')}`}>
              <span className="text-2xl" aria-hidden="true">{c.emoji}</span>
              <span className="text-xs font-medium leading-tight text-center truncate max-w-full">{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {type === 'sparen' && (
        <div className="mb-4">
          <label className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1">
            <Target className="w-3 h-3" aria-hidden="true" /> Koppelen aan spaardoel
          </label>
          <GoalPicker
            goals={goals} value={goalId} onChange={setGoalId}
            accent={accent} dark={dark} fmt={fmtFactory(settings)}
            transactions={transactions} cats={cats} startDay={settings.startDay}
          />
        </div>
      )}

      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 mb-1 flex items-center gap-1" htmlFor="edit-note"><FileText className="w-3 h-3" aria-hidden="true" /> Notitie</label>
        <textarea id="edit-note" value={note} onChange={e => setNote(e.target.value)} rows={2} className={`w-full ${inputBase} border rounded-xl px-4 py-3 text-sm`} />
      </div>

      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 mb-1 flex items-center gap-1"><Camera className="w-3 h-3" aria-hidden="true" /> Foto</label>
        {photo ? (
          <div className="relative">
            <img src={photo} alt="Bonnetje" className="w-full max-h-40 object-contain rounded-xl bg-slate-100" />
            <button aria-label="Foto verwijderen" type="button" onClick={() => setPhoto(null)} className="absolute top-2 right-2 bg-black bg-opacity-60 text-white rounded-full p-1.5">
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <label className={`block w-full ${inputBase} border rounded-xl p-3 text-center text-sm text-slate-500 cursor-pointer`}>
            <Camera className="w-5 h-5 inline mr-1" aria-hidden="true" /> Foto toevoegen
            <input type="file" accept="image/*" onChange={onPhotoUpload} className="hidden" />
          </label>
        )}
      </div>

      <button onClick={handleSubmit} disabled={!valid} className={`w-full ${accent.solid} ${accent.solidActive} disabled:bg-slate-300 text-white py-4 rounded-xl font-semibold`}>
        Wijzigingen opslaan
      </button>
    </Sheet>
  );
}

// ============================================================
// SPLIT
// ============================================================
function SplitSheet({ accent, dark, fmt, tx, cats, onClose, onSave }) {
  const [parts, setParts] = useState([
    { desc: tx.desc, cat: tx.cat, amount: tx.amount / 2, note: '' },
    { desc: tx.desc, cat: tx.cat, amount: tx.amount / 2, note: '' },
  ]);

  const total = parts.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const valid = Math.abs(total - tx.amount) < 0.01 && parts.every(p => p.desc && p.cat && p.amount > 0);
  const inputBase = dark ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-slate-50 border-slate-200';

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Transactie splitsen">
      <p className="text-xs text-slate-500 mb-3">Originele transactie: <span className="font-semibold">{fmt(tx.amount)}</span></p>
      <div className="space-y-3 mb-4">
        {parts.map((p, i) => (
          <div key={i} className={`${dark ? 'bg-slate-700' : 'bg-slate-50'} rounded-xl p-3 space-y-2`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Deel {i + 1}</span>
              {parts.length > 2 && (
                <button onClick={() => setParts(prev => prev.filter((_, j) => j !== i))} className="text-rose-500 text-xs">Verwijder</button>
              )}
            </div>
            <input value={p.desc} onChange={e => setParts(prev => prev.map((x, j) => j === i ? { ...x, desc: e.target.value } : x))} placeholder="Beschrijving" className={`w-full ${inputBase} border rounded-lg px-3 py-2 text-sm`} />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" step="0.01" value={p.amount} onChange={e => setParts(prev => prev.map((x, j) => j === i ? { ...x, amount: parseFloat(e.target.value) || 0 } : x))} placeholder="Bedrag" className={`${inputBase} border rounded-lg px-3 py-2 text-sm min-w-0`} />
              <select value={p.cat} onChange={e => setParts(prev => prev.map((x, j) => j === i ? { ...x, cat: e.target.value } : x))} className={`${inputBase} border rounded-lg px-2 py-2 text-sm min-w-0`}>
                {cats.map(c => <option key={c.name} value={c.name}>{c.emoji} {c.name}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => setParts(prev => [...prev, { desc: tx.desc, cat: tx.cat, amount: 0, note: '' }])} className={`w-full py-2.5 mb-4 rounded-xl border-2 border-dashed ${dark ? 'border-slate-600 text-slate-400' : 'border-slate-300 text-slate-500'} text-sm font-medium`}>
        + Deel toevoegen
      </button>
      <div className={`text-center text-sm mb-4 ${valid ? 'text-emerald-600' : 'text-rose-600'}`}>
        Totaal: {fmt(total)} {!valid && `(moet ${fmt(tx.amount)} zijn)`}
      </div>
      <button onClick={() => onSave(parts)} disabled={!valid} className={`w-full ${accent.solid} ${accent.solidActive} disabled:bg-slate-300 text-white py-4 rounded-xl font-semibold`}>
        Splitsen bevestigen
      </button>
    </Sheet>
  );
}

// ============================================================
// SEARCH
// ============================================================
function SearchSheet({ accent, dark, fmt, fmtShort, transactions, cats, query, setQuery, onSelectTx, onClose }) {
  const [local, setLocal] = useState(query);
  useEffect(() => { setQuery(local); }, [local]);

  const results = useMemo(() => {
    if (!local.trim()) return [];
    const q = local.toLowerCase();
    return transactions
      .filter(t => t.desc.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q) || t.cat.toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 30);
  }, [transactions, local]);

  const inputBase = dark ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-slate-50 border-slate-200';

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Zoeken">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
        <input aria-label="Zoekterm" autoFocus value={local} onChange={e => setLocal(e.target.value)} placeholder="Beschrijving, notitie, categorie..." className={`w-full ${inputBase} border rounded-xl pl-10 pr-4 py-3 text-base focus:outline-none`} />
      </div>
      {local.trim() && (<div className="text-xs text-slate-500 mb-2">{results.length} resultaten</div>)}
      <div className={`divide-y ${dark ? 'divide-slate-700' : 'divide-slate-100'}`}>
        {results.map(t => {
          const c = findCat(t.cat, cats);
          const d = new Date(t.date);
          return (
            <button key={t.id} onClick={() => onSelectTx(t)} className="w-full flex items-center gap-3 py-3 text-left">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-base flex-shrink-0" style={{ backgroundColor: c.color + '20' }} aria-hidden="true">{c.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{t.desc}</div>
                <div className="text-xs text-slate-500 truncate">{d.getDate()} {MONTHS_SHORT[d.getMonth()]} {d.getFullYear()} · {t.cat}</div>
              </div>
              <div className="text-sm font-semibold whitespace-nowrap flex-shrink-0">{fmtShort(t.amount)}</div>
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}

// ============================================================
// RECURRING
// ============================================================
function RecurringSheet({ accent, dark, fmt, transactions, setTransactions, cats, onClose }) {
  const recurring = transactions.filter(t => t.recurring);
  const monthlyOut = recurring.filter(t => !t.recurringPaused).filter(t => findCat(t.cat, cats).type !== 'inkomst').reduce((s, t) => s + t.amount, 0);
  const monthlyIn = recurring.filter(t => !t.recurringPaused).filter(t => findCat(t.cat, cats).type === 'inkomst').reduce((s, t) => s + t.amount, 0);

  const togglePause = (id) => setTransactions(prev => prev.map(t => t.id === id ? { ...t, recurringPaused: !t.recurringPaused } : t));
  const stop = (id) => setTransactions(prev => prev.map(t => t.id === id ? { ...t, recurring: false, recurringPaused: false } : t));

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Vaste lasten">
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className={`${dark ? 'bg-emerald-900' : 'bg-emerald-50'} rounded-xl p-3`}>
          <div className={`text-xs ${dark ? 'text-emerald-300' : 'text-emerald-700'} flex items-center gap-1`}><TrendingUp className="w-3 h-3" aria-hidden="true" /> Maandelijks in</div>
          <div className={`text-lg font-bold mt-1 ${dark ? 'text-emerald-300' : 'text-emerald-700'} truncate`}>{fmt(monthlyIn)}</div>
        </div>
        <div className={`${dark ? 'bg-rose-900' : 'bg-rose-50'} rounded-xl p-3`}>
          <div className={`text-xs ${dark ? 'text-rose-300' : 'text-rose-700'} flex items-center gap-1`}><TrendingDown className="w-3 h-3" aria-hidden="true" /> Maandelijks uit</div>
          <div className={`text-lg font-bold mt-1 ${dark ? 'text-rose-300' : 'text-rose-700'} truncate`}>{fmt(monthlyOut)}</div>
        </div>
      </div>
      {recurring.length === 0 ? (
        <div className={`${dark ? 'bg-slate-700' : 'bg-slate-50'} rounded-xl p-8 text-center`}>
          <Repeat className="w-10 h-10 text-slate-400 mx-auto mb-2" aria-hidden="true" />
          <p className="text-sm text-slate-500">Geen vaste lasten</p>
          <p className="text-xs text-slate-400 mt-1">Markeer een transactie als terugkerend om hem hier te zien</p>
        </div>
      ) : (
        <div className="space-y-2">
          {recurring.map(t => {
            const c = findCat(t.cat, cats);
            const paused = !!t.recurringPaused;
            return (
              <div key={t.id} className={`${dark ? 'bg-slate-700' : 'bg-slate-50'} rounded-xl p-3 flex items-center gap-3`}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0" style={{ backgroundColor: c.color + '20' }} aria-hidden="true">{c.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-medium truncate ${paused ? 'line-through opacity-60' : ''}`}>{t.desc}</div>
                  <div className="text-xs text-slate-500 truncate">{paused ? 'Gepauzeerd' : 'Actief'} · {t.cat}</div>
                </div>
                <div className={`text-sm font-semibold flex-shrink-0 ${paused ? 'opacity-60' : ''}`}>{fmt(t.amount)}</div>
                <button aria-label={paused ? 'Hervatten' : 'Pauzeren'} onClick={() => togglePause(t.id)} className={`p-2 rounded-lg ${dark ? 'bg-slate-600' : 'bg-white'} flex-shrink-0`}>
                  {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
                </button>
                <button aria-label="Herhaling stoppen" onClick={() => stop(t.id)} className={`p-2 rounded-lg ${dark ? 'bg-slate-600' : 'bg-white'} text-rose-500 flex-shrink-0`}>
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </Sheet>
  );
}

// ============================================================
// SETTINGS
// ============================================================
function SettingsSheet({ accent, dark, settings, setSettings, transactions, cats, onResetAll, onRestoreSample, onExportBackup, onImportBackup, onImportCSV, onReplayOnboarding, onShowKbdHelp, onClose }) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [section, setSection] = useState('general');

  const exportCSV = () => {
    const rows = [['Datum', 'Beschrijving', 'Categorie', 'Type', 'Bedrag', 'Terugkerend', 'Notitie', 'Doel']];
    transactions.forEach(t => {
      const c = findCat(t.cat, cats);
      rows.push([t.date, t.desc, t.cat, c.type, t.amount, t.recurring ? 'ja' : 'nee', t.note || '', t.goalId || '']);
    });
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'transacties.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Instellingen">
      <div className={`flex border-b ${dark ? 'border-slate-700' : 'border-slate-200'} mb-4 -mx-1 text-sm`} role="tablist">
        {[
          { id: 'general', label: 'Algemeen' },
          { id: 'theme', label: 'Weergave' },
          { id: 'data', label: 'Data' },
        ].map(s => (
          <button key={s.id} role="tab" aria-selected={section === s.id} onClick={() => setSection(s.id)} className={`flex-1 py-2 font-semibold ${section === s.id ? `border-b-2 ${accent.border} ${dark ? accent.textDark : accent.text}` : 'text-slate-500'}`}>
            {s.label}
          </button>
        ))}
      </div>

      {section === 'general' && (
        <>
          <div className="mb-5">
            <label className="text-sm font-semibold block mb-1">Begindag van de maand</label>
            <p className="text-xs text-slate-500 mb-3">Stel dit in op je salarisdag.</p>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 28 }, (_, i) => i + 1).map(d => (
                <button key={d} aria-label={`Begindag ${d}`} aria-pressed={settings.startDay === d} onClick={() => setSettings(s => ({ ...s, startDay: d }))} className={`aspect-square rounded-lg text-sm font-semibold ${settings.startDay === d ? `${accent.solid} text-white` : (dark ? 'bg-slate-700' : 'bg-slate-100')}`}>{d}</button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <label className="text-sm font-semibold block mb-2">Eerste dag van de week</label>
            <div className="grid grid-cols-7 gap-1">
              {['Z','M','D','W','D','V','Z'].map((d, i) => (
                <button key={i} aria-label={`Weekstart dag ${i}`} aria-pressed={settings.weekStart === i} onClick={() => setSettings(s => ({ ...s, weekStart: i }))} className={`py-2 rounded-lg text-xs font-semibold ${settings.weekStart === i ? `${accent.solid} text-white` : (dark ? 'bg-slate-700' : 'bg-slate-100')}`}>{d}</button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <label className="text-sm font-semibold block mb-2">Valuta</label>
            <div className="grid grid-cols-5 gap-2">
              {CURRENCIES.map(c => (
                <button key={c.code} aria-pressed={settings.currency === c.code} onClick={() => setSettings(s => ({ ...s, currency: c.code }))} className={`py-2 rounded-lg text-sm font-semibold ${settings.currency === c.code ? `${accent.solid} text-white` : (dark ? 'bg-slate-700' : 'bg-slate-100')}`}>{c.symbol}</button>
              ))}
            </div>
          </div>

          <div className={`flex items-center gap-3 ${dark ? 'bg-slate-700' : 'bg-slate-50'} border ${dark ? 'border-slate-600' : 'border-slate-200'} rounded-xl px-4 py-3 mb-3`}>
            <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold">Slimme inzichten</div>
              <p className="text-xs text-slate-500">Toon automatische tips op Home</p>
            </div>
            <ToggleSwitch checked={settings.showInsights} onChange={(v) => setSettings(s => ({ ...s, showInsights: v }))} accent={accent} label="Slimme inzichten" />
          </div>

          <button onClick={onShowKbdHelp} className={`w-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 mb-2`}>
            <Keyboard className="w-4 h-4" aria-hidden="true" /> Sneltoetsen bekijken
          </button>

          <button onClick={onReplayOnboarding} className={`w-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2`}>
            <ListChecks className="w-4 h-4" aria-hidden="true" /> Onboarding opnieuw tonen
          </button>
        </>
      )}

      {section === 'theme' && (
        <>
          <div className="mb-5">
            <div className="text-sm font-semibold flex items-center justify-between mb-3">
              <span className="flex items-center gap-2">{dark ? <Moon className="w-4 h-4" aria-hidden="true" /> : <Sun className="w-4 h-4" aria-hidden="true" />}Donkere modus</span>
              <ToggleSwitch checked={settings.darkMode} onChange={(v) => setSettings(s => ({ ...s, darkMode: v }))} accent={accent} label="Donkere modus" />
            </div>
          </div>
          <div className="mb-5">
            <label className="text-sm font-semibold block mb-3">Accentkleur</label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(ACCENT_THEMES).map(([key, t]) => (
                <button key={key} aria-label={`Accent ${t.name}`} aria-pressed={settings.accent === key} onClick={() => setSettings(s => ({ ...s, accent: key }))} className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 ${settings.accent === key ? `${t.border} ${dark ? 'bg-slate-700' : 'bg-slate-50'}` : (dark ? 'border-slate-600 bg-slate-700' : 'border-slate-200 bg-white')}`}>
                  <div className={`w-8 h-8 rounded-full ${t.solid}`} />
                  <span className="text-xs font-medium">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {section === 'data' && (
        <>
          <button onClick={exportCSV} className={`w-full flex items-center justify-center gap-2 ${dark ? 'bg-slate-700' : 'bg-slate-100'} py-3.5 rounded-xl font-semibold text-sm mb-2`}>
            <Download className="w-4 h-4" aria-hidden="true" /> Exporteer als CSV
          </button>
          <button onClick={onExportBackup} className={`w-full flex items-center justify-center gap-2 ${dark ? 'bg-slate-700' : 'bg-slate-100'} py-3.5 rounded-xl font-semibold text-sm mb-2`}>
            <Download className="w-4 h-4" aria-hidden="true" /> Backup downloaden (JSON)
          </button>
          <label className={`block w-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} py-3.5 rounded-xl text-center font-semibold text-sm mb-2 cursor-pointer`}>
            <Upload className="w-4 h-4 inline mr-2" aria-hidden="true" /> Backup herstellen
            <input type="file" accept=".json" className="hidden" onChange={e => { if (e.target.files[0]) onImportBackup(e.target.files[0]); }} />
          </label>
          <label className={`block w-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} py-3.5 rounded-xl text-center font-semibold text-sm mb-3 cursor-pointer`}>
            <Upload className="w-4 h-4 inline mr-2" aria-hidden="true" /> CSV importeren
            <input type="file" accept=".csv" className="hidden" onChange={e => { if (e.target.files[0]) onImportCSV(e.target.files[0]); }} />
          </label>
          <button onClick={onRestoreSample} className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-700 py-3 rounded-xl font-semibold text-sm mb-3 border border-blue-100">
            <Sparkles className="w-4 h-4" aria-hidden="true" /> Voorbeelddata herstellen
          </button>
          {!confirmReset ? (
            <button onClick={() => setConfirmReset(true)} className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 py-3 rounded-xl font-semibold text-sm mb-3 border border-rose-100">
              <Trash2 className="w-4 h-4" aria-hidden="true" /> Wis alle gegevens
            </button>
          ) : (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 mb-3">
              <div className="flex gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-rose-900">Alle {transactions.length} transacties, doelen en aanpassingen worden verwijderd.</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setConfirmReset(false)} className="bg-white text-slate-700 py-2.5 rounded-lg font-semibold text-sm border border-slate-200">Annuleren</button>
                <button onClick={onResetAll} className="bg-rose-600 text-white py-2.5 rounded-lg font-semibold text-sm">Verwijder alles</button>
              </div>
            </div>
          )}
          <div className={`${dark ? 'bg-slate-700 text-slate-300' : 'bg-blue-50 text-blue-900'} rounded-xl p-3 text-xs mb-3`}>
            🔒 Je gegevens staan lokaal in deze browser. Maak regelmatig een backup.
          </div>
        </>
      )}

      <button onClick={onClose} className={`w-full ${accent.solid} ${accent.solidActive} text-white py-3.5 rounded-xl font-semibold mt-2`}>Klaar</button>
    </Sheet>
  );
}

// ============================================================
// MONTH PICKER
// ============================================================
function MonthPickerSheet({ accent, dark, curMonth, curYear, startDay, onPick, onClose }) {
  const [year, setYear] = useState(curYear);
  const currentBm = useMemo(() => getBudgetMonth(todayStr(), startDay), [startDay]);

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Kies maand">
      <div className="flex items-center justify-between mb-4">
        <button aria-label="Vorig jaar" onClick={() => setYear(year - 1)} className={`w-10 h-10 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} flex items-center justify-center`}>
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <span className="text-lg font-bold">{year}</span>
        <button aria-label="Volgend jaar" onClick={() => setYear(year + 1)} className={`w-10 h-10 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} flex items-center justify-center`}>
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {MONTHS_SHORT.map((m, i) => {
          const active = i === curMonth && year === curYear;
          const isNow = i === currentBm.month && year === currentBm.year;
          return (
            <button key={i} onClick={() => onPick(i, year)} className={`relative py-3 rounded-xl text-sm font-semibold ${active ? `${accent.solid} text-white` : (dark ? 'bg-slate-700' : 'bg-slate-100')} ${isNow && !active ? `ring-2 ${accent.ring}` : ''}`}>
              {m}
              {isNow && !active && <span className={`absolute -top-1 -right-1 text-xs font-bold uppercase px-1 rounded ${accent.solid} text-white`}>Nu</span>}
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}

// ============================================================
// CATEGORY MANAGER
// ============================================================
function CategoryManagerSheet({ accent, dark, cats, transactions, onSave, onDelete, onMoveOrder, onClose }) {
  const [editing, setEditing] = useState(null);
  const sorted = cats.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const expenseCats = sorted.filter(c => c.type === 'uitgave');
  const incomeCats = sorted.filter(c => c.type === 'inkomst');
  const savingsCats = sorted.filter(c => c.type === 'sparen');

  const txCountByCat = useMemo(() => {
    const m = {};
    transactions.forEach(t => { m[t.cat] = (m[t.cat] || 0) + 1; });
    return m;
  }, [transactions]);

  const isNew = typeof editing === 'string';
  const newType = isNew ? editing.replace('new-', '') : null;

  const handleSave = (data, originalName) => {
    if (isNew) onSave({ ...data, type: newType }, null);
    else onSave(data, originalName);
    setEditing(null);
  };

  const handleDelete = (catName) => { onDelete(catName); setEditing(null); };

  if (editing !== null) {
    const formInitial = isNew ? null : editing;
    const titleType = isNew ? newType : editing.type;
    const sameTypeCats = isNew ? [] : cats.filter(c => c.type === editing.type);
    const canDelete = !isNew && sameTypeCats.length > 1;
    return (
      <Sheet accent={accent} dark={dark} onClose={onClose}
        title={isNew ? `Nieuwe ${TYPE_LABEL[titleType].toLowerCase()}-categorie` : `${TYPE_LABEL[titleType]}-categorie bewerken`}
        leftAction={<button aria-label="Terug" onClick={() => setEditing(null)} className={`w-9 h-9 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} flex items-center justify-center flex-shrink-0`}><ArrowLeft className="w-5 h-5" aria-hidden="true" /></button>}
      >
        <CategoryEditForm accent={accent} dark={dark} initial={formInitial} newType={newType}
          existingNames={cats.map(c => c.name)} canDelete={canDelete}
          txCount={isNew ? 0 : (txCountByCat[editing.name] || 0)}
          onSave={handleSave} onDelete={() => handleDelete(editing.name)} />
      </Sheet>
    );
  }

  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Categorieën beheren">
      <p className="text-xs text-slate-500 mb-4">Pas aan, voeg toe of sorteer met de pijltjes.</p>
      <CategorySection accent={accent} dark={dark} title="Uitgaven" cats={expenseCats} txCountByCat={txCountByCat}
        onSelect={(c) => setEditing(c)} onAdd={() => setEditing('new-uitgave')} onMove={onMoveOrder}
        accentClass="bg-rose-50 border-rose-100 text-rose-700" accentDot="bg-rose-500" />
      <CategorySection accent={accent} dark={dark} title="Inkomsten" cats={incomeCats} txCountByCat={txCountByCat}
        onSelect={(c) => setEditing(c)} onAdd={() => setEditing('new-inkomst')} onMove={onMoveOrder}
        accentClass="bg-emerald-50 border-emerald-100 text-emerald-700" accentDot="bg-emerald-500" />
      <CategorySection accent={accent} dark={dark} title="Sparen" cats={savingsCats} txCountByCat={txCountByCat}
        onSelect={(c) => setEditing(c)} onAdd={() => setEditing('new-sparen')} onMove={onMoveOrder}
        accentClass="bg-indigo-50 border-indigo-100 text-indigo-700" accentDot="bg-indigo-500" />
      <button onClick={onClose} className={`w-full ${accent.solid} ${accent.solidActive} text-white py-3.5 rounded-xl font-semibold text-sm mt-2`}>Klaar</button>
    </Sheet>
  );
}

function CategorySection({ accent, dark, title, cats, txCountByCat, onSelect, onAdd, onMove, accentClass, accentDot }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2 px-1">
        <div className={`w-2 h-2 rounded-full ${accentDot}`} />
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
        <span className="text-xs text-slate-400">· {cats.length}</span>
      </div>
      <button onClick={onAdd} className={`w-full flex items-center gap-3 border rounded-xl px-4 py-2.5 mb-2 ${accentClass}`}>
        <div className="w-8 h-8 rounded-full bg-white bg-opacity-60 flex items-center justify-center flex-shrink-0">
          <Plus className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <span className="font-semibold text-sm">Nieuwe categorie</span>
      </button>
      <div className="space-y-1.5">
        {cats.map((c, i) => {
          const count = txCountByCat[c.name] || 0;
          return (
            <div key={c.name} className={`flex items-center gap-2 ${dark ? 'bg-slate-700 border-slate-600' : 'bg-white border-slate-200'} border rounded-xl px-2 py-1.5`}>
              <button onClick={() => onSelect(c)} className="flex-1 flex items-center gap-3 min-w-0 text-left">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0" style={{ backgroundColor: c.color + '20' }} aria-hidden="true">{c.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{c.name}</div>
                  <div className="text-xs text-slate-500">{count} {count === 1 ? 'transactie' : 'transacties'}</div>
                </div>
              </button>
              <div className="flex flex-col flex-shrink-0">
                <button aria-label="Omhoog" disabled={i === 0} onClick={() => onMove(c.name, -1)} className={`p-1 ${dark ? 'text-slate-300' : 'text-slate-500'} disabled:opacity-30`}>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button aria-label="Omlaag" disabled={i === cats.length - 1} onClick={() => onMove(c.name, 1)} className={`p-1 ${dark ? 'text-slate-300' : 'text-slate-500'} disabled:opacity-30`}>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <button aria-label={`${c.name} bewerken`} onClick={() => onSelect(c)} className="p-2 text-slate-400 flex-shrink-0">
                <Pencil className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CategoryEditForm({ accent, dark, initial, newType, existingNames, canDelete, txCount, onSave, onDelete }) {
  const isSparen = (initial?.type || newType) === 'sparen';
  const defaultColor = isSparen ? '#6366f1' : COLOR_OPTIONS[0];
  const defaultEmoji = isSparen ? '🐖' : EMOJI_OPTIONS[0];
  const [name, setName] = useState(initial?.name || '');
  const [emoji, setEmoji] = useState(initial?.emoji || defaultEmoji);
  const [color, setColor] = useState(initial?.color || defaultColor);
  const [budget, setBudget] = useState(initial?.budget ? String(initial.budget) : '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const trimmed = name.trim();
  const otherNames = existingNames.filter(n => n !== initial?.name);
  const nameTaken = otherNames.includes(trimmed);
  const valid = trimmed.length > 0 && !nameTaken;
  const showBudget = (initial?.type || newType) === 'uitgave';
  const handleSubmit = () => {
    if (!valid) return;
    onSave({ name: trimmed, emoji, color, budget: parseFloat(budget) || 0 }, initial?.name);
  };
  const inputBase = dark ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-slate-50 border-slate-200';

  return (
    <>
      <div className="flex flex-col items-center mb-5">
        <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl" style={{ backgroundColor: color + '20' }} aria-hidden="true">{emoji}</div>
        <div className="mt-2 text-sm font-semibold truncate max-w-full">{trimmed || <span className="text-slate-400 font-normal">Naamloos</span>}</div>
        {isSparen && (
          <div className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
            <PiggyBank className="w-3 h-3" aria-hidden="true" /> Spaarcategorie
          </div>
        )}
      </div>
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="cat-name">Naam</label>
        <input id="cat-name" value={name} onChange={e => setName(e.target.value)} maxLength={24} className={`w-full ${inputBase} border rounded-xl px-4 py-3 ${nameTaken ? 'border-rose-400' : ''}`} />
        {nameTaken && <p className="text-xs text-rose-600 mt-1" role="alert">Deze naam is al in gebruik</p>}
      </div>
      {showBudget && (
        <div className="mb-4">
          <label className="text-xs font-medium text-slate-500 block mb-1" htmlFor="cat-budget">Maandbudget (optioneel)</label>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-400 flex-shrink-0" aria-hidden="true">€</span>
            <input id="cat-budget" type="number" value={budget} onChange={e => setBudget(e.target.value)} placeholder="0" className={`flex-1 min-w-0 ${inputBase} border rounded-xl px-3 py-2.5`} />
          </div>
        </div>
      )}
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 block mb-2">Icoon</label>
        <div className="grid grid-cols-5 gap-2">
          {EMOJI_OPTIONS.map(e => (
            <button key={e} aria-label={`Icoon ${e}`} aria-pressed={emoji === e} onClick={() => setEmoji(e)} className={`aspect-square rounded-xl text-2xl border-2 ${emoji === e ? `${accent.border} ${dark ? accent.bgLightDark : accent.bgLight}` : (dark ? 'border-slate-600 bg-slate-700' : 'border-slate-200 bg-white')}`}>{e}</button>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <label className="text-xs font-medium text-slate-500 block mb-2">Kleur</label>
        <div className="grid grid-cols-7 gap-2">
          {COLOR_OPTIONS.map(c => (
            <button key={c} aria-label={`Kleur ${c}`} aria-pressed={color === c} onClick={() => setColor(c)} className="aspect-square rounded-full active:scale-90" style={{ backgroundColor: c, boxShadow: color === c ? `0 0 0 3px ${dark ? '#1e293b' : '#fff'}, 0 0 0 5px ${c}` : 'none' }}>
              {color === c && <Check className="w-4 h-4 text-white mx-auto" strokeWidth={3} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
      {initial && canDelete && (
        <div className="mb-3">
          {!confirmDelete ? (
            <button onClick={() => setConfirmDelete(true)} className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 py-3 rounded-xl font-semibold text-sm border border-rose-100">
              <Trash2 className="w-4 h-4" aria-hidden="true" /> Categorie verwijderen
            </button>
          ) : (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3">
              <p className="text-xs text-rose-900 mb-3">
                {txCount > 0 ? `${txCount} ${txCount === 1 ? 'transactie wordt' : 'transacties worden'} verplaatst. Doorgaan?` : 'Weet je het zeker?'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setConfirmDelete(false)} className="bg-white text-slate-700 py-2.5 rounded-lg font-semibold text-sm border border-slate-200">Annuleren</button>
                <button onClick={onDelete} className="bg-rose-600 text-white py-2.5 rounded-lg font-semibold text-sm">Verwijder</button>
              </div>
            </div>
          )}
        </div>
      )}
      <button onClick={handleSubmit} disabled={!valid} className={`w-full ${accent.solid} ${accent.solidActive} disabled:bg-slate-300 text-white py-3.5 rounded-xl font-semibold`}>
        Opslaan
      </button>
    </>
  );
}

// ============================================================
// KEYBOARD HELP
// ============================================================
function KeyboardHelpSheet({ accent, dark, onClose }) {
  const shortcuts = [
    { keys: ['Ctrl', 'K'], desc: 'Zoeken openen' },
    { keys: ['Ctrl', 'N'], desc: 'Nieuwe transactie' },
    { keys: ['Ctrl', ','], desc: 'Instellingen' },
    { keys: ['1'], desc: 'Naar Maand-tab' },
    { keys: ['2'], desc: 'Naar Jaar-tab' },
    { keys: ['3'], desc: 'Naar Budget-tab' },
    { keys: ['4'], desc: 'Naar Doelen-tab' },
    { keys: ['←'], desc: 'Vorige periode' },
    { keys: ['→'], desc: 'Volgende periode' },
    { keys: ['Esc'], desc: 'Scherm sluiten / input verlaten' },
    { keys: ['Shift', '?'], desc: 'Deze hulp' },
  ];
  const isMac = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform);
  const cmdKey = isMac ? '⌘' : 'Ctrl';
  
  return (
    <Sheet accent={accent} dark={dark} onClose={onClose} title="Sneltoetsen">
      <p className="text-xs text-slate-500 mb-4">Werkt op desktop. Op Mac: gebruik ⌘ i.p.v. Ctrl.</p>
      <div className="space-y-2">
        {shortcuts.map((s, i) => (
          <div key={i} className={`flex items-center justify-between ${dark ? 'bg-slate-700' : 'bg-slate-50'} rounded-xl px-4 py-2.5`}>
            <span className="text-sm">{s.desc}</span>
            <div className="flex gap-1 flex-shrink-0">
              {s.keys.map((k, j) => (
                <kbd key={j} className={`px-2 py-1 text-xs font-mono font-semibold rounded ${dark ? 'bg-slate-800 text-slate-200 border-slate-600' : 'bg-white border-slate-300 text-slate-700'} border shadow-sm`}>
                  {k === 'Ctrl' ? cmdKey : k}
                </kbd>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button onClick={onClose} className={`w-full ${accent.solid} ${accent.solidActive} text-white py-3.5 rounded-xl font-semibold mt-4`}>Sluiten</button>
    </Sheet>
  );
}

// ============================================================
// SHARED UI
// ============================================================
function ToggleSwitch({ checked, onChange, accent, label }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={`relative inline-flex h-6 w-11 flex-shrink-0 rounded-full transition-colors ${checked ? (accent?.solid || 'bg-emerald-600') : 'bg-slate-300'}`}>
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition mt-0.5 ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </button>
  );
}

// ============================================================
// SHEET — met visualViewport voor keyboard-scroll + overflow-x-hidden
// ============================================================
function Sheet({ accent, dark, children, onClose, title, leftAction }) {
  const [dragY, setDragY] = useState(0);
  const [closing, setClosing] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [vvHeight, setVvHeight] = useState(null); // FIX 4: zichtbare hoogte (krimpt bij open toetsenbord)
  const [vvOffsetTop, setVvOffsetTop] = useState(0);
  const sheetRef = useRef(null);
  const startY = useRef(0);
  const dragging = useRef(false);
  const dragYRef = useRef(0);
  const lastFocusedBeforeOpen = useRef(null);

  const CLOSE_THRESHOLD = 100;

  // FIX 4: meet visualViewport zodat sheet krimpt wanneer toetsenbord opent → scrollbaar binnen zichtbare ruimte
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const update = () => {
      setVvHeight(vv.height);
      setVvOffsetTop(vv.offsetTop || 0);
    };
    update();
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
    };
  }, []);

  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyTouch = body.style.touchAction;
    const prevHtmlOverflow = html.style.overflow;
    body.style.overflow = 'hidden';
    body.style.touchAction = 'none';
    html.style.overflow = 'hidden';

    lastFocusedBeforeOpen.current = document.activeElement;

    const checkFocus = () => {
      const active = document.activeElement;
      const isField = active && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName);
      const isInside = sheetRef.current && sheetRef.current.contains(active);
      setInputFocused(!!(isField && isInside));
    };

    document.addEventListener('focusin', checkFocus);
    document.addEventListener('focusout', checkFocus);
    checkFocus();

    return () => {
      body.style.overflow = prevBodyOverflow;
      body.style.touchAction = prevBodyTouch;
      html.style.overflow = prevHtmlOverflow;
      document.removeEventListener('focusin', checkFocus);
      document.removeEventListener('focusout', checkFocus);
      try { lastFocusedBeforeOpen.current?.focus?.(); } catch (e) {}
    };
  }, []);

  const canStartDrag = (target) => {
    // FIX 4: bij open toetsenbord nooit een drag starten — zo werkt native scrollen
    if (inputFocused) return false;
    if (sheetRef.current && sheetRef.current.scrollTop > 0) return false;
    if (!target) return true;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return false;
    let el = target;
    while (el && el !== sheetRef.current) {
      if (el.scrollTop > 0) return false;
      el = el.parentElement;
    }
    return true;
  };

  const handleStart = (clientY, target) => {
    if (closing) return;
    if (!canStartDrag(target)) return;
    startY.current = clientY;
    dragYRef.current = 0;
    dragging.current = true;
    if (!hasInteracted) setHasInteracted(true);
  };
  const handleMove = (clientY) => {
    if (!dragging.current) return;
    const diff = clientY - startY.current;
    const next = Math.max(0, diff);
    dragYRef.current = next;
    setDragY(next);
  };
  const handleEnd = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (dragYRef.current > CLOSE_THRESHOLD) {
      setClosing(true);
      setTimeout(onClose, 220);
    } else {
      setDragY(0);
    }
  };

  const requestClose = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, 220);
  };

  // FIX 4: backdrop-tap met open toetsenbord blurt eerst input → tweede tap sluit
  const handleBackdropClick = () => {
    if (inputFocused && document.activeElement && document.activeElement.blur) {
      document.activeElement.blur();
      return;
    }
    requestClose();
  };

  // FIX 4: dynamische maxHeight zorgt dat sheet altijd binnen zichtbare ruimte past
  const dynamicMaxHeight = vvHeight ? `${vvHeight}px` : undefined;

  const baseSheetStyle = {
    maxHeight: dynamicMaxHeight,
    // Anker de sheet aan de onderkant van de zichtbare viewport, niet de hele pagina,
    // zodat hij netjes boven het toetsenbord blijft
    marginBottom: vvHeight ? `${Math.max(0, (window.innerHeight - vvHeight - vvOffsetTop))}px` : undefined,
  };

  const sheetStyle = closing
    ? { ...baseSheetStyle, transform: 'translateY(100%)', transition: 'transform 0.22s ease-in' }
    : hasInteracted
      ? { ...baseSheetStyle, transform: `translateY(${dragY}px)`, transition: dragging.current ? 'none' : 'transform 0.22s ease-out' }
      : { ...baseSheetStyle, animation: 'sheetSlideUp 0.25s ease-out' };

  const backdropStyle = closing ? { opacity: 0, transition: 'opacity 0.22s ease-in' } : {};
  const bg = dark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900';

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title} onClick={handleBackdropClick}>
      <div className="absolute inset-0 bg-black bg-opacity-50" style={backdropStyle} aria-hidden="true" />
      <div
        ref={sheetRef}
        // FIX 3: overflow-x-hidden voorkomt onbedoeld horizontaal scrollen
        className={`relative ${bg} w-full max-w-md rounded-t-3xl p-5 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y`}
        onClick={(e) => e.stopPropagation()}
        style={sheetStyle}
        onTouchStart={(e) => handleStart(e.touches[0].clientY, e.target)}
        onTouchMove={(e) => handleMove(e.touches[0].clientY)}
        onTouchEnd={handleEnd}
        onTouchCancel={handleEnd}
        onMouseDown={(e) => handleStart(e.clientY, e.target)}
        onMouseMove={(e) => { if (dragging.current) handleMove(e.clientY); }}
        onMouseUp={handleEnd}
        onMouseLeave={() => { if (dragging.current) handleEnd(); }}
      >
        <div className={`w-12 h-1 ${dark ? 'bg-slate-600' : 'bg-slate-300'} rounded-full mx-auto mb-4`} aria-hidden="true" />
        {/* FIX 3: min-w-0 op header voor correct truncatiegedrag, geen horizontale overflow */}
        <div className="flex items-center gap-2 mb-4 min-w-0">
          {leftAction}
          <h2 className="text-lg font-bold flex-1 min-w-0 truncate">{title}</h2>
          <button aria-label="Sluiten" onClick={requestClose} className={`w-9 h-9 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-100'} flex items-center justify-center flex-shrink-0`}>
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        {children}
        {/* Extra scroll-ruimte zodat ook met open toetsenbord alles bereikbaar blijft */}
        {inputFocused && <div aria-hidden="true" className="h-32" />}
        <style>{`@keyframes sheetSlideUp { from { transform: translateY(100%); } to { transform: translateY(0); } } .scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { scrollbar-width: none; }`}</style>
      </div>
    </div>
  );
}