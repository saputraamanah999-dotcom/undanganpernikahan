@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@1,400;1,600&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-serif: 'Playfair Display', Georgia, serif;
  --font-display: 'Cinzel', serif;
  --font-quote: 'Cormorant Garamond', serif;

  --color-gold: #C5A059;
  --color-gold-hover: #b38e4b;
  --color-dark: #0A0A0A;
  --color-card: #151515;
  --color-card-darker: #0F0F0F;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(197, 160, 89, 0.2);
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(197, 160, 89, 0.4);
}

/* Fluid selection */
::selection {
  background-color: rgba(197, 160, 89, 0.25);
  color: #F5F5F5;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0A0A0A;
  color: #F5F5F5;
}

/* Custom Effects requested by the user */

.fx-btn-shine-sweep {
  position: relative;
  overflow: hidden;
  padding: 12px 28px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #C5A059, #E2C284);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 8px 20px -8px rgba(197, 160, 89, 0.6);
  transition: all 0.3s ease;
}

.fx-btn-shine-sweep::before {
  content: "";
  position: absolute;
  top: 0; left: -120%;
  width: 60%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.55), transparent);
  transform: skewX(-25deg);
}

.fx-btn-shine-sweep:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px -6px rgba(197, 160, 89, 0.8);
}

.fx-btn-shine-sweep:hover::before {
  animation: fx-shine 0.9s ease;
}

@keyframes fx-shine {
  100% { left: 120%; }
}

.fx-hover-icon-bounce {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 10px 20px;
  font-size: 14px; font-weight: 600;
  color: #F5F5F5;
  background: #151515;
  border: 1px solid rgba(197, 160, 89, 0.25);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.fx-hover-icon-bounce:hover { 
  background: #1A1A1A; 
  box-shadow: 0 8px 20px -8px rgba(197, 160, 89, 0.35); 
  border-color: #C5A059;
}

.fx-hover-icon-bounce-icon {
  display: inline-block;
  font-size: 18px;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.fx-hover-icon-bounce:hover .fx-hover-icon-bounce-icon { 
  transform: translateY(-4px) rotate(-8deg); 
}

.fx-form-input {
  position: relative;
  width: 100%;
}

.fx-form-input input, .fx-form-input textarea {
  width: 100%;
  padding: 12px 4px 6px 4px;
  font-size: 14px;
  color: #F5F5F5;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(197, 160, 89, 0.3);
  outline: none;
  transition: border-color 0.3s ease;
}

.fx-form-input label {
  position: absolute;
  left: 4px; top: 12px;
  font-size: 14px;
  color: #888888;
  pointer-events: none;
  transition: all 0.25s ease;
}

.fx-form-input span {
  position: absolute;
  left: 0; bottom: 0;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, #C5A059, #E2C284);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s ease;
  box-shadow: 0 0 12px rgba(197, 160, 89, 0.7);
}

.fx-form-input input:focus ~ span, .fx-form-input textarea:focus ~ span { 
  transform: scaleX(1); 
}

.fx-form-input input:focus ~ label,
.fx-form-input input:not(:placeholder-shown) ~ label,
.fx-form-input textarea:focus ~ label,
.fx-form-input textarea:not(:placeholder-shown) ~ label {
  top: -12px;
  font-size: 11px;
  color: #C5A059;
}

.fx-misc-badge {
  position: relative;
  width: 44px; height: 44px;
  display: inline-flex; align-items: center; justify-content: center;
  color: #C5A059;
  background: #151515;
  border: 1px solid rgba(197, 160, 89, 0.3);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.fx-misc-badge:hover {
  background: #202020;
  border-color: #C5A059;
  transform: scale(1.05);
}

.fx-misc-badge svg { width: 20px; height: 20px; }

.fx-misc-badge-dot {
  position: absolute;
  top: -4px; right: -4px;
  min-width: 18px; height: 18px;
  padding: 0 4px;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 10px; font-weight: 700; color: #fff;
  background: #ef4444;
  border-radius: 999px;
  border: 2px solid #151515;
}

.fx-misc-badge-dot::before {
  content: "";
  position: absolute;
  inset: -2px;
  border-radius: 999px;
  background: #ef4444;
  z-index: -1;
  animation: fx-badge-pulse 1.6s ease-out infinite;
}

@keyframes fx-badge-pulse {
  0%   { transform: scale(1);   opacity: 0.7; }
  100% { transform: scale(2);   opacity: 0;   }
}

.fx-misc-divider {
  position: relative;
  width: 240px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fx-misc-divider::before,
.fx-misc-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #C5A059, transparent);
  background-size: 200% 100%;
  animation: fx-divider-shimmer 2.5s linear infinite;
}

.fx-misc-divider::after { animation-direction: reverse; }

.fx-misc-divider span {
  padding: 0 12px;
  color: #C5A059;
  font-size: 14px;
  font-family: 'Playfair Display', serif;
  filter: drop-shadow(0 0 6px rgba(197, 160, 89, 0.5));
}

@keyframes fx-divider-shimmer {
  0%   { background-position: 200% 50%; opacity: 0.3; }
  50%  { opacity: 1; }
  100% { background-position: -200% 50%; opacity: 0.3; }
}

.fx-card-magnetic {
  width: 100%;
  max-width: 320px;
  padding: 24px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0F0F0F, #1E1A14);
  color: #fff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transform: perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.2s ease-out, box-shadow 0.3s ease;
  box-shadow: 0 12px 30px -10px rgba(197, 160, 89, 0.2);
  border: 1px solid rgba(197, 160, 89, 0.25);
  transform-style: preserve-3d;
}

.fx-card-magnetic:hover {
  box-shadow: 0 20px 40px -12px rgba(197, 160, 89, 0.4);
}

.fx-card-magnetic-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #C5A059;
  transform: translateZ(20px);
}

.fx-card-magnetic strong {
  font-size: 20px;
  background: linear-gradient(90deg, #C5A059, #E2C284);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  transform: translateZ(35px);
}

/* Moving Rainbow Text Style */
.fx-rainbow-text-move {
  background: linear-gradient(to right, #ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444);
  background-size: 300% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: rainbow-text-animation 4s linear infinite;
  font-weight: bold;
}

@keyframes rainbow-text-animation {
  0% { background-position: 0% 50%; }
  100% { background-position: 300% 50%; }
}
