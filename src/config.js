/**
 * Personalization Configuration
 * Edit the values below to customize the entire birthday website.
 */
export const BIRTHDAY_CONFIG = {
  recipientName: 'Birthday Girl',

  // Target birthday date & time (ISO-8601 local format: YYYY-MM-DDTHH:mm:ss)
  // When this date is reached, the countdown displays a celebration banner.
  birthdayDate: '2026-12-29T13:42:00',
  celebrationReachedMessage: 'Happy Birthday! Today Is Your Special Day! ♡',

  // Header
  topLeftGreeting: 'Birthday Wishes',
  topRightBadge: 'Best Friends Forever',

  // Hero Section
  heroRibbonText: 'A Little World Made Just for You',
  mainHeadingLine1: 'Happy Birthday,',
  mainHeadingLine2: 'Birthday Girl!',
  subtitle: 'A little surprise made with love',
  surpriseButtonText: 'Open Your Surprise',
  balloonNoteText: 'May all your dreams come true...',

  // Countdown Card
  countdownBannerTitle: 'Countdown to Your Special Day',

  // Letter Card & Modal
  letterBannerTitle: 'A Letter For You',
  letterPreview: 'A special letter filled with love...',
  letterButtonText: 'Open Letter',
  letterTitle: 'Dearest Birthday Girl,',
  letterParagraphs: [
    'On this magical day, I wanted to create a little golden world just for you — a quiet reminder of how deeply cherished, admired, and loved you truly are.',
    'Thank you for every laugh we have shared, every late-night conversation, and every ordinary moment you effortlessly turned into an unforgettable memory.',
    'As you step into another brilliant chapter, may your path glow with peace, adventure, gentle mornings, and dreams that unfold even more beautifully than you imagined.'
  ],
  letterSignature: 'Always & forever in your corner,\nWith all my love ♡',

  // Music Player Card
  musicBannerTitle: 'Our Little Birthday Song',
  musicTitle: 'Our Little Birthday Song',
  musicSubtitle: 'A melody for you ♡',
  // Supports .mp3 or .wav (replace with 'assets/birthday-music.mp3' if preferred)
  musicPath: 'assets/birthday-music.wav',

  // Secret Surprise Card & Modal
  surpriseBannerTitle: 'A Secret Surprise Awaits...',
  surpriseCardPrompt: 'Are you ready for a special surprise?',
  surpriseCardButtonText: 'Unlock Your Surprise',
  surpriseModalTag: 'A Golden Birthday Wish',
  surpriseModalTitle: 'Happy Birthday, Birthday Girl!',
  surpriseModalMessage:
    'May every candle you blow out today spark a year overflowing with radiant joy, quiet magic, heartfelt laughter, and every dream your heart has been wishing for.',
  surpriseWishes: [
    'Endless golden moments with the people who adore you',
    'Courage for every new adventure waiting ahead',
    'Peace, laughter, and love that grows deeper every year'
  ],

  // Memories Card & Lightbox
  memoriesBannerTitle: 'Our Memories Together',
  memoriesButtonText: 'Cherish the Memories',
  memories: [
    {
      title: 'Memory One',
      image: 'assets/memory-1.svg',
      date: 'Golden Evenings',
      caption: 'Under warm fairy lights, laughing until we forgot the time.'
    },
    {
      title: 'Memory Two',
      image: 'assets/memory-2.svg',
      date: 'Sparkling Moments',
      caption: 'Toasts, sparklers, and the kind of warmth that stays forever.'
    },
    {
      title: 'Memory Three',
      image: 'assets/memory-3.jpg',
      date: 'Midnight Wishes',
      caption: 'Watching lanterns light up the night sky, wishing you the very best.'
    }
  ],

  // Celebration Card
  celebrateTitle: "Let's Celebrate!",
  celebrateSubtitle: 'You deserve all the happiness in the world!',

  // Footer
  footerMessage:
    'Thank you for being such an amazing friend. Have the most wonderful birthday!',
  footerBadge: 'With lots of love'
};
