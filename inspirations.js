// Daily inspiration facts, grouped by age. To add one, copy an entry and change it.
//   born, date  YYYY-MM-DD. The age is calculated from these, so the group headings are only for reading.
//               If the birth date isn't public, use  age: 14  instead of born.
//   text        Completes "At 21, Name ...". Write it like a short headline.
//   url         Page that confirms the achievement and the age.
//   image       File in images/. Optional: leave out image, credit, pictured and creditUrl to show text only.
//   credit      Photographer and licence, linked to creditUrl.
//   pictured    Only when the picture isn't the person, to say what it shows.
window.CountdownInspirations = [
  // 13
  {
    name: "Jordan Romero", born: "1996-07-12", date: "2010-05-22",
    text: "climbed Mount Everest, the youngest person ever to do it",
    url: "https://en.wikipedia.org/wiki/Jordan_Romero",
    image: "mount-everest.webp", credit: "Rdevany, CC BY-SA 3.0",
    pictured: "Mount Everest",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mt._Everest_from_Gokyo_Ri_November_5,_2012.jpg"
  },
  {
    name: "Malavath Purna", born: "2000-06-10", date: "2014-05-25",
    text: "became the youngest girl to climb Mount Everest",
    url: "https://en.wikipedia.org/wiki/Malavath_Purna",
    image: "mount-everest.webp", credit: "Rdevany, CC BY-SA 3.0",
    pictured: "Mount Everest",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mt._Everest_from_Gokyo_Ri_November_5,_2012.jpg"
  },
  {
    name: "Willis Gibson", born: "2010-01-27", date: "2023-12-21",
    text: "became the first person known to beat NES Tetris",
    url: "https://en.wikipedia.org/wiki/Willis_Gibson",
    image: "willis-gibson.webp", credit: "aGameScout, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Blue_Scuti_2026.jpg"
  },
  {
    name: "Autumn Peltier", born: "2004-09-27", date: "2018-03-22",
    text: "told the UN General Assembly to \"warrior up\" for clean water",
    url: "https://www.cbc.ca/lite/story/1.4584871",
    image: "autumn-peltier.webp", credit: "Collision Conf, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Autumn_Peltier_at_Collision_2023_(cropped_portrait).jpg"
  },
  {
    name: "Ruth Lawrence", born: "1971-08-02", date: "1985-07-04",
    text: "graduated from Oxford with a first in mathematics",
    url: "https://en.wikipedia.org/wiki/Ruth_Lawrence",
    image: "ruth-lawrence.webp", credit: "George M. Bergman, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ruth_Lawrence_circa_1991_(re-scanned;_portion_B,_portrait-oriented_headshot).jpg"
  },
  {
    name: "Terence Tao", born: "1975-07-17", date: "1988-07-17",
    text: "became the youngest gold medallist at the International Mathematical Olympiad",
    url: "https://en.wikipedia.org/wiki/Terence_Tao",
    image: "terence-tao.webp", credit: "Christopher Michel, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Terence_Tao_December_15_2026_(cropped).jpg"
  },
  {
    name: "Marley Dias", born: "2005-01-04", date: "2018-01-30",
    text: "published a guide to activism after collecting thousands of books with Black girl heroes",
    url: "https://en.wikipedia.org/wiki/Marley_Dias",
    image: "marley-dias.webp", credit: "WBLS 107.5 NYC, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Marley_Dias.png"
  },
  {
    name: "BoA", born: "1986-11-05", date: "2000-08-25",
    text: "released her debut K-pop album, ID; Peace B",
    url: "https://en.wikipedia.org/wiki/BoA",
    image: "boa.webp", credit: "dispatchsns, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:180417_%EB%B3%B4%EC%95%84_03_(cropped)_02.png"
  },
  {
    name: "Sky Brown", born: "2008-07-07", date: "2021-08-04",
    text: "won Olympic bronze in skateboarding for Great Britain",
    url: "https://en.wikipedia.org/wiki/Sky_Brown",
    image: "sky-brown.webp", credit: "Andymiah, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sky_Brown_at_the_2024_Summer_Olympics_(cropped_3%C3%974).jpg"
  },
  {
    name: "Ellie Simmonds", born: "1994-11-11", date: "2008-09-14",
    text: "won two Paralympic swimming golds as the youngest member of the British team",
    url: "https://en.wikipedia.org/wiki/Ellie_Simmonds",
    image: "ellie-simmonds.webp", credit: "Duk3L1xon, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ellie_Simmonds_at_SXSW_London_June_2025_(cropped).jpg"
  },
  // 14
  {
    name: "Hyein", born: "2008-04-21", date: "2022-07-22",
    text: "debuted as the youngest member of NewJeans",
    url: "https://en.wikipedia.org/wiki/Hyein",
    image: "hyein.webp", credit: "티비텐, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hyein_of_NewJeans,_July_26,_2024.png"
  },
  {
    name: "Ni-ki", born: "2005-12-09", date: "2020-11-30",
    text: "debuted as the youngest member of Enhypen",
    url: "https://en.wikipedia.org/wiki/Ni-Ki",
    image: "ni-ki.webp", credit: "K-POPIT 케이팝잇, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ni-Ki_at_Love_Your_W_event_October_14_2024.png"
  },
  {
    name: "Midori", born: "1971-10-25", date: "1986-07-26",
    text: "broke strings on two violins mid-concert, borrowed a third and finished the piece",
    url: "https://en.wikipedia.org/wiki/Midori_(violinist)",
    image: "midori.webp", credit: "The White House, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Midori_2021.jpg"
  },
  {
    name: "Ashima Shiraishi", born: "2001-04-03", date: "2016-03-22",
    text: "became the first woman to climb a V15 boulder problem",
    url: "https://en.wikipedia.org/wiki/Ashima_Shiraishi",
    image: "ashima-shiraishi.webp", credit: "Simon Legner, edited by O.Taris, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Climbing_World_Championships_2018_Lead_Final_Shiraishi_(BT0A2525)-3.jpg"
  },
  {
    name: "William Kamkwamba", born: "1987-08-05", date: "2002-06-01",
    text: "built a windmill from scrap to power his family's home in Malawi",
    url: "https://www.ted.com/talks/william_kamkwamba_how_i_harnessed_the_wind",
    image: "william-kamkwamba.webp", credit: "Erik Hersman, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:William_Kamkwamba_at_TED_in_2007.jpg"
  },
  {
    name: "Heman Bekele", age: 14, date: "2023-10-10",
    text: "was named America's Top Young Scientist for a soap designed to treat skin cancer",
    url: "https://www.pbs.org/newshour/show/14-year-old-scientist-heman-bekele-on-his-quest-to-fight-skin-cancer-with-soap",
    image: "soap.webp", credit: "Malene Thyssen, simplified by HLHJ, CC BY 2.5",
    pictured: "soap",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Handmade_soap_cropped_and_simplified.jpg"
  },
  {
    name: "Aaron Swartz", born: "1986-11-08", date: "2000-12-09",
    text: "helped write the RSS 1.0 web feed standard",
    url: "https://en.wikipedia.org/wiki/Aaron_Swartz",
    image: "aaron-swartz.webp", credit: "Jason Scott, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Aaron_Swartz_in_2011.jpg"
  },
  {
    name: "Taylor Wilson", born: "1994-05-07", date: "2008-11-01",
    text: "built a working nuclear fusion reactor",
    url: "https://en.wikipedia.org/wiki/Taylor_Wilson",
    image: "taylor-wilson.webp", credit: "Halifax International Security Forum, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Taylor_Wilson_Halifax_2016_cropped.jpg"
  },
  {
    name: "Nadia Comăneci", born: "1961-11-12", date: "1976-07-18",
    text: "scored the first perfect 10 in Olympic gymnastics",
    url: "https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci",
    image: "nadia-comaneci.webp", credit: "Nuță Lucian, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nadia_Com%C4%83neci_at_Sports_Festival_2026.jpg"
  },
  {
    name: "Quan Hongchan", born: "2007-03-28", date: "2021-08-05",
    text: "won Olympic diving gold with three perfect dives",
    url: "https://en.wikipedia.org/wiki/Quan_Hongchan",
    image: "quan-hongchan.webp", credit: "China News Service, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Quan_Hongchan_(2023-09-30)_2.png"
  },
  // 15
  {
    name: "Jungkook", born: "1997-09-01", date: "2013-06-12",
    text: "debuted as the youngest member of BTS",
    url: "https://en.wikipedia.org/wiki/Jung_Kook",
    image: "jungkook.webp", credit: "K-POPIT 케이팝잇, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jung_Kook_of_BTS,_February_12,_2026_(1).png"
  },
  {
    name: "IU", born: "1993-05-16", date: "2008-09-18",
    text: "debuted as a solo singer and was heckled at her first show",
    url: "https://en.wikipedia.org/wiki/IU_(entertainer)",
    image: "iu.webp", credit: "티비텐, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:IU_at_the_Est%C3%A9e_Lauder_launch_event,_26_February_2026_(10).png"
  },
  {
    name: "Claudette Colvin", born: "1939-09-05", date: "1955-03-02",
    text: "refused to give up her bus seat in Montgomery, nine months before Rosa Parks",
    url: "https://en.wikipedia.org/wiki/Claudette_Colvin",
    image: "claudette-colvin.webp", credit: "The Visibility Project, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Claudette_Colvin.jpg"
  },
  {
    name: "Ann Makosinski", born: "1997-10-03", date: "2013-09-23",
    text: "won a Google Science Fair prize for a flashlight powered by body heat",
    url: "https://en.wikipedia.org/wiki/Ann_Makosinski",
    image: "ann-makosinski.webp", credit: "Secretaría de Cultura de la Nación, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ann_Makosinski_en_el_INET_(cropped)_2.jpg"
  },
  {
    name: "Jack Andraka", born: "1997-01-08", date: "2012-05-18",
    text: "won the top prize at the world's largest school science fair",
    url: "https://en.wikipedia.org/wiki/Jack_Andraka",
    image: "jack-andraka.webp", credit: "XPRIZE Foundation, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jack_Andraka_2013.jpg"
  },
  {
    name: "Gitanjali Rao", born: "2005-11-19", date: "2020-12-03",
    text: "was named TIME's first Kid of the Year for her inventions",
    url: "https://en.wikipedia.org/wiki/Gitanjali_Rao_(inventor)",
    image: "gitanjali-rao.webp", credit: "Ramachb, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gitanjali_Headshot_(4x5_cropped).jpg"
  },
  {
    name: "Kelvin Doe", born: "1996-10-26", date: "2012-09-01",
    text: "was invited to MIT after building generators and transmitters from scrap in Sierra Leone",
    url: "https://en.wikipedia.org/wiki/Kelvin_Doe",
    image: "kelvin-doe.webp", credit: "Kano Computing, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kelvin_Doe.jpg"
  },
  {
    name: "Lynne Cox", born: "1957-01-02", date: "1972-07-20",
    text: "swam the English Channel in record time",
    url: "https://en.wikipedia.org/wiki/Lynne_Cox",
    image: "lynne-cox.webp", credit: "TEDxMonterey, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lynne_Cox.jpg"
  },
  {
    name: "Owen Cooper", born: "2009-12-05", date: "2025-09-14",
    text: "became the youngest male actor to win a Primetime Emmy, for his first screen role",
    url: "https://en.wikipedia.org/wiki/Owen_Cooper",
    image: "owen-cooper.webp", credit: "JaceMerlyn, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Owen_Cooper_at_BAFTA_2026_02_(cropped).jpg"
  },
  {
    name: "Katie Ledecky", born: "1997-03-17", date: "2012-08-03",
    text: "won Olympic 800m freestyle gold as the youngest American at the London Games",
    url: "https://en.wikipedia.org/wiki/Katie_Ledecky",
    image: "katie-ledecky.webp", credit: "Mledecky, CC0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Katie_Ledecky_at_the_2023_Golden_Goggle_Awards_(cropped).jpg"
  },
  // 16
  {
    name: "Haerin", born: "2006-05-15", date: "2022-07-22",
    text: "debuted with the K-pop group NewJeans",
    url: "https://en.wikipedia.org/wiki/Haerin",
    image: "haerin.webp", credit: "Marie Claire Korea, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:30082026_HAERIN_X_MARIE_CLAIRE_KOREA_8.png"
  },
  {
    name: "Jungwon", born: "2004-02-09", date: "2020-11-30",
    text: "debuted as leader of Enhypen",
    url: "https://en.wikipedia.org/wiki/Enhypen",
    image: "enhypen.webp", credit: "K-POPIT, CC BY 4.0",
    pictured: "Enhypen",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Enhypen,_June_2026.jpg"
  },
  {
    name: "Greta Thunberg", born: "2003-01-03", date: "2019-09-23",
    text: "challenged world leaders at the UN, a year after starting a school strike on her own",
    url: "https://en.wikipedia.org/wiki/Greta_Thunberg",
    image: "greta-thunberg.webp", credit: "Kushal Das, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Greta_Thunberg_in_May_2026_(cropped_3x4).jpg"
  },
  {
    name: "Laura Dekker", born: "1995-09-20", date: "2012-01-21",
    text: "became the youngest person to sail around the world alone",
    url: "https://en.wikipedia.org/wiki/Laura_Dekker",
    image: "laura-dekker.webp", credit: "Savyasachi, cropped by ukexpat, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Laura_Dekker_(cropped).jpg"
  },
  {
    name: "Jessica Watson", born: "1993-05-18", date: "2010-05-15",
    text: "returned to Sydney after sailing around the world alone without stopping",
    url: "https://en.wikipedia.org/wiki/Jessica_Watson",
    image: "jessica-watson.webp", credit: "A.Savin, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jessica_Watson_Ddf_2011.jpg"
  },
  {
    name: "Kiara Nirghin", born: "2000-02-25", date: "2016-09-27",
    text: "won the Google Science Fair with a drought-fighting material made from orange peel",
    url: "https://www.globalcitizen.org/en/content/drought-invention-16-year-old-south-africa/",
    image: "kiara-nirghin.webp", credit: "Fredrich345, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kiara_Nirghin_Image.png"
  },
  {
    name: "Barbara Johns", born: "1935-03-06", date: "1951-04-23",
    text: "led a student strike that became part of Brown v. Board of Education",
    url: "https://en.wikipedia.org/wiki/Barbara_Rose_Johns",
    image: "robert-russa-moton-museum.webp", credit: "William T. Ziglar, Jr., CC BY-SA 3.0",
    pictured: "the school where the strike began",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Robert_Russa_Moton_High_School,_Farmville,_VA.JPG"
  },
  {
    name: "R Praggnanandhaa", born: "2005-08-10", date: "2022-02-20",
    text: "beat world chess champion Magnus Carlsen in an online rapid game",
    url: "https://en.wikipedia.org/wiki/R_Praggnanandhaa",
    image: "r-praggnanandhaa.webp", credit: "Frans Peeters, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Praggnanandhaa_R,_Tata_Steel_chess_tournament_2025,_Round_1_(02)_(cropped_v2).jpg"
  },
  {
    name: "Lamine Yamal", born: "2007-07-13", date: "2024-07-09",
    text: "became the youngest goalscorer in European Championship history",
    url: "https://en.wikipedia.org/wiki/Lamine_Yamal",
    image: "lamine-yamal.webp", credit: "Bryan Berlin / WikiPortraits, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lamine_Yamal_France_v_Spain_7.24.26-142.jpg"
  },
  {
    name: "Gout Gout", born: "2007-12-29", date: "2024-12-07",
    text: "broke the Australian 200m record that had stood since 1968",
    url: "https://en.wikipedia.org/wiki/Gout_Gout",
    image: "gout-gout.webp", credit: "Erik van Leeuwen, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gout_Gout_-_2025_Herculis_Diamond_League_Meeting_(cropped).jpg"
  },
  // 17
  {
    name: "Jang Wonyoung", born: "2004-08-31", date: "2021-12-01",
    text: "debuted with the K-pop group Ive",
    url: "https://en.wikipedia.org/wiki/Ive_(group)",
    image: "jang-wonyoung.webp", credit: "K-POPIT 케이팝잇, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jang_Won-young_at_the_Bulgari_Eclettica_event_in_Seoul,_May_12,_2026_(1).png"
  },
  {
    name: "Malala Yousafzai", born: "1997-07-12", date: "2014-10-10",
    text: "became the youngest Nobel Peace Prize laureate for defending girls' right to school",
    url: "https://en.wikipedia.org/wiki/Malala_Yousafzai",
    image: "malala-yousafzai.webp", credit: "Jonathan Mazin, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Malala_at_the_2026_Nobel_Peace_Prize_Ceremony_(cropped).jpg"
  },
  {
    name: "Mack Rutherford", born: "2005-06-21", date: "2022-08-24",
    text: "became the youngest person to fly solo around the world",
    url: "https://en.wikipedia.org/wiki/Mack_Rutherford",
    image: "shark-aero-shark.webp", credit: "Romuschko, CC BY-SA 4.0",
    pictured: "the type of plane flown",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shark_ULL.jpg"
  },
  {
    name: "Yusra Mardini", born: "1998-03-05", date: "2015-08-01",
    text: "helped pull a failing refugee boat through the sea for more than three hours",
    url: "https://en.wikipedia.org/wiki/Yusra_Mardini",
    image: "yusra-mardini.webp", credit: "ONU Brasil, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Yusra_Mardini_Olimpics_(crop).jpg"
  },
  {
    name: "Balamurali Ambati", born: "1977-07-29", date: "1995-05-19",
    text: "became the world's youngest doctor",
    url: "https://en.wikipedia.org/wiki/Balamurali_Ambati",
    image: "balamurali-ambati.webp", credit: "Yugeshp, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Balamurali_Ambati.jpg"
  },
  {
    name: "Shree Bose", born: "1994-03-27", date: "2011-07-11",
    text: "won the first Google Science Fair with cancer research",
    url: "https://en.wikipedia.org/wiki/Shree_Bose",
    image: "shree-bose.webp", credit: "Pete Souza, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shree_Bose_(cropped).jpg"
  },
  {
    name: "Nick D'Aloisio", born: "1995-11-01", date: "2013-03-25",
    text: "sold the news app he built as a schoolboy to Yahoo",
    url: "https://en.wikipedia.org/wiki/Nick_D'Aloisio",
    image: "nick-d-aloisio.webp", credit: "Mikey11000000, CC0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nick_D%27Aloisio.jpg"
  },
  {
    name: "Fred DeLuca", born: "1947-10-03", date: "1965-08-28",
    text: "opened a sandwich shop to help pay for college, and it became Subway",
    url: "https://en.wikipedia.org/wiki/Fred_DeLuca",
    image: "fred-deluca.webp", credit: "Subway, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Fred_De_Luca_2011-03-09_001.jpg"
  },
  {
    name: "Luke Littler", born: "2007-01-21", date: "2025-01-03",
    text: "became the youngest world darts champion",
    url: "https://en.wikipedia.org/wiki/Luke_Littler",
    image: "luke-littler.webp", credit: "Sandro Halank, Wikimedia Commons, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2026-03-26_Premier_League_Darts_%E2%80%93_Night_8_%E2%80%93_Berlin_2026_by_Sandro_Halank%E2%80%93168.jpg"
  },
  {
    name: "Ilia Malinin", born: "2004-12-02", date: "2022-09-14",
    text: "landed the first quadruple Axel in figure skating competition",
    url: "https://en.wikipedia.org/wiki/Ilia_Malinin",
    image: "ilia-malinin.webp", credit: "SpiritedMichelle, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ilia_Malinin_-_2026_United_States_Figure_Skating_Championships_01.jpg"
  },
  // 18
  {
    name: "Taeyeon", born: "1989-03-09", date: "2007-08-05",
    text: "debuted as leader of the K-pop group Girls' Generation",
    url: "https://en.wikipedia.org/wiki/Girls'_Generation",
    image: "taeyeon.webp", credit: "Spes Sublimitas, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:250307_Taeyeon_@_-The_Tense-_in_Seoul_Day_1_(54371295597)_(cropped).jpg"
  },
  {
    name: "G-Dragon", born: "1988-08-18", date: "2006-08-19",
    text: "debuted as leader of the K-pop group BigBang",
    url: "https://en.wikipedia.org/wiki/BigBang_(South_Korean_band)",
    image: "g-dragon.webp", credit: "티비텐 TV10, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:G-Dragon_in_October_2025.jpg"
  },
  {
    name: "Gukesh Dommaraju", born: "2006-05-29", date: "2024-12-12",
    text: "became the youngest undisputed world chess champion",
    url: "https://en.wikipedia.org/wiki/Gukesh_Dommaraju",
    image: "gukesh-dommaraju.webp", credit: "Frans Peeters, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gukesh_in_2025_(cropped).jpg"
  },
  {
    name: "S. E. Hinton", born: "1948-07-22", date: "1967-04-24",
    text: "published The Outsiders, a novel she wrote in high school",
    url: "https://en.wikipedia.org/wiki/The_Outsiders_(novel)",
    image: "s-e-hinton.webp", credit: "Tony Awards, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:S.E._Hinton_in_2024_at_the_Tony_Awards_(side_angle)_(cropped).png"
  },
  {
    name: "Max Verstappen", born: "1997-09-30", date: "2016-05-15",
    text: "won his first race with Red Bull and became the youngest Formula One winner",
    url: "https://en.wikipedia.org/wiki/2016_Spanish_Grand_Prix",
    image: "max-verstappen.webp", credit: "Steffen Prößdorf, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport,_Formel_1,_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro_(medium_crop).jpg"
  },
  {
    name: "Boyan Slat", born: "1994-07-27", date: "2012-10-05",
    text: "presented a plan to clear plastic from the sea, which became The Ocean Cleanup",
    url: "https://en.wikipedia.org/wiki/Boyan_Slat",
    image: "boyan-slat.webp", credit: "DWDD, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Boyan_Slat_(2018).jpg"
  },
  {
    name: "Alia Sabur", born: "1989-02-22", date: "2008-02-19",
    text: "became the world's youngest professor",
    url: "https://en.wikipedia.org/wiki/Alia_Sabur",
    image: "konkuk-university.webp", credit: "Konkukeditor, CC BY-SA 4.0",
    pictured: "Konkuk University, where she was hired",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ilgam_Lake_in_the_fall.jpg"
  },
  {
    name: "Fionn Ferreira", age: 18, date: "2019-07-29",
    text: "won the Google Science Fair with a magnetic way to pull microplastics from water",
    url: "https://en.wikipedia.org/wiki/Fionn_Ferreira",
    image: "fionn-ferreira.webp", credit: "Fmiguel2411, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Fionn_Ferreira_Headshot.jpg"
  },
  {
    name: "Emma Raducanu", born: "2002-11-13", date: "2021-09-11",
    text: "won the US Open as a qualifier, without dropping a set",
    url: "https://en.wikipedia.org/wiki/Emma_Raducanu",
    image: "emma-raducanu.webp", credit: "Nuță Lucian, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Transylvania_Open_2026_-_Emma_Raducanu_vs_Greet_Minnen_6-0,_6-4_-_01.02.2026_(55076013277)_(cropped).jpg"
  },
  {
    name: "Muzoon Almellehan", born: "1999-04-08", date: "2017-06-19",
    text: "became UNICEF's youngest Goodwill Ambassador and its first with refugee status",
    url: "https://en.wikipedia.org/wiki/Muzoon_Almellehan",
    image: "muzoon-almellehan.webp", credit: "Frank Schwichtenberg, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Muzoon_Almellehan_-_Global_Citizen_Festival_Hamburg_01.jpg"
  },
  // 19
  {
    name: "Cooper Flagg", born: "2006-12-21", date: "2026-04-27",
    text: "won NBA Rookie of the Year in his first season with Dallas",
    url: "https://en.wikipedia.org/wiki/Cooper_Flagg",
    image: "cooper-flagg.webp", credit: "Hameltion, CC0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Duke_at_UNC,_Mar_2025,_Flagg.jpg"
  },
  {
    name: "Zara Rutherford", born: "2002-07-05", date: "2022-01-20",
    text: "became the youngest woman to fly solo around the world",
    url: "https://en.wikipedia.org/wiki/Zara_Rutherford",
    image: "shark-aero-shark.webp", credit: "Romuschko, CC BY-SA 4.0",
    pictured: "the type of plane flown",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shark_ULL.jpg"
  },
  {
    name: "Lisa", born: "1997-03-27", date: "2016-08-08",
    text: "debuted with the K-pop group Blackpink",
    url: "https://en.wikipedia.org/wiki/Blackpink",
    image: "lisa.webp", credit: "K-POPIT 케이팝잇, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:20240314_Lisa_Manoban_07.jpg"
  },
  {
    name: "Matt Guthmiller", born: "1994-11-29", date: "2014-07-14",
    text: "flew solo around the world, the youngest to do it at the time",
    url: "https://en.wikipedia.org/wiki/Matt_Guthmiller",
    image: "matt-guthmiller.webp", credit: "Aviatorscholar, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Matt_Guthmiller_publicity_headshot.jpg"
  },
  {
    name: "Vitalik Buterin", born: "1994-01-31", date: "2013-11-27",
    text: "wrote the paper that proposed Ethereum",
    url: "https://en.wikipedia.org/wiki/Vitalik_Buterin",
    image: "vitalik-buterin.webp", credit: "John Phillips, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Vitalik_Buterin_TechCrunch_London_2015_(3%C3%974_cropped).jpg"
  },
  {
    name: "Christopher Paolini", born: "1983-11-17", date: "2003-08-26",
    text: "saw Eragon, which he began at 15, become a bestseller",
    url: "https://en.wikipedia.org/wiki/Christopher_Paolini",
    image: "christopher-paolini.webp", credit: "DailyCoffee756, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Christopher_Paolini_2019.jpg"
  },
  {
    name: "Carlos Alcaraz", born: "2003-05-05", date: "2022-09-12",
    text: "became the youngest men's world No. 1 in tennis",
    url: "https://en.wikipedia.org/wiki/Carlos_Alcaraz",
    image: "carlos-alcaraz.webp", credit: "Barcex, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Carlos_Alcaraz_-_240422_192324_(cropped).jpg"
  },
  {
    name: "Mark Zuckerberg", born: "1984-05-14", date: "2004-02-04",
    text: "launched Facebook from a Harvard dorm room",
    url: "https://en.wikipedia.org/wiki/Mark_Zuckerberg",
    image: "mark-zuckerberg.webp", credit: "The White House, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:P20260929DT-1655_(55561811540)_(cropped_2).jpg"
  },
  {
    name: "Palmer Luckey", born: "1992-09-19", date: "2012-08-01",
    text: "launched the Oculus Rift Kickstarter after building VR headsets at home",
    url: "https://en.wikipedia.org/wiki/Oculus_Rift",
    image: "palmer-luckey.webp", credit: "Xuthoria, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:CES_2026_-_Palmer_Luckey_01_(cropped).jpg"
  },
  {
    name: "Kylian Mbappé", born: "1998-12-20", date: "2018-07-15",
    text: "became only the second teenager to score in a World Cup final, after Pelé",
    url: "https://en.wikipedia.org/wiki/2018_FIFA_World_Cup_final",
    image: "kylian-mbappe.webp", credit: "Bryan Berlin / WikiPortraits, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kylian_Mbappe_France_v_Senegal_16_June_2026-391_(cropped).jpg"
  },
  // 20
  {
    name: "Karina", born: "2000-04-11", date: "2020-11-17",
    text: "debuted as leader of the K-pop group Aespa",
    url: "https://en.wikipedia.org/wiki/Karina_(South_Korean_singer)",
    image: "karina.webp", credit: "티비텐 TV10, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Karina_at_Gimpo_Airport_on_April_22,_2026_03.png"
  },
  {
    name: "Victor Wembanyama", born: "2004-01-04", date: "2024-05-06",
    text: "was the unanimous NBA Rookie of the Year after leading the league in blocks",
    url: "https://en.wikipedia.org/wiki/Victor_Wembanyama",
    image: "victor-wembanyama.webp", credit: "Frenchieinportland, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Victor_Wembanyama_San_Antonio_Spurs_2024.jpg"
  },
  {
    name: "Wilma Rudolph", born: "1940-06-23", date: "1960-09-11",
    text: "won three Olympic sprint golds after childhood polio",
    url: "https://en.wikipedia.org/wiki/Wilma_Rudolph",
    image: "wilma-rudolph.webp", credit: "Lindeboom, Henk / Anefo, CC BY-SA 3.0 nl",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Wilma_Rudolph_1960.jpg"
  },
  {
    name: "Erik Demaine", born: "1981-02-28", date: "2001-09-01",
    text: "became one of MIT's youngest-ever professors",
    url: "https://en.wikipedia.org/wiki/Erik_Demaine",
    image: "erik-demaine.webp", credit: "Thane Plambeck, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Erik_Demaine_2005.jpg"
  },
  {
    name: "Frederick Douglass", born: "1818-02-14", date: "1838-09-03",
    text: "escaped slavery by train, in a borrowed sailor's uniform",
    url: "https://en.wikipedia.org/wiki/Frederick_Douglass",
    image: "frederick-douglass.webp", credit: "George Kendall Warren, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Frederick_Douglass_(circa_1879)_(cropped).jpg"
  },
  {
    name: "Armand Duplantis", born: "1999-11-10", date: "2020-02-08",
    text: "broke the pole vault world record",
    url: "https://en.wikipedia.org/wiki/Armand_Duplantis",
    image: "armand-duplantis.webp", credit: "Quejaytee, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Armand_Duplantis_wins_the_Pole_Vault_at_the_2026_Wanda_Diamond_League%E2%80%99s_Weltklasse_Z%C3%BCrich_athletics_competition.jpg"
  },
  {
    name: "Mary Shelley", born: "1797-08-30", date: "1818-01-01",
    text: "published Frankenstein, which she began at 18",
    url: "https://en.wikipedia.org/wiki/Mary_Shelley",
    image: "mary-shelley.webp", credit: "Richard Rothwell, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mary_Wollstonecraft_Shelley_Rothwell.tif"
  },
  {
    name: "Évariste Galois", born: "1811-10-25", date: "1832-05-29",
    text: "wrote down the ideas behind Galois theory the night before a fatal duel",
    url: "https://en.wikipedia.org/wiki/%C3%89variste_Galois",
    image: "evariste-galois.webp", credit: "Unknown artist, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Evariste_galois.jpg"
  },
  {
    name: "Kathrine Switzer", born: "1947-01-05", date: "1967-04-19",
    text: "ran the Boston Marathon as its first registered woman, even as an official tried to stop her",
    url: "https://en.wikipedia.org/wiki/Kathrine_Switzer",
    image: "kathrine-switzer.webp", credit: "Marathona, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kathrine_Switzer_at_the_2011_Berlin_Marathon_Expo.jpg"
  },
  {
    name: "Debbi Fields", born: "1956-09-18", date: "1977-08-16",
    text: "opened her first cookie store, which grew into the Mrs. Fields chain",
    url: "https://en.wikipedia.org/wiki/Mrs._Fields",
    image: "chocolate-chip-cookie.webp", credit: "brainloc (Bob Smith), CC BY 2.5",
    pictured: "chocolate chip cookies",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Choco_chip_cookie.png"
  },
  // 21
  {
    name: "Maya Lin", born: "1959-10-05", date: "1981-05-06",
    text: "won the contest to design the Vietnam Veterans Memorial while still a student",
    url: "https://en.wikipedia.org/wiki/Maya_Lin",
    image: "maya-lin.webp", credit: "World Economic Forum, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Maya_Lin_at_Crystal_Awards_Ceremony_(2023)_02.png"
  },
  {
    name: "Philo Farnsworth", born: "1906-08-19", date: "1927-09-07",
    text: "sent the first fully electronic television image",
    url: "https://en.wikipedia.org/wiki/Philo_Farnsworth",
    image: "philo-farnsworth.webp", credit: "Harris & Ewing, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Philo_T_Farnsworth.jpg"
  },
  {
    name: "Tania Aebi", born: "1966-10-07", date: "1987-11-06",
    text: "finished sailing around the world alone on a 26-foot boat",
    url: "https://en.wikipedia.org/wiki/Tania_Aebi",
    image: "contessa-26.webp", credit: "Ahunt, CC0",
    pictured: "a Contessa 26, the type of boat sailed",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Contessa_26_sailboat_Bequia_7581.jpg"
  },
  {
    name: "Chris Nikic", born: "1999-10-07", date: "2020-11-07",
    text: "became the first person with Down syndrome to finish an Ironman",
    url: "https://en.wikipedia.org/wiki/Chris_Nikic",
    image: "ironman-triathlon.webp", credit: "Derzsi Elekes Andor, CC BY-SA 4.0",
    pictured: "an Ironman triathlon",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Stefan_Lind_-_Ironman_70.3_Budapest_-_2014.08.23_(7).JPG"
  },
  {
    name: "Steve Jobs", born: "1955-02-24", date: "1976-04-01",
    text: "co-founded Apple after dropping out of college",
    url: "https://en.wikipedia.org/wiki/Steve_Jobs",
    image: "steve-jobs.webp", credit: "Matthew Yohe, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Steve_Jobs_Headshot_2010_(cropped_6).jpg"
  },
  {
    name: "Terry Fox", born: "1958-07-28", date: "1980-04-12",
    text: "began running across Canada for cancer research on an artificial leg",
    url: "https://en.wikipedia.org/wiki/Terry_Fox",
    image: "terry-fox.webp", credit: "Jeremy Gilbert, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:TerryFoxToronto19800712.JPG"
  },
  {
    name: "Tiger Woods", born: "1975-12-30", date: "1997-04-13",
    text: "won the Masters by a record 12 strokes, its youngest champion",
    url: "https://en.wikipedia.org/wiki/Tiger_Woods",
    image: "tiger-woods.webp", credit: "The White House, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:President_Donald_Trump_hosts_a_reception_honoring_Black_History_Month_(54341713089)_(cropped).jpg"
  },
  {
    name: "Marlee Matlin", born: "1965-08-24", date: "1987-03-30",
    text: "became the first deaf performer to win an Oscar",
    url: "https://en.wikipedia.org/wiki/59th_Academy_Awards",
    image: "marlee-matlin.webp", credit: "Adam Chitayat, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Marlee_Matlin_at_the_2025_Sundance_Film_Festival_(cropped).jpg"
  },
  {
    name: "Linus Torvalds", born: "1969-12-28", date: "1991-08-25",
    text: "announced a hobby project that became Linux",
    url: "https://en.wikipedia.org/wiki/History_of_Linux",
    image: "linus-torvalds.webp", credit: "Krd, cropped by Von Sprat, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:LinuxCon_Europe_Linus_Torvalds_03_(cropped).jpg"
  },
  {
    name: "Usain Bolt", born: "1986-08-21", date: "2008-08-16",
    text: "won his first Olympic 100m title in world record time",
    url: "https://en.wikipedia.org/wiki/Usain_Bolt",
    image: "usain-bolt.webp", credit: "Barcex, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Usain_Bolt_-_240422_190142_(cropped).jpg"
  },
  // 22
  {
    name: "Grace Darling", born: "1815-11-24", date: "1838-09-07",
    text: "rowed through a storm with her father to rescue shipwreck survivors",
    url: "https://en.wikipedia.org/wiki/Grace_Darling",
    image: "grace-darling.webp", credit: "Thomas Musgrave Joy, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Grace_Darling_Thomas_Musgrave_Joy.jpg"
  },
  {
    name: "Eric Moussambani", born: "1978-05-31", date: "2000-09-19",
    text: "swam an Olympic heat alone, eight months after taking up swimming",
    url: "https://en.wikipedia.org/wiki/Eric_Moussambani",
    image: "sydney-olympic-park-aquatic-centre.webp", credit: "Simon Clancy, CC BY 2.0",
    pictured: "the Sydney Olympic pool",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sydney_Olympic_Park_Aquatic_Centre.jpg"
  },
  {
    name: "Katie Spotz", age: 22, date: "2010-03-14",
    text: "became the youngest person at the time to row solo across the Atlantic",
    url: "https://www.csmonitor.com/From-the-news-wires/2010/0315/Katie-Spotz-becomes-youngest-person-to-row-across-Atlantic-Ocean",
    image: "katie-spotz.webp", credit: "EnduroEditor, CC0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Katie_spotz.jpg"
  },
  {
    name: "Charles Best", born: "1899-02-27", date: "1921-07-30",
    text: "helped discover insulin as a student assistant",
    url: "https://en.wikipedia.org/wiki/Charles_Best_(medical_scientist)",
    image: "charles-best.webp", credit: "Gar Lunney, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Dr._Charles_H._Best_(cropped).jpg"
  },
  {
    name: "Frank Whittle", born: "1907-06-01", date: "1930-01-16",
    text: "filed a patent for a jet engine as a young air force officer",
    url: "https://en.wikipedia.org/wiki/Frank_Whittle",
    image: "frank-whittle.webp", credit: "British Government, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Frank_Whittle_CH_011867_crop.jpg"
  },
  {
    name: "Amanda Gorman", born: "1998-03-07", date: "2021-01-20",
    text: "became the youngest inaugural poet in US history",
    url: "https://en.wikipedia.org/wiki/Amanda_Gorman",
    image: "amanda-gorman.webp", credit: "Chairman of the Joint Chiefs of Staff, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Amanda_Gorman_2021_(3x4_crop).jpg"
  },
  {
    name: "Jesse Owens", born: "1913-09-12", date: "1936-08-09",
    text: "won his fourth gold medal at the Olympics held in Nazi Berlin",
    url: "https://en.wikipedia.org/wiki/Jesse_Owens",
    image: "jesse-owens.webp", credit: "Acme News Photos, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jesse_Owens_1936.jpg"
  },
  {
    name: "Muhammad Ali", born: "1942-01-17", date: "1964-02-25",
    text: "beat Sonny Liston in a major upset to become world heavyweight champion",
    url: "https://en.wikipedia.org/wiki/Muhammad_Ali",
    image: "muhammad-ali.webp", credit: "Ira Rosenberg, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Muhammad_Ali_NYWTS.jpg"
  },
  {
    name: "Caitlin Clark", born: "2002-01-22", date: "2024-02-15",
    text: "broke the NCAA Division I women's career scoring record",
    url: "https://en.wikipedia.org/wiki/Caitlin_Clark",
    image: "caitlin-clark.webp", credit: "Zafer, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Caitlin_Clark_12_United_States_20260913_(6)_(cropped).JPG"
  },
  {
    name: "Garry Kasparov", born: "1963-04-13", date: "1985-11-09",
    text: "became the youngest undisputed world chess champion at the time",
    url: "https://en.wikipedia.org/wiki/Garry_Kasparov",
    image: "garry-kasparov.webp", credit: "Fryta 73, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Garri_Kasparow_(18776605665)_(cropped)_2.jpg"
  },
  // 23
  {
    name: "Barrington Irving", born: "1983-11-11", date: "2007-06-27",
    text: "became the first Black pilot to fly solo around the world",
    url: "https://en.wikipedia.org/wiki/Barrington_Irving",
    image: "barrington-irving.webp", credit: "NASA, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Barrington_Irving.jpg"
  },
  {
    name: "Robert Smalls", born: "1839-04-05", date: "1862-05-13",
    text: "escaped slavery by sailing a Confederate ship past its own guns",
    url: "https://en.wikipedia.org/wiki/Robert_Smalls",
    image: "robert-smalls.webp", credit: "Mathew Brady, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Robert_Smalls,_S.C._M.C._Born_in_Beaufort,_SC,_April_1839_Trim.jpg"
  },
  {
    name: "Bobbi Gibb", born: "1942-11-02", date: "1966-04-19",
    text: "hid in the bushes at the start, then became the first woman to run the Boston Marathon",
    url: "https://en.wikipedia.org/wiki/Bobbi_Gibb",
    image: "bobbi-gibb.webp", credit: "HCAM, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Bobbi_Gibb_at_the_26.2_Foundation.jpg"
  },
  {
    name: "Shavarsh Karapetyan", born: "1953-05-19", date: "1976-09-16",
    text: "dived again and again into a cold lake, saving 20 people from a sunken trolleybus",
    url: "https://en.wikipedia.org/wiki/Shavarsh_Karapetyan",
    image: "shavarsh-karapetyan.webp", credit: "Канал Люди, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shavarsh_Karapetyan_2014.jpg"
  },
  {
    name: "Evelyn Glennie", born: "1965-07-19", date: "1989-02-22",
    text: "won a Grammy as a deaf percussionist",
    url: "https://en.wikipedia.org/wiki/Evelyn_Glennie",
    image: "evelyn-glennie.webp", credit: "Nomo, CC BY-SA 2.5",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Evelyn-glennie_(cropped).jpg"
  },
  {
    name: "Toby Fox", born: "1991-10-11", date: "2015-09-15",
    text: "released Undertale, a game he made mostly by himself",
    url: "https://en.wikipedia.org/wiki/Toby_Fox",
    image: "toby-fox.webp", credit: "FangamerSupport, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Toby_Fox_2017_(cropped_3).jpg"
  },
  {
    name: "Michael Phelps", born: "1985-06-30", date: "2008-08-17",
    text: "won his eighth gold medal of the Beijing Olympics, a record for one Games",
    url: "https://en.wikipedia.org/wiki/Swimming_at_the_2008_Summer_Olympics_%E2%80%93_Men's_4_%C3%97_100_metre_medley_relay",
    image: "michael-phelps.webp", credit: "Agência Brasil Fotografias, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Michael_Phelps_Rio_Olympics_2016.jpg"
  },
  {
    name: "Alan Turing", born: "1912-06-23", date: "1936-05-28",
    text: "submitted the paper that laid the foundations of computer science",
    url: "https://en.wikipedia.org/wiki/Alan_Turing",
    image: "alan-turing.webp", credit: "Elliott & Fry, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Alan_turing_header.jpg"
  },
  {
    name: "John Lewis", born: "1940-02-21", date: "1963-08-28",
    text: "spoke at the March on Washington as its youngest speaker",
    url: "https://en.wikipedia.org/wiki/March_on_Washington",
    image: "john-lewis.webp", credit: "US House of Representatives, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:John_Lewis-2006_(cropped).jpg"
  },
  {
    name: "John Carmack", born: "1970-08-21", date: "1993-12-10",
    text: "co-released the landmark game Doom",
    url: "https://en.wikipedia.org/wiki/John_Carmack",
    image: "john-carmack.webp", credit: "RoboSabs, CC0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:John_Carmack_2025.jpg"
  },
  // 24
  {
    name: "Helen Keller", born: "1880-06-27", date: "1904-06-28",
    text: "became the first deafblind person to earn a Bachelor of Arts degree",
    url: "https://en.wikipedia.org/wiki/Helen_Keller",
    image: "helen-keller.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Helen_Keller_(circa_1904).jpg"
  },
  {
    name: "Chuck Yeager", born: "1923-02-13", date: "1947-10-14",
    text: "became the first pilot confirmed to break the sound barrier",
    url: "https://en.wikipedia.org/wiki/Chuck_Yeager",
    image: "chuck-yeager.webp", credit: "United States Air Force, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:ChuckYeager.jpg"
  },
  {
    name: "Philippe Petit", born: "1949-08-13", date: "1974-08-07",
    text: "walked a wire between the Twin Towers, 400 metres up",
    url: "https://en.wikipedia.org/wiki/Philippe_Petit",
    image: "philippe-petit.webp", credit: "Chrisa Hickey, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:PhilippePetitAAFeb09.jpg"
  },
  {
    name: "Eddie the Eagle", born: "1963-12-05", date: "1988-02-14",
    text: "finished last in Olympic ski jumping and became a hero anyway",
    url: "https://en.wikipedia.org/wiki/Eddie_the_Eagle",
    image: "eddie-the-eagle.webp", credit: "Orville Barlow, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Eddie_%22The_Eagle%22_Edwards_in_Calgary_2017-03-05_(crop).jpg"
  },
  {
    name: "Natalie du Toit", born: "1984-01-29", date: "2008-08-20",
    text: "swam the 10km at the Olympics as an amputee",
    url: "https://en.wikipedia.org/wiki/Natalie_du_Toit",
    image: "natalie-du-toit.webp", credit: "Australian Paralympic Committee, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Natalie_du_Toit_-_Women%27s_S9_100m_butterfly_medallists_-_3b_-_crop_(cropped).jpg"
  },
  {
    name: "Adam Ondra", born: "1993-02-05", date: "2017-09-03",
    text: "climbed Silence, the first route graded 9c",
    url: "https://en.wikipedia.org/wiki/Adam_Ondra",
    image: "adam-ondra.webp", credit: "AO Production, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:20180227-LS-0055_by_Lukasz_Sokol.jpg"
  },
  {
    name: "Jocelyn Bell Burnell", born: "1943-07-15", date: "1967-11-28",
    text: "spotted the first pulsar as a graduate student",
    url: "https://en.wikipedia.org/wiki/Jocelyn_Bell_Burnell",
    image: "jocelyn-bell-burnell.webp", credit: "Astronomical Institute, Academy of Sciences of the Czech Republic, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Launch_of_IYA_2009,_Paris_-_Grygar,_Bell_Burnell_cropped.jpg"
  },
  {
    name: "Clyde Tombaugh", born: "1906-02-04", date: "1930-02-18",
    text: "discovered Pluto, before he had a college degree",
    url: "https://en.wikipedia.org/wiki/Clyde_Tombaugh",
    image: "clyde-tombaugh.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Clyde_W._Tombaugh.jpeg"
  },
  {
    name: "Zadie Smith", born: "1975-10-25", date: "2000-01-27",
    text: "published White Teeth, a debut novel she began at university",
    url: "https://en.wikipedia.org/wiki/White_Teeth",
    image: "zadie-smith.webp", credit: "David Shankbone, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Zadie_Smith_NBCC_2011_Shankbone_(cropped).jpg"
  },
  {
    name: "Masayoshi Son", born: "1957-08-11", date: "1981-09-03",
    text: "founded SoftBank",
    url: "https://en.wikipedia.org/wiki/SoftBank_Group",
    image: "masayoshi-son.webp", credit: "© European Union, 2026, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Masayoshi_Son_(P066533-522034,_cropped).jpg"
  },
  // 25
  {
    name: "Jessica Cox", born: "1983-02-02", date: "2008-10-10",
    text: "became the first licensed pilot without arms",
    url: "https://en.wikipedia.org/wiki/Jessica_Cox",
    image: "jessica-cox.webp", credit: "UPROXX, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jessica_Cox_on_UPROXX.jpg"
  },
  {
    name: "Srinivasa Ramanujan", born: "1887-12-22", date: "1913-01-16",
    text: "mailed his self-taught theorems to Cambridge while working as a clerk",
    url: "https://en.wikipedia.org/wiki/Srinivasa_Ramanujan",
    image: "srinivasa-ramanujan.webp", credit: "Unknown author, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Srinivasa_Ramanujan-Add._MS_a94_version2_(cropped).jpg"
  },
  {
    name: "Cecilia Payne-Gaposchkin", born: "1900-05-10", date: "1925-06-01",
    text: "showed in her thesis that stars are mostly hydrogen",
    url: "https://en.wikipedia.org/wiki/Cecilia_Payne-Gaposchkin",
    image: "cecilia-payne-gaposchkin.webp", credit: "Smithsonian Institution, restored by Adam Cuerden, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Cecilia_Helena_Payne-Gaposchkin_(1900-1979)_-_Science_Service.jpg"
  },
  {
    name: "Nellie Bly", born: "1864-05-05", date: "1890-01-25",
    text: "finished a race around the world in 72 days",
    url: "https://en.wikipedia.org/wiki/Nellie_Bly",
    image: "nellie-bly.webp", credit: "H. J. Myers, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nellie_Bly_2.jpg"
  },
  {
    name: "Jim Abbott", born: "1967-09-19", date: "1993-09-04",
    text: "pitched a no-hitter for the Yankees, born without a right hand",
    url: "https://en.wikipedia.org/wiki/Jim_Abbott",
    image: "jim-abbott.webp", credit: "John Traub / Albuquerque Isotopes, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jim_Abbott_Cannons.jpg"
  },
  {
    name: "Melanie Perkins", born: "1987-05-13", date: "2013-01-01",
    text: "launched Canva after more than 100 investors said no",
    url: "https://en.wikipedia.org/wiki/Melanie_Perkins",
    image: "melanie-perkins.webp", credit: "Melanie Perkins, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:M_Perkins.jpg"
  },
  {
    name: "Nadia Murad", born: "1993-03-10", date: "2018-10-05",
    text: "was named a Nobel Peace Prize laureate for fighting sexual violence in war",
    url: "https://en.wikipedia.org/wiki/2018_Nobel_Peace_Prize",
    image: "nadia-murad.webp", credit: "US Department of State, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nadia_Murad_in_Washington_-_2018_(42733243785)_(cropped).jpg"
  },
  {
    name: "Larry Page", born: "1973-03-26", date: "1998-09-04",
    text: "co-founded Google",
    url: "https://en.wikipedia.org/wiki/Google",
    image: "larry-page.webp", credit: "Stansfield PL, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Larry_Page_in_the_European_Parliament,_17.06.2009_(cropped_2).jpg"
  },
  {
    name: "Roger Bannister", born: "1929-03-23", date: "1954-05-06",
    text: "ran the first recorded mile in under four minutes while training to be a doctor",
    url: "https://en.wikipedia.org/wiki/Roger_Bannister",
    image: "roger-bannister.webp", credit: "© Pruneau / Wikimedia Commons, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Roger_Bannister_2.jpg"
  },
  {
    name: "Orson Welles", born: "1915-05-06", date: "1941-05-01",
    text: "premiered Citizen Kane, which he directed, co-wrote and starred in",
    url: "https://en.wikipedia.org/wiki/Citizen_Kane",
    image: "orson-welles.webp", credit: "Carl Van Vechten, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Orson_Welles_1937_cr3-4.jpg"
  },
  // 26
  {
    name: "Jane Goodall", born: "1934-04-03", date: "1960-11-04",
    text: "saw wild chimpanzees making tools, which only humans were thought to do",
    url: "https://en.wikipedia.org/wiki/Jane_Goodall",
    image: "jane-goodall.webp", credit: "US Department of State, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Deputy_Secretary_Higginbottom_Poses_for_a_Photo_With_Dr._Jane_Goodall_and_the_State_Department%27s_Global_Health_Diplomacy_Director_Jordan_in_Washington_(22365513310)_(2)_(cropped_2).jpg"
  },
  {
    name: "Amy Johnson", born: "1903-07-01", date: "1930-05-24",
    text: "became the first woman to fly solo from England to Australia",
    url: "https://en.wikipedia.org/wiki/Amy_Johnson",
    image: "amy-johnson.webp", credit: "Andy Dingley (scanner), public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Amy_Johnson_(Our_Generation,_1938).jpg"
  },
  {
    name: "Desmond Doss", born: "1919-02-07", date: "1945-05-05",
    text: "saved about 75 wounded men in battle without ever carrying a weapon",
    url: "https://en.wikipedia.org/wiki/Desmond_Doss",
    image: "desmond-doss.webp", credit: "US Army, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:DossDesmondT_USArmy.jpg"
  },
  {
    name: "Valentina Tereshkova", born: "1937-03-06", date: "1963-06-16",
    text: "became the first woman in space, after working in a textile factory",
    url: "https://en.wikipedia.org/wiki/Valentina_Tereshkova",
    image: "valentina-tereshkova.webp", credit: "Kremlin.ru, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Valentina_Tereshkova_(2024-02-29)_crop.jpg"
  },
  {
    name: "Albert Einstein", born: "1879-03-14", date: "1905-09-26",
    text: "published special relativity while working at a patent office",
    url: "https://en.wikipedia.org/wiki/Albert_Einstein",
    image: "albert-einstein.webp", credit: "Oren Jack Turner, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Albert_Einstein_Head_cleaned.jpg"
  },
  {
    name: "Brian Chesky", born: "1981-08-29", date: "2008-08-11",
    text: "launched the site that became Airbnb, after renting out air mattresses",
    url: "https://en.wikipedia.org/wiki/Airbnb",
    image: "brian-chesky.webp", credit: "Celeste Sloman, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Brian_Chesky_2025.jpg"
  },
  {
    name: "Stephen King", born: "1947-09-21", date: "1974-04-05",
    text: "published his first novel, Carrie, after his wife rescued the first pages from the trash",
    url: "https://en.wikipedia.org/wiki/Carrie_(novel)",
    image: "stephen-king.webp", credit: "Kevin Payravi / WikiPortraits, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Stephen_King_at_the_2024_Toronto_International_Film_Festival_2_(cropped).jpg"
  },
  // 27
  {
    name: "Yuri Gagarin", born: "1934-03-09", date: "1961-04-12",
    text: "became the first human in space",
    url: "https://en.wikipedia.org/wiki/Yuri_Gagarin",
    image: "yuri-gagarin.webp", credit: "Mil.ru, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Yuri_Gagarin_with_awards_(cropped)_2.jpg"
  },
  {
    name: "Ada Lovelace", born: "1815-12-10", date: "1843-09-01",
    text: "published what is often called the first computer program",
    url: "https://en.wikipedia.org/wiki/Ada_Lovelace",
    image: "ada-lovelace.webp", credit: "Antoine Claudet, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png"
  },
  {
    name: "Elizabeth Blackwell", born: "1821-02-03", date: "1849-01-23",
    text: "became the first woman to earn a medical degree in the United States",
    url: "https://en.wikipedia.org/wiki/Elizabeth_Blackwell",
    image: "elizabeth-blackwell.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Elizabeth_Blackwell.jpg"
  },
  {
    name: "Helen Sharman", born: "1963-05-30", date: "1991-05-18",
    text: "became the first British person in space after answering a radio advert",
    url: "https://en.wikipedia.org/wiki/Helen_Sharman",
    image: "helen-sharman.webp", credit: "Anne-Katrin Purkiss, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Dr._Helen_Sharman_(cropped).jpg"
  },
  {
    name: "Hedy Lamarr", born: "1914-11-09", date: "1942-08-11",
    text: "received a patent for a secret radio system while a Hollywood star",
    url: "https://en.wikipedia.org/wiki/Hedy_Lamarr",
    image: "hedy-lamarr.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hedy_Lamarr_Publicity_Photo_for_The_Heavenly_Body_1944.jpg"
  },
  {
    name: "Ben Cohen", born: "1951-03-18", date: "1978-05-05",
    text: "opened the first Ben & Jerry's in an old gas station",
    url: "https://en.wikipedia.org/wiki/Ben_%26_Jerry's",
    image: "ben-cohen.webp", credit: "Photographer.JuliaMustard, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ben_Cohen_SXSW_2026.jpg"
  },
  {
    name: "Simone Biles", born: "1997-03-14", date: "2024-08-01",
    text: "won a second Olympic all-around title, eight years after her first",
    url: "https://en.wikipedia.org/wiki/Gymnastics_at_the_2024_Summer_Olympics_%E2%80%93_Women's_artistic_individual_all-around",
    image: "simone-biles.webp", credit: "Ocoudis, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Simone_Biles_National_Team_2024.jpg"
  },
  // 28
  {
    name: "Abebe Bikila", born: "1932-08-07", date: "1960-09-10",
    text: "won the Olympic marathon barefoot",
    url: "https://en.wikipedia.org/wiki/Abebe_Bikila",
    image: "abebe-bikila.webp", credit: "Anefo, edited by MagentaGreen, CC BY-SA 3.0 nl",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Abebe_Bikila_1968_(b_retouched).jpg"
  },
  {
    name: "Steven Bradbury", born: "1973-10-14", date: "2002-02-16",
    text: "won Olympic speed skating gold from last place after everyone ahead of him fell",
    url: "https://en.wikipedia.org/wiki/Steven_Bradbury",
    image: "short-track-speed-skating.webp", credit: "KOREA.NET, CC BY-SA 2.0",
    pictured: "short-track speed skating",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Korea_ShortTrack_Ladies_3000m_Gold_Sochi_04.png"
  },
  {
    name: "Ellen MacArthur", born: "1976-07-08", date: "2005-02-07",
    text: "set a record for the fastest solo sail around the world",
    url: "https://en.wikipedia.org/wiki/Ellen_MacArthur",
    image: "ellen-macarthur.webp", credit: "Amplified2010, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ellen-MacArthur_(1).jpg"
  },
  {
    name: "Eric Barone", born: "1987-12-03", date: "2016-02-26",
    text: "released Stardew Valley after five years of making it alone",
    url: "https://en.wikipedia.org/wiki/Stardew_Valley",
    image: "eric-barone.webp", credit: "Treefort Music Fest, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hackfort_2019_-_Conversations_with_Eric_Barone_09_(cropped).jpg"
  },
  {
    name: "Lorraine Hansberry", born: "1930-05-19", date: "1959-03-11",
    text: "became the first Black woman to have a play on Broadway",
    url: "https://en.wikipedia.org/wiki/A_Raisin_in_the_Sun",
    image: "lorraine-hansberry.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%22The_Sign_in_Sidney_Brustein%27s_Window%22,_by_Lorraine_Hansberry_(cropped).tif"
  },
  {
    name: "Faker", born: "1996-05-07", date: "2024-11-02",
    text: "won his fifth League of Legends world title",
    url: "https://en.wikipedia.org/wiki/2024_League_of_Legends_World_Championship",
    image: "faker.webp", credit: "Marie Claire, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:T1_Faker_Lee_Sang-Hyeok_in_a_2026_Interview.png"
  },
  {
    name: "Chad Hurley", born: "1977-01-24", date: "2005-02-14",
    text: "co-founded YouTube",
    url: "https://en.wikipedia.org/wiki/YouTube",
    image: "chad-hurley.webp", credit: "The Bui Brothers, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Streamy_Awards_Photo_1214_(4513304983).jpg"
  },
  // 29
  {
    name: "Hayley Arceneaux", born: "1991-12-04", date: "2021-09-15",
    text: "became the first person with a prosthetic leg bone in space",
    url: "https://en.wikipedia.org/wiki/Hayley_Arceneaux",
    image: "hayley-arceneaux.webp", credit: "NASA/Norah Moran, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hayley_Arceneaux_(cropped).jpg"
  },
  {
    name: "Katie Bouman", born: "1989-05-09", date: "2019-04-10",
    text: "helped produce the first image of a black hole",
    url: "https://en.wikipedia.org/wiki/Katie_Bouman",
    image: "katie-bouman.webp", credit: "NSF, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Katie_Bouman_answers_questions_about_the_Event_Horizon_Telescope_project.jpg"
  },
  {
    name: "Nicholas Winton", born: "1909-05-19", date: "1939-03-14",
    text: "began getting 669 children out of Czechoslovakia before the war",
    url: "https://en.wikipedia.org/wiki/Nicholas_Winton",
    image: "nicholas-winton.webp", credit: "Li-sung, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nicholas_Winton_in_Prague.jpg"
  },
  {
    name: "Michael Ventris", born: "1922-07-12", date: "1952-07-01",
    text: "cracked the ancient script Linear B, though he was an architect by trade",
    url: "https://en.wikipedia.org/wiki/Michael_Ventris",
    image: "michael-ventris.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Michael_Ventris_obituary_photo.jpg"
  },
  {
    name: "Rick Hansen", born: "1957-08-26", date: "1987-05-22",
    text: "finished wheeling through 34 countries in his wheelchair",
    url: "https://en.wikipedia.org/wiki/Rick_Hansen",
    image: "rick-hansen.webp", credit: "Jay Dixit, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Rick_Hansen_at_Toronto_International_Film_Festival_2026_-_3.jpg"
  },
  {
    name: "Billie Jean King", born: "1943-11-22", date: "1973-09-20",
    text: "won the \"Battle of the Sexes\" tennis match",
    url: "https://en.wikipedia.org/wiki/Billie_Jean_King",
    image: "billie-jean-king.webp", credit: "Claire Fridkin / WikiPortraits, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Billie_Jean_King_at_the_2026_Sundance_Film_Festival_02_(crop_2).jpg"
  },
  {
    name: "Susan Kare", born: "1954-02-05", date: "1984-01-24",
    text: "had her icons and fonts debut on the first Macintosh",
    url: "https://en.wikipedia.org/wiki/Macintosh_128K",
    image: "susan-kare.webp", credit: "Unknown author, CC BY 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Susan_Kare_Mac_Demo_1984_02.jpg"
  },
  // 30
  {
    name: "Shaesta Waiz", age: 30, date: "2017-10-04",
    text: "became the youngest woman at the time to fly solo around the world in a single-engine plane",
    url: "https://www.nationalgeographic.com/culture/article/shaesta-waiz-youngest-woman-fly-solo-around-world-afghan-refugee-spd",
    image: "shaesta-waiz.webp", credit: "Djonnagaddala, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shaesta.jpg"
  },
  {
    name: "Frederick Banting", born: "1891-11-14", date: "1922-01-11",
    text: "saw insulin first injected into a diabetic patient",
    url: "https://en.wikipedia.org/wiki/Frederick_Banting",
    image: "frederick-banting.webp", credit: "Louis Schmidt, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:F._G._Banting_1923.jpg"
  },
  {
    name: "Alexei Leonov", born: "1934-05-30", date: "1965-03-18",
    text: "made the first spacewalk",
    url: "https://en.wikipedia.org/wiki/Alexei_Leonov",
    image: "alexei-leonov.webp", credit: "NASA, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Alexei_Leonov.jpg"
  },
  {
    name: "Robin Knox-Johnston", born: "1939-03-17", date: "1969-04-22",
    text: "finished the first nonstop solo sail around the world",
    url: "https://en.wikipedia.org/wiki/Robin_Knox-Johnston",
    image: "robin-knox-johnston.webp", credit: "GeorgeCaulfield, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Robin_Knox-Johnston.jpg"
  },
  {
    name: "Kendrick Lamar", born: "1987-06-17", date: "2018-04-16",
    text: "became the first rapper to win the Pulitzer Prize for Music",
    url: "https://en.wikipedia.org/wiki/Kendrick_Lamar",
    image: "kendrick-lamar.webp", credit: "Raph_PH, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:KendrickSZASPurs230725-144_(cropped)_desaturated.jpg"
  },
  {
    name: "Shohei Ohtani", born: "1994-07-05", date: "2024-09-19",
    text: "became the first MLB player with 50 home runs and 50 stolen bases in a season",
    url: "https://en.wikipedia.org/wiki/Shohei_Ohtani",
    image: "shohei-ohtani.webp", credit: "All-Pro Reels, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Dodgers_at_Nationals_(53677192000)_(cropped).jpg"
  },
  {
    name: "Jeff Bezos", born: "1964-01-12", date: "1994-07-05",
    text: "founded Amazon",
    url: "https://en.wikipedia.org/wiki/Jeff_Bezos",
    image: "jeff-bezos.webp", credit: "SECWAR, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:260202-D-PM193-2205_SECWAR_Arsenal_of_Freedom_Tour_-_Florida_(3x4_cropped_on_Bezos_and_rotated).jpg"
  },
  // 31
  {
    name: "Donald Johanson", born: "1943-06-28", date: "1974-11-24",
    text: "found Lucy, a 3.2-million-year-old human ancestor",
    url: "https://en.wikipedia.org/wiki/Donald_Johanson",
    image: "donald-johanson.webp", credit: "Courtesy of Don Johanson, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Donald_Johanson_(1).jpg"
  },
  {
    name: "Jean-François Champollion", born: "1790-12-23", date: "1822-09-27",
    text: "announced he could read Egyptian hieroglyphs",
    url: "https://en.wikipedia.org/wiki/Jean-Fran%C3%A7ois_Champollion",
    image: "jean-francois-champollion.webp", credit: "Léon Cogniet, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Champollion,_by_L%C3%A9on_Cogniet.jpg"
  },
  {
    name: "Alex Honnold", born: "1985-08-17", date: "2017-06-03",
    text: "climbed El Capitan alone and without ropes",
    url: "https://en.wikipedia.org/wiki/Alex_Honnold",
    image: "alex-honnold.webp", credit: "Christopher Michel, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Alex_Honnold_in_2023_in_Antarctica_(cropped).jpg"
  },
  {
    name: "Marie Curie", born: "1867-11-07", date: "1898-12-26",
    text: "announced the discovery of radium with her colleagues",
    url: "https://en.wikipedia.org/wiki/Marie_Curie",
    image: "marie-curie.webp", credit: "Henri Manuel, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Marie_Curie_c._1920s.jpg"
  },
  {
    name: "J. K. Rowling", born: "1965-07-31", date: "1997-06-26",
    text: "published the first Harry Potter book after a string of rejections",
    url: "https://en.wikipedia.org/wiki/J._K._Rowling",
    image: "j-k-rowling.webp", credit: "Daniel Ogren, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:J._K._Rowling_2010.jpg"
  },
  {
    name: "Whitney Wolfe Herd", born: "1989-07-01", date: "2021-02-11",
    text: "became the youngest woman to take a US company public, with Bumble",
    url: "https://en.wikipedia.org/wiki/Whitney_Wolfe_Herd",
    image: "whitney-wolfe-herd.webp", credit: "TechCrunch, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:TechCrunch_Disrupt_San_Francisco_2018_-_day_2_(30647055838).jpg"
  },
  {
    name: "LeBron James", born: "1984-12-30", date: "2016-06-19",
    text: "led Cleveland back from 3–1 down to win the NBA title",
    url: "https://en.wikipedia.org/wiki/2016_NBA_Finals",
    image: "lebron-james.webp", credit: "Erik Drost, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:LeBron_James_(51959977144)_(cropped2).jpg"
  },
  // 32
  {
    name: "Margaret Hamilton", born: "1936-08-17", date: "1969-07-20",
    text: "saw the flight software her team wrote land Apollo 11 on the Moon",
    url: "https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)",
    image: "margaret-hamilton.webp", credit: "Daphne Weld Nichols, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_1995.jpg"
  },
  {
    name: "Erik Weihenmayer", born: "1968-09-23", date: "2001-05-25",
    text: "became the first blind person to climb Mount Everest",
    url: "https://en.wikipedia.org/wiki/Erik_Weihenmayer",
    image: "erik-weihenmayer.webp", credit: "Conkoch, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Erik_in_Colorado.jpg"
  },
  {
    name: "Preet Chandi", born: "1989-02-07", date: "2022-01-03",
    text: "finished a 700-mile solo trek to the South Pole",
    url: "https://en.wikipedia.org/wiki/Preet_Chandi",
    image: "preet-chandi.webp", credit: "gov.uk, OGL 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Preet_Chandi_(cropped).jpg"
  },
  {
    name: "Sally Ride", born: "1951-05-26", date: "1983-06-18",
    text: "became the first American woman in space",
    url: "https://en.wikipedia.org/wiki/Sally_Ride",
    image: "sally-ride.webp", credit: "NASA, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sally_Ride_(1984).jpg"
  },
  {
    name: "Misty Copeland", born: "1982-09-10", date: "2015-06-30",
    text: "became American Ballet Theatre's first Black female principal dancer",
    url: "https://en.wikipedia.org/wiki/Misty_Copeland",
    image: "misty-copeland.webp", credit: "PhilipRomanoPhoto, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:MistyCopeland-byPhilipRomano.jpg"
  },
  {
    name: "Shelly-Ann Fraser-Pryce", born: "1986-12-27", date: "2019-09-29",
    text: "won the 100m world title two years after having a baby",
    url: "https://en.wikipedia.org/wiki/2019_World_Athletics_Championships_%E2%80%93_Women's_100_metres",
    image: "shelly-ann-fraser-pryce-2019.webp", credit: "Filip Bossuyt, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shelly-Ann_Fraser-Pryce_in_the_2019_100m_final.jpg"
  },
  {
    name: "Oprah Winfrey", born: "1954-01-29", date: "1986-09-08",
    text: "launched The Oprah Winfrey Show nationally",
    url: "https://en.wikipedia.org/wiki/Oprah_Winfrey",
    image: "oprah-winfrey.webp", credit: "US Embassy South Africa, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Oprah_Winfrey_2016.jpg"
  },
  // 33
  {
    name: "Edmund Hillary", born: "1919-07-20", date: "1953-05-29",
    text: "reached the top of Everest with Tenzing Norgay, the first confirmed to do so",
    url: "https://en.wikipedia.org/wiki/Edmund_Hillary",
    image: "edmund-hillary.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Edmund_Hillary,_c._1953,_autograph_removed.jpg"
  },
  {
    name: "Ross Edgley", born: "1985-10-13", date: "2018-11-04",
    text: "became the first person to swim all the way around Great Britain",
    url: "https://en.wikipedia.org/wiki/Ross_Edgley",
    image: "ross-edgley.webp", credit: "Nigel McGinley, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ross_Edgley_(31843832508)_(cropped).jpg"
  },
  {
    name: "Tim Berners-Lee", born: "1955-06-08", date: "1989-03-12",
    text: "proposed what became the World Wide Web",
    url: "https://en.wikipedia.org/wiki/Tim_Berners-Lee",
    image: "tim-berners-lee.webp", credit: "Summit, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tim_Berners-Lee_at_the_2025_Web_Summit_(Cropped).jpg"
  },
  {
    name: "Liu Yang", born: "1978-10-06", date: "2012-06-16",
    text: "became the first Chinese woman in space",
    url: "https://en.wikipedia.org/wiki/Liu_Yang_(taikonaut)",
    image: "liu-yang.webp", credit: "Manfred Werner (Tsui), CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Liu_Yang_-_UNOOSA_50_Years_of_Women_in_Space_NHM_Vienna_2013_b.jpg"
  },
  {
    name: "Bob Geldof", born: "1951-10-05", date: "1985-07-13",
    text: "co-organised the Live Aid famine relief concerts",
    url: "https://en.wikipedia.org/wiki/Bob_Geldof",
    image: "bob-geldof.webp", credit: "IMF / Stephen Jaffe, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Geldof,_Bob_(IMF_2009).jpg"
  },
  {
    name: "Stephen Curry", born: "1988-03-14", date: "2021-12-14",
    text: "broke the NBA career three-point record",
    url: "https://en.wikipedia.org/wiki/Stephen_Curry",
    image: "stephen-curry.webp", credit: "Clément Bardot, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Stephen_Curry,_Olympic_Games_2024_(cropped).jpg"
  },
  {
    name: "Jan Koum", born: "1976-02-24", date: "2009-02-24",
    text: "incorporated WhatsApp",
    url: "https://en.wikipedia.org/wiki/WhatsApp",
    image: "jan-koum.webp", credit: "Tech.eu Photostream, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jan_Koum_-_Whatsapp_-_4_Years_from_Now_(12791516533).jpg"
  },
  // 34
  {
    name: "Amelia Earhart", born: "1897-07-24", date: "1932-05-20",
    text: "became the first woman to fly solo across the Atlantic",
    url: "https://en.wikipedia.org/wiki/Amelia_Earhart",
    image: "amelia-earhart.webp", credit: "Underwood & Underwood, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Amelia_Earhart_standing_under_nose_of_her_Lockheed_Model_10-E_Electra,_small_(cropped).jpg"
  },
  {
    name: "Felicity Aston", born: "1977-10-07", date: "2012-01-23",
    text: "became the first woman to ski across Antarctica alone",
    url: "https://en.wikipedia.org/wiki/Felicity_Aston",
    image: "felicity-aston.webp", credit: "Felicity Aston, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Felicity_Aston_portrait.JPG"
  },
  {
    name: "Kizzmekia Corbett", born: "1986-01-26", date: "2020-03-16",
    text: "helped lead the team behind an early COVID-19 vaccine as human trials began",
    url: "https://en.wikipedia.org/wiki/Kizzmekia_Corbett",
    image: "kizzmekia-corbett.webp", credit: "Kizzmekia Corbett, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kizzmekia_Corbett_portrait.jpg"
  },
  {
    name: "Jack Kilby", born: "1923-11-08", date: "1958-09-12",
    text: "showed the first working integrated circuit",
    url: "https://en.wikipedia.org/wiki/Jack_Kilby",
    image: "jack-kilby.webp", credit: "James R. Biard, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jack_Kilby_(cropped).png"
  },
  {
    name: "Brendan Eich", born: "1961-07-04", date: "1995-12-04",
    text: "saw JavaScript, the language he created, announced",
    url: "https://en.wikipedia.org/wiki/JavaScript",
    image: "brendan-eich.webp", credit: "Darcy Padilla, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Brendan_Eich_Mozilla_Foundation_official_photo.jpg"
  },
  {
    name: "Eliud Kipchoge", born: "1984-11-05", date: "2019-10-12",
    text: "ran the marathon distance in under two hours",
    url: "https://en.wikipedia.org/wiki/Eliud_Kipchoge",
    image: "eliud-kipchoge.webp", credit: "Denis Barthel, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Eliud_Kipchoge_in_Berlin_-_2015_(cropped).jpg"
  },
  {
    name: "Martin Luther King Jr.", born: "1929-01-15", date: "1963-08-28",
    text: "gave the \"I Have a Dream\" speech",
    url: "https://en.wikipedia.org/wiki/Martin_Luther_King_Jr.",
    image: "martin-luther-king-jr-1963.webp", credit: "Rowland Scherman, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Martin_Luther_King_-_March_on_Washington.jpg"
  },
  // 35
  {
    name: "Junko Tabei", born: "1939-09-22", date: "1975-05-16",
    text: "became the first woman to reach the top of Everest, 12 days after an avalanche buried her",
    url: "https://en.wikipedia.org/wiki/Junko_Tabei",
    image: "junko-tabei.webp", credit: "Jaan Künnap, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Junko_Tabei_85_(3to4).jpg"
  },
  {
    name: "Dian Fossey", born: "1932-01-16", date: "1967-09-24",
    text: "set up a camp in the Rwandan mountains to study wild gorillas",
    url: "https://en.wikipedia.org/wiki/Dian_Fossey",
    image: "dian-fossey.webp", credit: "Tribune Publishing, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Dian_Fossey_October_1968.jpg"
  },
  {
    name: "Reinhold Messner", born: "1944-09-17", date: "1980-08-20",
    text: "climbed Everest alone and without extra oxygen",
    url: "https://en.wikipedia.org/wiki/Reinhold_Messner",
    image: "reinhold-messner.webp", credit: "Superbass, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2024-02-26-Reinhold_Messner-Hart_aber_fair-2539.jpg"
  },
  {
    name: "Mae Jemison", born: "1956-10-17", date: "1992-09-12",
    text: "became the first African American woman in space",
    url: "https://en.wikipedia.org/wiki/STS-47",
    image: "mae-jemison.webp", credit: "NASA, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mae_Carol_Jemison.jpg"
  },
  {
    name: "Rakesh Sharma", born: "1949-01-13", date: "1984-04-03",
    text: "became the first Indian in space",
    url: "https://en.wikipedia.org/wiki/Rakesh_Sharma",
    image: "rakesh-sharma.webp", credit: "Subhav Sharma, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Rakesh_Sharma.jpg"
  },
  {
    name: "Lin-Manuel Miranda", born: "1980-01-16", date: "2015-08-06",
    text: "opened Hamilton on Broadway",
    url: "https://en.wikipedia.org/wiki/Lin-Manuel_Miranda",
    image: "lin-manuel-miranda.webp", credit: "PhilipRomano, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:LinManuelMiranda-byPhilipRomano.jpg"
  },
  {
    name: "Lionel Messi", born: "1987-06-24", date: "2022-12-18",
    text: "won the World Cup with Argentina",
    url: "https://en.wikipedia.org/wiki/2022_FIFA_World_Cup_final",
    image: "lionel-messi.webp", credit: "Bryan Berlin / WikiPortraits, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
  },
  // 36
  {
    name: "Vasily Arkhipov", born: "1926-01-30", date: "1962-10-27",
    text: "refused to approve a nuclear torpedo launch during the Cuban Missile Crisis",
    url: "https://en.wikipedia.org/wiki/Vasily_Arkhipov",
    image: "vasily-arkhipov.webp", credit: "Olga Arkhipova, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Vasili_Arkhipov_(cropped).jpg"
  },
  {
    name: "Tommy Caldwell", born: "1978-08-11", date: "2015-01-14",
    text: "free-climbed Yosemite's Dawn Wall with nine fingers",
    url: "https://en.wikipedia.org/wiki/Tommy_Caldwell",
    image: "tommy-caldwell.webp", credit: "Rachel Sapp, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tommy_Caldwell_(2015).jpg"
  },
  {
    name: "Tori Murden McClure", born: "1963-03-06", date: "1999-12-03",
    text: "became the first woman to row alone across the Atlantic",
    url: "https://en.wikipedia.org/wiki/Tori_Murden",
    image: "atlantic-ocean.webp", credit: "CIA, public domain",
    pictured: "the Atlantic Ocean",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Atlantic_Ocean_-_en.png"
  },
  {
    name: "Grigori Perelman", born: "1966-06-13", date: "2002-11-11",
    text: "posted the first part of his proof of the Poincaré conjecture",
    url: "https://en.wikipedia.org/wiki/Poincar%C3%A9_conjecture",
    image: "grigori-perelman.webp", credit: "George M. Bergman, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Grigori_Perelman,_1993_(re-scanned)_(cropped).jpg"
  },
  {
    name: "Beyoncé", born: "1981-09-04", date: "2018-04-14",
    text: "became the first Black woman to headline Coachella",
    url: "https://en.wikipedia.org/wiki/Beyonc%C3%A9",
    image: "beyonce.webp", credit: "Raph_PH, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Beyonc%C3%A9_-_Tottenham_Hotspur_Stadium_-_1st_June_2023_(10_of_118)_(52946364598)_(best_crop).jpg"
  },
  {
    name: "Walt Disney", born: "1901-12-05", date: "1937-12-21",
    text: "premiered Snow White, which doubters had called \"Disney's Folly\"",
    url: "https://en.wikipedia.org/wiki/Snow_White_and_the_Seven_Dwarfs_(film)",
    image: "walt-disney.webp", credit: "Boy Scouts of America, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Walt_Disney_1946_(cropped2).JPG"
  },
  {
    name: "Roger Federer", born: "1981-08-08", date: "2018-01-28",
    text: "won his 20th Grand Slam singles title",
    url: "https://en.wikipedia.org/wiki/2018_Australian_Open_%E2%80%93_Men's_singles",
    image: "roger-federer.webp", credit: "Tatiana, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Roger_Federer_2015_(cropped).jpg"
  },
  // 37
  {
    name: "Sarah Thomas", age: 37, date: "2019-09-17",
    text: "swam the English Channel four times without stopping",
    url: "https://www.npr.org/2019/09/17/761511898/american-becomes-1st-person-to-swim-english-channel-four-times-without-stopping",
    image: "white-cliffs-of-dover.webp", credit: "Immanuel Giel, CC BY-SA 3.0",
    pictured: "the Channel coast at Dover",
    creditUrl: "https://commons.wikimedia.org/wiki/File:White_Cliffs_of_Dover_02.JPG"
  },
  {
    name: "Lewis Pugh", born: "1969-12-05", date: "2007-07-15",
    text: "swam a kilometre at the North Pole in just swimming trunks",
    url: "https://en.wikipedia.org/wiki/Lewis_Pugh",
    image: "lewis-pugh.webp", credit: "Tessa Graham, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Headshot_Lewis_Pugh.jpg"
  },
  {
    name: "Maryam Mirzakhani", born: "1977-05-12", date: "2014-08-13",
    text: "became the first woman to win the Fields Medal",
    url: "https://en.wikipedia.org/wiki/Maryam_Mirzakhani",
    image: "fields-medal.webp", credit: "Stefan Zachow / IMU, public domain",
    pictured: "the Fields Medal",
    creditUrl: "https://commons.wikimedia.org/wiki/File:FieldsMedalFront.jpg"
  },
  {
    name: "Wangari Maathai", born: "1940-04-01", date: "1977-06-05",
    text: "planted the first trees of the Green Belt Movement",
    url: "https://en.wikipedia.org/wiki/Wangar%C4%A9_Maathai",
    image: "wangari-maathai.webp", credit: "Kingkongphoto, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Wangari_Maathai_in_2001.jpg"
  },
  {
    name: "Jacques Piccard", born: "1922-07-28", date: "1960-01-23",
    text: "reached the deepest point of the ocean",
    url: "https://en.wikipedia.org/wiki/Jacques_Piccard",
    image: "jacques-piccard.webp", credit: "Koen Suyk / Anefo, CC0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jacques_Piccard_(1979).jpg"
  },
  {
    name: "Sidney Poitier", born: "1927-02-20", date: "1964-04-13",
    text: "became the first Black winner of the Best Actor Oscar",
    url: "https://en.wikipedia.org/wiki/36th_Academy_Awards",
    image: "sidney-poitier.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sidney_Poitier_1968.jpg"
  },
  {
    name: "Sam Altman", born: "1985-04-22", date: "2022-11-30",
    text: "released ChatGPT with OpenAI",
    url: "https://en.wikipedia.org/wiki/ChatGPT",
    image: "sam-altman.webp", credit: "Prime Minister's Office of Japan, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Meeting_with_Masayoshi_Son_and_Sam_Altman_(February_3,_2025)_(3x4_cropped_on_Altman).jpg"
  },
  // 38
  {
    name: "Jerrie Mock", born: "1925-11-22", date: "1964-04-17",
    text: "became the first woman to fly solo around the world",
    url: "https://en.wikipedia.org/wiki/Jerrie_Mock",
    image: "jerrie-mock.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jerrie_Mock_1964c.jpg"
  },
  {
    name: "Courtney Dauwalter", born: "1985-02-13", date: "2023-09-01",
    text: "won three of the world's toughest 100-mile races in one summer",
    url: "https://en.wikipedia.org/wiki/Courtney_Dauwalter",
    image: "courtney-dauwalter.webp", credit: "Heike Maria Seitz, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Courtney_Dauwalter_(2019).jpg"
  },
  {
    name: "Yang Liwei", born: "1965-06-21", date: "2003-10-15",
    text: "became the first person China sent into space",
    url: "https://en.wikipedia.org/wiki/Yang_Liwei",
    image: "yang-liwei.webp", credit: "Dyor, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Yang_Liwei.jpg"
  },
  {
    name: "Robert Koch", born: "1843-12-11", date: "1882-03-24",
    text: "announced he had found the bacterium that causes tuberculosis",
    url: "https://en.wikipedia.org/wiki/Robert_Koch",
    image: "robert-koch.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:RobertKoch_cropped.jpg"
  },
  {
    name: "Neil Armstrong", born: "1930-08-05", date: "1969-07-20",
    text: "became the first person to walk on the Moon",
    url: "https://en.wikipedia.org/wiki/Neil_Armstrong",
    image: "neil-armstrong.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Neil_Armstrong_pose.jpg"
  },
  {
    name: "Freddie Mercury", born: "1946-09-05", date: "1985-07-13",
    text: "performed at Live Aid with Queen",
    url: "https://en.wikipedia.org/wiki/Live_Aid",
    image: "freddie-mercury.webp", credit: "Carl Lender, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Freddie_Mercury_performing_in_New_Haven,_CT,_November_1977.jpg"
  },
  {
    name: "LeBron James", born: "1984-12-30", date: "2023-02-07",
    text: "became the NBA's all-time leading scorer",
    url: "https://en.wikipedia.org/wiki/LeBron_James",
    image: "lebron-james.webp", credit: "Erik Drost, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:LeBron_James_(51959977144)_(cropped2).jpg"
  },
  // 39
  {
    name: "June Huh", born: "1983-06-09", date: "2022-07-05",
    text: "won the Fields Medal, years after leaving school to become a poet",
    url: "https://en.wikipedia.org/wiki/June_Huh",
    image: "june-huh.webp", credit: "MacArthur Foundation, CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:June_Huh_MacArthur_Fellows_Program_2022.jpg"
  },
  {
    name: "Bertha Benz", born: "1849-05-03", date: "1888-08-05",
    text: "took the first long-distance car trip, fixing the car along the way",
    url: "https://en.wikipedia.org/wiki/Bertha_Benz",
    image: "bertha-benz.webp", credit: "Bühler, Mannheim, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Berthabenzportrait.jpg"
  },
  {
    name: "Emily Warren Roebling", born: "1843-09-23", date: "1883-05-24",
    text: "was first to cross the Brooklyn Bridge, after years overseeing the work for her ill husband",
    url: "https://en.wikipedia.org/wiki/Emily_Warren_Roebling",
    image: "emily-warren-roebling.webp", credit: "Unknown author, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Emily-warren-roebling.jpg"
  },
  {
    name: "Leymah Gbowee", born: "1972-02-01", date: "2011-10-07",
    text: "was named a Nobel Peace Prize laureate",
    url: "https://en.wikipedia.org/wiki/2011_Nobel_Peace_Prize",
    image: "leymah-gbowee.webp", credit: "Fronteiras do Pensamento, CC BY-SA 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Leymah_Gbowee_no_Fronteiras_do_Pensamento_Porto_Alegre_2013_(9730602149)_(cropped).jpg"
  },
  {
    name: "Buzz Aldrin", born: "1930-01-20", date: "1969-07-20",
    text: "walked on the Moon during Apollo 11",
    url: "https://en.wikipedia.org/wiki/Buzz_Aldrin",
    image: "buzz-aldrin-1969.webp", credit: "Neil Armstrong, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11_original.jpg"
  },
  {
    name: "Demis Hassabis", born: "1976-07-27", date: "2016-03-15",
    text: "saw DeepMind's AlphaGo complete its win over Go champion Lee Sedol",
    url: "https://en.wikipedia.org/wiki/AlphaGo_versus_Lee_Sedol",
    image: "demis-hassabis.webp", credit: "John Sears, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Demis_Hassabis,_2024_Nobel_Prize_Laureate_in_Chemistry_7_(cropped).jpg"
  },
  {
    name: "Tom Brady", born: "1977-08-03", date: "2017-02-05",
    text: "led the largest comeback in Super Bowl history",
    url: "https://en.wikipedia.org/wiki/Super_Bowl_LI",
    image: "tom-brady.webp", credit: "Barcex, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Tom_Brady_-_240422_191334_(cropped)_(cropped).jpg"
  },
  // 40
  {
    name: "Jasmin Paris", age: 40, date: "2024-03-22",
    text: "became the first woman to finish the Barkley Marathons, with 99 seconds to spare",
    url: "https://en.wikipedia.org/wiki/Jasmin_Paris",
    image: "jasmin-paris.webp", credit: "Paul Dobson, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2018_Borrowdale_Fell_Race_Jasmin_Paris_1.jpg"
  },
  {
    name: "Gerlinde Kaltenbrunner", born: "1970-12-13", date: "2011-08-23",
    text: "became the first woman to climb all 14 of the highest peaks without extra oxygen",
    url: "https://en.wikipedia.org/wiki/Gerlinde_Kaltenbrunner",
    image: "gerlinde-kaltenbrunner.webp", credit: "Franz Johann Morgenbesser, CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gerlinde_Kaltenbrunner_2015-07-02_001.jpg"
  },
  {
    name: "Andrew Wiles", born: "1953-04-11", date: "1993-06-23",
    text: "announced a proof of Fermat's Last Theorem",
    url: "https://en.wikipedia.org/wiki/Wiles's_proof_of_Fermat's_Last_Theorem",
    image: "andrew-wiles.webp", credit: "copyright C. J. Mozzochi, Princeton N.J, used with attribution",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Andrew_wiles1-3.jpg"
  },
  {
    name: "Christina Koch", born: "1979-01-29", date: "2019-10-18",
    text: "took part in the first all-female spacewalk",
    url: "https://en.wikipedia.org/wiki/Christina_Koch",
    image: "christina-koch.webp", credit: "Josh Valcarcel, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jsc2023e0016435_alt.jpg"
  },
  {
    name: "Guion Bluford", born: "1942-11-22", date: "1983-08-30",
    text: "became the first African American in space",
    url: "https://en.wikipedia.org/wiki/Guion_Bluford",
    image: "guion-bluford.webp", credit: "NASA, public domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Guion_Bluford.jpg"
  },
  {
    name: "James Gosling", born: "1955-05-19", date: "1995-05-23",
    text: "saw Java, the programming language he created, publicly launched",
    url: "https://en.wikipedia.org/wiki/Java_(programming_language)",
    image: "james-gosling.webp", credit: "Peter Campbell, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:James_Gosling_2008.jpg"
  },
  {
    name: "Zlatan Ibrahimović", born: "1981-10-03", date: "2022-05-22",
    text: "won the Italian league title with AC Milan",
    url: "https://en.wikipedia.org/wiki/2021%E2%80%9322_AC_Milan_season",
    image: "zlatan-ibrahimovic.webp", credit: "Colleen Sturtevant, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Zlatan_Ibrahimovi%C4%87_nyc.jpg"
  }
];
