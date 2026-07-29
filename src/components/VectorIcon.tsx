import React from 'react';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Flame,
  Radio,
  Wifi,
  Lock,
  Key,
  Recycle,
  Leaf,
  Trash2,
  BookOpen,
  Award,
  Trophy,
  Medal,
  Star,
  Sparkles,
  Zap,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Footprints,
  Car,
  Bike,
  Sun,
  Moon,
  Volume2,
  Music,
  Compass,
  GraduationCap,
  Heart,
  Bot,
  UserCheck,
  AlertTriangle,
  Lightbulb,
  FileText,
  Search,
  Globe,
  Smartphone,
  Eye,
  Send,
  Bell,
  RefreshCw
} from 'lucide-react';

interface VectorIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const VectorIcon: React.FC<VectorIconProps> = ({ name, className = "w-6 h-6", size }) => {
  const iconKey = name.toLowerCase().trim();

  // Custom vector illustrations for main topics & safety elements
  if (iconKey === 'road' || iconKey === 'traffic_lights' || iconKey.includes('svetofor') || iconKey === '🚦') {
    return (
      <div className={`inline-flex items-center justify-center p-1 bg-slate-900 rounded-lg border border-slate-700 shadow-sm ${className}`}>
        <div className="flex flex-col gap-0.5 items-center">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shadow-sm shadow-rose-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
        </div>
      </div>
    );
  }

  if (iconKey === 'zebra_crossing' || iconKey === 'zebra' || iconKey === '🦓') {
    return (
      <div className={`inline-flex items-center justify-center bg-sky-600 rounded-lg p-1.5 text-white ${className}`}>
        <Footprints className="w-full h-full text-white" />
      </div>
    );
  }

  if (iconKey === 'fire' || iconKey === 'fire_safety' || iconKey === '🔥' || iconKey.includes('yong' )) {
    return <Flame className={`text-orange-500 ${className}`} size={size} />;
  }

  if (iconKey === 'internet' || iconKey === 'cyber' || iconKey === '💻' || iconKey === '🌐') {
    return <Globe className={`text-cyan-500 ${className}`} size={size} />;
  }

  if (iconKey === 'waste' || iconKey === 'eco' || iconKey === 'recycle' || iconKey === '♻️' || iconKey === '🌱') {
    return <Recycle className={`text-emerald-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('shield') || iconKey.includes('password') || iconKey === '🛡️') {
    return <ShieldCheck className={`text-indigo-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('star') || iconKey === '⭐' || iconKey === '🌟') {
    return <Star className={`text-amber-400 fill-amber-400 ${className}`} size={size} />;
  }

  if (iconKey.includes('trophy') || iconKey === '🏆') {
    return <Trophy className={`text-amber-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('medal') || iconKey === '🥇' || iconKey === '🏅') {
    return <Medal className={`text-yellow-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('award') || iconKey === '🎖️') {
    return <Award className={`text-purple-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('lock') || iconKey === '🔒') {
    return <Lock className={`text-slate-700 ${className}`} size={size} />;
  }

  if (iconKey.includes('phone') || iconKey === '📱' || iconKey === '📞') {
    return <Smartphone className={`text-blue-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('check') || iconKey === '✅') {
    return <CheckCircle2 className={`text-emerald-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('cross') || iconKey.includes('wrong') || iconKey === '❌') {
    return <XCircle className={`text-rose-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('sparkle') || iconKey === '✨') {
    return <Sparkles className={`text-amber-400 ${className}`} size={size} />;
  }

  if (iconKey.includes('heart') || iconKey === '❤️') {
    return <Heart className={`text-rose-500 fill-rose-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('book') || iconKey === '📚') {
    return <BookOpen className={`text-sky-500 ${className}`} size={size} />;
  }

  if (iconKey.includes('light') || iconKey.includes('idea') || iconKey === '💡') {
    return <Lightbulb className={`text-amber-400 ${className}`} size={size} />;
  }

  if (iconKey.includes('bot') || iconKey.includes('sparky') || iconKey === '🤖') {
    return <Bot className={`text-sky-500 ${className}`} size={size} />;
  }

  // Generic fallback: elegant Shield or Award vector
  return <Shield className={`text-sky-500 ${className}`} size={size} />;
};
