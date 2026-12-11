// People shown in "Notre équipe" / "Meet Our Team".
// To add someone later:
//   1. add an entry below (key, photo path, featured: false)
//   2. add their name and role under "about.team.members.<key>" in fr.json and en.json
//   3. (optional) add a "desc" text there too; until then "Description à venir" is shown
//   4. drop their photo into public/images/team/
export const team = [
  {
    key: "dave",
    featured: true, // shown as the large founder card
    photo: "/images/team/dave-manimben.jpg",
    focus: "50% 20%", // photo focus point (keeps faces in frame)
  },
  {
    key: "christian",
    featured: false,
    photo: "/images/team/christian.jpg",
    focus: "50% 20%",
  },
];