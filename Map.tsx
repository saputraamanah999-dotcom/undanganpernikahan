import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Navigation, Calendar, Share2, Lock, Bell } from 'lucide-react';
import { weddingData } from './data/weddingData';
import Envelope from './components/Envelope';
import CoupleSwitcher from './components/CoupleSwitcher';
import Countdown from './components/Countdown';
import TimelineRundown from './components/TimelineRundown';
import RSVPForm from './components/RSVPForm';
import Guestbook from './components/Guestbook';
import GiftSection from './components/GiftSection';
import CoupleSection from './components/CoupleSection';
import ScheduleSection from './components/ScheduleSection';
import MusicPlayer from './components/MusicPlayer';
import GallerySection from './components/GallerySection';
import AdminPanel from './components/AdminPanel';
import NotificationPrompt, { playChimeSound } from './components/NotificationPrompt';
import AdminBroadcasts from './components/AdminBroadcasts';

export default function App() {
  const [weddingState, setWeddingState] = useState(() => {
    const stored = localStorage.getItem('wedding_custom_data');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error("Error loading initial wedding data from localStorage", e);
      }
    }
    return weddingData;
  });
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCouple, setSelectedCouple] = useState<'coupleA' | 'coupleB' | 'both'>('both');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);
  const [activeNotification, setActiveNotification] = useState<any>(null);

  // Sync real-time updates for wedding data (including inter-tab storage sync)
  useEffect(() => {
    const handleDataChange = () => {
      const stored = localStorage.getItem('wedding_custom_data');
      if (stored) {
        try {
          setWeddingState(JSON.parse(stored));
        } catch (e) {
          console.error("Error loading updated wedding data", e);
        }
      }
    };

    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === 'wedding_custom_data') {
        if (event.newValue) {
          try {
            setWeddingState(JSON.parse(event.newValue));
          } catch (e) {
            console.error("Error parsing wedding_custom_data from storage event", e);
          }
        }
      } else if (event.key === 'wedding_realtime_broadcast') {
        if (event.newValue) {
          try {
            const notifObj = JSON.parse(event.newValue);
            
            // Dispatch custom window event to trigger on-screen banner & chime play
            window.dispatchEvent(new CustomEvent('wedding_push_notification', { detail: notifObj }));
            
            // Also trigger standard OS notification if permission is active
            if ('Notification' in window && Notification.permission === 'granted') {
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.ready.then((reg) => {
                  reg.showNotification(notifObj.title, {
                    body: notifObj.message,
                    icon: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=120',
                    badge: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=120',
                    vibrate: [200, 100, 200],
                    tag: 'wedding-notif',
                    renotify: true
                  } as any);
                });
              } else {
                new Notification(notifObj.title, { body: notifObj.message });
              }
            }
          } catch (e) {
            console.error("Error parsing wedding_realtime_broadcast", e);
          }
        }
      }
    };
    
    window.addEventListener('wedding_custom_data_changed', handleDataChange);
    window.addEventListener('storage', handleStorageEvent);
    handleDataChange();
    
    return () => {
      window.removeEventListener('wedding_custom_data_changed', handleDataChange);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  // Sync real-time announcements broadcasted from AdminPanel
  useEffect(() => {
    let autoDismissTimer: any;
    
    const handlePushNotification = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveNotification(customEvent.detail);
        
        // Play crystalline cathedral chime instantly
        playChimeSound();
        
        // Auto dismiss after 12 seconds
        if (autoDismissTimer) clearTimeout(autoDismissTimer);
        autoDismissTimer = setTimeout(() => {
          setActiveNotification(null);
        }, 12000);
      }
    };

    window.addEventListener('wedding_push_notification', handlePushNotification);
    return () => {
      window.removeEventListener('wedding_push_notification', handlePushNotification);
      if (autoDismissTimer) clearTimeout(autoDismissTimer);
    };
  }, []);

  // Accent theme helper based on current selection - aligned to Sophisticated Dark
  const getThemeAccents = () => {
    if (selectedCouple === 'coupleA') {
      return {
        bg: 'from-[#0A0A0A] via-[#140C0E] to-[#0A0A0A]',
        accent: 'text-[#C5A059]',
        badge: 'bg-[#151515] text-[#C5A059] border-[#C5A059]/40',
        border: 'border-[#C5A059]/20',
        button: 'bg-[#C5A059] hover:bg-[#b38e4b] text-black',
        card: 'bg-[#151515]/95 border-[#C5A059]/20'
      };
    }
    if (selectedCouple === 'coupleB') {
      return {
        bg: 'from-[#0A0A0A] via-[#09120E] to-[#0A0A0A]',
        accent: 'text-[#C5A059]',
        badge: 'bg-[#151515] text-[#C5A059] border-[#C5A059]/40',
        border: 'border-[#C5A059]/20',
        button: 'bg-[#C5A059] hover:bg-[#b38e4b] text-black',
        card: 'bg-[#151515]/95 border-[#C5A059]/20'
      };
    }
    return {
      bg: 'from-[#0A0A0A] via-[#0F0F0F] to-[#0A0A0A]',
      accent: 'text-[#C5A059]',
      badge: 'bg-[#151515] text-[#C5A059] border-[#C5A059]/40',
      border: 'border-[#C5A059]/25',
      button: 'bg-gradient-to-r from-[#C5A059] to-[#E2C284] hover:from-[#b38e4b] hover:to-[#C5A059] text-black',
      card: 'bg-[#151515]/90 border-[#C5A059]/20'
    };
  };

  const handleShare = async () => {
    const textMessage = `Kepada Yth. Bapak/Ibu/Saudara/i,

Dengan memohon rahmat dan ridho-Mu, kami sekeluarga mengundang Anda untuk menghadiri Acara Pernikahan Bersama (Joint Wedding) putra-putri kami:

1. Aria & Bella
2. Devan & Elina

Hari, Tanggal: Minggu, 11 Oktober 2026
Lokasi: Kediaman I Gede Julianto, Seraya Tim., Karangasem, Bali

Info detail jadwal, lokasi peta, galeri foto, & RSVP dapat diakses melalui link undangan berikut:
${window.location.href}

Merupakan kehormatan bagi kami jika Anda berkenan hadir dan memberikan doa restu. Terima kasih.`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Undangan Pernikahan Bersama Aria-Bella & Devan-Elina',
          text: textMessage,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share failed or dismissed', err);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(textMessage);
        setCopiedToast(true);
        setTimeout(() => setCopiedToast(false), 3000);
      } catch (err) {
        console.error('Copy failed', err);
      }
    }
  };

  const theme = getThemeAccents();

  return (
    <div id="wedding-app-root" className="min-h-screen relative overflow-x-hidden font-sans select-none antialiased selection:bg-[#C5A059]/20 selection:text-white">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          /* Fullscreen opening overlay */
          <motion.div
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-50"
          >
            <Envelope onOpen={() => {
              setIsOpened(true);
              setIsPlaying(true);
            }} weddingData={weddingState} />
          </motion.div>
        ) : (
          /* Main Invitation Content */
          <motion.div
            key="main-invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className={`min-h-screen bg-gradient-to-b ${theme.bg} pb-24 relative`}
          >
            {/* Elegant Double Decorative Gold Borders (Design Theme) */}
            <div className="fixed inset-3 md:inset-6 border border-[#C5A059]/25 pointer-events-none z-40" />
            <div className="fixed inset-4.5 md:inset-8 border border-[#C5A059]/10 pointer-events-none z-40" />

            {/* Ambient Background Floral Watermark */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.015] pointer-events-none bg-[url('https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400')] bg-no-repeat bg-contain" />
            <div className="absolute top-[20%] left-0 w-[450px] h-[450px] opacity-[0.015] pointer-events-none rotate-180 bg-[url('https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400')] bg-no-repeat bg-contain" />

            {/* FLOATING MUSIC PLAYER */}
            <MusicPlayer
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
              url={weddingState.bgMusicUrl}
            />

            {/* HERO HERO HERO */}
            <header id="main-hero" className="relative pt-16 pb-12 px-4 flex flex-col items-center justify-center text-center z-10">
              {/* Delicate top ribbon ornament */}
              <div className="flex items-center space-x-1 mb-6 text-[#C5A059]/60">
                <Sparkles className="w-3 h-3" />
                <span className="h-[1px] w-12 bg-[#C5A059]/30" />
                <Heart className="w-4 h-4 fill-[#C5A059]/10 text-[#C5A059]/60" />
                <span className="h-[1px] w-12 bg-[#C5A059]/30" />
                <Sparkles className="w-3 h-3" />
              </div>

              <span className="font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-[#C5A059] font-semibold mb-3">
                WALIMATUL 'URSY
              </span>

              {/* Monogram Badge */}
              <div className="w-18 h-18 rounded-full border border-[#C5A059]/40 bg-[#151515] shadow-2xl flex items-center justify-center font-display text-lg font-bold text-[#C5A059] tracking-wider mb-6">
                ABDE
              </div>

              <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-widest text-[#F5F5F5] leading-tight">
                THE JOINT WEDDING
              </h1>

              {/* Interactive Names Display */}
              <div className="my-6 space-y-1">
                <p className="font-serif text-lg md:text-xl font-bold text-[#C5A059]">Aria & Bella</p>
                <p className="font-serif text-xs text-gray-500 italic">dan</p>
                <p className="font-serif text-lg md:text-xl font-bold text-[#C5A059]">Devan & Elina</p>
              </div>

              <div className="flex items-center justify-center space-x-1.5 py-1.5 px-4 rounded-full bg-[#151515] border border-[#C5A059]/30 shadow-xl">
                <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="font-serif text-xs text-[#F5F5F5] font-semibold">
                  {weddingState.dateText}
                </span>
              </div>
            </header>

            {/* COUNTDOWN TIMER COMPONENT */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Countdown />
            </motion.section>

            {/* DYNAMIC PERSPECTIVE CONTROLLER (COUPLE SWITCHER) */}
            <CoupleSwitcher
              selectedCouple={selectedCouple}
              setSelectedCouple={setSelectedCouple}
            />

            {/* MAIN SECTIONS CONTAINER WITH SCROLL ANIMATIONS */}
            <main className="space-y-16 max-w-6xl mx-auto px-4">
              
              {/* SECTION: NOTIFICATION & TIME REMINDERS */}
              <section id="notif-reminder-prompt" className="pt-4">
                <NotificationPrompt />
              </section>
              
              {/* SECTION: INTRO & SUMPAH SUCI */}
              <motion.section
                id="intro-quran-verse"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="py-6 text-center max-w-xl mx-auto space-y-4"
              >
                <p className="text-xs md:text-sm text-[#E5E5E5]/90 leading-relaxed font-sans italic">
                  &ldquo;Maha suci Allah yang telah menciptakan mahluk-Nya berpasang-pasangan, baik apa yang ditumbuhkan oleh bumi, diri mereka sendiri, maupun apa yang mereka tidak ketahui.&rdquo;
                </p>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-[#C5A059]">
                  — Q.S. Yasin: 36
                </span>
              </motion.section>

              {/* SECTION: COUPLE PROFILES (DYNAMIC) */}
              <section id="mempelai-profiles">
                <CoupleSection selectedCouple={selectedCouple} weddingData={weddingState} />
              </section>

              {/* SECTION: EVENTS SCHEDULE & LOCATION (DYNAMIC) */}
              <section id="jadwal-acara">
                <ScheduleSection selectedCouple={selectedCouple} weddingData={weddingState} />
              </section>

              {/* SECTION: TIMELINE GABUNGAN / RUNDOWN (DYNAMIC) */}
              <section id="rundown-acara">
                <TimelineRundown selectedCouple={selectedCouple} weddingData={weddingState} />
              </section>

              {/* SECTION: GALERI FOTO PERNIKAHAN */}
              <section id="galeri-wedding">
                <GallerySection />
              </section>

              {/* SECTION: DIGITAL WEDDING GIFT */}
              <section id="amplop-digital">
                <GiftSection selectedCouple={selectedCouple} weddingData={weddingState} />
              </section>

              {/* SECTION: RSVP FORM */}
              <section id="konfirmasi-rsvp" className="pt-4">
                <RSVPForm />
              </section>

              {/* SECTION: GUESTBOOK */}
              <section id="guestbook-ucapan">
                <Guestbook />
              </section>

              {/* BRIDAL PROTOCOLS & HEALTH OR DRESS CODE INFO */}
              <motion.section
                id="additional-info"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`max-w-xl mx-auto p-6 rounded-2xl border ${theme.card} text-center space-y-3.5 shadow-2xl`}
              >
                <h4 className="font-serif text-sm font-bold text-[#C5A059] uppercase tracking-wider">
                  Informasi Tambahan
                </h4>
                <p className="text-xs text-[#E5E5E5]/80 leading-relaxed">
                  Bagi para tamu undangan, dihimbau untuk mengenakan pakaian yang rapi, bersih, dan sesuai dengan anjuran <strong>Dress Code</strong> demi keindahan dokumentasi bersama.
                </p>
                <p className="text-[11px] text-[#C5A059]/70 font-mono italic">
                  Dress Code: Batik Modern / Pakaian Formal Sopan.
                </p>
              </motion.section>

            </main>

            {/* FOOTER SECTION */}
            <footer id="wedding-footer" className="mt-20 pt-12 pb-6 border-t border-[#C5A059]/20 text-center space-y-6">
              <div className="flex flex-col items-center justify-center space-y-2">
                <span className="font-display text-lg tracking-wider text-[#C5A059] font-semibold">ABDE</span>
                <p className="text-xs text-[#E5E5E5]/80 max-w-xs leading-relaxed italic">
                  Ungkapan terima kasih yang tulus dari lubuk hati kami atas kehadiran serta doa restu yang Anda berikan<span className="cursor-default hover:text-[#C5A059] transition-all" onClick={() => setIsAdminOpen(true)}>.</span>
                </p>
              </div>
              
              <div className="text-[10px] text-gray-500 font-mono space-y-1">
                <p>© 2026 Aria, Bella, Devan & Elina. All Rights Reserved.</p>
                <p>Designed with love for our special joint celebration.</p>
              </div>

              {/* Visible & Elegant Admin Panel Trigger */}
              <div className="pt-4 flex justify-center">
                <button
                  id="btn-trigger-admin-access"
                  onClick={() => setIsAdminOpen(true)}
                  className="inline-flex items-center space-x-1.5 py-1.5 px-3.5 rounded-full border border-[#C5A059]/20 bg-[#151515] hover:bg-[#C5A059] text-[#C5A059] hover:text-black text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md hover:scale-105"
                  title="Akses Sistem Manajemen"
                >
                  <Lock className="w-3 h-3" />
                  <span>Akses Administrator</span>
                </button>
              </div>
            </footer>

            {/* FLOATING ACTION BUTTON (SHARE FAB) */}
            <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-45 flex flex-col items-end space-y-2 pointer-events-auto">
              <AnimatePresence>
                {copiedToast && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="px-3.5 py-2 bg-[#151515] border border-[#C5A059]/30 text-[#C5A059] rounded-xl text-[11px] font-mono shadow-2xl tracking-wider text-center"
                  >
                    Link & Pesan Undangan Disalin!
                  </motion.div>
                )}
              </AnimatePresence>
              
              <button
                id="btn-share-fab"
                onClick={handleShare}
                className="w-13 h-13 md:w-14 md:h-14 rounded-full bg-[#151515] border border-[#C5A059]/40 hover:border-[#C5A059] shadow-[0_8px_30px_rgb(197,160,89,0.15)] hover:shadow-[0_8px_35px_rgb(197,160,89,0.25)] text-[#C5A059] hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-108 active:scale-95 cursor-pointer group"
                title="Bagikan Undangan"
              >
                <Share2 className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </button>
            </div>

            {/* FLOATING ADMIN BROADCAST HISTORY BADGE */}
            <AdminBroadcasts />

            {/* ADMIN PANEL DRAWER / DIALOG */}
            <AnimatePresence>
              {isAdminOpen && (
                <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
              )}
            </AnimatePresence>

            {/* REAL-TIME BROADCAST NOTIFICATIONS */}
            <AnimatePresence>
              {activeNotification && (
                <motion.div
                  initial={{ opacity: 0, y: -80, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -40, scale: 0.95 }}
                  className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md bg-[#151515]/95 border-2 border-[#C5A059] rounded-2xl shadow-[0_15px_60px_rgba(197,160,89,0.35)] p-4 flex items-start space-x-3.5"
                >
                  <div className="p-2 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] animate-bounce">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase font-bold">
                        {activeNotification.title}
                      </span>
                      <button
                        onClick={() => setActiveNotification(null)}
                        className="text-gray-500 hover:text-white transition-all text-[11px] font-bold p-0.5 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-xs text-[#F5F5F5] font-sans leading-relaxed">
                      {activeNotification.message}
                    </p>
                    <span className="block text-[9px] text-gray-500 font-mono pt-1">
                      Disiarkan oleh <span className="fx-rainbow-text-move text-[10px]">Saputra Developer (Admin)</span> • Baru saja
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
