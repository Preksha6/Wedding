export const WEDDING_DATA = {
  couple: {
    bride: {
      firstName: "Sakshi",
      fullName: "Sakshi Maheshwari",
      mother: "Babita Maheshwari",
      father: "Rajiv Kumar Maheshwari",
      parents: "Smt. Babita & Shri Rajiv Kumar Maheshwari",
      paternalFamily: "Maheshwari Parivar",
      hometown: "Dhanbad, Jharkhand",
      about: "Warm, artistic, and radiant — bringing joy and laughter to everyone around her."
    },
    groom: {
      firstName: "Amol",
      fullName: "Amol Agarwal",
      mother: "Rupa Agarwal",
      father: "Pawan Agarwal",
      parents: "Smt. Rupa & Shri Pawan Agarwal",
      paternalFamily: "Agarwal Parivar",
      hometown: "Dhanbad, Jharkhand",
      about: "Thoughtful, driven, and full of life — always ready to embark on life's grandest adventures."
    },
    weddingDate: "2027-02-20T19:30:00+05:30", // 20 February 2027, 7:30 PM IST
    formattedDate: "Saturday, 20 February 2027",
    venue: {
      name: "Sri Agarwal Dharamshala, Jharia",
      address: "Main Road",
      city: "Dhanbad",
      state: "Jharkhand",
      pincode: "828111",
      mapQuery: "Sri Agarwal Dharamshala, Jharia, Dhanbad, Jharkhand",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      directionsGuide: "Located in Jharia, Dhanbad. Easily accessible with valet parking and royal guest reception desks arranged on-site."
    }
  },

  ceremonies: [
    {
      id: "mehendi",
      title: "Mehendi Ceremony",
      hindiTitle: "मेहंदी की रात",
      tagline: "Riverside Breeze, Intricate Henna Swirls & Fragrant Marigolds",
      date: "Thursday, 18 February 2027",
      time: "05:00 PM Onwards",
      venue: "Sri Agarwal Dharamshala, Jharia",
      dressCode: "Festive Shades of Sage Green, Mint & Pastel Florals",
      dressCodeDetails: "Ladies: Mint or sage lehengas, pastel anarkalis & floral jewellery. Gents: Sage, mint or olive kurtas with floral bandi jackets.",
      themeColor: "from-[#112F22] via-[#1A4533] to-[#0E261B]",
      accentColor: "#A3C9A8",
      badgeColor: "bg-emerald-900/80 text-emerald-200 border-emerald-500/50",
      description: "Under the warm festive glow at Sri Agarwal Dharamshala, Jharia, Sakshi sits gracefully as artisan henna masters adorn her hands with delicate mandalas and peacocks, surrounded by lively Marwari folk melodies, marigold showers, and joyful laughter.",
      highlights: [
        "Artisan Bridal Henna Application",
        "Traditional Floral Setup",
        "Live Marwari Folk Sangeet & Dhol",
        "Traditional Lakh Bangles & High Tea"
      ],
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Mehendi+Ceremony&dates=20270218T170000/20270218T220000&details=Mehendi+Ceremony+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia",
      caricatureImage: "/mehendi_wide.jpg",
      swatches: [
        { name: "Sage Green", hex: "#8A9A86", desc: "Classic bridal henna green" },
        { name: "Mint Flora", hex: "#A3C9A8", desc: "Sakshi's lehenga tone" },
        { name: "Olive Gold", hex: "#6B705C", desc: "Earthy royal heritage" },
        { name: "Marigold Sunshine", hex: "#F59E0B", desc: "Festive floral accent" },
        { name: "Warm Ivory", hex: "#FAF7F0", desc: "Pure pastel elegance" }
      ],
      motif: "henna"
    },
    {
      id: "mayera",
      title: "Mayera (Bhaat)",
      hindiTitle: "मायरा (भात)",
      tagline: "The Maternal Uncle's Regal Shagun & Affection",
      date: "Friday, 19 February 2027",
      time: "10:30 AM Onwards",
      venue: "Sri Agarwal Dharamshala, Jharia",
      dressCode: "Traditional Rajasthani Bandhej, Chunri & Kurta-Pyjama",
      themeColor: "from-[#9E2A2B] via-[#851C2C] to-[#590D18]",
      accentColor: "#E9B8AD",
      badgeColor: "bg-rose-900/80 text-rose-200 border-rose-500/50",
      description: "A deeply emotional and joyful Rajasthani heritage ritual where maternal uncles (Mama-Mami) arrive with grand shagun trays, sweets, jewellery, and the auspicious chunari, showering their beloved niece with unconditional love and abundant blessings.",
      highlights: [
        "Grand Welcome of Mama-Mami with Dhol",
        "Traditional Chunri Odhana Ritual",
        "Presentation of Shagun Trays & Saree Bhaat"
      ],
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Mayera+(Bhaat)+Ceremony&dates=20270219T103000/20270219T143000&details=Mayera+(Bhaat)+Ceremony+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia",
      caricatureImage: "/mayera_wide.jpg",
      swatches: [
        { name: "Pastel Cyan", hex: "#89C2D9", desc: "Sakshi's Mayera Poshak" },
        { name: "Bandhej Crimson", hex: "#C1121F", desc: "Traditional Marwari Chunri" },
        { name: "Marigold Yellow", hex: "#F59E0B", desc: "Auspicious Shagun Glow" },
        { name: "Royal Saffron", hex: "#D97706", desc: "Classic Heritage Saffron" },
        { name: "Warm Ivory", hex: "#FAF7F0", desc: "Pure Elegance" }
      ],
      motif: "mayera-thali"
    },
    {
      id: "tilak",
      title: "Tilak Ceremony",
      hindiTitle: "तिलक समारोह",
      tagline: "An Auspicious Beginning of Sacred Bonds",
      date: "Friday, 19 February 2027",
      time: "04:00 PM Onwards",
      venue: "Sri Agarwal Dharamshala, Jharia",
      dressCode: "Traditional Royal Attire in Saffron, Crimson & Gold",
      themeColor: "from-[#8B1E2B] via-[#741C27] to-[#4E0F17]",
      accentColor: "#F59E0B",
      badgeColor: "bg-amber-700/80 text-amber-200 border-amber-500/50",
      description: "With auspicious kumkum, akshat, and the sacred coconut, the bride's family warmly honors and welcomes the groom into their hearts, marking the official beginning of the wedding festivities with traditional Marwari customs.",
      highlights: ["Vedic Tilak & Shagun Offering", "Presentation of Coconut & Shawl", "Family Blessings & Sweets Sharing"],
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Tilak+Ceremony&dates=20270219T160000/20270219T190000&details=Tilak+Ceremony+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia",
      caricatureImage: "/tilak_wide.jpg",
      motif: "tilak-thali"
    },
    {
      id: "sangeet",
      title: "Royal Sangeet Night",
      hindiTitle: "संगीत संध्या",
      tagline: "Starlight Glitz, Dhol Beats & Non-stop Dance",
      date: "Friday, 19 February 2027",
      time: "07:30 PM Onwards",
      venue: "Sri Agarwal Dharamshala, Jharia",
      dressCode: "Glamorous Evening Indo-Western, Tuxedos & Heavy Lehengas",
      themeColor: "from-[#1F1235] via-[#2A1545] to-[#120B20]",
      accentColor: "#C6A15B",
      badgeColor: "bg-purple-950/80 text-purple-200 border-purple-400/50",
      description: "An electric evening of music, celebration, and royal extravaganza where both families unite on the dance floor! Featuring heartfelt couple dances, choreographed family face-offs, and late-night Punjabi dhol grooves under shimmering chandeliers.",
      highlights: ["Couple Romance & Grand Entrance", "Maheshwari vs Agarwal Family Dance Face-Off", "Live Band, DJ & Midnight Snacks"],
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Royal+Sangeet+Night&dates=20270219T193000/20270220T003000&details=Royal+Sangeet+Night+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia",
      caricatureImage: "/sangeet_wide.jpg",
      motif: "sangeet-dhol"
    },
    {
      id: "haldi",
      title: "Haldi Ceremony",
      hindiTitle: "हल्दी एवं तेल बान",
      tagline: "Golden Glow, Sunshine Laughs & Floral Showers",
      date: "Saturday, 20 February 2027",
      time: "09:30 AM Onwards",
      venue: "Sri Agarwal Dharamshala, Jharia",
      dressCode: "Vibrant Yellow, Marigold & Mustard Silks",
      themeColor: "from-[#92400E] via-[#B45309] to-[#78350F]",
      accentColor: "#FBBF24",
      badgeColor: "bg-amber-600/90 text-amber-100 border-amber-400/50",
      description: "A playful, vibrant morning celebration where fragrant turmeric paste infused with sandalwood, rosewater, and mustard oil is lovingly applied by elders and friends to bestow an ethereal royal glow upon the bride and groom.",
      highlights: ["Aromatic Turmeric & Ubtan Ritual", "Phoolon Ki Holi (Marigold Petal Shower)", "Live Dhol Beats & Festive Celebrations"],
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Haldi+Ceremony&dates=20270220T093000/20270220T130000&details=Haldi+Ceremony+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia",
      caricatureImage: "/haldi_wide.jpg",
      motif: "marigold"
    },
    {
      id: "baraat",
      title: "The Grand Baraat",
      hindiTitle: "शाही बारात एवं तोरण",
      tagline: "A Royal Procession of Music, Safas & Celebrations",
      date: "Saturday, 20 February 2027",
      time: "05:30 PM Procession Assembly",
      venue: "Sri Agarwal Dharamshala, Jharia",
      dressCode: "Royal Sherwanis, Bandhgalas & Colorful Rajasthani Safas",
      themeColor: "from-[#6A1622] via-[#851D2C] to-[#4A0E18]",
      accentColor: "#F59E0B",
      badgeColor: "bg-red-950/80 text-amber-200 border-amber-500/50",
      description: "Amol mounts the decorated royal chariot led by thunderous brass bands, royal elephants, and dancing friends wearing vibrant safas. At the palace gate, the traditional Toran ritual takes place as the bride's mother welcomes the groom with an auspicious aarti.",
      highlights: ["Royal Procession with Live Brass Band & Dhol", "Traditional Toran Chhuwana Ritual", "Milni & Warm Family Welcome"],
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+The+Grand+Baraat&dates=20270220T173000/20270220T200000&details=The+Grand+Baraat+Procession+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia",
      caricatureImage: "/baraat_wide.jpg",
      motif: "horse"
    },
    {
      id: "wedding",
      title: "Shaadi & Saat Phere",
      hindiTitle: "शुभ विवाह एवं पाणिग्रहण",
      tagline: "Seven Sacred Vows Around The Holy Agni",
      date: "Saturday, 20 February 2027",
      time: "07:30 PM Jaimala • 10:15 PM Auspicious Pheras Muhurat",
      venue: "Sri Agarwal Dharamshala, Jharia",
      dressCode: "Regal Indian Traditional — Red, Maroon, Ivory & Gold",
      themeColor: "from-[#521019] via-[#741C27] to-[#34070D]",
      accentColor: "#C6A15B",
      badgeColor: "bg-red-900/90 text-amber-100 border-amber-300/60",
      description: "Beneath an ornate royal mandap adorned with fragrant jasmine and red roses, Sakshi and Amol exchange floral garlands (Jaimala) and take seven sacred circumambulations around the holy fire, uniting two souls and two families in eternal love and companionship.",
      highlights: ["Royal Jaimala with Cold Pyro & Petal Blast", "Kanyadaan & Granthisabandhan", "Seven Sacred Vows (Saat Phere) & Sindoor Daan"],
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Shaadi+%26+Saat+Phere&dates=20270220T193000/20270221T020000&details=Auspicious+Wedding+and+Saat+Phere+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia",
      caricatureImage: "/wedding_wide.jpg",
      motif: "mandap"
    }
  ],

  story: {
    heading: "Two Families. Two Journeys. One Beautiful Beginning.",
    subheading: "A serendipitous meeting that blossomed into a lifetime of shared laughter, mutual respect, and unconditional love.",
    milestones: [
      {
        year: "The First Hello",
        title: "When Stars Aligned",
        description: "What began as an introduction between two traditional Marwari families soon transformed into hours of endless conversations, realizing they shared the exact same values, dreams, and sweet tooth."
      },
      {
        year: "The Connection",
        title: "From Chai to Forever",
        description: "Over shared cutting chais and quiet evenings, Sakshi discovered Amol's steadfast kindness and calm wisdom, while Amol fell for Sakshi's vibrant smile and infectious warmth."
      },
      {
        year: "The Roka",
        title: "Two Families, One Heartbeat",
        description: "With tearful smiles, elders' divine blessings, and boxes of rich kaju katli, both families joyfully celebrated their commitment, uniting two heritage lineages in sacred harmony."
      },
      {
        year: "The Forever",
        title: "20 February 2027",
        description: "Now, as they prepare to take their sacred vows, they invite you to be part of the most cherished chapter of their lives."
      }
    ],
    coupleQuote: "“In you, I found my dearest confidant, my greatest supporter, and my lifetime companion. We cannot wait to begin this sacred journey with all our loved ones by our side.”"
  }
};
