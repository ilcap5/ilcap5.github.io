// Catalogo ampliato: si aggiunge a songs.js. Formato "Artista|Titolo"; più cantanti separati da "&".
// I doppioni vengono scartati in automatico.
(function () {
  const ADD = {
    "Italiana anni 60 e 70": [
      "Mina|Grande grande grande","Mina|Parole parole","Mina|Tintarella di luna","Mina|Il cielo in una stanza","Mina|Se c'è una cosa che mi fa impazzire",
      "Adriano Celentano|Il ragazzo della via Gluck","Adriano Celentano|24.000 baci","Adriano Celentano|Prisencolinensinainciusol","Adriano Celentano|Una carezza in un pugno",
      "Domenico Modugno|Vecchio frack","Domenico Modugno|Piove (Ciao ciao bambina)","Gianni Morandi|Fatti mandare dalla mamma","Gianni Morandi|Scende la pioggia",
      "Rita Pavone|Viva la pappa col pomodoro","Rita Pavone|Cuore","Lucio Battisti|La canzone del sole","Lucio Battisti|Pensieri e parole","Lucio Battisti|Un'avventura",
      "Lucio Battisti|Ancora tu","Lucio Battisti|Fiori rosa fiori di pesco","Lucio Battisti|Il tempo di morire","Lucio Battisti|Sì, viaggiare",
      "Patty Pravo|Pazza idea","Patty Pravo|Pensiero stupendo","Raffaella Carrà|Fiesta","Raffaella Carrà|Rumore","Raffaella Carrà|Tuca tuca","Raffaella Carrà|Com'è bello far l'amore",
      "Fabrizio De André|La canzone di Marinella","Fabrizio De André|Il pescatore","Francesco De Gregori|Generale","Francesco De Gregori|La donna cannone",
      "Lucio Dalla|L'anno che verrà","Lucio Dalla|Piazza Grande","Claudio Baglioni|E tu","Claudio Baglioni|Strada facendo","Mia Martini|Almeno tu nell'universo",
      "I Pooh|Piccola Katy","I Pooh|Uomini soli","I Pooh|Tanta voglia di lei","I Pooh|Chi fermerà la musica","Equipe 84|29 settembre","I Camaleonti|L'ora dell'amore",
      "Caterina Caselli|Nessuno mi può giudicare","Little Tony|Cuore matto","Bobby Solo|Una lacrima sul viso","Nada|Ma che freddo fa","Fred Bongusto|Una rotonda sul mare",
      "Peppino di Capri|Champagne","Gino Paoli|Sapore di sale","Ornella Vanoni|Senza fine","Iva Zanicchi|Zingara","Massimo Ranieri|Rose rosse",
      "Rino Gaetano|Aida","Rino Gaetano|Mio fratello è figlio unico","Rino Gaetano|Nuntereggae più","Renato Zero|Triangolo","Renato Zero|Il carrozzone",
      "Umberto Tozzi|Tu","Alan Sorrenti|Tu sei l'unica donna per me","Loredana Bertè|E la luna bussò","Antonello Venditti|Roma capoccia","Gino Paoli|Senza fine",
      "Ricchi e Poveri|Che sarà","Al Bano & Romina Power|Nostalgia canaglia","Edoardo Bennato|Un giorno credi","Pino Donaggio|Io che non vivo","Sergio Endrigo|Io che amo solo te",
      "Matia Bazar|Solo tu","Nicola Di Bari|Il cuore è uno zingaro","Marcella Bella|Montagne verdi","Drupi|Vado via","Mino Reitano|Italia"
    ],
    "Italiana anni 80": [
      "Vasco Rossi|Una canzone per te","Vasco Rossi|Bollicine","Vasco Rossi|C'è chi dice no","Gianna Nannini|America","Gianna Nannini|I maschi",
      "Raf|Cosa resterà degli anni '80","Umberto Tozzi|Gente di mare","Eros Ramazzotti|Terra promessa","Eros Ramazzotti|Musica è",
      "Zucchero|Dune mosse","Zucchero|Con le mani","Toto Cutugno|Solo noi","Luca Carboni|Ci vuole un fisico bestiale","Luca Carboni|Farfallina",
      "Antonello Venditti|Ricordati di me","Antonello Venditti|Ci vorrebbe un amico","Fiorella Mannoia|Come si cambia","Ricchi e Poveri|Se m'innamoro","Ricchi e Poveri|Voulez vous danser",
      "Al Bano & Romina Power|Ci sarà","Al Bano & Romina Power|Sharazan","Matia Bazar|Vacanze romane","Franco Battiato|Bandiera bianca","Franco Battiato|La cura",
      "Franco Battiato|Voglio vederti danzare","Lucio Dalla|Futura","Lucio Dalla|Attenti al lupo","Edoardo Bennato|Viva la mamma","Alice|Il vento caldo dell'estate",
      "Den Harrow|Don't Break My Heart","Sabrina|Boys (Summertime Love)","Spagna|Easy Lady","Spagna|Call Me","Ryan Paris|Dolce vita","Valerie Dore|The Night",
      "Savage|Only You","Pino Daniele|Je so' pazzo","Pino Daniele|Napule è","Enrico Ruggeri|Mistero",
      "Mango|Oro","Mango|Bella d'estate","Paolo Conte|Azzurro",
      "Riccardo Cocciante|Se stiamo insieme","Riccardo Cocciante|Margherita","Marcella Bella|Nell'aria","Viola Valentino|Comprami","Fiordaliso|Non voglio mica la luna",
      "Amedeo Minghi & Mietta|Vattene amore","Francesco Baccini|Le donne di Modena","Scialpi|Rocking Rolling","Gruppo Italiano|Tropicana",
      "Righeira|No tengo dinero","Sergio Caputo|Un sabato italiano","Jovanotti|Gimme Five","Jovanotti|La mia moto","Claudio Baglioni|La vita è adesso","Paola Turci|Bambini"
    ],
    "Italiana anni 90": [
      "883|Una canzone d'amore","883|Rotta per casa di Dio","883|Bella vera","883|Tieni il tempo","883|Il grande incubo","883|La regola dell'amico",
      "Laura Pausini|Incancellabile","Laura Pausini|Le cose che vivi","Laura Pausini|Ascolta il tuo cuore","Jovanotti|Serenata rap","Jovanotti|Bella","Jovanotti|Ragazzo fortunato",
      "Ligabue|Urlando contro il cielo","Ligabue|Ho messo via","Ligabue|Piccola stella senza cielo","Vasco Rossi|Gli spari sopra","Vasco Rossi|Rewind","Vasco Rossi|Senza parole",
      "Vasco Rossi|Delusa","Articolo 31|Così com'è","Articolo 31|Domani smetto","Articolo 31|L'italiano medio","Eiffel 65|Move Your Body","Gigi D'Agostino|Bla Bla Bla",
      "Gigi D'Agostino|La passion","Eros Ramazzotti|Cose della vita","Eros Ramazzotti|Un'altra te","Zucchero|Miserere","Zucchero|Così celeste","Max Pezzali|La dura legge del gol",
      "Elio e le Storie Tese|Servi della gleba","Neffa|La mia signorina","Lunapop|Un giorno migliore","Daniele Silvestri|Il flamenco della doccia","Irene Grandi|La tua ragazza sempre",
      "Carmen Consoli|Confusa e felice","Paolo Vallesi|La forza della vita","Marco Masini|Vaffanculo","Marco Masini|T'innamorerai","Nek|Se io non avessi te","Nek|Laura non c'è",
      "Biagio Antonacci|Iris (Tra le tue poesie)","Biagio Antonacci|Quanto tempo e ancora","Alex Britti|Oggi sono io","Alex Britti|Solo una volta (o tutta la vita)",
      "Raf|Infinito","Gianluca Grignani|La mia storia tra le dita","Gianluca Grignani|Destinazione paradiso","Francesco Baccini|Qua qua quando","Giorgia|Come saprei",
      "Giorgia|E poi","Spagna|Gente come noi","Andrea Bocelli|Il mare calmo della sera","Pino Daniele|Quando","Mietta|Fare l'amore","Syria|Non ci sto",
      "Paola & Chiara|Amici come prima","Neri per Caso|Le ragazze","Bluvertigo|Fuori dal tempo","Subsonica|Colpo di pistola","Le Vibrazioni|In una notte d'estate",
      "Pitura Freska|Papa nero","Bandabardò|Beppeanna","Lucio Dalla|Canzone","Sottotono|Solo lei ha quel che voglio",
      "Max Gazzè|Una musica può fare","Samuele Bersani|Giudizi universali","Ron|Vorrei incontrarti fra cent'anni","Anna Oxa|Senza pietà","Tiromancino|Due destini"
    ],
    "Italiana anni 2000": [
      "Tiziano Ferro|Rosso relativo","Tiziano Ferro|Ti scatterò una foto","Tiziano Ferro|Non me lo so spiegare","Tiziano Ferro|Il regalo più grande","Elisa|Gli ostacoli del cuore",
      "Elisa|Una poesia anche per te","Negramaro|Solo3min","Negramaro|Nuvole e lenzuola","Negramaro|Meraviglioso","Modà|La notte","Modà|Come un pittore",
      "Cesare Cremonini|Le sei e ventisei","Cesare Cremonini|Vieni a vedere perché","Giorgia|Gocce di memoria","Gianna Nannini|Meravigliosa creatura","Vasco Rossi|Siamo soli",
      "Vasco Rossi|Il mondo che vorrei","Ligabue|Il giorno dei giorni","Jovanotti|Mi fido di te","Jovanotti|Tutto l'amore che ho","Jovanotti|Baciami ancora",
      "Fabri Fibra|Idee stupide","Le Vibrazioni|Vieni da me","Zero Assoluto|Appena prima di partire","Zero Assoluto|Semplicemente","Finley|Tutto è possibile",
      "Tiromancino|Imparare dal vento","Dolcenera|Un sogno di libertà","Marco Mengoni|Credimi ancora","Emma|Cercavo amore","Alessandra Amoroso|Estranei a partire da ieri",
      "Noemi|Briciole","Francesco Renga|Meravigliosa (La luna)","Laura Pausini|Resta in ascolto","Laura Pausini|Primavera in anticipo","Eros Ramazzotti|Fuoco nel fuoco",
      "Eros Ramazzotti & Cher|Più che puoi","Zucchero|Baila (Sexy Thing)","Nek|Lascia che io sia","Nek|Instabile","Biagio Antonacci|Pazzo di lei","Biagio Antonacci|Sappi amore mio",
      "Max Pezzali|Il mondo insieme a te","Gigi D'Alessio|Non dirgli mai","Gigi D'Alessio & Anna Tatangelo|Il cammino dell'età","Paola & Chiara|Festival",
      "Paola & Chiara|Kamasutra","Gianluca Grignani|L'aiuola","Raf|Ossigeno","Giusy Ferreri|Novembre","Giusy Ferreri|Non ti scordar mai di me","Simone Cristicchi|Ti regalerò una rosa",
      "Povia|Vorrei avere il becco","Sugarfree|Cleopatra","Gemelli Diversi|Mary","Gemelli Diversi|Musica","J-Ax|Ti amo o ti ammazzo","Caparezza|Il secondo secondo me",
      "Daniele Silvestri|Il mio nemico","Mario Venuti|Veramente","Carmen Consoli|L'ultimo bacio","Paolo Meneguzzi|Musica","Lost|Sulla mia pelle",
      "Valerio Scanu|Per tutte le volte che","Arisa|Sincerità","Marco Carta|La forza mia","Irene Grandi|Prima di partire per un lungo viaggio","Fabrizio Moro|Pensa"
    ],
    "Italiana di oggi": [
      "Måneskin|I Wanna Be Your Slave","Måneskin|Coraline","Måneskin|Torna a casa","Mahmood|Tuta gold","Mahmood|Barrio","Marco Mengoni|Guerriero","Elodie|Tribale",
      "Elodie & Marracash|Margarita","Annalisa|Bellissima","Annalisa|Euforia","Angelina Mango|Che t'o dico a fa'","Ultimo|Sogni appesi","Ultimo|Altrove","Calcutta|Oroscopo",
      "Calcutta|Frosinone","Thegiornalisti|Felicità puttana","Thegiornalisti|Questa nostra stupida canzone d'amore","Coez|E yo mamma","Olly|Per due come noi",
      "Blanco|La canzone nostra","Gazzelle|Tutta la vita","Colapesce Dimartino|Splash","Diodato|Che vita meravigliosa","The Kolors|Un ragazzo una ragazza","The Kolors|Karma",
      "Francesco Gabbani|Amen","Tananai|Abissale","Mr.Rain|Fiori di Chernobyl","Alfa|Vai!","Rose Villain|Click","Lazza|Zeri in più (Locura)","Geolier|Chiagne",
      "Irama|Ovunque sarai","Irama|Mediterranea","Fedez|Bimbi per strada (Children)","Fedez & Annalisa & Articolo 31|Disco Paradise","Boomdabash & Annalisa|Tropicana",
      "Boomdabash & Loredana Bertè|Non ti dico no","Takagi & Ketra|Amore e capoeira","Baby K & Giusy Ferreri|Roma-Bangkok","Fred De Palma & Ana Mena|Una volta ancora",
      "Ernia|Superclassico","Madame|Il bene nel male","La Rappresentante di Lista|Ciao ciao","Achille Lauro|C'est la vie","Sangiovanni|Malibu","Aka 7even|Loca",
      "Gianni Morandi|Apri tutte le porte","Mara Sattei|Altalene","Clara|Diamanti grezzi","Big Mama|La rabbia non ti basta","Il Volo|Grande amore",
      "Cesare Cremonini|Ora che non ho più te","Levante|Tikibombom","Fulminacci|Tutte le volte","Pinguini Tattici Nucleari|Ringo Starr","Pinguini Tattici Nucleari|Pastello bianco",
      "Pinguini Tattici Nucleari|Rubami la notte","Lo Stato Sociale|Una vita in vacanza","Ermal Meta|Vietato morire","Willie Peyote|Mai dire mai (La locura)","Emma|Apnea",
      "Fiorella Mannoia|Che sia benedetta","Rkomi|Partigiano reggiano","Marco Mengoni|Ma stasera","Negramaro|Ora ti canterò il mare",
      "Gaia|Chega","Bresh|La tana del granchio","Tony Effe|Damme 'na mano","Fedez|Di rose e di spine","Lucio Corsi|Volevo essere un duro"
    ],
    "Rap italiano": [
      "Fabri Fibra|Il più forte","Fabri Fibra|Tranne te","Club Dogo|Puro bogotà","J-Ax & Fedez|Vorrei ma non posto",
      "J-Ax & Fedez|Senza pagare","Salmo|Lunedì","Salmo|Perdonami","Salmo|Kumite","Marracash|Bastavano le briciole","Marracash|Body Parts - I denti",
      "Guè|Bling Bling (Oro)","Guè|Brivido","Sfera Ebbasta|Ciny","Sfera Ebbasta|Bottiglie privè","Sfera Ebbasta|Mademoiselle","Sfera Ebbasta|Pablo",
      "Ghali|Habibi","Ghali|Wily Wily","Lazza|Ouv3rture","Caparezza|Abiura di me","Caparezza|Vengo dalla Luna",
      "Emis Killa|Maracanã","Emis Killa|3 messaggi in segreteria","Capo Plaza|Allenamento #2","Shiva|Take 4",
      "Tedua|Vertigini","Madame|Sciccherie","Massimo Pericolo|7 miliardi","Noyz Narcos|Localz Only","Coez|Faccio un casino","Achille Lauro|Thoiry RMX",
      "Fedez|Cigno nero","Fedez|Magnifico","Baby Gang|Mentalità","Paky|Rozzi","Dark Polo Gang|Cono gelato",
      "Articolo 31|Spirale ovale","Frankie hi-nrg mc|Fight da faida","Gemelli Diversi|Un attimo ancora",
      "Ernia|Bella","Anna|Désolée"
    ],
    "Rap e hip hop internazionale": [
      "Eminem|Stan","Eminem|Mockingbird","Eminem|Love the Way You Lie","Eminem|Not Afraid","50 Cent|Candy Shop","50 Cent|21 Questions","Dr. Dre|Forgot About Dre",
      "Dr. Dre|The Next Episode","The Notorious B.I.G.|Hypnotize","The Notorious B.I.G.|Big Poppa","2Pac|Changes","2Pac|Hit 'Em Up","Kanye West|Heartless","Kanye West|Power",
      "Drake|One Dance","Drake|In My Feelings","Kendrick Lamar|Alright","Kendrick Lamar|Not Like Us","Travis Scott|Goosebumps","Snoop Dogg|Gin and Juice","Snoop Dogg|Young, Wild & Free",
      "Outkast|Ms. Jackson","Post Malone|Circles","Post Malone|Congratulations","Jay-Z|99 Problems","Nelly|Dilemma","Missy Elliott|Work It","Lil Wayne|Lollipop",
      "Wiz Khalifa|See You Again","Wiz Khalifa|Black and Yellow","Macklemore & Ryan Lewis|Can't Hold Us","Macklemore & Ryan Lewis|Thrift Shop","Flo Rida|Low","Flo Rida|Whistle",
      "Pitbull|Give Me Everything","Pitbull|Timber","Sean Paul|Get Busy","Sean Paul|Temperature","Shaggy|It Wasn't Me","Shaggy|Boombastic","Busta Rhymes|Touch It",
      "Ludacris|Stand Up","Akon|Smack That","T.I.|Whatever You Like","Juice WRLD|Lucid Dreams","XXXTENTACION|SAD!","Mark Ronson|Uptown Funk","Doja Cat|Say So",
      "Megan Thee Stallion|Savage","DMX|X Gon' Give It to Ya","Ice Cube|It Was a Good Day","Naughty by Nature|O.P.P.","Vanilla Ice|Ice Ice Baby","MC Hammer|U Can't Touch This",
      "Salt-N-Pepa|Push It","Arrested Development|Tennessee","Wu-Tang Clan|C.R.E.A.M.","Lauryn Hill|Doo Wop (That Thing)","Puff Daddy|I'll Be Missing You","Will Smith|Gettin' Jiggy wit It"
    ],
    "Reggaeton e latina": [
      "Daddy Yankee|Con calma","Daddy Yankee|Limbo","Luis Fonsi|Échame la culpa","J Balvin|Ay vamos","J Balvin|Safari","Bad Bunny|Me porto bonito","Bad Bunny|Callaita",
      "Shakira|Chantaje","Shakira|La tortura","Shakira|Whenever, Wherever","Karol G|Provenza","Don Omar|Dale Don Dale","Rosalía|Malamente",
      "Ozuna|Se preparó","Nicky Jam|X (Equis)","Ricky Martin|La copa de la vida","Ricky Martin|María","Enrique Iglesias|Duele el corazón","Enrique Iglesias|Súbeme la radio",
      "Maluma|Felices los 4","Maluma|Hawái","Becky G|Mayores","Camila Cabello|Havana","Gente de Zona|La gozadera","Marc Anthony|Vivir mi vida","Juanes|La camisa negra",
      "Carlos Vives|La bicicleta","Álvaro Soler|El mismo sol","Álvaro Soler|Sofia","Álvaro Soler|La cintura","Los del Río|Macarena","Lou Bega|Mambo No. 5","Las Ketchup|Aserejé",
      "Gipsy Kings|Bamboléo","Gipsy Kings|Volare","Chayanne|Torero","Wisin & Yandel|Rakata","Tego Calderón|Pa' que retozen","Sech|Otro trago","Rauw Alejandro|Todo de ti",
      "Anuel AA|China","Myke Towers|La curiosidad","Feid|Normal","Kali Uchis|Telepatía","Natti Natasha|Criminal","Farruko|Pepas","Bomba Estéreo|To My Love",
      "Pedro Capó|Calma","Tini|Cupido","Peso Pluma|Ella baila sola","Mau y Ricky|Desconocidos","Santana|Smooth","Kaoma|Lambada","Prince Royce|Darte un beso"
    ],
    "Pop internazionale": [
      "Dua Lipa|Don't Start Now","Dua Lipa|New Rules","Dua Lipa|Houdini","Harry Styles|Watermelon Sugar","Adele|Hello","Adele|Someone Like You","Adele|Easy on Me",
      "Billie Eilish|Birds of a Feather","Billie Eilish|Lovely","Taylor Swift|Blank Space","Taylor Swift|Love Story","Taylor Swift|Anti-Hero","Katy Perry|Firework","Katy Perry|I Kissed a Girl",
      "Ed Sheeran|Shape of You","Ed Sheeran|Perfect","Ed Sheeran|Bad Habits","Bruno Mars|Just the Way You Are","Bruno Mars|Locked Out of Heaven","Bruno Mars & Lady Gaga|Die with a Smile",
      "The Weeknd|Blinding Lights","The Weeknd|Save Your Tears","Lady Gaga|Poker Face","Lady Gaga|Bad Romance","Rihanna|Umbrella","Rihanna|Diamonds","Beyoncé|Halo",
      "Beyoncé|Single Ladies (Put a Ring on It)","Justin Bieber|Sorry","Justin Bieber|Peaches","Ariana Grande|7 Rings","Ariana Grande|Thank U, Next","Miley Cyrus|Flowers",
      "Sia|Chandelier","Shawn Mendes|Señorita","Olivia Rodrigo|Drivers License","Sabrina Carpenter|Espresso","Coldplay|Viva la Vida","Coldplay|Yellow","Coldplay|Fix You",
      "Imagine Dragons|Believer","Imagine Dragons|Radioactive","OneRepublic|Counting Stars","Maroon 5|Sugar","Maroon 5|Moves Like Jagger","Sam Smith|Stay with Me",
      "Lewis Capaldi|Someone You Loved","Hozier|Take Me to Church","Pharrell Williams|Happy","Justin Timberlake|Can't Stop the Feeling!","Meghan Trainor|All About That Bass",
      "Lorde|Royals","Gotye|Somebody That I Used to Know","Avril Lavigne|Complicated","Pink|Just Give Me a Reason","Kelly Clarkson|Since U Been Gone","Teddy Swims|Lose Control",
      "Benson Boone|Beautiful Things","Chappell Roan|Good Luck, Babe!","Lana Del Rey|Summertime Sadness","Charli xcx|360","Rosé & Bruno Mars|APT."
    ],
    "Rock": [
      "Queen|Another One Bites the Dust","Queen|Somebody to Love","Queen|I Want to Break Free","AC/DC|Thunderstruck","AC/DC|You Shook Me All Night Long","Guns N' Roses|Welcome to the Jungle",
      "Guns N' Roses|November Rain","Nirvana|Smells Like Teen Spirit","Nirvana|Come as You Are","The Beatles|Hey Jude","The Beatles|Let It Be","The Beatles|Come Together",
      "The Rolling Stones|(I Can't Get No) Satisfaction","The Rolling Stones|Paint It Black","Led Zeppelin|Stairway to Heaven","Led Zeppelin|Whole Lotta Love","Deep Purple|Smoke on the Water",
      "Pink Floyd|Another Brick in the Wall, Pt. 2","Pink Floyd|Wish You Were Here","Bon Jovi|Livin' on a Prayer","Bon Jovi|It's My Life",
      "U2|With or Without You","U2|One","U2|Beautiful Day","Red Hot Chili Peppers|Californication","Red Hot Chili Peppers|Can't Stop","Foo Fighters|Everlong","Foo Fighters|The Pretender",
      "Linkin Park|In the End","Linkin Park|Numb","Green Day|Basket Case","Green Day|Boulevard of Broken Dreams","The White Stripes|Seven Nation Army","The Killers|Mr. Brightside",
      "Arctic Monkeys|Do I Wanna Know?","Oasis|Wonderwall","Oasis|Don't Look Back in Anger","Blur|Song 2","Radiohead|Creep","The Cranberries|Zombie","The Police|Every Breath You Take",
      "The Police|Roxanne","Dire Straits|Sultans of Swing","Dire Straits|Money for Nothing","Europe|The Final Countdown","Survivor|Eye of the Tiger","Journey|Don't Stop Believin'",
      "Toto|Africa","Scorpions|Wind of Change","Metallica|Enter Sandman","Metallica|Nothing Else Matters","Kiss|I Was Made for Lovin' You","Aerosmith|Dream On",
      "Aerosmith|I Don't Want to Miss a Thing","Lynyrd Skynyrd|Sweet Home Alabama","Creedence Clearwater Revival|Have You Ever Seen the Rain","The Doors|Light My Fire",
      "Jimi Hendrix|Purple Haze","The Who|Baba O'Riley","Bruce Springsteen|Born in the U.S.A.","Bruce Springsteen|Dancing in the Dark","David Bowie|Heroes","Muse|Uprising",
      "System of a Down|Chop Suey!","Rage Against the Machine|Killing in the Name","The Clash|Should I Stay or Should I Go","Ramones|Blitzkrieg Bop","Måneskin|Beggin'"
    ],
    "Dance ed elettronica": [
      "Daft Punk|Around the World","Daft Punk|Harder, Better, Faster, Stronger","Avicii|Hey Brother","Avicii|The Nights","David Guetta|When Love Takes Over","David Guetta|Memories",
      "Calvin Harris|Feel So Close","Calvin Harris|This Is What You Came For","Bob Sinclar|World, Hold On","Martin Garrix|Animals","Swedish House Mafia|Don't You Worry Child",
      "Robin Schulz|Prayer in C","Kygo|Firestone","Alan Walker|Faded","The Chainsmokers|Closer","Major Lazer|Lean On","Major Lazer|Cold Water","Eiffel 65|Too Much of Heaven",
      "Gigi D'Agostino|Another Way","Benny Benassi|Satisfaction","Bob Sinclar|Rock This Party","Alex Gaudino|Destination Calabria","Mo-Do|Eins, Zwei, Polizei","Corona|The Rhythm of the Night",
      "Haddaway|What Is Love","Snap!|Rhythm Is a Dancer","2 Unlimited|No Limit","Culture Beat|Mr. Vain","Dr. Alban|It's My Life","La Bouche|Be My Lover","Ace of Base|All That She Wants",
      "Ace of Base|The Sign","Vengaboys|Boom, Boom, Boom, Boom!!","Vengaboys|We Like to Party!","Aqua|Barbie Girl","Scooter|How Much Is the Fish?","Darude|Sandstorm","ATB|9 PM (Till I Come)",
      "Alice Deejay|Better Off Alone","Modjo|Lady (Hear Me Tonight)","Stardust|Music Sounds Better with You","Bob Sinclar|Kiss My Eyes","Planet Funk|Chase the Sun","Mr. Oizo|Flat Beat",
      "Fatboy Slim|Right Here, Right Now","The Prodigy|Firestarter","Faithless|Insomnia","Robert Miles|Children","Sash!|Ecuador","Eric Prydz|Call on Me","Cascada|Everytime We Touch",
      "Basshunter|Now You're Gone","Mylo|Drop the Pressure","LMFAO|Party Rock Anthem","LMFAO|Sexy and I Know It","Avicii|Waiting for Love","Tiësto|The Business",
      "Meduza|Piece of Your Heart","Purple Disco Machine|Hypnotized","Joel Corry|Head & Heart","Calvin Harris & Dua Lipa|One Kiss","Black Eyed Peas|I Gotta Feeling","Gala|Freed from Desire",
      "Ann Lee|2 Times","Molella|If You Wanna Party","Prezioso|Tell Me Why","Gabry Ponte|Geordie","Gabry Ponte|Thunder"
    ],
    "Disco e funk": [
      "Bee Gees|Stayin' Alive","Bee Gees|Night Fever","Bee Gees|You Should Be Dancing","Donna Summer|I Feel Love","Donna Summer|Hot Stuff","Gloria Gaynor|I Will Survive",
      "Chic|Le Freak","Chic|Good Times","Sister Sledge|We Are Family","Village People|Y.M.C.A.","Village People|In the Navy","Earth, Wind & Fire|September","Earth, Wind & Fire|Let's Groove",
      "Kool & the Gang|Celebration","Kool & the Gang|Get Down on It","Michael Jackson|Billie Jean","Michael Jackson|Don't Stop 'Til You Get Enough","Michael Jackson|Beat It",
      "Michael Jackson|Thriller","Michael Jackson|Smooth Criminal","The Jackson 5|ABC","Stevie Wonder|Superstition","Stevie Wonder|Sir Duke","James Brown|I Got You (I Feel Good)",
      "James Brown|Sex Machine","Boney M.|Daddy Cool","Boney M.|Rasputin","Boney M.|Sunny","ABBA|Dancing Queen","ABBA|Gimme! Gimme! Gimme!","ABBA|Mamma Mia","Cher|Believe",
      "KC and the Sunshine Band|That's the Way (I Like It)","Diana Ross|Upside Down","Diana Ross|I'm Coming Out","Lipps Inc.|Funkytown","Anita Ward|Ring My Bell","Kylie Minogue|Can't Get You Out of My Head",
      "Madonna|Hung Up","Madonna|Like a Prayer","Madonna|Vogue","Prince|Kiss","Prince|Purple Rain","Rick James|Super Freak","Cameo|Word Up!","Jamiroquai|Virtual Insanity",
      "Jamiroquai|Cosmic Girl","Daft Punk|Get Lucky","Dua Lipa|Physical","Barry White|You're the First, the Last, My Everything","Marvin Gaye|I Heard It Through the Grapevine",
      "Aretha Franklin|Respect","Tina Turner|What's Love Got to Do with It","Whitney Houston|I Wanna Dance with Somebody","Cyndi Lauper|Girls Just Want to Have Fun",
      "Baccara|Yes Sir, I Can Boogie","Patrick Hernandez|Born to Be Alive","Amanda Lear|Follow Me","Giorgio Moroder|Chase","Raffaella Carrà|A far l'amore comincia tu","Irene Cara|Flashdance... What a Feeling"
    ],
    "Sigle TV e cartoni": [
      "Cristina D'Avena|Kiss Me Licia","Cristina D'Avena|Occhi di gatto","Cristina D'Avena|Mila e Shiro due cuori nella pallavolo","Cristina D'Avena|Holly e Benji due fuoriclasse",
      "Cristina D'Avena|Pollon, Pollon combinaguai","Cristina D'Avena|Lady Oscar","Cristina D'Avena|Puffi la la la","Cristina D'Avena|Pokémon","Cristina D'Avena|Sailor Moon",
      "Cristina D'Avena|Doraemon","Cristina D'Avena|Piccoli problemi di cuore","Cristina D'Avena|Rossana","Cristina D'Avena|Magica, magica Emi","Cristina D'Avena|Creamy",
      "Cristina D'Avena|I Puffi sanno","Cristina D'Avena|Dolce Candy","Cristina D'Avena|È quasi magia Johnny","Cristina D'Avena|Hello! Spank","I Cavalieri del Re|Lady Oscar",
      "Giorgio Vanni|Dragon Ball GT","Giorgio Vanni|One Piece - Tutti all'arrembaggio!","Giorgio Vanni|Pokémon Advanced","Giorgio Vanni|Detective Conan","Giorgio Vanni|Yu-Gi-Oh!",
      "Elisabetta Viviani|Heidi",
      
      "Pharrell Williams|Happy","The Rembrandts|I'll Be There for You","Danny Elfman|The Simpsons Theme","Will Smith|The Fresh Prince of Bel-Air",
      "Ray Parker Jr.|Ghostbusters","Raffaella Carrà|Ballo ballo",
      "Lorella Cuccarini|La notte vola","Heather Parisi|Disco Bambina","Pippo Franco|Chì chì chì cò cò cò"
    ],
    "Rock italiano": [
      "Vasco Rossi|Siamo solo noi","Vasco Rossi|Stupendo","Vasco Rossi|Va bene, va bene così","Ligabue|Tra palco e realtà","Ligabue|Il meglio deve ancora venire",
      "Ligabue|Questa è la mia vita","Litfiba|Regina di cuori","Litfiba|Spirito","Litfiba|Lacio drom","Negrita|Mama Maé","Negrita|Rotolando verso sud",
      "Gianna Nannini|Ragazzo dell'Europa","Gianna Nannini|Profumo","Edoardo Bennato|L'isola che non c'è","Edoardo Bennato|Il rock di Capitan Uncino","Afterhours|Quello che non c'è",
      "Afterhours|Male di miele","Marlene Kuntz|Nuotando nell'aria","Verdena|Valvonauta","Subsonica|Nuova ossessione","Subsonica|Il cielo su Torino","Timoria|Sangue impazzito",
      "Le Vibrazioni|Raggio di sole","Måneskin|Vent'anni","Måneskin|Morirò da re","Litfiba|Il mio corpo che cambia","Piero Pelù|Toro loco",
      "Elio e le Storie Tese|Tapparella","Rino Gaetano|Berta filava","Modena City Ramblers|In un giorno di pioggia","Nomadi|Dio è morto","Nomadi|Un pugno di sabbia",
      "PFM|Impressioni di settembre","Banco del Mutuo Soccorso|R.I.P.","Litfiba|Fata Morgana","Zucchero|Diavolo in me","Vasco Rossi|Liberi liberi","Ligabue|Hai un momento, Dio?",
      
      "Bandabardò|Manifesto","Negrita|Ho imparato a sognare","Pooh|Dammi solo un minuto","Litfiba|Tex","CCCP Fedeli alla linea|Emilia paranoica","CSI|Del mondo",
      "Il Muro del Canto|L'amore mio non more","Daniele Silvestri|Salirò","Måneskin|Mammamia","Litfiba|Vivere il mio tempo"
    ],
    "Cantautori": [
      "Fabrizio De André|Via del Campo","Fabrizio De André|Don Raffaè","Fabrizio De André|Il bombarolo","Francesco De Gregori|Buonanotte fiorellino","Francesco De Gregori|Titanic",
      "Francesco De Gregori|Viva l'Italia","Francesco Guccini|L'avvelenata","Francesco Guccini|La locomotiva","Francesco Guccini|Dio è morto","Lucio Dalla|Come è profondo il mare",
      "Lucio Dalla|Henna","Lucio Battisti|Emozioni","Franco Battiato|Povera patria","Franco Battiato|E ti vengo a cercare","Giorgio Gaber|Destra-Sinistra","Giorgio Gaber|Non insegnate ai bambini",
      "Enzo Jannacci|Vengo anch'io. No, tu no","Enzo Jannacci|Ho visto un re","Paolo Conte|Via con me","Paolo Conte|Un gelato al limon","Luigi Tenco|Vedrai, vedrai",
      "Luigi Tenco|Mi sono innamorato di te","Bruno Lauzi|Ritornerai","Sergio Endrigo|Canzone per te","Gino Paoli|Una lunga storia d'amore","Umberto Bindi|Il nostro concerto",
      "Ivano Fossati|La costruzione di un amore","Ivano Fossati|Mio fratello che guardi il mondo","Roberto Vecchioni|Luci a San Siro","Roberto Vecchioni|Chiamami ancora amore",
      "Pierangelo Bertoli|Pescatore","Edoardo Bennato|Sono solo canzonette","Antonello Venditti|Sotto il segno dei pesci","Antonello Venditti|Compagno di scuola",
      "Claudio Baglioni|Mille giorni di te e di me","Claudio Baglioni|Avrai","Luca Carboni|Mare mare","Samuele Bersani|Spaccacuore","Samuele Bersani|En e Xanax",
      "Niccolò Fabi|Lasciarsi un giorno a Roma","Niccolò Fabi|Costruire","Max Gazzè|La favola di Adamo ed Eva","Daniele Silvestri|Testardo","Carmen Consoli|Parole di burro",
      "Brunori Sas|La verità","Brunori Sas|L'albero delle noci","Vinicio Capossela|Che cos'è l'amor","Cristiano De André|Dietro la porta","Fiorella Mannoia|I treni a vapore",
      "Mia Martini|Gli uomini non cambiano","Rino Gaetano|A mano a mano","Riccardo Cocciante|Bella senz'anima","Ron|Una città per cantare","Renato Zero|I migliori anni della nostra vita",
      "Lucio Dalla & Francesco De Gregori|Ma come fanno i marinai","Francesco Guccini|Auschwitz","Fabrizio De André|Amore che vieni, amore che vai","Pino Daniele|Yes I Know My Way"
    ],
    "Tormentoni estivi": [
      "Righeira|Vamos a la playa","Edoardo Vianello|I Watussi","Edoardo Vianello|Pinne fucile ed occhiali","Gino Paoli|Sapore di sale","Fred Bongusto|Una rotonda sul mare",
      "Jovanotti|L'estate addosso","Jovanotti|Tensione evolutiva","Max Pezzali|Sei un mito","883|Nord sud ovest est","Lunapop|50 Special","Paola & Chiara|Vamos a bailar",
      "Boomdabash & Annalisa|Mambo salentino","Takagi & Ketra|Da sola / In the Night","J-Ax & Fedez|Italiana","Fedez & Annalisa & Articolo 31|Disco Paradise",
      "Elettra Lamborghini|Pem Pem","Rovazzi|Andiamo a comandare","Rovazzi|Tutto molto interessante","Alvaro Soler|Sofia","Thegiornalisti|Riccione",
      "Annalisa|Mon amour","Mahmood|Tuta gold","The Kolors|Italodisco","Colapesce Dimartino|Musica leggerissima","Coez|Le luci della città",
      "Max Gazzè|Il timido ubriaco","Raf|Self Control","Sabrina|Boys (Summertime Love)","Spagna|Easy Lady","Gazebo|I Like Chopin","Kaoma|Lambada","Los del Río|Macarena",
      "Las Ketchup|Aserejé","Lou Bega|Mambo No. 5","Shakira|Waka Waka","Shakira|Hips Don't Lie","Gipsy Kings|Bamboléo","Bob Sinclar|Love Generation",
      "Mungo Jerry|In the Summertime","DJ Jazzy Jeff & The Fresh Prince|Summertime","Will Smith|Miami","Eagle-Eye Cherry|Save Tonight","O-Zone|Dragostea din tei",
      "Crazy Frog|Axel F","Gala|Freed from Desire","Bobby McFerrin|Don't Worry, Be Happy","Ricky Martin|Livin' la Vida Loca","Zucchero|Baila (Sexy Thing)","Alexia|Uh La La La",
      "Ice MC|Think About the Way","Whigfield|Saturday Night","Corona|The Rhythm of the Night","Gianni Togni|Luna","Vasco Rossi|Ogni volta"
    ],
    "Anni 80 internazionale": [
      "Michael Jackson|Wanna Be Startin' Somethin'","Madonna|Holiday","Madonna|Material Girl","Madonna|La Isla Bonita","Prince|When Doves Cry","Whitney Houston|How Will I Know",
      "Cyndi Lauper|Time After Time","a-ha|Take On Me","Duran Duran|Hungry Like the Wolf","Duran Duran|Wild Boys","Spandau Ballet|True","Spandau Ballet|Gold","Wham!|Wake Me Up Before You Go-Go",
      "Wham!|Last Christmas","George Michael|Faith","George Michael|Careless Whisper","Tears for Fears|Everybody Wants to Rule the World","Tears for Fears|Shout","Eurythmics|Sweet Dreams (Are Made of This)",
      "Depeche Mode|Just Can't Get Enough","Depeche Mode|Enjoy the Silence","Pet Shop Boys|West End Girls","Culture Club|Karma Chameleon","Bonnie Tyler|Total Eclipse of the Heart",
      "Bon Jovi|You Give Love a Bad Name","Phil Collins|In the Air Tonight","Phil Collins|Another Day in Paradise","Lionel Richie|Hello","Lionel Richie|All Night Long (All Night)",
      "Billy Idol|White Wedding","Simple Minds|Don't You (Forget About Me)","The Human League|Don't You Want Me","Soft Cell|Tainted Love","Kim Carnes|Bette Davis Eyes",
      "Rick Astley|Never Gonna Give You Up","Bananarama|Venus","Dead or Alive|You Spin Me Round (Like a Record)","Kenny Loggins|Footloose","Irene Cara|Fame","Toto|Rosanna",
      "Van Halen|Jump","Queen|Radio Ga Ga","Starship|Nothing's Gonna Stop Us Now","Berlin|Take My Breath Away","Bryan Adams|Summer of '69","Huey Lewis & the News|The Power of Love",
      "Stevie Wonder|I Just Called to Say I Love You","Lionel Richie|Say You, Say Me","Billy Ocean|Caribbean Queen","Paul Young|Every Time You Go Away","Men at Work|Down Under",
      "Dexys Midnight Runners|Come On Eileen","The Bangles|Walk Like an Egyptian","Survivor|Eye of the Tiger","Europe|Carrie","Roxette|The Look","Roxette|Listen to Your Heart",
      "Kylie Minogue|The Loco-Motion","Sandra|Maria Magdalena","Modern Talking|You're My Heart, You're My Soul","Opus|Live Is Life","Nena|99 Luftballons","Falco|Rock Me Amadeus"
    ],
    "Anni 90 e 2000 internazionale": [
      "Backstreet Boys|I Want It That Way","Backstreet Boys|Everybody (Backstreet's Back)","*NSYNC|Bye Bye Bye","Spice Girls|Wannabe","Spice Girls|Say You'll Be There",
      "Britney Spears|...Baby One More Time","Britney Spears|Toxic","Christina Aguilera|Genie in a Bottle","Destiny's Child|Survivor","TLC|No Scrubs","TLC|Waterfalls",
      "Mariah Carey|All I Want for Christmas Is You","Mariah Carey|Fantasy","Celine Dion|My Heart Will Go On","Whitney Houston|I Will Always Love You","Alanis Morissette|Ironic",
      "No Doubt|Don't Speak","Oasis|Champagne Supernova","Robbie Williams|Angels","Robbie Williams|Feel","Take That|Back for Good","Westlife|Flying Without Wings",
      "Ricky Martin|She Bangs","Shania Twain|Man! I Feel Like a Woman!","Shania Twain|You're Still the One","Natalie Imbruglia|Torn","The Verve|Bitter Sweet Symphony",
      "R.E.M.|Losing My Religion","Savage Garden|Truly Madly Deeply","Hanson|MMMBop","Will Smith|Men in Black","Fugees|Killing Me Softly","Coolio|Gangsta's Paradise",
      "Nelly Furtado|I'm Like a Bird","Nelly Furtado|Maneater","Gwen Stefani|Hollaback Girl","Black Eyed Peas|Pump It","Usher|Yeah!","Beyoncé|Crazy in Love",
      "Amy Winehouse|Rehab","Amy Winehouse|Back to Black","James Blunt|You're Beautiful","Gnarls Barkley|Crazy","Shakira|Whenever, Wherever","Las Ketchup|Aserejé",
      "Avril Lavigne|Sk8er Boi","Avril Lavigne|Girlfriend","Evanescence|Bring Me to Life","Kelly Clarkson|Because of You","Pink|Get the Party Started","Outkast|Hey Ya!",
      "The Killers|Somebody Told Me","Snow Patrol|Chasing Cars","Keane|Somewhere Only We Know","Coldplay|Clocks","Maroon 5|This Love","Rihanna|Pon de Replay",
      "Leona Lewis|Bleeding Love","Duffy|Mercy","Mika|Grace Kelly","Mika|Relax, Take It Easy","Lady Gaga|Just Dance","Katy Perry|Hot n Cold","Kesha|TiK ToK"
    ],
    "Colonne sonore e film": [
      "Ennio Morricone|Il buono, il brutto, il cattivo","Ennio Morricone|C'era una volta il West","Ennio Morricone|Nuovo Cinema Paradiso","Nino Rota|Il Padrino",
      "Nicola Piovani|La vita è bella","John Williams|Star Wars (Main Title)","John Williams|Theme from Jurassic Park","John Williams|The Raiders March","Klaus Badelt|He's a Pirate",
      "Vangelis|Chariots of Fire","Survivor|Eye of the Tiger","Bill Conti|Gonna Fly Now","Kenny Loggins|Danger Zone","Berlin|Take My Breath Away","Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life",
      "Patrick Swayze|She's Like the Wind","Celine Dion|My Heart Will Go On","Whitney Houston|I Will Always Love You","Bryan Adams|(Everything I Do) I Do It for You",
      "Ray Parker Jr.|Ghostbusters","Huey Lewis & the News|The Power of Love","Irene Cara|Flashdance... What a Feeling","Olivia Newton-John & John Travolta|You're the One That I Want",
      "John Travolta & Olivia Newton-John|Summer Nights","Queen|Don't Stop Me Now","Simple Minds|Don't You (Forget About Me)","Joe Cocker & Jennifer Warnes|Up Where We Belong",
      "Eminem|Lose Yourself","Pharrell Williams|Happy","Idina Menzel|Let It Go","Lady Gaga & Bradley Cooper|Shallow","Adele|Skyfall","Billie Eilish|What Was I Made For?",
      "Ryan Gosling & Emma Stone|City of Stars","Hugh Jackman|The Greatest Show","Keala Settle|This Is Me","Elton John|Can You Feel the Love Tonight","Phil Collins|You'll Be in My Heart",
      "Randy Newman|You've Got a Friend in Me","Ennio Morricone|Gabriel's Oboe","Ennio Morricone|L'estasi dell'oro",
      "Toto Cutugno|L'italiano","Righeira|L'estate sta finendo","Gino Paoli|Sapore di sale",
      "Andrea Bocelli|Con te partirò","Louis Armstrong|What a Wonderful World","Ben E. King|Stand by Me","The Righteous Brothers|Unchained Melody","Kiss|I Was Made for Lovin' You",
      "Wiz Khalifa|See You Again","Dua Lipa|Dance the Night","Bee Gees|Stayin' Alive","Nancy Sinatra|Bang Bang (My Baby Shot Me Down)","Dick Dale|Misirlou","Chuck Berry|You Never Can Tell"
    ]
  };
  const key = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9|]/g, "");
  window.songKey = key;
  for (const [g, list] of Object.entries(ADD)) window.SONGS[g] = (window.SONGS[g] || []).concat(list);
  for (const g of Object.keys(window.SONGS)) {
    const seen = new Set();
    window.SONGS[g] = window.SONGS[g].filter(s => { const k = key(s); if (seen.has(k)) return false; seen.add(k); return true });
  }
})();
