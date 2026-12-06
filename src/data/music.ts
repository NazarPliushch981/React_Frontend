export const artists = [
  {
    id: 1,
    name: "The Weeknd",
    genre: "R&B / Pop",
    color: "#633044",
  },
  {
    id: 2,
    name: "Billie Eilish",
    genre: "Alternative Pop",
    color: "#365c54",
  },
  {
    id: 3,
    name: "Dua Lipa",
    genre: "Pop",
    color: "#624d85",
  },
];

export const albums = [
  {
    id: 1,
    artistId: 1,
    title: "After Hours",
    year: 2020,
    color: "#8d303e",
    tracks: [
      { title: "Blinding Lights", duration: "3:20" },
      { title: "Save Your Tears", duration: "3:35" },
      { title: "In Your Eyes", duration: "3:57" },
    ],
  },
  {
    id: 2,
    artistId: 1,
    title: "Starboy",
    year: 2016,
    color: "#314e71",
    tracks: [
      { title: "Starboy", duration: "3:50" },
      { title: "I Feel It Coming", duration: "4:29" },
    ],
  },
  {
    id: 3,
    artistId: 2,
    title: "Happier Than Ever",
    year: 2021,
    color: "#8a7560",
    tracks: [
      { title: "Happier Than Ever", duration: "4:58" },
      { title: "Therefore I Am", duration: "2:54" },
    ],
  },
  {
    id: 4,
    artistId: 3,
    title: "Future Nostalgia",
    year: 2020,
    color: "#77518a",
    tracks: [
      { title: "Levitating", duration: "3:23" },
      { title: "Don't Start Now", duration: "3:03" },
      { title: "Physical", duration: "3:13" },
    ],
  },
];