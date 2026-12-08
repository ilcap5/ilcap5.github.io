// Generi di grande peso nella musica mondiale. Formato "Artista|Titolo".
(function () {
  const ADD = {
    "Soul e R&B": [
    "Alicia Keys|Empire State of Mind (Part II) Broken Down","Alicia Keys|Un-thinkable (I'm Ready)","Alicia Keys|You Don't Know My Name","Alicia Keys|Try Sleeping with a Broken Heart",
    "Barry White|Just the Way You Are","Barry White|It's Ecstasy When You Lay Down Next to Me","Barry White|I'm Gonna Love You Just a Little More Baby","Aretha Franklin|Respect",
    "Aretha Franklin|(You Make Me Feel Like) A Natural Woman","Aretha Franklin|Think","Ray Charles|Hit the Road Jack","Ray Charles|What'd I Say",
    "Ray Charles|Georgia on My Mind","Otis Redding|(Sittin' On) The Dock of the Bay","Sam Cooke|A Change Is Gonna Come","Ben E. King|Stand by Me",
    "Marvin Gaye|Let's Get It On","Marvin Gaye & Tammi Terrell|Ain't No Mountain High Enough","Marvin Gaye|Sexual Healing","Stevie Wonder|Signed, Sealed, Delivered I'm Yours",
    "Stevie Wonder|Isn't She Lovely","The Temptations|My Girl","The Supremes|You Can't Hurry Love","The Supremes|Baby Love",
    "Bill Withers|Ain't No Sunshine","Bill Withers|Lovely Day","Al Green|Let's Stay Together","Etta James|At Last",
    "Nina Simone|Feeling Good","Percy Sledge|When a Man Loves a Woman","Wilson Pickett|In the Midnight Hour","Sam & Dave|Soul Man",
    "The Isley Brothers|Shout","Commodores|Easy","Luther Vandross|Never Too Much","Whitney Houston|Greatest Love of All",
    "Alicia Keys|Fallin'","Alicia Keys|No One","Usher|U Got It Bad","Beyoncé|Love on Top",
    "Mary J. Blige|Family Affair","Lauryn Hill|Ex-Factor","Erykah Badu|On & On","D'Angelo|Untitled (How Does It Feel)",
    "Boyz II Men|End of the Road","Brian McKnight|Back at One","Toni Braxton|Un-Break My Heart","John Legend|All of Me",
    "John Legend|Ordinary People","Amy Winehouse|Valerie","Adele|Rolling in the Deep","Frank Ocean|Thinkin Bout You",
    "The Weeknd|Earned It","Bruno Mars|Leave the Door Open","SZA|Kill Bill","H.E.R.|Best Part",
    "Childish Gambino|Redbone","Leon Bridges|Coming Home","Jorja Smith|Blue Lights","Sade|Smooth Operator",
    "Sade|No Ordinary Love","Simply Red|Holding Back the Years","Joss Stone|Right to Be Wrong","Seal|Kiss from a Rose"
  ],
    "Reggae": [
    "Bob Marley & The Wailers|One Love","Bob Marley & The Wailers|Could You Be Loved","Bob Marley & The Wailers|Buffalo Soldier","Bob Marley & The Wailers|Is This Love",
    "Bob Marley & The Wailers|No Woman, No Cry","Bob Marley & The Wailers|Three Little Birds","Bob Marley & The Wailers|Jamming","Bob Marley & The Wailers|Get Up, Stand Up",
    "Bob Marley & The Wailers|Redemption Song","Bob Marley & The Wailers|Stir It Up","Bob Marley & The Wailers|I Shot the Sheriff","Peter Tosh|Legalize It",
    "Jimmy Cliff|I Can See Clearly Now","Jimmy Cliff|The Harder They Come","Jimmy Cliff|Reggae Night","Toots & The Maytals|54-46 Was My Number",
    "Toots & The Maytals|Pressure Drop","Desmond Dekker|Israelites","UB40|Red Red Wine","UB40|Kingston Town",
    "UB40|(I Can't Help) Falling in Love with You","Inner Circle|Bad Boys","Inner Circle|Sweat (A La La La La Long)","Shaggy|Angel",
    "Shaggy|Oh Carolina","Sean Paul|Like Glue","Damian Marley|Welcome to Jamrock","Ziggy Marley|Tomorrow People",
    "Eddy Grant|Electric Avenue","Eddy Grant|Gimme Hope Jo'anna","Musical Youth|Pass the Dutchie","Big Mountain|Baby, I Love Your Way",
    "Johnny Nash|I Can See Clearly Now","Burning Spear|Marcus Garvey","Gregory Isaacs|Night Nurse","Steel Pulse|Your House",
    "Chaka Demus & Pliers|Tease Me","Chaka Demus & Pliers|Murder She Wrote","Ini Kamoze|Here Comes the Hotstepper","Bob Marley & The Wailers|Sun Is Shining",
    "Alborosie|Kingston Town","Sud Sound System|Le radici ca tieni","Chronixx|Here Comes Trouble","Koffee|Toast",
    "Matisyahu|One Day","Magic!|Rude","Protoje|Who Knows","Bob Marley & The Wailers|Exodus"
  ],
    "Rock and roll e anni 60": [
    "Elvis Presley|Jailhouse Rock","Elvis Presley|Hound Dog","Elvis Presley|Can't Help Falling in Love","Elvis Presley|Suspicious Minds",
    "Elvis Presley|Blue Suede Shoes","Chuck Berry|Johnny B. Goode","Chuck Berry|Roll Over Beethoven","Little Richard|Tutti Frutti",
    "Little Richard|Long Tall Sally","Jerry Lee Lewis|Great Balls of Fire","Bill Haley & His Comets|Rock Around the Clock","Buddy Holly|Peggy Sue",
    "Ritchie Valens|La bamba","Eddie Cochran|Summertime Blues","Fats Domino|Blueberry Hill","The Everly Brothers|Bye Bye Love",
    "Roy Orbison|Oh, Pretty Woman","Ray Charles|Hit the Road Jack","The Beatles|Twist and Shout","The Beatles|She Loves You",
    "The Beatles|Help!","The Beatles|Yesterday","The Beatles|All You Need Is Love","The Beatles|Here Comes the Sun",
    "The Beatles|Yellow Submarine","The Rolling Stones|Jumpin' Jack Flash","The Beach Boys|Surfin' U.S.A.","The Beach Boys|Good Vibrations",
    "The Beach Boys|Wouldn't It Be Nice","The Kinks|You Really Got Me","The Animals|The House of the Rising Sun","The Who|My Generation",
    "The Monkees|I'm a Believer","The Mamas & The Papas|California Dreamin'","Simon & Garfunkel|The Sound of Silence","Simon & Garfunkel|Mrs. Robinson",
    "Bob Dylan|Like a Rolling Stone","Bob Dylan|Blowin' in the Wind","The Byrds|Mr. Tambourine Man","The Turtles|Happy Together",
    "The Righteous Brothers|You've Lost That Lovin' Feelin'","The Ronettes|Be My Baby","The Shirelles|Will You Love Me Tomorrow","The Drifters|Under the Boardwalk",
    "Ben E. King|Stand by Me","The Box Tops|The Letter","Procol Harum|A Whiter Shade of Pale","The Doors|Break On Through (To the Other Side)",
    "Jefferson Airplane|Somebody to Love","The Zombies|She's Not There","Creedence Clearwater Revival|Proud Mary","Tommy James and the Shondells|Mony Mony",
    "Nancy Sinatra|These Boots Are Made for Walkin'","Dusty Springfield|Son of a Preacher Man","The Troggs|Wild Thing","Spencer Davis Group|Gimme Some Lovin'",
    "Sam the Sham & The Pharaohs|Wooly Bully","Chubby Checker|The Twist","Neil Diamond|Sweet Caroline","Van Morrison|Brown Eyed Girl"
  ],
    "Jazz, swing e crooner": [
    "Frank Sinatra|My Way","Frank Sinatra|Fly Me to the Moon","Frank Sinatra|New York, New York","Frank Sinatra|Strangers in the Night",
    "Frank Sinatra|That's Life","Frank Sinatra|I've Got You Under My Skin","Dean Martin|That's Amore","Dean Martin|Volare",
    "Dean Martin|Sway","Dean Martin|Everybody Loves Somebody","Louis Armstrong|What a Wonderful World","Louis Armstrong|Hello, Dolly!",
    "Louis Armstrong|La vie en rose","Ella Fitzgerald|Summertime","Ella Fitzgerald|Dream a Little Dream of Me","Billie Holiday|Strange Fruit",
    "Nat King Cole|Unforgettable","Nat King Cole|L-O-V-E","Bobby Darin|Beyond the Sea","Bobby Darin|Mack the Knife",
    "Tony Bennett|I Left My Heart in San Francisco","Peggy Lee|Fever","Nina Simone|My Baby Just Cares for Me","Nina Simone|I Put a Spell on You",
    "Dave Brubeck|Take Five","Miles Davis|So What","Duke Ellington|Take the 'A' Train","Glenn Miller|In the Mood",
    "Benny Goodman|Sing, Sing, Sing","Louis Prima|Just a Gigolo / I Ain't Got Nobody","Louis Prima|Buona sera","Michael Bublé|Feeling Good",
    "Michael Bublé|Sway","Michael Bublé|Home","Michael Bublé|Everything","Norah Jones|Don't Know Why",
    "Diana Krall|The Look of Love","Caro Emerald|A Night Like This","Paolo Conte|Via con me","Renato Carosone|Tu vuò fà l'americano",
    "Renato Carosone|Torero","Renato Carosone|Caravan Petrol","Fred Buscaglione|Che bambola","Fred Buscaglione|Guarda che luna",
    "Natalino Otto|Mamma voglio anch'io la fidanzata","Quartetto Cetra|Nella vecchia fattoria","Sergio Cammariere|Tutto quello che un uomo","Mario Biondi|This Is What You Are",
    "Chet Baker|My Funny Valentine","Stan Getz & João Gilberto|The Girl from Ipanema","Harry Connick Jr.|It Had to Be You","Etta James|At Last",
    "Gregory Porter|Liquid Spirit","Cab Calloway|Minnie the Moocher"
  ],
    "Metal e hard rock": [
    "Metallica|Master of Puppets","Metallica|One","Metallica|The Unforgiven","Metallica|Fade to Black",
    "Iron Maiden|The Trooper","Iron Maiden|Run to the Hills","Iron Maiden|Fear of the Dark","Black Sabbath|Paranoid",
    "Black Sabbath|Iron Man","Ozzy Osbourne|Crazy Train","Judas Priest|Breaking the Law","Judas Priest|Painkiller",
    "AC/DC|T.N.T.","AC/DC|Hells Bells","Motörhead|Ace of Spades","Deep Purple|Highway Star",
    "Led Zeppelin|Immigrant Song","Guns N' Roses|Paradise City","Guns N' Roses|Knockin' on Heaven's Door","Def Leppard|Pour Some Sugar on Me",
    "Bon Jovi|Bad Medicine","Van Halen|Panama","Mötley Crüe|Kickstart My Heart","Twisted Sister|We're Not Gonna Take It",
    "Europe|Rock the Night","Whitesnake|Here I Go Again","Scorpions|Rock You Like a Hurricane","Scorpions|Still Loving You",
    "Kiss|Rock and Roll All Nite","Alice Cooper|Poison","Rainbow|Since You Been Gone","Dio|Holy Diver",
    "Megadeth|Symphony of Destruction","Slayer|Raining Blood","Pantera|Walk","Sepultura|Roots Bloody Roots",
    "System of a Down|Toxicity","System of a Down|Aerials","Linkin Park|Faint","Rammstein|Du hast",
    "Rammstein|Sonne","Rammstein|Engel","Korn|Freak on a Leash","Limp Bizkit|Rollin' (Air Raid Vehicle)",
    "Slipknot|Duality","Disturbed|Down with the Sickness","Evanescence|Going Under","Nightwish|Nemo",
    "Avenged Sevenfold|Nightmare","Bring Me the Horizon|Throne","Ghost|Mary on a Cross","Rage Against the Machine|Bulls on Parade",
    "Audioslave|Like a Stone","Soundgarden|Black Hole Sun","Alice in Chains|Man in the Box","Lacuna Coil|Our Truth",
    "Måneskin|Gossip"
  ],
    "K-pop": [
    "PSY|Gangnam Style","PSY|Gentleman","BTS|Dynamite","BTS|Butter",
    "BTS|Boy with Luv","BTS|DNA","BTS|Fake Love","BTS|Permission to Dance",
    "BLACKPINK|DDU-DU DDU-DU","BLACKPINK|How You Like That","BLACKPINK|Kill This Love","BLACKPINK|Pink Venom",
    "BLACKPINK|Shut Down","Jungkook|Seven","Jungkook|Standing Next to You","Jimin|Like Crazy",
    "Rosé|On the Ground","Lisa|Money","Jennie|Solo","Jennie|Mantra",
    "TWICE|TT","TWICE|Fancy","TWICE|What Is Love?","Stray Kids|God's Menu",
    "Stray Kids|S-Class","NewJeans|Super Shy","NewJeans|Hype Boy","NewJeans|Ditto",
    "IVE|Love Dive","IVE|I Am","aespa|Supernova","aespa|Next Level",
    "LE SSERAFIM|Antifragile","(G)I-DLE|Queencard","ITZY|Wannabe","SEVENTEEN|Super",
    "EXO|Love Shot","BIGBANG|Bang Bang Bang","BIGBANG|Fantastic Baby","Girls' Generation|Gee",
    "Wonder Girls|Nobody","Red Velvet|Psycho","Red Velvet|Russian Roulette","MAMAMOO|Hip",
    "IU|Good Day","SUNMI|Gashina","ENHYPEN|Bite Me","ATEEZ|Bouncy (K-Hot Chilli Peppers)",
    "KATSEYE|Gnarly","HUNTR/X|Golden"
  ]
  };
  const key = window.songKey;
  for (const [g, list] of Object.entries(ADD)) {
    const seen = new Set(), out = [];
    for (const s of list) { const k = key(s); if (!seen.has(k)) { seen.add(k); out.push(s) } }
    window.SONGS[g] = out;
  }
})();
