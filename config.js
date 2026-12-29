/* ==========================================================
   WEDDING INVITATION CONFIGURATION
   Edit this file to personalize the invitation. Keep dates in
   ISO format. Times should include the local timezone offset.
   Example for India: 2027-02-14T18:00:00+05:30
   ========================================================== */
window.WEDDING_CONFIG = {
  bride: { name: "Bride Name", parents: "Daughter of Mr. & Mrs. Bride's Parents" },
  groom: { name: "Groom Name", parents: "Son of Mr. & Mrs. Groom's Parents" },
  invitationIntro: "With the blessings of Allah",
  quran: {
    text: "And among His signs is that He created for you mates from among yourselves, that you may find tranquillity in them; and He placed between you affection and mercy.",
    reference: "Surah Ar-Rum 30:21"
  },
  countdownTarget: "2027-02-14T18:00:00+05:30",
  primaryDateLabel: "14 February 2027",
  // Set a public MP3/OGG path. Audio starts only after the guest opens the envelope.
  audioSrc: "",
  whatsappRsvpNumber: "919876543210", // country code + number, digits only
  closingNote: "No boxed gifts, only your prayers.",
  events: [
    {
      id: "mehndi", title: "Mehndi", hijriDate: "8 Sha'ban 1448 AH",
      gregorianDate: "Friday, 12 February 2027", dateLabel: "Friday, 12 February 2027",
      time: "6:00 PM onwards", venue: "The Garden Courtyard",
      address: "Your venue address, City, State, PIN, India",
      note: "Festive attire. We look forward to an evening of colour and joy.",
      mapUrl: "https://maps.google.com/?q=India",
      start: "2027-02-12T18:00:00+05:30", end: "2027-02-12T22:00:00+05:30"
    },
    {
      id: "nikah", title: "Nikah Ceremony", hijriDate: "10 Sha'ban 1448 AH",
      gregorianDate: "Sunday, 14 February 2027", dateLabel: "Sunday, 14 February 2027",
      time: "6:00 PM", venue: "The Grand Hall",
      address: "Your venue address, City, State, PIN, India",
      note: "Modest formal attire. Separate family seating can be arranged.",
      mapUrl: "https://maps.google.com/?q=India",
      start: "2027-02-14T18:00:00+05:30", end: "2027-02-14T20:00:00+05:30"
    },
    {
      id: "walima", title: "Walima Reception", hijriDate: "11 Sha'ban 1448 AH",
      gregorianDate: "Monday, 15 February 2027", dateLabel: "Monday, 15 February 2027",
      time: "7:30 PM onwards", venue: "The Celebration Pavilion",
      address: "Your venue address, City, State, PIN, India",
      note: "Your duas and presence are the greatest gift.",
      mapUrl: "https://maps.google.com/?q=India",
      start: "2027-02-15T19:30:00+05:30", end: "2027-02-15T23:00:00+05:30"
    }
  ],
  contacts: [
    { name: "Bride's Family", role: "Directions & assistance", phone: "+919876543210", whatsapp: "919876543210" },
    { name: "Groom's Family", role: "Guest coordination", phone: "+919876543211", whatsapp: "919876543211" }
  ]
};