export interface CoupleInfo {
  id: 'coupleA' | 'coupleB';
  groom: {
    fullName: string;
    nickname: string;
    fatherName: string;
    motherName: string;
    childOrdinal: string;
    instagram?: string;
    avatar: string;
  };
  bride: {
    fullName: string;
    nickname: string;
    fatherName: string;
    motherName: string;
    childOrdinal: string;
    instagram?: string;
    avatar: string;
  };
  quote: string;
  quoteAuthor: string;
  akad: {
    date: string; // YYYY-MM-DD
    time: string; // e.g., "08.00 - 09.30 WIB"
    venue: string;
    address: string;
    mapsLink: string;
    googleCalendarUrl: string;
  };
  resepsi: {
    date: string; // YYYY-MM-DD
    time: string; // e.g., "11.00 - 13.00 WIB"
    venue: string;
    address: string;
    mapsLink: string;
    dressCode: string;
    googleCalendarUrl: string;
  };
  gift: {
    bankName: string;
    accountNumber: string;
    accountHolder: string;
    qrisUrl?: string;
  };
}

const defaultWeddingData = {
  title: "Undangan Pernikahan",
  dateText: "Minggu, 11 Oktober 2026",
  commonVenue: "Kediaman I Gede Julianto",
  commonAddress: "HMMM+99, Seraya Tim., Kec. Karangasem, Kabupaten Karangasem, Bali 80811",
  commonMapsLink: "https://maps.google.com/maps?q=I%20GEDE%20JULIANTO,%20Seraya%20Tim.,%20Kec.%20Karangasem,%20Kabupaten%20Karangasem,%20Bali%2080811",
  bgMusicUrl: "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-2483.mp3",
  
  coupleA: {
    id: 'coupleA',
    groom: {
      fullName: "Aria Nugraha, S.T.",
      nickname: "Aria",
      fatherName: "I Gede Julianto",
      motherName: "Ni Ketut Astini",
      childOrdinal: "Putra pertama",
      instagram: "@aria.nugraha",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
    },
    bride: {
      fullName: "Bella Citra, S.Ak.",
      nickname: "Bella",
      fatherName: "H. Rahman Hakim",
      motherName: "Hj. Linda Lestari",
      childOrdinal: "Putri kedua",
      instagram: "@bellacitra_",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400"
    },
    quote: "Maka Dia menjadikan kamu berpasang-pasangan, agar kamu cenderung dan merasa tenteram kepada-Nya, dan dijadikan-Nya diantaramu rasa kasih dan sayang.",
    quoteAuthor: "Ar-Rum: 21",
    akad: {
      date: "2026-10-11",
      time: "08:00 - 09:30 WITA",
      venue: "Kediaman I Gede Julianto",
      address: "HMMM+99, Seraya Tim., Kec. Karangasem, Bali 80811",
      mapsLink: "https://maps.google.com/maps?q=I%20GEDE%20JULIANTO,%20Seraya%20Tim.,%20Kec.%20Karangasem,%20Kabupaten%20Karangasem,%20Bali%2080811",
      googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akad+Nikah+Aria+%26+Bella&dates=20261011T010000Z/20261011T023000Z&details=Pernikahan+Aria+%26+Bella&location=Kediaman+I+Gede+Julianto"
    },
    resepsi: {
      date: "2026-10-11",
      time: "11:00 - 13:00 WITA",
      venue: "Kediaman I Gede Julianto",
      address: "HMMM+99, Seraya Tim., Kec. Karangasem, Bali 80811",
      mapsLink: "https://maps.google.com/maps?q=I%20GEDE%20JULIANTO,%20Seraya%20Tim.,%20Kec.%20Karangasem,%20Kabupaten%20Karangasem,%20Bali%2080811",
      dressCode: "Adat Bali / Formal Sopan (Gold & Cream Accent)",
      googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Resepsi+Pernikahan+Aria+%26+Bella&dates=20261011T040000Z/20261011T060000Z&details=Resepsi+Pernikahan+Aria+%26+Bella&location=Kediaman+I+Gede+Julianto"
    },
    gift: {
      bankName: "Bank Central Asia (BCA)",
      accountNumber: "8012345678",
      accountHolder: "I GEDE JULIANTO",
      qrisUrl: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=300"
    }
  } as CoupleInfo,

  coupleB: {
    id: 'coupleB',
    groom: {
      fullName: "Devan Aditya, S.Kom.",
      nickname: "Devan",
      fatherName: "I Gede Julianto",
      motherName: "Ni Ketut Astini",
      childOrdinal: "Putra kedua",
      instagram: "@devan.aditya",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
    },
    bride: {
      fullName: "Elina Putri, M.B.A.",
      nickname: "Elina",
      fatherName: "Drs. Bambang Wijaya",
      motherName: "Hj. Ratna Safitri",
      childOrdinal: "Putri pertama",
      instagram: "@elinaputri.w",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400"
    },
    quote: "Cinta sejati tidak berakhir pada pernikahan, melainkan dimulai di hari pernikahan itu dan terus tumbuh mekar setiap hari di sepanjang kehidupan.",
    quoteAuthor: "M. Ghandi",
    akad: {
      date: "2026-10-11",
      time: "10:00 - 11:30 WITA",
      venue: "Kediaman I Gede Julianto",
      address: "HMMM+99, Seraya Tim., Kec. Karangasem, Bali 80811",
      mapsLink: "https://maps.google.com/maps?q=I%20GEDE%20JULIANTO,%20Seraya%20Tim.,%20Kec.%20Karangasem,%20Kabupaten%20Karangasem,%20Bali%2080811",
      googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akad+Nikah+Devan+%26+Elina&dates=20261011T030000Z/20261011T043000Z&details=Pernikahan+Devan+%26+Elina&location=Kediaman+I+Gede+Julianto"
    },
    resepsi: {
      date: "2026-10-11",
      time: "13:30 - 15:30 WITA",
      venue: "Kediaman I Gede Julianto",
      address: "HMMM+99, Seraya Tim., Kec. Karangasem, Bali 80811",
      mapsLink: "https://maps.google.com/maps?q=I%20GEDE%20JULIANTO,%20Seraya%20Tim.,%20Kec.%20Karangasem,%20Kabupaten%20Karangasem,%20Bali%2080811",
      dressCode: "Adat Bali / Formal Sopan (Pastel & Sage Accent)",
      googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Resepsi+Pernikahan+Devan+%26+Elina&dates=20261011T053000Z/20261011T073000Z&details=Resepsi+Pernikahan+Devan+%26+Elina&location=Kediaman+I+Gede+Julianto"
    },
    gift: {
      bankName: "Bank Central Asia (BCA)",
      accountNumber: "8012345678",
      accountHolder: "I GEDE JULIANTO",
      qrisUrl: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=300"
    }
  } as CoupleInfo,

  timeline: [
    { time: "08:00 - 09:30", type: "Akad Nikah", couple: "coupleA", title: "Akad Nikah Aria & Bella", desc: "Prosesi ijab kabul suci pasangan Aria & Bella.", icon: "heart" },
    { time: "10:00 - 11:30", type: "Akad Nikah", couple: "coupleB", title: "Akad Nikah Devan & Elina", desc: "Prosesi ijab kabul suci pasangan Devan & Elina.", icon: "heart" },
    { time: "11:00 - 13:00", type: "Resepsi", couple: "coupleA", title: "Resepsi Pernikahan Aria & Bella", desc: "Ramah tamah dan syukuran atas pernikahan Aria & Bella.", icon: "party" },
    { time: "13:30 - 15:30", type: "Resepsi", couple: "coupleB", title: "Resepsi Pernikahan Devan & Elina", desc: "Ramah tamah dan syukuran atas pernikahan Devan & Elina.", icon: "party" },
  ]
};

// Initialize dynamic weddingData from localStorage
let loadedData = { ...defaultWeddingData };
if (typeof window !== 'undefined') {
  const stored = localStorage.getItem('wedding_custom_data');
  if (stored) {
    try {
      loadedData = JSON.parse(stored);
    } catch (e) {
      console.error("Error parsing wedding_custom_data", e);
    }
  } else {
    localStorage.setItem('wedding_custom_data', JSON.stringify(defaultWeddingData));
  }
}

export const weddingData = loadedData;
