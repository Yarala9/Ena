/* ─────────────────────────────────────────────────────────────
   Ena course data — Georgian · English · Spanish
   Words:      georgian | english | spanish | picture
               (other correct answers separated with /)
   Sentences:  georgian ; other georgian || english ; other english || spanish ; other spanish
               (the first one is shown; the others are also accepted)
   lvl: 1 = beginner, 2 = intermediate, 3 = advanced
   tip.ka = note about Georgian, tip.es = note about Spanish (shown to English speakers)
   ───────────────────────────────────────────────────────────── */
window.ENA_ALPHA = [
 ['ა','a','like a in “father”','como la a de “casa”'],['ბ','b','like b in “bed”','como la b de “bebé”'],['გ','g','like g in “go”','como la g de “gato”'],['დ','d','like d in “dog”','como la d de “dedo”'],['ე','e','like e in “bed”','como la e de “mesa”'],['ვ','v','like v in “van”','como la v inglesa, con labios y dientes'],['ზ','z','like z in “zoo”','como una s zumbada, la z inglesa'],
 ['თ','t','t with a puff of air, as in “top”','t con un soplo de aire'],['ი','i','like i in “machine”','como la i de “isla”'],['კ',"k'",'a sharp k with no puff of air','una k seca, sin aire'],['ლ','l','like l in “lamp”','como la l de “luna”'],['მ','m','like m in “map”','como la m de “mamá”'],['ნ','n','like n in “no”','como la n de “no”'],['ო','o','like o in “more”','como la o de “oso”'],
 ['პ',"p'",'a sharp p with no puff of air','una p seca, sin aire'],['ჟ','zh','like s in “measure”','como la j francesa de “journal”'],['რ','r','a rolled r','una r vibrante, como en “pero”'],['ს','s','like s in “sun”','como la s de “sol”'],['ტ',"t'",'a sharp t with no puff of air','una t seca, sin aire'],['უ','u','like oo in “moon”','como la u de “luna”'],['ფ','p','p with a puff of air, as in “pot”','p con un soplo de aire'],
 ['ქ','k','k with a puff of air, as in “kite”','k con un soplo de aire'],['ღ','gh','a soft gargled r, like French r','como la r francesa, suave'],['ყ',"q'",'a deep, sharp k from the throat','una k profunda, desde la garganta'],['შ','sh','like sh in “ship”','como sh en inglés, “shop”'],['ჩ','ch','like ch in “church”','como la ch de “chico”'],['ც','ts','like ts in “cats”','como ts en “tsunami”'],['ძ','dz','like ds in “kids”','como ds, sonoro'],
 ['წ',"ts'",'a sharp ts with no puff of air','una ts seca, sin aire'],['ჭ',"ch'",'a sharp ch with no puff of air','una ch seca, sin aire'],['ხ','kh','like ch in Scottish “loch”','como la j de “jamón”'],['ჯ','j','like j in “jam”','como la j inglesa de “jam”'],['ჰ','h','like h in “hat”','una h suave y aspirada']
];

