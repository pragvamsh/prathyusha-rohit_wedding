/**
 * Wedding Details Configuration
 * All wedding information in one place
 */

export const weddingDetails = {
  couple: {
    bride: {
      name: "Prathyusha",
      qualification: "BDS",
      shortName: "Prathyusha",
    },
    groom: {
      name: "Rohit Kumar",
      qualification: "MBA",
      shortName: "Rohit",
    },
  },

  ceremony: {
    date: "Thursday, 3 December 2026",
    dateISO: "2026-12-03",
    muhurtham: "11:49 AM",
    lagnam: "Makara Lagnam",
    venue: {
      name: "White House Convention Hall",
      address: "Mahabubnagar, Telangana, India",
      mapsUrl: "https://www.google.com/maps/search/White+House+Convention+Hall+Mahabubnagar+Telangana",
    },
    // Target date for countdown (IST = UTC+5:30)
    countdownTarget: new Date("2026-12-03T11:49:00+05:30"),
  },

  reception: {
    date: "Friday, 4 December 2026",
    time: "7:00 PM onwards",
    venue: {
      name: "P.B.R. Convention Hall",
      address: "Nagole, Hyderabad, Telangana, India",
      mapsUrl: "https://www.google.com/maps/search/PBR+Convention+Hall+Nagole+Hyderabad",
    },
  },

  hosts: [
    { name: "Smt. Ganji Baleshwari", title: "Ex-Councillor" },
    { name: "Sri Ganji Venkat Ramulu", title: "Ex-Councillor" },
  ],

  seo: {
    title: "Prathyusha ❤️ Rohit Kumar | Wedding Invitation | 3 December 2026",
    description:
      "Join us to celebrate the wedding of Prathyusha (BDS) and Rohit Kumar (MBA) on 3 December 2026 at White House Convention Hall, Mahabubnagar. Reception on 4 December 2026 at P.B.R. Convention Hall, Nagole, Hyderabad.",
  },
};

export default weddingDetails;
