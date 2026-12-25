/* Every download on the site comes from this list. Newest first.
   To add a version: copy a block, change it, and put it on top. The menus on the page fill themselves.
     mc       the Minecraft version it is for
     opens    when it comes out (with the time zone), or "" when it is out already. Until then the page counts down
     file     the link to the jar. While it is empty nobody can download, whatever "opens" says
     size, sha256   shown under the button; leave empty to hide them                                              */
window.ETHEREAL = {
  discord: "https://discord.gg/ZWR99Kcy9X",
  github: "https://github.com/swaggyuhh/ethereal",
  versions: [
    {
      version: "1.14.3", channel: "Beta", mc: "1.21.11", loader: "Fabric", java: "21",
      opens: "2026-12-25T17:00:00-05:00",
      file: "", size: "", sha256: "",
      news: ["First public version", "Badges beside the names of Ethereal players", "Hats that take the place of your helmet", "17 new emotes and a remade emote wheel"]
    }
  ],

  // who made what. The same list is in CREDITS.txt inside the mod
  credits: [
    ["The client, skies, 3D weapons, capes, effects, and keyboard and water packs", "swaggyuh"],
    ["Minecraft's music", "C418 (Daniel Rosenfeld), Lena Raine, Kumi Tanioka and the game's other composers"],
    ["Emote songs", "Doja Cat, Zara Larsson, K CAMP, Popp Hunna, BoofPaxkMooky, Yung Brando, Calii Breezze, Certified Trapper, MCVERTT, Joyful, IShowSpeed, jalenrekt, Epic Games (Fortnite) and others. The songs belong to them"],
    ["Dances and 3D player models", "Made by other creators, with Fortnite dances by Epic Games. The characters belong to their owners"],
    ["Old Minecraft sounds pack", "Kartixx, with sounds by Mojang Studios and C418"],
    ["Fonts and icons", "Montserrat, Inter and Lucide, under their open licences"]
  ]
};