window.ENA_UNITS = [
{id:'abc',lvl:1,abc:1,n:{en:'The Georgian alphabet',ka:'ქართული ანბანი',es:'El alfabeto georgiano'},
 tip:{ka:'Georgian has its own script, Mkhedruli: 33 letters, no capital letters, and every letter always makes the same sound. Once you know the letters you can read any word aloud. Letters written with an apostrophe (k\', p\', t\', q\', ts\', ch\') are “ejectives”: say them sharply, with no puff of air.'}},

{id:'greet',lvl:1,n:{en:'Greetings',ka:'მისალმება',es:'Saludos'},
 tip:{ka:'გამარჯობა literally wishes someone victory; the friendly reply is გაგიმარჯოს. Georgian has no words for “a” or “the”, and a question usually looks just like a statement: only your voice rises.',es:'“Hola” works at any time of day. Questions and exclamations get an upside-down mark at the start: ¿Cómo estás? ¡Hola!'},
 words:`გამარჯობა|hello/hi|hola|🙋
ნახვამდის|goodbye/bye|adiós/chao|👋
მადლობა|thank you/thanks|gracias|🙏
გთხოვთ|please|por favor|🤲
კი|yes|sí|👍
არა|no|no|👎
დიახ|yes (polite)|sí (formal)|
ბოდიში|sorry/excuse me|perdón/lo siento|😔
კარგად|well/fine|bien|🙂
კარგი|good|bueno|👌
დილა|morning|la mañana|🌅
საღამო|evening|la tarde|🌆
ღამე|night|la noche|🌃`,
 sents:['გამარჯობა, როგორ ხარ? || Hello, how are you? ; Hi, how are you? || Hola, ¿cómo estás?',
 'კარგად ვარ, მადლობა. ; მადლობა, კარგად ვარ. || I am fine, thank you. ; I am fine, thanks. ; I am well, thank you. ; I am good, thank you. || Estoy bien, gracias. ; Bien, gracias.',
 'დილა მშვიდობისა! || Good morning! || ¡Buenos días!',
 'საღამო მშვიდობისა! || Good evening! || ¡Buenas tardes! ; ¡Buenas noches!',
 'ღამე მშვიდობისა! || Good night! || ¡Buenas noches!',
 'ბოდიში, არ ვიცი. || Sorry, I do not know. ; I am sorry, I do not know. || Perdón, no sé. ; Lo siento, no sé. ; Lo siento, no lo sé. ; Perdón, no lo sé.',
 'დიახ, მადლობა. ; კი, მადლობა. || Yes, thank you. ; Yes, thanks. || Sí, gracias.',
 'არა, მადლობა. || No, thank you. ; No, thanks. || No, gracias.',
 'ნახვამდის, ხვალამდე! || Goodbye, see you tomorrow! ; Bye, see you tomorrow! || Adiós, ¡hasta mañana! ; Adiós, hasta mañana.']},

{id:'people',lvl:1,n:{en:'People',ka:'ადამიანები',es:'Personas'},
 tip:{ka:'The verb “to be” goes at the end: მე სტუდენტი ვარ is literally “I student am”. “Is” is often just -ა added to the word: ექიმი → ექიმია (is a doctor). ის means he, she and it.',es:'Spanish has two verbs for “to be”: ser for what someone is (Soy estudiante) and estar for places and feelings (Estoy bien). You can usually drop yo, tú, él: Soy = I am.'},
 words:`მე|I|yo|
შენ|you|tú|
ის|he/she/it|él/ella|
ჩვენ|we|nosotros|
თქვენ|you (plural or polite)|usted/ustedes|
ისინი|they|ellos/ellas|
კაცი|man|el hombre|👨
ქალი|woman|la mujer|👩
ბიჭი|boy|el chico|👦
გოგო|girl|la chica|👧
ბავშვი|child/kid|el niño/la niña|🧒
მეგობარი|friend|el amigo/la amiga|🤝
მასწავლებელი|teacher|el profesor/la profesora|🧑‍🏫
სტუდენტი|student|el estudiante/la estudiante|🧑‍🎓
ექიმი|doctor|el médico/la médica|🧑‍⚕️
ადამიანი|person|la persona|🧍`,
 sents:['მე სტუდენტი ვარ. ; მე ვარ სტუდენტი. ; სტუდენტი ვარ. || I am a student. || Soy estudiante. ; Yo soy estudiante.',
 'ის ექიმია. ; ის არის ექიმი. || He is a doctor. ; She is a doctor. || Él es médico. ; Ella es médica. ; Es médico. ; Es médica.',
 'შენ ჩემი მეგობარი ხარ. ; შენ ხარ ჩემი მეგობარი. || You are my friend. || Eres mi amigo. ; Tú eres mi amigo. ; Eres mi amiga. ; Tú eres mi amiga.',
 'ჩვენ სტუდენტები ვართ. ; ჩვენ ვართ სტუდენტები. || We are students. || Somos estudiantes. ; Nosotros somos estudiantes.',
 'ეს ბიჭია. ; ეს არის ბიჭი. || This is a boy. ; It is a boy. || Es un chico. ; Este es un chico.',
 'ეს გოგოა. ; ეს არის გოგო. || This is a girl. ; It is a girl. || Es una chica. ; Esta es una chica.',
 'ის კარგი მასწავლებელია. || She is a good teacher. ; He is a good teacher. || Ella es una buena profesora. ; Él es un buen profesor. ; Es una buena profesora. ; Es un buen profesor.',
 'ისინი ჩემი მეგობრები არიან. || They are my friends. || Ellos son mis amigos. ; Son mis amigos. ; Ellas son mis amigas.',
 'კაცი და ქალი || A man and a woman ; The man and the woman || Un hombre y una mujer ; El hombre y la mujer']},

{id:'family',lvl:1,n:{en:'Family',ka:'ოჯახი',es:'La familia'},
 tip:{ka:'Careful: დედა is mother and მამა is father! Georgian has two verbs for “have”: მყავს for people and animals, მაქვს for things.',es:'Nouns are masculine or feminine: el hermano (brother), la hermana (sister). Tener = to have: tengo, tienes, tiene.'},
 words:`დედა|mother/mom|la madre/mamá|🤱
მამა|father/dad|el padre/papá|👨‍👧
ძმა|brother|el hermano|
და|sister|la hermana|
ბებია|grandmother/grandma|la abuela|👵
ბაბუა|grandfather/grandpa|el abuelo|👴
შვილი|child (son or daughter)|el hijo/la hija|
ოჯახი|family|la familia|👨‍👩‍👧
ცოლი|wife|la esposa|
ქმარი|husband|el esposo|
ბიძა|uncle|el tío|
დეიდა|aunt|la tía|
ბიძაშვილი|cousin|el primo/la prima|
ბავშვები|children/kids|los niños|`,
 sents:['ეს ჩემი დედაა. ; ეს არის ჩემი დედა. || This is my mother. ; This is my mom. || Esta es mi madre. ; Es mi madre. ; Esta es mi mamá.',
 'ჩემი მამა ექიმია. || My father is a doctor. ; My dad is a doctor. || Mi padre es médico. ; Mi papá es médico.',
 'მე მყავს ძმა. ; მყავს ძმა. || I have a brother. || Tengo un hermano. ; Yo tengo un hermano.',
 'მას ჰყავს და. || She has a sister. ; He has a sister. || Ella tiene una hermana. ; Él tiene una hermana. ; Tiene una hermana.',
 'ჩემი ოჯახი დიდია. || My family is big. ; My family is large. || Mi familia es grande.',
 'ბებია და ბაბუა || Grandmother and grandfather ; Grandma and grandpa || La abuela y el abuelo ; Abuela y abuelo',
 'ეს ჩემი ცოლია. ; ეს არის ჩემი ცოლი. || This is my wife. || Esta es mi esposa. ; Es mi esposa.',
 'ჩემი ქმარი მასწავლებელია. || My husband is a teacher. || Mi esposo es profesor.',
 'რამდენი შვილი გყავთ? || How many children do you have? || ¿Cuántos hijos tiene? ; ¿Cuántos hijos tienes? ; ¿Cuántos hijos tiene usted?']},

{id:'food',lvl:1,n:{en:'Food and drink',ka:'საჭმელი და სასმელი',es:'Comida y bebida'},
 tip:{ka:'მინდა = I want, გინდა = you want. მიყვარს (I love) is how you say you really like a food. Khachapuri is cheese bread; khinkali are dumplings.',es:'“Me encanta” = I love it (literally “it delights me”). Quiero = I want. Hot food “está caliente”: temperature uses estar.'},
 words:`წყალი|water|el agua|💧
პური|bread|el pan|🍞
ყველი|cheese|el queso|🧀
ხორცი|meat|la carne|🥩
ქათამი|chicken|el pollo|🍗
თევზი|fish|el pescado|🐟
ვაშლი|apple|la manzana|🍎
კვერცხი|egg|el huevo|🥚
ყავა|coffee|el café|☕
ჩაი|tea|el té|🍵
რძე|milk|la leche|🥛
ღვინო|wine|el vino|🍷
ხაჭაპური|khachapuri|el jachapuri|🫓
ხინკალი|khinkali|los jinkali|🥟`,
 sents:['მე მინდა წყალი. ; წყალი მინდა. ; მინდა წყალი. || I want water. ; I want some water. || Quiero agua. ; Yo quiero agua.',
 'მე მიყვარს ხაჭაპური. ; მიყვარს ხაჭაპური. || I love khachapuri. || Me encanta el jachapuri.',
 'ყავა ცხელია. || The coffee is hot. ; Coffee is hot. || El café está caliente.',
 'ჩაი გინდა? ; გინდა ჩაი? ; შენ ჩაი გინდა? || Do you want tea? ; Do you want some tea? ; Would you like tea? || ¿Quieres té? ; ¿Tú quieres té?',
 'ღვინო ძალიან კარგია. || The wine is very good. ; Wine is very good. || El vino es muy bueno. ; El vino está muy bueno.',
 'პური და ყველი || Bread and cheese || Pan y queso ; El pan y el queso',
 'მე ვჭამ ხინკალს. ; ხინკალს ვჭამ. ; მე ხინკალს ვჭამ. || I am eating khinkali. ; I eat khinkali. || Como jinkali. ; Yo como jinkali. ; Estoy comiendo jinkali.',
 'მე არ ვჭამ ხორცს. ; მე ხორცს არ ვჭამ. ; ხორცს არ ვჭამ. || I do not eat meat. || No como carne. ; Yo no como carne.',
 'ქათამი და თევზი || Chicken and fish || Pollo y pescado ; El pollo y el pescado']},

{id:'num',lvl:1,n:{en:'Numbers',ka:'რიცხვები',es:'Números'},
 tip:{ka:'After a number the noun stays singular: ორი ვაშლი is literally “two apple”. Georgian counts in twenties: ოცი = 20, ორმოცი = 40 (“two twenties”).',es:'Age uses tener: Tengo veinte años = I am twenty (literally “I have twenty years”). Uno becomes un before a masculine noun: un café.'},
 words:`ერთი|one|uno|1️⃣
ორი|two|dos|2️⃣
სამი|three|tres|3️⃣
ოთხი|four|cuatro|4️⃣
ხუთი|five|cinco|5️⃣
ექვსი|six|seis|6️⃣
შვიდი|seven|siete|7️⃣
რვა|eight|ocho|8️⃣
ცხრა|nine|nueve|9️⃣
ათი|ten|diez|🔟
თერთმეტი|eleven|once|
თორმეტი|twelve|doce|
ოცი|twenty|veinte|
ორმოცი|forty|cuarenta|
ასი|one hundred/hundred|cien|💯
ათასი|one thousand/thousand|mil|`,
 sents:['მე მაქვს ორი ვაშლი. ; მაქვს ორი ვაშლი. ; ორი ვაშლი მაქვს. || I have two apples. || Tengo dos manzanas. ; Yo tengo dos manzanas.',
 'სამი ბავშვი || Three children ; Three kids || Tres niños',
 'ერთი ყავა, გთხოვთ. || One coffee, please. ; A coffee, please. || Un café, por favor.',
 'ხუთი ლარი || Five lari || Cinco laris',
 'მე მყავს ორი ძმა. ; მყავს ორი ძმა. || I have two brothers. || Tengo dos hermanos. ; Yo tengo dos hermanos.',
 'ოთხი ჩაი და ერთი წყალი || Four teas and one water ; Four teas and a water || Cuatro tés y un agua',
 'მე ოცი წლის ვარ. ; ოცი წლის ვარ. || I am twenty years old. ; I am twenty. || Tengo veinte años. ; Yo tengo veinte años.']},

{id:'color',lvl:1,n:{en:'Colours and describing',ka:'ფერები და აღწერა',es:'Colores y descripciones'},
 tip:{ka:'Adjectives go before the noun and don\'t change: წითელი ვაშლი = red apple. To say something “is” red, add -ა: წითელია.',es:'Adjectives usually come after the noun and match it: la manzana roja, el gato negro, las casas bonitas.'},
 words:`ფერი|colour/color|el color|🎨
წითელი|red|rojo|🔴
ლურჯი|blue|azul|🔵
მწვანე|green|verde|🟢
ყვითელი|yellow|amarillo|🟡
თეთრი|white|blanco|⚪
შავი|black|negro|⚫
ნარინჯისფერი|orange|naranja|🟠
ყავისფერი|brown|marrón|🟤
ნაცრისფერი|grey/gray|gris|
დიდი|big/large|grande|🏔️
პატარა|small/little|pequeño|🤏
ლამაზი|beautiful/pretty|bonito/hermoso|😍
ახალი|new|nuevo|✨
ძველი|old|viejo/antiguo|🏚️
ცივი|cold|frío|🧊
ცხელი|hot|caliente|🥵`,
 sents:['ეს ვაშლი წითელია. || This apple is red. || Esta manzana es roja.',
 'ცა ლურჯია. || The sky is blue. ; Sky is blue. || El cielo es azul. ; El cielo está azul.',
 'წყალი ცივია. || The water is cold. ; Water is cold. || El agua está fría. ; El agua es fría.',
 'ჩემი მანქანა ახალია. || My car is new. || Mi coche es nuevo. ; Mi carro es nuevo.',
 'ეს სახლი ძალიან ლამაზია. || This house is very beautiful. ; This house is very pretty. || Esta casa es muy bonita. ; Esta casa es muy hermosa.',
 'პატარა შავი კატა || A small black cat ; A little black cat ; The small black cat ; The little black cat || Un gato negro pequeño ; Un pequeño gato negro ; Un gatito negro',
 'ძველი ქალაქი || The old city ; Old city ; The old town ; Old town || La ciudad vieja ; La ciudad antigua',
 'ჩემი საყვარელი ფერი მწვანეა. || My favorite color is green. ; My favourite colour is green. ; My favorite colour is green. ; My favourite color is green. || Mi color favorito es el verde. ; Mi color favorito es verde.']},

{id:'places',lvl:2,n:{en:'Places in town',ka:'ადგილები ქალაქში',es:'Lugares de la ciudad'},
 tip:{ka:'-ში means “in” or “at”: სახლი → სახლში (at home), თბილისი → თბილისში (in Tbilisi). Questions keep the normal word order.',es:'Location always uses estar: ¿Dónde está el hotel? “a + el” becomes al: Voy al mercado.'},
 words:`სახლი|house/home|la casa|🏠
ქალაქი|city/town|la ciudad|🏙️
სოფელი|village|el pueblo|🏡
ქუჩა|street|la calle|🛣️
სკოლა|school|la escuela|🏫
მაღაზია|shop/store|la tienda|🏪
ბაზარი|market/bazaar|el mercado|🧺
რესტორანი|restaurant|el restaurante|🍽️
სასტუმრო|hotel|el hotel|🏨
აეროპორტი|airport|el aeropuerto|🛫
საავადმყოფო|hospital|el hospital|🏥
ბანკი|bank|el banco|🏦
ეკლესია|church|la iglesia|⛪
პარკი|park|el parque|⛲
საქართველო|Georgia|Georgia|🇬🇪
ესპანეთი|Spain|España|🇪🇸
სად|where|dónde|
აქ|here|aquí|
იქ|there|allí/ahí|`,
 sents:['სად არის სასტუმრო? ; სასტუმრო სად არის? || Where is the hotel? || ¿Dónde está el hotel?',
 'თბილისი ლამაზი ქალაქია. || Tbilisi is a beautiful city. ; Tbilisi is a pretty city. || Tiflis es una ciudad bonita. ; Tbilisi es una ciudad bonita. ; Tiflis es una ciudad hermosa. ; Tbilisi es una ciudad hermosa.',
 'მე სახლში ვარ. ; სახლში ვარ. ; მე ვარ სახლში. || I am at home. ; I am home. || Estoy en casa. ; Yo estoy en casa.',
 'სკოლა იქ არის. ; სკოლა არის იქ. || The school is there. || La escuela está allí. ; La escuela está ahí.',
 'მე საქართველოში ვცხოვრობ. ; საქართველოში ვცხოვრობ. ; მე ვცხოვრობ საქართველოში. || I live in Georgia. || Vivo en Georgia. ; Yo vivo en Georgia.',
 'მაღაზია აქ არის. ; მაღაზია არის აქ. || The shop is here. ; The store is here. || La tienda está aquí.',
 'სად არის აეროპორტი? ; აეროპორტი სად არის? || Where is the airport? || ¿Dónde está el aeropuerto?',
 'ბაზარში მივდივარ. ; მე ბაზარში მივდივარ. || I am going to the market. || Voy al mercado. ; Yo voy al mercado.',
 'ბანკი დაკეტილია. || The bank is closed. || El banco está cerrado.']},

{id:'verbs',lvl:2,n:{en:'Everyday verbs',ka:'ყოველდღიური ზმნები',es:'Verbos cotidianos'},
 tip:{ka:'Most “I” verbs start with ვ-: ვჭამ, ვსვამ, ვწერ. In the present tense the object takes -ს: წიგნი → წიგნს. Languages as adverbs: ინგლისურად = in English.',es:'Regular verbs end in -o for “I”: hablo, como, escribo. “No” goes right before the verb: No entiendo.'},
 words:`ვჭამ|I eat|como|🍽️
ვსვამ|I drink|bebo|🥤
ვკითხულობ|I read|leo|📖
ვწერ|I write|escribo|✍️
ვლაპარაკობ|I speak|hablo|🗣️
ვმუშაობ|I work|trabajo|💼
ვსწავლობ|I learn/I study|aprendo/estudio|📚
მესმის|I understand/I hear|entiendo/oigo|👂
ვიცი|I know|sé|💡
ვხედავ|I see|veo|👀
ვთამაშობ|I play|juego|🎮
ვყიდულობ|I buy|compro|🛒
მივდივარ|I go/I am going|voy|🚶
მძინავს|I sleep/I am sleeping|duermo|😴
წიგნი|book|el libro|📕`,
 sents:['მე ვსწავლობ ქართულს. ; ვსწავლობ ქართულს. ; მე ქართულს ვსწავლობ. ; ქართულს ვსწავლობ. || I am learning Georgian. ; I learn Georgian. ; I study Georgian. ; I am studying Georgian. || Aprendo georgiano. ; Estoy aprendiendo georgiano. ; Estudio georgiano. ; Yo aprendo georgiano.',
 'მე ვლაპარაკობ ინგლისურად. ; ვლაპარაკობ ინგლისურად. ; მე ინგლისურად ვლაპარაკობ. ; ინგლისურად ვლაპარაკობ. || I speak English. || Hablo inglés. ; Yo hablo inglés.',
 'მე ვსვამ ყავას. ; ვსვამ ყავას. ; მე ყავას ვსვამ. ; ყავას ვსვამ. || I am drinking coffee. ; I drink coffee. || Bebo café. ; Tomo café. ; Estoy bebiendo café. ; Yo bebo café.',
 'მე ვკითხულობ წიგნს. ; ვკითხულობ წიგნს. ; მე წიგნს ვკითხულობ. ; წიგნს ვკითხულობ. || I am reading a book. ; I read a book. ; I am reading the book. || Leo un libro. ; Estoy leyendo un libro. ; Yo leo un libro.',
 'მე ვმუშაობ თბილისში. ; ვმუშაობ თბილისში. ; მე თბილისში ვმუშაობ. ; თბილისში ვმუშაობ. || I work in Tbilisi. ; I am working in Tbilisi. || Trabajo en Tiflis. ; Trabajo en Tbilisi. ; Yo trabajo en Tiflis.',
 'ქართული არ მესმის. ; მე ქართული არ მესმის. ; მე არ მესმის ქართული. ; არ მესმის ქართული. || I do not understand Georgian. || No entiendo georgiano. ; No entiendo el georgiano. ; Yo no entiendo georgiano.',
 'ინგლისურად ლაპარაკობ? ; შენ ინგლისურად ლაპარაკობ? ; ლაპარაკობ ინგლისურად? || Do you speak English? || ¿Hablas inglés? ; ¿Tú hablas inglés?',
 'მე ესპანურად ვლაპარაკობ. ; ესპანურად ვლაპარაკობ. ; მე ვლაპარაკობ ესპანურად. || I speak Spanish. || Hablo español. ; Yo hablo español.',
 'მე ვხედავ კატას. ; კატას ვხედავ. ; ვხედავ კატას. ; მე კატას ვხედავ. || I see a cat. ; I see the cat. || Veo un gato. ; Veo el gato. ; Yo veo un gato.',
 'ბავშვი თამაშობს. || The child is playing. ; The child plays. ; The kid is playing. || El niño juega. ; El niño está jugando. ; La niña juega.']},

{id:'time',lvl:2,n:{en:'Days and time',ka:'დღეები და დრო',es:'Días y hora'},
 tip:{ka:'The week starts on Sunday, კვირა (which also means “week”). Monday to Thursday are counted from Saturday: ორშაბათი is “two after Saturday”. Add -ს for “on”: ორშაბათს = on Monday.',es:'Weather uses hacer: hace frío, hace calor. Days aren\'t capitalised, and “on Monday” is el lunes. For the time, use son las: Son las cinco.'},
 words:`დღე|day|el día|📆
დღეს|today|hoy|📅
ხვალ|tomorrow|mañana|⏭️
გუშინ|yesterday|ayer|⏮️
ახლა|now|ahora|⏱️
ორშაბათი|Monday|el lunes|
სამშაბათი|Tuesday|el martes|
ოთხშაბათი|Wednesday|el miércoles|
ხუთშაბათი|Thursday|el jueves|
პარასკევი|Friday|el viernes|
შაბათი|Saturday|el sábado|
კვირა|Sunday/week|el domingo/la semana|
თვე|month|el mes|🗓️
წელი|year|el año|
საათი|hour/clock/watch|la hora/el reloj|⏰
წუთი|minute|el minuto|`,
 sents:['დღეს შაბათია. ; დღეს არის შაბათი. || Today is Saturday. ; It is Saturday today. || Hoy es sábado.',
 'ხვალ კვირაა. ; ხვალ არის კვირა. || Tomorrow is Sunday. || Mañana es domingo.',
 'დღეს ცივა. || It is cold today. ; Today it is cold. ; Today is cold. || Hoy hace frío.',
 'დღეს ცხელა. || It is hot today. ; Today it is hot. ; Today is hot. || Hoy hace calor.',
 'გუშინ პარასკევი იყო. ; გუშინ იყო პარასკევი. || Yesterday was Friday. ; It was Friday yesterday. || Ayer fue viernes. ; Ayer era viernes.',
 'ორშაბათს ვმუშაობ. ; ორშაბათს მე ვმუშაობ. ; მე ორშაბათს ვმუშაობ. || I work on Monday. ; On Monday I work. ; I work on Mondays. ; I am working on Monday. || Trabajo el lunes. ; El lunes trabajo. ; Trabajo los lunes.',
 'რომელი საათია? || What time is it? || ¿Qué hora es?',
 'ახლა ხუთი საათია. || It is five o\'clock now. ; Now it is five o\'clock. ; It is five now. || Ahora son las cinco. ; Son las cinco.',
 'ერთ კვირაში || In one week ; In a week || En una semana']},

{id:'ask',lvl:2,n:{en:'Questions and shopping',ka:'კითხვები და ყიდვა',es:'Preguntas y compras'},
 tip:{ka:'რა გქვია? is the everyday way to ask someone\'s name. რა ღირს? (how much is it?) is the phrase you\'ll use most at the market.',es:'Question words carry an accent: qué, quién, dónde, cuándo, cómo, cuánto. ¿Cómo te llamas? literally means “How do you call yourself?”'},
 words:`რა|what|qué|
ვინ|who|quién|
როდის|when|cuándo|
რატომ|why|por qué|🤔
როგორ|how|cómo|
რამდენი|how much/how many|cuánto/cuántos|
რომელი|which|cuál|
სახელი|name|el nombre|📛
ფასი|price|el precio|🏷️
ფული|money|el dinero|💰
ძვირი|expensive|caro|💎
იაფი|cheap|barato|🪙`,
 sents:['რა გქვია? ; შენ რა გქვია? || What is your name? || ¿Cómo te llamas? ; ¿Cuál es tu nombre?',
 'მე მქვია ნინო. ; მქვია ნინო. ; მე ნინო მქვია. ; ჩემი სახელია ნინო. || My name is Nino. ; I am Nino. ; I am called Nino. || Me llamo Nino. ; Mi nombre es Nino. ; Soy Nino.',
 'ეს რა არის? ; რა არის ეს? || What is this? || ¿Qué es esto?',
 'ვინ არის ის? ; ის ვინ არის? || Who is he? ; Who is she? || ¿Quién es él? ; ¿Quién es ella? ; ¿Quién es?',
 'რა ღირს? || How much does it cost? ; How much is it? ; What does it cost? || ¿Cuánto cuesta?',
 'ეს ძალიან ძვირია. || This is very expensive. ; It is very expensive. || Esto es muy caro. ; Es muy caro.',
 'რატომ არა? || Why not? || ¿Por qué no?',
 'სად ცხოვრობ? ; შენ სად ცხოვრობ? || Where do you live? || ¿Dónde vives? ; ¿Dónde vives tú?',
 'საიდან ხარ? ; შენ საიდან ხარ? || Where are you from? || ¿De dónde eres?',
 'მე ესპანეთიდან ვარ. ; ესპანეთიდან ვარ. || I am from Spain. || Soy de España. ; Yo soy de España.']},

{id:'home',lvl:2,n:{en:'At home',ka:'სახლში',es:'En casa'},
 tip:{ka:'Place words take -ზე for “on”: მაგიდა → მაგიდაზე (on the table). Add -ა to say “is on”: მაგიდაზეა.',es:'Hay = there is / there are. “On the table” is en la mesa or sobre la mesa.'},
 words:`ოთახი|room|la habitación|
სამზარეულო|kitchen|la cocina|🍳
საძინებელი|bedroom|el dormitorio|
აბაზანა|bathroom|el baño|🛁
ფანჯარა|window|la ventana|🪟
კარი|door|la puerta|🚪
მაგიდა|table|la mesa|
სკამი|chair|la silla|🪑
საწოლი|bed|la cama|🛏️
დივანი|sofa/couch|el sofá|🛋️
მაცივარი|fridge/refrigerator|la nevera/el refrigerador|
ტელევიზორი|television/TV|la televisión|📺
ტელეფონი|phone|el teléfono|📱
გასაღები|key|la llave|🔑
ბინა|apartment/flat|el apartamento/el piso|`,
 sents:['ჩემი ბინა პატარაა. || My apartment is small. ; My flat is small. || Mi apartamento es pequeño. ; Mi piso es pequeño.',
 'სამზარეულო დიდია. || The kitchen is big. ; The kitchen is large. || La cocina es grande.',
 'სად არის გასაღები? ; გასაღები სად არის? || Where is the key? || ¿Dónde está la llave?',
 'კატა საწოლზეა. ; კატა საწოლზე არის. || The cat is on the bed. || El gato está en la cama. ; El gato está sobre la cama.',
 'ფანჯარა ღიაა. ; ფანჯარა ღია არის. || The window is open. || La ventana está abierta.',
 'კარი დაკეტილია. || The door is locked. ; The door is closed. || La puerta está cerrada. ; La puerta está cerrada con llave.',
 'ტელეფონი მაგიდაზეა. ; ტელეფონი მაგიდაზე არის. || The phone is on the table. || El teléfono está en la mesa. ; El teléfono está sobre la mesa.',
 'ჩემს ოთახში ორი ფანჯარაა. || There are two windows in my room. ; My room has two windows. || Hay dos ventanas en mi habitación. ; Mi habitación tiene dos ventanas.']},

{id:'body',lvl:2,n:{en:'Body and health',ka:'სხეული და ჯანმრთელობა',es:'Cuerpo y salud'},
 tip:{ka:'“It hurts me” is მტკივა, with the body part first: თავი მტკივა = my head hurts. მჭირდება = I need.',es:'“My head hurts” is Me duele la cabeza: Spanish uses la, not mi, for parts of your own body.'},
 words:`თავი|head|la cabeza|🙆
თვალი|eye|el ojo|👁️
ყური|ear|la oreja|👂
ცხვირი|nose|la nariz|👃
პირი|mouth|la boca|👄
ხელი|hand/arm|la mano/el brazo|✋
ფეხი|foot/leg|el pie/la pierna|🦶
თმა|hair|el pelo/el cabello|💇
კბილი|tooth|el diente|🦷
გული|heart|el corazón|❤️
ავად|sick/ill|enfermo|🤒
ტკივილი|pain|el dolor|🤕
წამალი|medicine|la medicina/el medicamento|💊`,
 sents:['თავი მტკივა. ; მე თავი მტკივა. || My head hurts. ; I have a headache. || Me duele la cabeza. ; Tengo dolor de cabeza.',
 'ავად ვარ. ; მე ავად ვარ. || I am sick. ; I am ill. || Estoy enfermo. ; Estoy enferma.',
 'მას ლურჯი თვალები აქვს. ; მას აქვს ლურჯი თვალები. || She has blue eyes. ; He has blue eyes. || Ella tiene los ojos azules. ; Él tiene los ojos azules. ; Tiene los ojos azules.',
 'ფეხი მტკივა. || My leg hurts. ; My foot hurts. || Me duele la pierna. ; Me duele el pie.',
 'ექიმი მჭირდება. ; მე ექიმი მჭირდება. || I need a doctor. || Necesito un médico. ; Necesito un doctor.',
 'ხელები დაიბანე! || Wash your hands! || ¡Lávate las manos!',
 'მას გრძელი თმა აქვს. ; გრძელი თმა აქვს. || She has long hair. ; He has long hair. || Tiene el pelo largo. ; Ella tiene el pelo largo. ; Él tiene el pelo largo.']},

{id:'clothes',lvl:2,n:{en:'Clothes',ka:'ტანსაცმელი',es:'La ropa'},
 tip:{ka:'აცვია means “is wearing” (clothes). ფეხსაცმელი means shoes in general, even more than one pair.',es:'Llevar = to wear: Lleva una chaqueta. Demasiado = too (much): demasiado grande.'},
 words:`ტანსაცმელი|clothes|la ropa|🧺
პერანგი|shirt|la camisa|👔
მაისური|T-shirt|la camiseta|👕
შარვალი|trousers/pants|los pantalones|👖
კაბა|dress|el vestido|👗
ქურთუკი|jacket/coat|la chaqueta/el abrigo|🧥
ფეხსაცმელი|shoes|los zapatos|👟
ქუდი|hat|el sombrero/el gorro|🎩
წინდა|sock|el calcetín|🧦
ჩანთა|bag|el bolso/la bolsa|👜
სათვალე|glasses|las gafas/los lentes|👓
ზომა|size|la talla|📏`,
 sents:['ეს კაბა ძალიან ლამაზია. || This dress is very beautiful. ; This dress is very pretty. || Este vestido es muy bonito.',
 'მე მინდა ახალი ფეხსაცმელი. ; ახალი ფეხსაცმელი მინდა. ; მინდა ახალი ფეხსაცმელი. || I want new shoes. || Quiero zapatos nuevos. ; Quiero unos zapatos nuevos.',
 'ეს ქურთუკი რა ღირს? ; რა ღირს ეს ქურთუკი? || How much is this jacket? ; How much does this jacket cost? ; How much is this coat? || ¿Cuánto cuesta esta chaqueta? ; ¿Cuánto cuesta este abrigo?',
 'მას შავი შარვალი აცვია. || He is wearing black trousers. ; He is wearing black pants. ; She is wearing black trousers. ; She is wearing black pants. || Lleva pantalones negros. ; Él lleva pantalones negros. ; Ella lleva pantalones negros.',
 'ეს პერანგი ძალიან დიდია. || This shirt is very big. ; This shirt is too big. || Esta camisa es muy grande. ; Esta camisa es demasiado grande.',
 'სად არის ჩემი ჩანთა? ; ჩემი ჩანთა სად არის? || Where is my bag? || ¿Dónde está mi bolso? ; ¿Dónde está mi bolsa?',
 'სათვალე მჭირდება. ; მე სათვალე მჭირდება. || I need glasses. || Necesito gafas. ; Necesito lentes.']},

{id:'weather',lvl:2,n:{en:'Weather and seasons',ka:'ამინდი და სეზონები',es:'El tiempo y las estaciones'},
 tip:{ka:'Weather verbs need no “it”: წვიმს = it rains, თოვს = it snows. -ში on seasons means “in”: ზაფხულში = in summer.',es:'Llueve = it rains, nieva = it snows, hace sol = it\'s sunny. Seasons take the article: el verano, but “in summer” is en verano.'},
 words:`ამინდი|weather|el tiempo/el clima|🌤️
მზე|sun|el sol|☀️
წვიმა|rain|la lluvia|🌧️
თოვლი|snow|la nieve|❄️
ქარი|wind|el viento|💨
ღრუბელი|cloud|la nube|☁️
ზამთარი|winter|el invierno|⛄
გაზაფხული|spring|la primavera|🌷
ზაფხული|summer|el verano|🏖️
შემოდგომა|autumn/fall|el otoño|🍂
სეზონი|season|la estación|
თბილი|warm|cálido/templado|🌡️
ცა|sky|el cielo|🌌`,
 sents:['დღეს წვიმს. || It is raining today. ; Today it is raining. ; It rains today. || Hoy llueve. ; Hoy está lloviendo.',
 'ახლა თოვს. || It is snowing now. ; Now it is snowing. || Ahora nieva. ; Ahora está nevando.',
 'დღეს მზიანი ამინდია. || It is sunny today. ; Today it is sunny. ; The weather is sunny today. || Hoy hace sol. ; Hoy está soleado.',
 'ზაფხულში ცხელა. || It is hot in summer. ; In summer it is hot. ; It is hot in the summer. || En verano hace calor. ; Hace calor en verano.',
 'ზამთარში ცივა. || It is cold in winter. ; In winter it is cold. ; It is cold in the winter. || En invierno hace frío. ; Hace frío en invierno.',
 'ძლიერი ქარია. || There is a strong wind. ; The wind is strong. ; It is very windy. || Hay un viento fuerte. ; Hace mucho viento.',
 'შემოდგომა ჩემი საყვარელი სეზონია. || Autumn is my favorite season. ; Fall is my favorite season. ; Autumn is my favourite season. ; Fall is my favourite season. || El otoño es mi estación favorita.']},

{id:'animals',lvl:2,n:{en:'Animals',ka:'ცხოველები',es:'Animales'},
 tip:{ka:'Animal sounds are verbs: ძაღლი ყეფს (barks), ჩიტი მღერის (sings). სძინავს = is asleep.',es:'The -ando / -iendo form works like English -ing: está durmiendo = is sleeping, está cantando = is singing.'},
 words:`ძაღლი|dog|el perro|🐕
კატა|cat|el gato|🐈
ცხენი|horse|el caballo|🐎
ძროხა|cow|la vaca|🐄
ცხვარი|sheep|la oveja|🐑
ღორი|pig|el cerdo|🐖
ჩიტი|bird|el pájaro|🐦
თაგვი|mouse|el ratón|🐭
დათვი|bear|el oso|🐻
მგელი|wolf|el lobo|🐺
მელა|fox|el zorro|🦊
კურდღელი|rabbit/hare|el conejo|🐇
ლომი|lion|el león|🦁
სპილო|elephant|el elefante|🐘
ცხოველი|animal|el animal|🐾`,
 sents:['მე მყავს ძაღლი. ; მყავს ძაღლი. ; ძაღლი მყავს. || I have a dog. || Tengo un perro. ; Yo tengo un perro.',
 'კატას სძინავს. || The cat is sleeping. ; The cat sleeps. || El gato duerme. ; El gato está durmiendo.',
 'ძაღლი ყეფს. || The dog is barking. ; The dog barks. || El perro ladra. ; El perro está ladrando.',
 'ჩიტი მღერის. || The bird is singing. ; The bird sings. || El pájaro canta. ; El pájaro está cantando.',
 'ტყეში დათვი ცხოვრობს. || A bear lives in the forest. ; The bear lives in the forest. || Un oso vive en el bosque. ; El oso vive en el bosque.',
 'სპილო ძალიან დიდია. || The elephant is very big. ; The elephant is very large. || El elefante es muy grande.',
 'ცხენი სწრაფია. || The horse is fast. || El caballo es rápido.',
 'ძროხები და ცხვრები || Cows and sheep ; The cows and the sheep || Vacas y ovejas ; Las vacas y las ovejas']},

{id:'travel',lvl:3,n:{en:'Travel and directions',ka:'მოგზაურობა',es:'Viajes y direcciones'},
 tip:{ka:'მარცხნივ = to the left, მარჯვნივ = to the right, პირდაპირ = straight ahead. -მდე means “to / until”: ბათუმამდე = to Batumi.',es:'a la izquierda = to the left, a la derecha = to the right, todo recto = straight on. Perdí = I lost (past tense).'},
 words:`მატარებელი|train|el tren|🚆
ავტობუსი|bus|el autobús|🚌
ტაქსი|taxi|el taxi|🚕
მანქანა|car|el coche/el carro|🚗
თვითმფრინავი|plane/airplane|el avión|✈️
მეტრო|metro/subway|el metro|🚇
სადგური|station|la estación|🚉
ბილეთი|ticket|el billete/el boleto|🎫
პასპორტი|passport|el pasaporte|🛂
ჩემოდანი|suitcase|la maleta|🧳
რუკა|map|el mapa|🗺️
მარცხნივ|left/to the left|a la izquierda|⬅️
მარჯვნივ|right/to the right|a la derecha|➡️
პირდაპირ|straight ahead/straight|todo recto|⬆️
შორს|far|lejos|
ახლოს|near/close|cerca|`,
 sents:['სად არის მეტროს სადგური? ; მეტროს სადგური სად არის? || Where is the metro station? ; Where is the subway station? || ¿Dónde está la estación de metro?',
 'ერთი ბილეთი ბათუმამდე, გთხოვთ. || One ticket to Batumi, please. ; A ticket to Batumi, please. || Un billete a Batumi, por favor. ; Un boleto a Batumi, por favor. ; Un billete para Batumi, por favor.',
 'ჩემი პასპორტი დავკარგე. ; პასპორტი დავკარგე. || I lost my passport. ; I have lost my passport. || Perdí mi pasaporte. ; He perdido mi pasaporte.',
 'მოუხვიე მარცხნივ. ; მარცხნივ მოუხვიე. || Turn left. || Gira a la izquierda. ; Dobla a la izquierda.',
 'აეროპორტი შორს არის? ; აეროპორტი შორსაა? || Is the airport far? || ¿El aeropuerto está lejos? ; ¿Está lejos el aeropuerto?',
 'სადგური ახლოს არის. ; სადგური ახლოსაა. || The station is close. ; The station is near. ; The station is nearby. || La estación está cerca.',
 'ტაქსი მჭირდება. ; მე ტაქსი მჭირდება. || I need a taxi. || Necesito un taxi.',
 'მატარებელი ათ საათზე გადის. || The train leaves at ten o\'clock. ; The train leaves at ten. || El tren sale a las diez.']},

{id:'work',lvl:3,n:{en:'Work and school',ka:'სამსახური და სწავლა',es:'Trabajo y estudios'},
 tip:{ka:'სამსახური is both “job” and “workplace”: სამსახურში ვარ = I am at work. Times use -ზე: სამ საათზე = at three o\'clock.',es:'Hice = I did, from the irregular verb hacer. “At three o\'clock” is a las tres.'},
 words:`სამსახური|job/work|el trabajo|🧑‍💼
ოფისი|office|la oficina|🏢
კომპიუტერი|computer|la computadora/el ordenador|💻
კალამი|pen|el bolígrafo/la pluma|🖊️
ქაღალდი|paper|el papel|📄
გაკვეთილი|lesson|la lección|📝
გამოცდა|exam/test|el examen|📋
უნივერსიტეტი|university|la universidad|🎓
კოლეგა|colleague|el colega/la colega|
უფროსი|boss|el jefe/la jefa|
შეხვედრა|meeting|la reunión|
ხელფასი|salary/wage|el sueldo/el salario|💵
დავალება|homework/task|la tarea|`,
 sents:['მე სამსახურში ვარ. ; სამსახურში ვარ. || I am at work. || Estoy en el trabajo. ; Estoy trabajando.',
 'ხვალ გამოცდა მაქვს. ; ხვალ მაქვს გამოცდა. || I have an exam tomorrow. ; Tomorrow I have an exam. ; I have a test tomorrow. || Mañana tengo un examen. ; Tengo un examen mañana.',
 'ჩემი უფროსი კარგი ადამიანია. || My boss is a good person. || Mi jefe es una buena persona. ; Mi jefa es una buena persona.',
 'შეხვედრა სამ საათზეა. || The meeting is at three o\'clock. ; The meeting is at three. || La reunión es a las tres.',
 'მე უნივერსიტეტში ვსწავლობ. ; უნივერსიტეტში ვსწავლობ. || I study at university. ; I study at the university. ; I am studying at university. || Estudio en la universidad. ; Yo estudio en la universidad.',
 'დავალება გავაკეთე. || I did the homework. ; I did my homework. ; I have done my homework. || Hice la tarea. ; Ya hice la tarea. ; Hice los deberes.',
 'კომპიუტერი არ მუშაობს. || The computer does not work. ; The computer is not working. || La computadora no funciona. ; El ordenador no funciona.',
 'კალამი გაქვს? ; გაქვს კალამი? || Do you have a pen? || ¿Tienes un bolígrafo? ; ¿Tienes una pluma?']},

{id:'feel',lvl:3,n:{en:'Feelings',ka:'გრძნობები',es:'Sentimientos'},
 tip:{ka:'Feelings are adjectives with ვარ: ბედნიერი ვარ = I am happy. Hunger is a verb: მშია = I am hungry.',es:'Feelings use estar: estoy cansado, estoy triste. Hunger uses tener: tengo hambre.'},
 words:`ბედნიერი|happy|feliz|😄
სევდიანი|sad|triste|😢
დაღლილი|tired|cansado|😩
მშიერი|hungry|hambriento|😋
გაბრაზებული|angry|enojado/enfadado|😠
შეშინებული|scared/afraid|asustado|😨
მოსაწყენი|boring|aburrido|🥱
ნერვიული|nervous|nervioso|😬
მეგობრული|friendly|amable/simpático|🤗
ჭკვიანი|smart/clever|inteligente|🧠
მხიარული|cheerful/fun|alegre|🥳
სიყვარული|love|el amor|💕`,
 sents:['მე ძალიან ბედნიერი ვარ. ; ძალიან ბედნიერი ვარ. || I am very happy. || Estoy muy feliz. ; Soy muy feliz.',
 'დაღლილი ვარ. ; მე დაღლილი ვარ. || I am tired. || Estoy cansado. ; Estoy cansada.',
 'ძალიან მშია. ; მე ძალიან მშია. || I am very hungry. || Tengo mucha hambre.',
 'რატომ ხარ სევდიანი? ; შენ რატომ ხარ სევდიანი? || Why are you sad? || ¿Por qué estás triste?',
 'ის ძალიან ჭკვიანია. || She is very smart. ; He is very smart. ; She is very clever. ; He is very clever. || Ella es muy inteligente. ; Él es muy inteligente. ; Es muy inteligente.',
 'ეს ფილმი მოსაწყენია. || This movie is boring. ; This film is boring. || Esta película es aburrida.',
 'ნუ ნერვიულობ! || Do not worry! || ¡No te preocupes!',
 'მიყვარხარ. || I love you. || Te quiero. ; Te amo.']},

{id:'nature',lvl:3,n:{en:'Nature',ka:'ბუნება',es:'La naturaleza'},
 tip:{ka:'ბევრი (many) takes a singular noun: ბევრი მთა = many mountains. Add -ა for “there are”: ბევრი მთაა.',es:'Hay muchas montañas = there are many mountains. Mucho changes to match: muchos árboles, muchas estrellas.'},
 words:`მთა|mountain|la montaña|⛰️
ზღვა|sea|el mar|🌊
მდინარე|river|el río|🏞️
ტბა|lake|el lago|
ტყე|forest|el bosque|🌲
ხე|tree|el árbol|🌳
ყვავილი|flower|la flor|🌸
ბალახი|grass|la hierba|🌿
ქვა|stone/rock|la piedra|🪨
მიწა|earth/ground/land|la tierra|🌍
ვარსკვლავი|star|la estrella|⭐
მთვარე|moon|la luna|🌙
ცეცხლი|fire|el fuego|🔥`,
 sents:['საქართველოში ბევრი მთაა. || There are many mountains in Georgia. ; Georgia has many mountains. || Hay muchas montañas en Georgia. ; Georgia tiene muchas montañas.',
 'ზღვა თბილია. || The sea is warm. || El mar está cálido. ; El mar está templado.',
 'მდინარე ძალიან გრძელია. || The river is very long. || El río es muy largo.',
 'ტყეში ბევრი ხეა. || There are many trees in the forest. ; The forest has many trees. || Hay muchos árboles en el bosque. ; El bosque tiene muchos árboles.',
 'ეს ყვავილი ძალიან ლამაზია. || This flower is very beautiful. ; This flower is very pretty. || Esta flor es muy bonita. ; Esta flor es muy hermosa.',
 'ცაზე ბევრი ვარსკვლავია. || There are many stars in the sky. || Hay muchas estrellas en el cielo.',
 'ეს მთა ძალიან მაღალია. || This mountain is very high. ; This mountain is very tall. || Esta montaña es muy alta.']},

{id:'hobby',lvl:3,n:{en:'Hobbies and sports',ka:'ჰობი და სპორტი',es:'Aficiones y deportes'},
 tip:{ka:'მიყვარს and მომწონს (I love / I like) treat the thing you like as the subject. Instruments use ვუკრავ: გიტარაზე ვუკრავ = I play the guitar.',es:'Jugar is for games and sports (juego al fútbol); tocar is for instruments (toco la guitarra).'},
 words:`სპორტი|sport/sports|el deporte|🏅
ფეხბურთი|football/soccer|el fútbol|⚽
კალათბურთი|basketball|el baloncesto/el básquetbol|🏀
ცურვა|swimming|la natación|🏊
მუსიკა|music|la música|🎵
სიმღერა|song|la canción|🎤
ცეკვა|dance/dancing|el baile|💃
ფილმი|film/movie|la película|🎬
თამაში|game|el juego|🎲
ფოტო|photo|la foto|📷
ხატვა|drawing/painting|el dibujo|🎨
გიტარა|guitar|la guitarra|🎸`,
 sents:['მე მიყვარს ფეხბურთი. ; მიყვარს ფეხბურთი. || I love football. ; I love soccer. || Me encanta el fútbol.',
 'ის კარგად ცეკვავს. || She dances well. ; He dances well. || Ella baila bien. ; Él baila bien. ; Baila bien.',
 'მე გიტარაზე ვუკრავ. ; გიტარაზე ვუკრავ. || I play the guitar. ; I play guitar. || Toco la guitarra. ; Yo toco la guitarra.',
 'ფილმს ვუყურებთ. || We are watching a film. ; We are watching a movie. ; We watch a movie. || Vemos una película. ; Estamos viendo una película.',
 'რა გიყვარს? ; შენ რა გიყვარს? || What do you love? ; What do you like? || ¿Qué te gusta? ; ¿Qué te encanta?',
 'შაბათს ფეხბურთს ვთამაშობთ. || We play football on Saturday. ; We play soccer on Saturday. ; On Saturday we play football. || El sábado jugamos al fútbol. ; Jugamos al fútbol el sábado.',
 'ქართული მუსიკა ძალიან ლამაზია. || Georgian music is very beautiful. || La música georgiana es muy bonita. ; La música georgiana es muy hermosa.',
 'ცურვა მიყვარს. ; მე ცურვა მიყვარს. || I love swimming. || Me encanta nadar. ; Me encanta la natación.']},

{id:'rest',lvl:3,n:{en:'At the restaurant',ka:'რესტორანში',es:'En el restaurante'},
 tip:{ka:'გაუმარჯოს! is the classic toast. გარეშე = without, and it comes after the noun: შაქრის გარეშე = without sugar.',es:'La cuenta = the bill. Está rico = it tastes good. ¡Salud! = cheers.'},
 words:`მენიუ|menu|el menú/la carta|📜
ანგარიში|bill/check|la cuenta|🧾
მიმტანი|waiter/waitress|el camarero/el mesero|🤵
სალათი|salad|la ensalada|🥗
სუპი|soup|la sopa|🍲
ბოსტნეული|vegetables|las verduras|🥦
ხილი|fruit|la fruta|🍇
შაქარი|sugar|el azúcar|🍬
მარილი|salt|la sal|🧂
ლუდი|beer|la cerveza|🍺
ტკბილი|sweet|dulce|🍰
გემრიელი|tasty/delicious|rico/delicioso|😋
ცხარე|spicy|picante|🌶️
ვეგეტარიანელი|vegetarian|vegetariano|🥕`,
 sents:['მენიუ, გთხოვთ. || The menu, please. ; Menu, please. || El menú, por favor. ; La carta, por favor.',
 'ანგარიში, გთხოვთ. || The bill, please. ; The check, please. || La cuenta, por favor.',
 'ეს ძალიან გემრიელია. || This is very tasty. ; It is very tasty. ; This is delicious. ; It is delicious. || Esto está muy rico. ; Está muy rico. ; Esto está delicioso.',
 'მე ვეგეტარიანელი ვარ. ; ვეგეტარიანელი ვარ. || I am vegetarian. ; I am a vegetarian. || Soy vegetariano. ; Soy vegetariana.',
 'ცხარეა? || Is it spicy? || ¿Es picante? ; ¿Está picante?',
 'ერთი ლუდი და ერთი სალათი, გთხოვთ. || One beer and one salad, please. ; A beer and a salad, please. || Una cerveza y una ensalada, por favor.',
 'შაქრის გარეშე, გთხოვთ. || Without sugar, please. ; No sugar, please. || Sin azúcar, por favor.',
 'გაუმარჯოს! ; გაგიმარჯოთ! || Cheers! || ¡Salud!']},

{id:'past',lvl:3,n:{en:'Talking about the past',ka:'წარსული',es:'Hablar del pasado'},
 tip:{ka:'Finished actions use the aorist: ვჭამე (I ate), წავედი (I went), ვიყიდე (I bought). In this tense the object has no -ს: ხინკალი ვჭამე.',es:'The preterite is for finished actions: comí (I ate), fui (I went), compré (I bought). Ya = already, todavía no = not yet.'},
 words:`ვიყავი|I was|estuve/estaba|
ვჭამე|I ate|comí|
დავლიე|I drank|bebí|
წავედი|I went|fui|
ვნახე|I saw|vi|
ვიყიდე|I bought|compré|
დავწერე|I wrote|escribí|
ვთქვი|I said|dije|
გავიგე|I heard/I understood|oí/entendí|
დავიძინე|I slept|dormí|
შარშან|last year|el año pasado|
უკვე|already|ya|
ჯერ|yet/still|todavía|`,
 sents:['გუშინ ხინკალი ვჭამე. ; გუშინ ვჭამე ხინკალი. ; მე გუშინ ხინკალი ვჭამე. || Yesterday I ate khinkali. ; I ate khinkali yesterday. || Ayer comí jinkali. ; Comí jinkali ayer.',
 'გუშინ კინოში წავედი. ; გუშინ წავედი კინოში. || Yesterday I went to the cinema. ; I went to the cinema yesterday. ; Yesterday I went to the movies. ; I went to the movies yesterday. || Ayer fui al cine. ; Fui al cine ayer.',
 'ეს ფილმი უკვე ვნახე. || I have already seen this film. ; I already saw this movie. ; I have already seen this movie. ; I already saw this film. || Ya vi esta película. ; Ya he visto esta película.',
 'ახალი ტელეფონი ვიყიდე. ; ვიყიდე ახალი ტელეფონი. || I bought a new phone. || Compré un teléfono nuevo.',
 'შარშან ესპანეთში ვიყავი. ; შარშან ვიყავი ესპანეთში. || Last year I was in Spain. ; I was in Spain last year. || El año pasado estuve en España. ; Estuve en España el año pasado.',
 'წერილი დავწერე. ; დავწერე წერილი. || I wrote a letter. || Escribí una carta.',
 'კარგად დავიძინე. || I slept well. || Dormí bien.',
 'რა თქვი? ; შენ რა თქვი? || What did you say? || ¿Qué dijiste?',
 'ჯერ არ მიჭამია. || I have not eaten yet. || Todavía no he comido. ; Aún no he comido.']},

{id:'future',lvl:3,n:{en:'Plans and the future',ka:'გეგმები და მომავალი',es:'Planes y futuro'},
 tip:{ka:'Many verbs form the future with a prefix: ვწერ → დავწერ (I will write). Others change more: ვყიდულობ → ვიყიდი (I will buy). მომავალ კვირას = next week.',es:'Add -é to the infinitive for “I will”: compraré, aprenderé. In speech “voy a + verb” is very common: Voy a comprar.'},
 words:`ვიქნები|I will be|estaré/seré|
შევჭამ|I will eat|comeré|
დავლევ|I will drink|beberé|
წავალ|I will go|iré|
ვნახავ|I will see|veré|
ვიყიდი|I will buy|compraré|
დავწერ|I will write|escribiré|
ვისწავლი|I will learn|aprenderé|
დაგირეკავ|I will call you|te llamaré|📞
მომავალი|next/future|próximo|
გეგმა|plan|el plan|🗒️
შვებულება|vacation/holiday|las vacaciones|🏝️
ალბათ|probably|probablemente|`,
 sents:['ხვალ დაგირეკავ. ; დაგირეკავ ხვალ. || I will call you tomorrow. || Mañana te llamo. ; Te llamaré mañana. ; Mañana te llamaré.',
 'მომავალ კვირას ბათუმში წავალ. ; მომავალ კვირას წავალ ბათუმში. || Next week I will go to Batumi. ; I will go to Batumi next week. ; I am going to Batumi next week. || La próxima semana iré a Batumi. ; Iré a Batumi la próxima semana. ; La semana que viene voy a Batumi.',
 'ზაფხულში ქართულს ვისწავლი. || In summer I will learn Georgian. ; I will learn Georgian in summer. ; I will learn Georgian in the summer. || En verano aprenderé georgiano. ; Aprenderé georgiano en verano.',
 'ხვალ სახლში ვიქნები. || Tomorrow I will be at home. ; I will be at home tomorrow. ; I will be home tomorrow. || Mañana estaré en casa. ; Estaré en casa mañana.',
 'ალბათ ახალ მანქანას ვიყიდი. || I will probably buy a new car. ; Probably I will buy a new car. || Probablemente compraré un coche nuevo. ; Probablemente compraré un carro nuevo.',
 'რას გააკეთებ შაბათს? ; შაბათს რას გააკეთებ? || What will you do on Saturday? ; What are you doing on Saturday? || ¿Qué harás el sábado? ; ¿Qué vas a hacer el sábado?',
 'შვებულებაზე ესპანეთში წავალთ. || We will go to Spain on vacation. ; We will go to Spain on holiday. ; On vacation we will go to Spain. || Iremos a España de vacaciones. ; En vacaciones iremos a España.']},

{id:'talk',lvl:3,n:{en:'Conversation',ka:'საუბარი',es:'Conversación'},
 tip:{ka:'რომ = that: ვფიქრობ, რომ… = I think that… რა თქმა უნდა = of course. შეგიძლია…? = can you…?',es:'Creo que… = I think that… Me gusta = I like it (literally “it pleases me”). ¿Puedes hablar más despacio? is a lifesaver.'},
 words:`ვფიქრობ|I think|creo/pienso|🤔
მომწონს|I like|me gusta|😊
მართალია|it is true/that is right|es verdad/es cierto|✅
ერთად|together|juntos|👫
ხშირად|often|a menudo|
ყოველთვის|always|siempre|
არასდროს|never|nunca|🚫
ზოგჯერ|sometimes|a veces|
ცოტა|a little/little|un poco|
ბევრი|many/a lot/much|mucho|
ასევე|also/too|también|
მაგრამ|but|pero|
რადგან|because|porque|`,
 sents:['ვფიქრობ, რომ ეს კარგი იდეაა. ; მე ვფიქრობ, რომ ეს კარგი იდეაა. || I think that this is a good idea. ; I think this is a good idea. || Creo que es una buena idea. ; Pienso que es una buena idea. ; Creo que esta es una buena idea.',
 'მომწონს ეს სიმღერა. ; ეს სიმღერა მომწონს. || I like this song. || Me gusta esta canción.',
 'ცოტა ქართულად ვლაპარაკობ. ; ცოტა ვლაპარაკობ ქართულად. || I speak a little Georgian. ; I speak Georgian a little. || Hablo un poco de georgiano. ; Hablo un poco georgiano.',
 'რა თქმა უნდა! || Of course! || ¡Claro! ; ¡Por supuesto!',
 'ზოგჯერ ერთად ვსადილობთ. || Sometimes we have dinner together. ; Sometimes we eat dinner together. ; Sometimes we have lunch together. || A veces cenamos juntos. ; A veces comemos juntos.',
 'ის არასდროს აგვიანებს. || She is never late. ; He is never late. || Ella nunca llega tarde. ; Él nunca llega tarde. ; Nunca llega tarde.',
 'ძალიან მომწონს საქართველო, რადგან ხალხი მეგობრულია. || I really like Georgia because the people are friendly. ; I like Georgia very much because the people are friendly. ; I really like Georgia, because the people are friendly. || Me gusta mucho Georgia porque la gente es amable. ; Me gusta mucho Georgia, porque la gente es amable. ; Me gusta mucho Georgia porque la gente es simpática.',
 'შეგიძლია უფრო ნელა ილაპარაკო? || Can you speak more slowly? ; Could you speak more slowly? ; Can you speak slower? || ¿Puedes hablar más despacio? ; ¿Puedes hablar más lento?',
 'ბოდიში, ვერ გავიგე. || Sorry, I did not understand. || Perdón, no entendí. ; Lo siento, no entendí. ; Perdón, no he entendido.']}
];

