// Elenco brani: "Artista|Titolo". Per aggiungerne uno basta una riga nel genere giusto.
window.SONGS = {
  "Italiana anni 60 e 70": [
    "Rino Gaetano|Sfiorivano le viole","Rino Gaetano|Ahi Maria","Rino Gaetano|Cogli la mia rosa d'amore","Gigliola Cinquetti|Non ho l'età",
    "I Cugini di Campagna|Anima mia","Mina|Se telefonando","Adriano Celentano|Azzurro","Domenico Modugno|Nel blu dipinto di blu",
    "Gianni Morandi|In ginocchio da te","Rita Pavone|Il ballo del mattone","Lucio Battisti|Emozioni","Lucio Battisti|Il mio canto libero",
    "Lucio Battisti|Acqua azzurra, acqua chiara","Patty Pravo|La bambola","Raffaella Carrà|Tanti auguri","Raffaella Carrà|A far l'amore comincia tu",
    "Fabrizio De André|Bocca di rosa","Francesco De Gregori|Rimmel","Lucio Dalla|4/3/1943","Umberto Tozzi|Ti amo",
    "Claudio Baglioni|Questo piccolo grande amore","Mia Martini|Minuetto","Ornella Vanoni|L'appuntamento","Pooh|Pensiero",
    "I Nomadi|Io vagabondo","Edoardo Vianello|Abbronzatissima","Gino Paoli|Il cielo in una stanza","Rino Gaetano|Gianna",
    "Rino Gaetano|Ma il cielo è sempre più blu","Loredana Bertè|Sei bellissima","Renato Zero|Il cielo"
  ],
  "Italiana anni 80": [
    "Pino D'Angiò|Ma quale idea","Pino D'Angiò|Okay okay","Pino D'Angiò|Questo amore è un motore","Baltimora|Tarzan Boy",
    "Vasco Rossi|Albachiara","Vasco Rossi|Vita spericolata","Gianna Nannini|Bello e impossibile","Gianna Nannini|Fotoromanza",
    "Raf|Self Control","Umberto Tozzi|Gloria","Eros Ramazzotti|Adesso tu","Eros Ramazzotti|Una storia importante",
    "Zucchero|Diamante","Zucchero|Senza una donna","Toto Cutugno|L'italiano","Righeira|Vamos a la playa",
    "Righeira|L'estate sta finendo","Luca Carboni|Silvia lo sai","Antonello Venditti|Notte prima degli esami","Fiorella Mannoia|Quello che le donne non dicono",
    "Gianni Morandi|Si può dare di più","Ricchi e Poveri|Sarà perché ti amo","Ricchi e Poveri|Mamma Maria","Al Bano & Romina Power|Felicità",
    "Matia Bazar|Ti sento","Franco Battiato|Centro di gravità permanente","Franco Battiato|Cuccurucucù","Lucio Dalla|Caruso",
    "Edoardo Bennato|Il gatto e la volpe","Alice|Per Elisa","Gazebo|I Like Chopin","Den Harrow|Future Brain",
    "Loredana Bertè|Non sono una signora","Pino Daniele|Quanno chiove","Vasco Rossi|Siamo solo noi","Anna Oxa|Un'emozione da poco",
    "Fausto Leali & Anna Oxa|Ti lascerò","Marco Masini|Disperato"
  ],
  "Italiana anni 90": [
    "Mina & Adriano Celentano|Brivido felino","Mina & Adriano Celentano|Che t'aggia di'","Mina & Adriano Celentano|Acqua e sale","883|Hanno ucciso l'uomo ragno",
    "883|Nord sud ovest est","883|Come mai","883|Gli anni","Laura Pausini|La solitudine",
    "Laura Pausini|Strani amori","Jovanotti|Penso positivo","Jovanotti|L'ombelico del mondo","Ligabue|Certe notti",
    "Ligabue|Balliamo sul mondo","Vasco Rossi|Sally","Articolo 31|Tranqi funky","Articolo 31|Ohi Maria",
    "Eiffel 65|Blue (Da Ba Dee)","Gigi D'Agostino|L'amour toujours","Andrea Bocelli|Con te partirò","Eros Ramazzotti|Più bella cosa",
    "Zucchero|Il volo","Max Pezzali|Sei un mito","Litfiba|El diablo","Elio e le Storie Tese|La terra dei cachi",
    "Paola e Chiara|Vamos a bailar","Neffa|Aspettando il sole","Subsonica|Tutti i miei sbagli","Lunapop|50 Special",
    "Lunapop|Qualcosa di grande","Daniele Silvestri|Salirò","Irene Grandi|Bruci la città"
  ],
  "Italiana anni 2000": [
    "Cesare Cremonini|Mondo","Cesare Cremonini|La nuova stella di Broadway","Cesare Cremonini|Figlio di un re","Tiziano Ferro|Perdono",
    "Tiziano Ferro|Xdono","Tiziano Ferro|Sere nere","Elisa|Luce (Tramonti a nord est)","Negramaro|Estate",
    "Negramaro|Mentre tutto scorre","Max Pezzali|Sei fantastica","Modà|Arriverà","Cesare Cremonini|Marmellata #25",
    "Cesare Cremonini|Logico #1","Giorgia|Di sole e d'azzurro","Gianna Nannini|Sei nell'anima","Vasco Rossi|Un senso",
    "Ligabue|Happy Hour","Jovanotti|A te","Fabri Fibra|Tranne te","Le Vibrazioni|Dedicato a te",
    "Zero Assoluto|Svegliarsi la mattina","Finley|Diventerai una star","Tiromancino|Per me è importante","Dolcenera|Il mio amore unico",
    "Marco Mengoni|L'essenziale","Emma|Amami","Alessandra Amoroso|Immobile","Noemi|Vuoto a perdere",
    "Francesco Renga|Angelo"
  ],
  "Italiana di oggi": [
    "Cesare Cremonini|Greygoose","Cesare Cremonini|Non lo diciamo a nessuno","Cesare Cremonini|Cavalli da corsa","Rkomi & Elodie|La coda del diavolo",
    "Marco Mengoni, Sayf & Rkomi|Sto bene al mare","Bresh|Da Dio","Bresh|Dai che fai","Bresh & Shune|Guasto d'amore",
    "Bresh|Introvabile","Juli & Bresh|Serenamente","Mina & Adriano Celentano|A un passo da te","Mina & Adriano Celentano|Amami amami",
    "Boomdabash|Mambo salentino","Fred De Palma|Paloma","Måneskin|Zitti e buoni","Måneskin|Beggin'",
    "Mahmood|Soldi","Mahmood & Blanco|Brividi","Marco Mengoni|Due vite","Elodie|Andromeda",
    "Annalisa|Mon amour","Annalisa|Sinceramente","Angelina Mango|La noia","Ultimo|Alba",
    "Ultimo|Pianeti","Calcutta|Paracetamolo","Thegiornalisti|Riccione","Coez|La musica non c'è",
    "Olly|Balorda nostalgia","Fedez, Achille Lauro & Orietta Berti|Mille","Achille Lauro|Rolls Royce","Blanco|Notti in bianco",
    "Gazzelle|Non sei tu","Colapesce Dimartino|Musica leggerissima","Diodato|Fai rumore","The Kolors|Italodisco",
    "Ermal Meta & Fabrizio Moro|Non mi avete fatto niente","Francesco Gabbani|Occidentali's Karma","Rkomi|Insuperabile","Mr.Rain|Supereroi",
    "Alfa|A me mi piace","Tananai|Tango","Cesare Cremonini|Poetica","Elisa|O forse sei tu"
  ],
  "Rap italiano": [
    "Sfera Ebbasta, Shiva & Geolier|Victory Lap","Sfera Ebbasta|800 cv","Sfera Ebbasta|Purosangue","Sfera Ebbasta|Non guardarmi così",
    "Sfera Ebbasta & Marracash|15 Piani","Sfera Ebbasta|Ricchi x sempre","Capo Plaza & Ninho|Billets","Capo Plaza|Capri Sun",
    "Capo Plaza & Gunna|VVS","Capo Plaza & Ghali|Ne è valsa la pena","Capo Plaza|Uno squillo","Shiva|Acqua Santa",
    "Shiva & Geolier|Bad Bad Bad","Shiva & Anna|Obsessed","Shiva, Lazza & Sfera Ebbasta|Mayday","Shiva|Peccati",
    "Shiva & Sfera Ebbasta|Alleluia","Rkomi, Sfera Ebbasta & Junior K|Nuovo Range","Rkomi|Partire da te","Rkomi, Ernia & Mace|10 ragazze",
    "Anna|Bando","Anna|DON'T TELL NOBODY","Anna|MILLION DOLLAR BABE","Anna|BENIHANA",
    "Anna & Niky Savage|TT LE GIRLZ","Ernia|Berlino","Ernia|Per te","Ernia, Bresh & Fabri Fibra|Parafulmini",
    "Ernia & Kid Yugi|Fellini","Ernia, Geolier & Junior K|Acqua tonica","Artie 5ive|Davverodavvero","Artie 5ive|Swag Music",
    "Artie 5ive|Sogno americano","Artie 5ive|7eleven","Fabri Fibra|Applausi per Fibra","Fabri Fibra|Vip in trip",
    "Club Dogo|Weekend","J-Ax|Maria Salvador","Salmo|90min","Salmo|Russell Crowe",
    "Marracash|Crudelia","Marracash|Badabum Cha Cha","Guè|Lamborghini","Sfera Ebbasta|Tran Tran",
    "Sfera Ebbasta|Rockstar","Ghali|Cara Italia","Ghali|Ninna nanna","Lazza|Cenere",
    "Geolier|I p' me, tu p' te","Anna|30°C","Caparezza|Fuori dal tunnel","Caparezza|Vieni a ballare in Puglia",
    "Frankie hi-nrg mc|Quelli che benpensano","Tedua|La legge del più forte","Mondo Marcio|Dentro alla scatola","Emis Killa|Parole di ghiaccio",
    "Gemitaiz & MadMan|Veleno","Capo Plaza|Tesla","Shiva|Auto blu","Tony Effe|Miu Miu",
    "Madame|Voce","Massimo Pericolo|Sabbie d'oro"
  ],
  "Rap e hip hop internazionale": [
    "Drake|Passionfruit","Drake|Hold On, We're Going Home","Drake|Headlines","Drake|Toosie Slide",
    "Drake & Rihanna|Take Care","Drake|Nonstop","Drake|Nice for What","Dave & Central Cee|Sprinter",
    "Dave|Starlight","Dave & Burna Boy|Location","Dave & Tems|Raindance","Eminem|Lose Yourself",
    "Eminem|Without Me","Eminem|The Real Slim Shady","50 Cent|In da Club","Dr. Dre|Still D.R.E.",
    "Coolio|Gangsta's Paradise","The Notorious B.I.G.|Juicy","2Pac|California Love","Kanye West|Stronger",
    "Kanye West|Gold Digger","Drake|God's Plan","Drake|Hotline Bling","Kendrick Lamar|HUMBLE.",
    "Travis Scott|SICKO MODE","Snoop Dogg|Drop It Like It's Hot","Outkast|Hey Ya!","Post Malone|Rockstar",
    "Jay-Z|Empire State of Mind","Nelly|Hot in Herre","Missy Elliott|Get Ur Freak On","House of Pain|Jump Around",
    "Run-DMC|It's Tricky","Beastie Boys|Intergalactic","Cypress Hill|Insane in the Brain","Lil Nas X|Old Town Road",
    "Cardi B|Bodak Yellow","Nicki Minaj|Super Bass","Black Eyed Peas|Where Is the Love?","Fugees|Ready or Not",
    "Will Smith|Men in Black"
  ],
  "Reggaeton e latina": [
    "Bad Bunny|NUEVAYoL","Bad Bunny|BAILE INoLVIDABLE","Bad Bunny|EoO","Bad Bunny|MONACO",
    "Bad Bunny & Bomba Estéreo|Ojitos Lindos","Bad Bunny & Rosalía|La Noche de Anoche","J Balvin & Bad Bunny|LA CANCIÓN","Daddy Yankee|Gasolina",
    "Luis Fonsi & Daddy Yankee|Despacito","J Balvin|Mi Gente","Bad Bunny|Tití Me Preguntó","Bad Bunny|Dakiti",
    "Shakira|Hips Don't Lie","Shakira|Waka Waka (This Time for Africa)","Karol G|Tusa","Don Omar|Danza Kuduro",
    "Rosalía|Despechá","Ozuna|Taki Taki","Nicky Jam|El Perdón","Ricky Martin|Livin' la Vida Loca",
    "Enrique Iglesias|Bailando","Pitbull|Give Me Everything","Maluma|Hawái","Daddy Yankee|Con Calma",
    "Becky G|Mayores","Anuel AA|China","Sean Paul|Temperature","Camila Cabello|Havana",
    "Las Ketchup|The Ketchup Song (Aserejé)","Los Del Rio|Macarena","Gente de Zona|La Gozadera","Álvaro Soler|Sofia",
    "Carlos Vives & Shakira|La bicicleta","Feid|Normal","Peso Pluma|Ella Baila Sola","Bad Bunny|Me Porto Bonito",
    "Shakira|Bzrp Music Sessions, Vol. 53"
  ],
  "Pop internazionale": [
    "Justin Bieber|What Do You Mean?","The Kid LAROI & Justin Bieber|Stay","Justin Bieber|Daisies","Justin Bieber|Never Say Never",
    "Justin Bieber|Yummy","Justin Bieber|Intentions","Justin Bieber|Ghost","Justin Bieber & Nicki Minaj|Beauty and a Beat",
    "Rihanna|Disturbia","Rihanna|S&M","Rihanna|Love on the Brain","Rihanna|Where Have You Been",
    "Rihanna|Rude Boy","Rihanna & Drake|What's My Name?","Rihanna|Man Down","Rihanna, Kanye West & Paul McCartney|FourFiveSeconds",
    "Chappell Roan|Pink Pony Club","Glass Animals|Heat Waves","Michael Jackson|Billie Jean","Michael Jackson|Thriller",
    "Madonna|Like a Prayer","Madonna|Hung Up","Whitney Houston|I Wanna Dance with Somebody (Who Loves Me)","Britney Spears|...Baby One More Time",
    "Britney Spears|Toxic","Backstreet Boys|Everybody (Backstreet's Back)","Spice Girls|Wannabe","Lady Gaga|Bad Romance",
    "Lady Gaga|Poker Face","Rihanna|Umbrella","Beyoncé|Crazy in Love","Bruno Mars|Uptown Funk",
    "Ed Sheeran|Shape of You","The Weeknd|Blinding Lights","Dua Lipa|Levitating","Harry Styles|As It Was",
    "Adele|Rolling in the Deep","Billie Eilish|Bad Guy","Taylor Swift|Shake It Off","Katy Perry|Roar",
    "Justin Timberlake|Can't Stop the Feeling!","Pharrell Williams|Happy","Miley Cyrus|Flowers","Cyndi Lauper|Girls Just Want to Have Fun",
    "Wham!|Wake Me Up Before You Go-Go","a-ha|Take On Me","Prince|Purple Rain","George Michael|Faith",
    "Robbie Williams|Angels","Sabrina Carpenter|Espresso"
  ],
  "Rock": [
    "The Clash|London Calling","The Clash|Rock the Casbah","The Clash|I Fought the Law","The Clash|Train in Vain",
    "The Clash|The Guns of Brixton","Queen & David Bowie|Under Pressure","Queen|Bohemian Rhapsody","Queen|We Will Rock You",
    "Queen|Don't Stop Me Now","AC/DC|Highway to Hell","AC/DC|Back in Black","Guns N' Roses|Sweet Child O' Mine",
    "Nirvana|Smells Like Teen Spirit","Bon Jovi|Livin' on a Prayer","Bon Jovi|It's My Life","The Rolling Stones|Paint It Black",
    "Led Zeppelin|Stairway to Heaven","U2|With or Without You","Red Hot Chili Peppers|Californication","Oasis|Wonderwall",
    "Coldplay|Viva la Vida","The White Stripes|Seven Nation Army","Europe|The Final Countdown","The Beatles|Hey Jude",
    "The Beatles|Let It Be","Deep Purple|Smoke on the Water","Survivor|Eye of the Tiger","The Killers|Mr. Brightside",
    "Linkin Park|In the End","Green Day|Basket Case","The Cranberries|Zombie","Pink Floyd|Another Brick in the Wall, Pt. 2",
    "Muse|Uprising","Arctic Monkeys|Do I Wanna Know?","Bruce Springsteen|Born in the U.S.A.","Eagles|Hotel California"
  ],
  "Dance ed elettronica": [
    "Gabry Ponte|La danza delle streghe","Corona|The Rhythm of the Night","Haddaway|What Is Love","Gala|Freed from Desire",
    "Ace of Base|All That She Wants","Dr. Alban|It's My Life","2 Unlimited|No Limit","Snap!|Rhythm Is a Dancer",
    "La Bouche|Be My Lover","Vengaboys|Boom, Boom, Boom, Boom!!","Alexia|Uh La La La","Robert Miles|Children",
    "Whigfield|Saturday Night","Daft Punk|One More Time","Daft Punk|Get Lucky","Avicii|Wake Me Up",
    "Avicii|Levels","David Guetta|Titanium","Calvin Harris|Summer","Bob Sinclar|Love Generation",
    "Benny Benassi|Satisfaction","Eric Prydz|Call on Me","Alice Deejay|Better Off Alone","Darude|Sandstorm",
    "Swedish House Mafia|Don't You Worry Child","Mr. Probz|Waves","Meduza|Piece of Your Heart","Bellini|Samba di Janeiro",
    "Mo-Do|Eins, Zwei, Polizei","Spiller|Groovejet (If This Ain't Love)","Modjo|Lady (Hear Me Tonight)"
  ],
  "Disco e funk": [
    "Pino D'Angiò|Ma quale idea","Barry White|Let the Music Play","Bee Gees|Stayin' Alive","ABBA|Dancing Queen",
    "ABBA|Mamma Mia","Gloria Gaynor|I Will Survive","Donna Summer|I Feel Love","Village People|Y.M.C.A.",
    "Boney M.|Rasputin","Boney M.|Daddy Cool","Earth, Wind & Fire|September","Chic|Le Freak",
    "Kool & the Gang|Celebration","Sister Sledge|We Are Family","The Jackson 5|I Want You Back","Stevie Wonder|Superstition",
    "James Brown|I Got You (I Feel Good)","Michael Jackson|Don't Stop 'Til You Get Enough","KC and the Sunshine Band|That's the Way (I Like It)","Diana Ross|I'm Coming Out",
    "Marvin Gaye & Tammi Terrell|Ain't No Mountain High Enough","Patrick Hernandez|Born to Be Alive","Baccara|Yes Sir, I Can Boogie","Cerrone|Supernature",
    "Lipps Inc.|Funkytown","The Trammps|Disco Inferno","Anita Ward|Ring My Bell"
  ],
  "Sigle TV e cartoni": [
    "Cristina D'Avena|Occhi di gatto","Cristina D'Avena|Kiss Me Licia","Cristina D'Avena|Mila e Shiro due cuori nella pallavolo","Cristina D'Avena|Pollon, Pollon combinaguai",
    "Cristina D'Avena|I Puffi sanno","Cristina D'Avena|Sailor Moon","Cristina D'Avena|Pokémon","Giorgio Vanni|Dragon Ball GT",
    "Giorgio Vanni|One Piece - Tutti all'arrembaggio!","I Cavalieri del Re|Lady Oscar","Superobots|Goldrake","Georgia Lepore|Holly e Benji due fuoriclasse",
    "Elton John|Can You Feel the Love Tonight","Phil Collins|You'll Be in My Heart","Idina Menzel|Let It Go","Ray Parker Jr.|Ghostbusters",
    "Kenny Loggins|Footloose","Irene Cara|Flashdance... What a Feeling","Bobby McFerrin|Don't Worry, Be Happy","The Rembrandts|I'll Be There for You"
  ]
};