/* Extra word forms for tap-to-see-meaning.  language|word|english|georgian|spanish  (own column left empty) */
window.ENA_EXTRA = `ka|ხარ|(you) are||eres / estás
ka|ვარ|(I) am||soy / estoy
ka|ვართ|(we) are||somos / estamos
ka|არიან|(they) are||son / están
ka|არის|is||es / está
ka|მშვიდობისა|“peaceful” (in greetings)||(en saludos)
ka|ხვალამდე|until tomorrow||hasta mañana
ka|არ|not||no
ka|ჩემი|my||mi
ka|ჩემს|my||mi
ka|შენი|your||tu
ka|ეს|this||este / esta / esto
ka|და|and / sister||y / hermana
ka|მყავს|(I) have (a person or pet)||tengo
ka|ჰყავს|has (a person or pet)||tiene
ka|გყავთ|(you) have (people)||tiene / tienes
ka|მაქვს|(I) have (a thing)||tengo
ka|აქვს|has (a thing)||tiene
ka|გაქვს|(you) have||tienes
ka|მას|he / she (him / her)||él / ella
ka|მინდა|(I) want||quiero
ka|გინდა|(you) want||quieres
ka|მიყვარს|(I) love||me encanta
ka|გიყვარს|(you) love / like||te gusta / te encanta
ka|მიყვარხარ|I love you||te quiero
ka|ძალიან|very||muy
ka|ლარი|lari (Georgian money)||lari
ka|ლარის|lari||lari
ka|თბილისი|Tbilisi||Tiflis
ka|ბათუმამდე|to Batumi||a Batumi
ka|ბათუმში|in / to Batumi||en / a Batumi
ka|ვცხოვრობ|(I) live||vivo
ka|ცხოვრობ|(you) live||vives
ka|ცხოვრობს|lives||vive
ka|ქართული|Georgian (language)||georgiano
ka|ქართულს|Georgian (language)||georgiano
ka|ქართულად|in Georgian||en georgiano
ka|ინგლისურად|in English||en inglés
ka|ესპანურად|in Spanish||en español
ka|ლაპარაკობ|(you) speak||hablas
ka|წერილი|letter||la carta
ka|წერილს|letter||la carta
ka|ცივა|it is cold (weather)||hace frío
ka|ცხელა|it is hot (weather)||hace calor
ka|იყო|was||fue / era
ka|ორშაბათს|on Monday||el lunes
ka|შაბათს|on Saturday||el sábado
ka|გქვია|(you are) called||te llamas
ka|მქვია|(I am) called||me llamo
ka|ნინო|Nino (a name)||Nino
ka|სახელია|name is||nombre es
ka|ღირს|costs||cuesta
ka|მეგობრები|friends||amigos
ka|სტუდენტები|students||estudiantes
ka|წლის|years old||años
ka|საყვარელი|favourite / beloved||favorito
ka|დაკეტილია|is closed||está cerrado
ka|ღიაა|is open||está abierto
ka|ღია|open||abierto
ka|საწოლზე|on the bed||en la cama
ka|საწოლზეა|is on the bed||está en la cama
ka|მაგიდაზე|on the table||en la mesa
ka|მაგიდაზეა|is on the table||está en la mesa
ka|ფანჯარაა|there are … windows||hay … ventanas
ka|თამაშობს|plays||juega
ka|საათია|o'clock / it is … hours||son las / es la hora
ka|კვირაში|in … week||en … semana
ka|საიდან|from where||de dónde
ka|ესპანეთიდან|from Spain||de España
ka|მტკივა|hurts (me)||me duele
ka|თვალები|eyes||los ojos
ka|მჭირდება|(I) need||necesito
ka|ხელები|hands||las manos
ka|დაიბანე|wash!||¡lávate!
ka|გრძელი|long||largo
ka|გრძელია|is long||es largo
ka|აცვია|is wearing||lleva
ka|წვიმს|it is raining||llueve
ka|თოვს|it is snowing||nieva
ka|მზიანი|sunny||soleado
ka|ამინდია|the weather is||el tiempo es
ka|ძლიერი|strong||fuerte
ka|ქარია|there is wind||hay viento
ka|სძინავს|is sleeping||duerme
ka|ყეფს|barks||ladra
ka|მღერის|sings||canta
ka|სწრაფია|is fast||es rápido
ka|ძროხები|cows||vacas
ka|ცხვრები|sheep||ovejas
ka|მეტროს|metro (station)||de metro
ka|დავკარგე|(I) lost||perdí
ka|მოუხვიე|turn!||gira
ka|გადის|leaves||sale
ka|ათ|ten||diez
ka|სამ|three||tres
ka|საათზე|at … o'clock||a las
ka|საათზეა|is at … o'clock||es a las
ka|სამსახურში|at work||en el trabajo
ka|გავაკეთე|(I) did||hice
ka|მუშაობს|works||funciona / trabaja
ka|მშია|(I am) hungry||tengo hambre
ka|ნუ|don't||no
ka|ნერვიულობ|(you) worry||te preocupes
ka|ცაზე|in the sky||en el cielo
ka|მაღალი|high / tall||alto
ka|მაღალია|is high / tall||es alto
ka|ცეკვავს|dances||baila
ka|გიტარაზე|(on the) guitar||la guitarra
ka|ვუკრავ|(I) play (an instrument)||toco
ka|ვუყურებთ|(we) watch||vemos
ka|ვთამაშობთ|(we) play||jugamos
ka|ვსადილობთ|(we) have dinner||cenamos
ka|აგვიანებს|is late||llega tarde
ka|რომ|that||que
ka|იდეაა|is an idea||es una idea
ka|ხალხი|people||la gente
ka|შეგიძლია|(you) can||puedes
ka|უფრო|more||más
ka|ნელა|slowly||despacio
ka|ილაპარაკო|speak||hablar
ka|ვერ|could not||no (pude)
ka|კინოში|to / at the cinema||al cine
ka|თქვი|(you) said||dijiste
ka|მიჭამია|(I) have eaten||he comido
ka|მომავალ|next||próximo
ka|კვირას|week||semana
ka|ახალ|new||nuevo
ka|რას|what||qué
ka|გააკეთებ|(you) will do||harás
ka|შვებულებაზე|on vacation||de vacaciones
ka|წავალთ|(we) will go||iremos
ka|თქმა|(part of “of course”)||(claro)
ka|უნდა|(part of “of course”)||(claro)
ka|გაუმარჯოს|cheers!||¡salud!
ka|გაგიმარჯოთ|cheers! (to you all)||¡salud!
ka|შაქრის|sugar||azúcar
ka|გარეშე|without||sin
en|i|მე|yo
en|am|ვარ|soy / estoy
en|is|არის (or -ა at the end)|es / está
en|are|ხარ / ვართ / არიან|eres / somos / son
en|a|no word for “a” in Georgian|un / una
en|an|no word for “an” in Georgian|un / una
en|the|no word for “the” in Georgian|el / la
en|my|ჩემი|mi
en|your|შენი|tu
en|this|ეს|este / esta / esto
en|it|ის / ეს|lo / (no word)
en|and|და|y
en|very|ძალიან|muy
en|not|არ|no
en|do|(no extra word)|(no extra word)
en|does|(no extra word)|(no extra word)
en|did|(past tense)|(past tense)
en|have|მაქვს / მყავს|tengo
en|has|აქვს / ჰყავს|tiene
en|want|მინდა / გინდა|quiero / quieres
en|love|მიყვარს|me encanta / amo
en|like|მომწონს / მიყვარს|me gusta
en|eat|ვჭამ|como
en|eating|ვჭამ|comiendo
en|drinking|ვსვამ|bebiendo
en|reading|ვკითხულობ|leyendo
en|learning|ვსწავლობ|aprendiendo
en|studying|ვსწავლობ|estudiando
en|speak|ვლაპარაკობ|hablo / hablas
en|understand|მესმის|entiendo
en|work|ვმუშაობ / მუშაობს|trabajo / funciona
en|working|ვმუშაობ|trabajando
en|live|ვცხოვრობ / ცხოვრობ|vivo / vives
en|lives|ცხოვრობს|vive
en|at|-ში / -ზე|en / a
en|in|-ში|en
en|on|-ზე / -ს|en / el
en|to|-ში / -მდე|a
en|of|-ის|de
en|from|-დან|de
en|there|იქ / (there is: -ა)|allí / hay
en|years|წლის|años
en|favorite|საყვარელი|favorito
en|favourite|საყვარელი|favorito
en|english|ინგლისური|inglés
en|georgian|ქართული|georgiano
en|spanish|ესპანური|español
en|tbilisi|თბილისი|Tiflis
en|batumi|ბათუმი|Batumi
en|nino|ნინო|Nino
en|called|მქვია|me llamo
en|cost|ღირს|cuesta
en|was|იყო / ვიყავი|fue / estuve
en|letter|წერილი|la carta
en|children|ბავშვები|los niños
en|kids|ბავშვები|los niños
en|teas|ჩაი|tés
en|students|სტუდენტები|estudiantes
en|friends|მეგობრები|amigos
en|would|(polite)|(polite)
en|some|(no extra word)|unos / un poco
en|lari|ლარი|laris
en|thank|მადლობა|gracias
en|excuse|ბოდიში|perdón
en|see|ვხედავ / ვნახავ|veo / hasta
en|going|მივდივარ|voy
en|playing|თამაშობს|jugando
en|plays|თამაშობს|juega
en|need|მჭირდება|necesito
en|hurts|მტკივა|me duele
en|headache|თავის ტკივილი|dolor de cabeza
en|eyes|თვალები|los ojos
en|hands|ხელები|las manos
en|wash|დაიბანე|lávate
en|long|გრძელი|largo
en|wearing|აცვია|lleva
en|too|ძალიან / ასევე|demasiado / también
en|raining|წვიმს|lloviendo
en|rains|წვიმს|llueve
en|snowing|თოვს|nevando
en|sunny|მზიანი|soleado
en|windy|ქარიანი|ventoso
en|strong|ძლიერი|fuerte
en|sleeping|სძინავს|durmiendo
en|sleeps|სძინავს|duerme
en|barking|ყეფს|ladrando
en|barks|ყეფს|ladra
en|singing|მღერის|cantando
en|sings|მღერის|canta
en|fast|სწრაფი|rápido
en|high|მაღალი|alto
en|tall|მაღალი|alto
en|lost|დავკარგე|perdí
en|turn|მოუხვიე|gira
en|leaves|გადის|sale
en|o'clock|საათი|en punto
en|did|გავაკეთე|hice
en|done|გავაკეთე|hecho
en|worry|ნერვიულობ|te preocupes
en|late|აგვიანებს|tarde
en|really|ძალიან|mucho
en|people|ხალხი|la gente
en|can|შეგიძლია|puedes
en|could|შეგიძლია|podrías
en|more|უფრო|más
en|slowly|ნელა|despacio
en|slower|უფრო ნელა|más despacio
en|watching|ვუყურებთ|viendo
en|watch|ვუყურებთ|vemos
en|dances|ცეკვავს|baila
en|tasty|გემრიელი|rico
en|without|გარეშე|sin
en|cheers|გაუმარჯოს|salud
en|cinema|კინო|el cine
en|movies|კინო|el cine
en|seen|ვნახე|visto
en|eaten|მიჭამია|comido
en|yet|ჯერ|todavía
en|call|დაგირეკავ|llamaré
en|will|(future)|(future)
en|buy|ვიყიდი|compraré
en|year|წელი|el año
en|last|წინა / შარშან|pasado
en|idea|იდეა|la idea
en|that|რომ|que
en|course|(რა თქმა უნდა)|claro
en|dinner|სადილი|la cena
en|lunch|სადილი|la comida
en|town|ქალაქი|el pueblo
en|wine|ღვინო|el vino
es|soy|(I) am|ვარ
es|eres|(you) are|ხარ
es|es|is|არის
es|somos|(we) are|ვართ
es|son|(they) are / it is (time)|არიან
es|estoy|(I) am|ვარ
es|estás|(you) are|ხარ
es|está|is|არის
es|estamos|(we) are|ვართ
es|el|the|(no word)
es|la|the|(no word)
es|los|the|(no word)
es|las|the|(no word)
es|un|a / one|ერთი
es|una|a / one|ერთი
es|unos|some|რამდენიმე
es|mi|my|ჩემი
es|mis|my|ჩემი
es|tu|your|შენი
es|este|this|ეს
es|esta|this|ეს
es|esto|this|ეს
es|y|and|და
es|muy|very|ძალიან
es|de|of / from|-ის / -დან
es|en|in / at / on|-ში / -ზე
es|a|to / at|-ში / -მდე
es|al|to the|-ში
es|del|of the|-ის
es|por|for / by|-თვის
es|favor|(por favor = please)|გთხოვთ
es|para|for / to|-თვის
es|lo|it|ის
es|siento|(lo siento = I'm sorry)|ბოდიში
es|que|that|რომ
es|me|me / to me|მე
es|te|you / to you|შენ
es|tengo|(I) have|მაქვს / მყავს
es|tiene|has|აქვს / ჰყავს
es|tienes|(you) have|გაქვს
es|quiero|(I) want|მინდა
es|quieres|(you) want|გინდა
es|encanta|(I) love it|მიყვარს
es|gusta|(I) like it|მომწონს
es|hay|there is / there are|არის
es|hace|(weather) is|(ამინდი)
es|calor|heat|სიცხე
es|hambre|hunger|შიმშილი
es|mucha|a lot of|ბევრი
es|muchas|many|ბევრი
es|muchos|many|ბევრი
es|años|years|წლის
es|días|days|დღეები
es|buenos|good|კარგი
es|buenas|good|კარგი
es|buen|good|კარგი
es|buena|good|კარგი
es|tardes|afternoons|საღამო
es|noches|nights|ღამე
es|hasta|until|-მდე
es|comiendo|eating|ვჭამ
es|bebiendo|drinking|ვსვამ
es|leyendo|reading|ვკითხულობ
es|aprendiendo|learning|ვსწავლობ
es|jugando|playing|თამაშობს
es|durmiendo|sleeping|სძინავს
es|lloviendo|raining|წვიმს
es|nevando|snowing|თოვს
es|cantando|singing|მღერის
es|ladrando|barking|ყეფს
es|viendo|watching|ვუყურებთ
es|trabajando|working|ვმუშაობ
es|tomo|(I) drink / take|ვსვამ
es|amigos|friends|მეგობრები
es|amigas|friends|მეგობრები
es|hijos|children|შვილები
es|laris|lari|ლარი
es|tés|teas|ჩაი
es|roja|red|წითელი
es|fría|cold|ცივი
es|bonita|pretty|ლამაზი
es|hermosa|beautiful|ლამაზი
es|vieja|old|ძველი
es|antigua|old|ძველი
es|pequeña|small|პატარა
es|gatito|kitten|კნუტი
es|favorito|favourite|საყვარელი
es|favorita|favourite|საყვარელი
es|tiflis|Tbilisi|თბილისი
es|tbilisi|Tbilisi|თბილისი
es|batumi|Batumi|ბათუმი
es|nino|Nino|ნინო
es|llamas|(you are) called|გქვია
es|llamo|(I am) called / I call|მქვია
es|cuesta|costs|ღირს
es|vives|(you) live|ცხოვრობ
es|vivo|(I) live|ვცხოვრობ
es|vive|lives|ცხოვრობს
es|inglés|English|ინგლისური
es|georgiano|Georgian|ქართული
es|georgiana|Georgian|ქართული
es|español|Spanish|ესპანური
es|fue|was|იყო
es|era|was|იყო
es|cerrado|closed|დაკეტილი
es|cerrada|closed|დაკეტილი
es|abierta|open|ღია
es|sobre|on|-ზე
es|con|with|-ით
es|juega|plays|თამაშობს
es|duerme|sleeps|სძინავს
es|ladra|barks|ყეფს
es|canta|sings|მღერის
es|rápido|fast|სწრაფი
es|alta|high / tall|მაღალი
es|largo|long|გრძელი
es|duele|hurts|მტკივა
es|necesito|(I) need|მჭირდება
es|lávate|wash|დაიბანე
es|lleva|wears|აცვია
es|nuevos|new|ახალი
es|demasiado|too (much)|ძალიან
es|llueve|it rains|წვიმს
es|nieva|it snows|თოვს
es|soleado|sunny|მზიანი
es|fuerte|strong|ძლიერი
es|perdí|(I) lost|დავკარგე
es|he|(I) have (done)|(past)
es|perdido|lost|დავკარგე
es|gira|turn|მოუხვიე
es|dobla|turn|მოუხვიე
es|sale|leaves|გადის
es|hice|(I) did|გავაკეთე
es|deberes|homework|დავალება
es|funciona|works|მუშაობს
es|cansada|tired|დაღლილი
es|enferma|sick|ავად
es|aburrida|boring|მოსაწყენი
es|preocupes|worry|ნერვიულობ
es|quiero|(I) want / love|მინდა
es|amo|(I) love|მიყვარს
es|bonito|pretty|ლამაზი
es|baila|dances|ცეკვავს
es|toco|(I) play (an instrument)|ვუკრავ
es|vemos|(we) watch|ვუყურებთ
es|jugamos|(we) play|ვთამაშობთ
es|nadar|to swim|ცურვა
es|cine|cinema|კინო
es|visto|seen|ვნახე
es|año|year|წელი
es|pasado|last / past|წინა
es|carta|letter / menu|წერილი / მენიუ
es|dijiste|(you) said|თქვი
es|aún|still / yet|ჯერ
es|comido|eaten|მიჭამია
es|llamo|(I) call|დაგირეკავ
es|próxima|next|მომავალი
es|semana|week|კვირა
es|viene|(que viene = next)|მომავალი
es|voy|(I) go / I am going|მივდივარ
es|iré|(I) will go|წავალ
es|iremos|(we) will go|წავალთ
es|harás|(you) will do|გააკეთებ
es|vas|(you) go|მიდიხარ
es|hacer|to do|გაკეთება
es|coche|car|მანქანა
es|carro|car|მანქანა
es|idea|idea|იდეა
es|canción|song|სიმღერა
es|cenamos|(we) have dinner|ვსადილობთ
es|comemos|(we) eat|ვჭამთ
es|llega|arrives|მოდის
es|tarde|late / afternoon|გვიან / საღამო
es|gente|people|ხალხი
es|puedes|(you) can|შეგიძლია
es|hablar|to speak|ლაპარაკი
es|más|more|უფრო
es|despacio|slowly|ნელა
es|lento|slow|ნელა
es|supuesto|(por supuesto = of course)|რა თქმა უნდა
es|salud|cheers! (health)|გაუმარჯოს
es|sin|without|გარეშე
es|rico|tasty|გემრიელი
es|vegetariana|vegetarian|ვეგეტარიანელი
es|perdón|sorry|ბოდიში
es|cuántos|how many|რამდენი`;
