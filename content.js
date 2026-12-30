/* Alle Lerninhalte. items: [ungarisch, deutsch, hinweis?, [weitere richtige ungarische Antworten]?]
   Die Reihenfolge nicht ändern: Aufnahmen und Lernstand hängen an der Position. Neues immer hinten anfügen. */
const UNITS = [
{ id:'silvester', when:'31. Dezember', title:'Erst mal Geräusche machen', color:'#58b62c', icon:'👄',
  memory:'Bevor euer Jahr losgeht, lernst du die Laute. Danach kannst du jedes ungarische Wort vorlesen, auch wenn du es nicht verstehst. Das beeindruckt schon mal.',
  tip:`<p><b>Betont wird immer die erste Silbe.</b> Immer. Ohne Ausnahme.</p>
  <table><tr><th>s</th><td>wie <b>sch</b>: sör</td></tr><tr><th>sz</th><td>wie scharfes <b>ß</b>: szia</td></tr><tr><th>z</th><td>wie weiches <b>s</b> in Sonne: ház</td></tr><tr><th>zs</th><td>wie <b>g</b> in Garage: zseb</td></tr><tr><th>cs</th><td>wie <b>tsch</b>: csók</td></tr><tr><th>c</th><td>wie <b>z</b> in Zahn: cica</td></tr><tr><th>gy</th><td>wie ein weiches <b>dj</b>: magyar</td></tr><tr><th>ny</th><td>wie <b>nj</b>: lány</td></tr><tr><th>ly</th><td>wie <b>j</b>: lyuk</td></tr><tr><th>v</th><td>wie <b>w</b>: víz</td></tr></table>
  <p><b>a</b> ist dunkel, fast wie ein offenes o. <b>á</b> ist ein langes, helles a. Der Strich macht den Vokal lang, und das ändert die Bedeutung: <i>hat</i> heißt sechs, <i>hát</i> heißt Rücken.</p>`,
  items:[
   ['szia','hallo','Auch zum Verabschieden. Zu mehreren sagt man sziasztok.'],
   ['sör','Bier','s klingt wie sch. Also „schör“.'],
   ['só','Salz','„schoo“, mit langem o.'],
   ['csók','Kuss','cs klingt wie tsch.'],
   ['víz','Wasser','v wie w, z wie ein weiches s.'],
   ['ház','Haus','Langes, helles a. Das z ist weich.'],
   ['zseb','Hosentasche','zs wie das g in Garage.'],
   ['cica','Miezekatze','c klingt wie z in Zahn.'],
   ['magyar','ungarisch','gy ist ein weiches dj. Das y spricht man nie einzeln.'],
   ['anya','Mutter','ny wie nj.'],
   ['lány','Mädchen','„laanj“'],
   ['lyuk','Loch','ly klingt wie j. „juk“'],
   ['hat','sechs','Dunkles, kurzes a.'],
   ['hát','Rücken','Langes, helles a. Heißt als Füllwort auch „tja“.'],
   ['ő','er / sie','Ungarisch kennt kein Geschlecht. Er und sie sind dasselbe Wort.'],
   ['bor','Wein','Nicht mit dem Bier verwechseln. Oder doch.']],
  quiz:[
   {q:'Wie spricht man das s in „sör“?',o:['wie sch','wie scharfes ß','wie weiches s'],w:'s ist immer sch. Das scharfe ß schreibt man sz.'},
   {q:'Welche Silbe wird betont?',o:['immer die erste','immer die letzte','kommt drauf an'],w:'Immer die erste. Das ist mal wirklich einfach.'},
   {q:'Wie klingt „ly“ in „lyuk“?',o:['wie j','wie li','wie l'],w:'ly klingt heute genau wie j.'}],
  story:{title:'Muff stellt sich vor',lines:[
   ['Muff','Szia, Paula!','Hallo, Paula!'],['Paula','Szia! Ki vagy?','Hallo! Wer bist du?'],['Muff','Muff vagyok.','Ich bin Muff.'],['Paula','Magyar vagy?','Bist du Ungar?'],['Muff','Igen. Kérek egy sört.','Ja. Ein Bier, bitte.']],
   q:[{q:'Was will Muff?',o:['ein Bier','ein Wasser','einen Kuss']},{q:'Woher kommt Muff?',o:['aus Ungarn','aus Bayern','aus Paris']}]}},

{ id:'neujahr', when:'Neujahr', title:'Peter klingelt', color:'#ff8a00', icon:'🍾',
  memory:'Neujahr, mitten in der Nacht: Peter steht besoffen vor der Tür. Er ist ungefähr 1,65 m, Johannes 1,90 m. Peter pöbelt ihn an. Johannes beugt sich einfach nur runter.',
  tip:`<p><b>„Ist“ fällt weg.</b> Bei Eigenschaften und Berufen sagt man in der dritten Person nichts:</p><p><i>Péter részeg.</i> = Peter betrunken.</p>
  <p>Bei ich und du steht das Verb am Ende:</p><table><tr><th>ich bin</th><td>vagyok: <i>Részeg vagyok.</i></td></tr><tr><th>du bist</th><td>vagy: <i>Részeg vagy.</i></td></tr><tr><th>er/sie ist</th><td>nichts: <i>Részeg.</i></td></tr></table><p>én und te lässt man meistens weg. Man hört ja am Verb, wer gemeint ist.</p>`,
  items:[
   ['én','ich'],['te','du'],['igen','ja'],['nem','nein / nicht','Ein Wort für beides.'],['ki','wer'],
   ['Ki vagy?','Wer bist du?','',['Ki vagy te?','Te ki vagy?']],
   ['Paula vagyok.','Ich bin Paula.'],
   ['magas','groß (gewachsen)','Johannes, 1,90 m.'],['alacsony','klein (gewachsen)','Peter, ca. 1,65 m.'],
   ['részeg','betrunken','Peter, Neujahr.'],
   ['Péter részeg.','Peter ist betrunken.','Kein Wort für „ist“. Auf Ungarisch schreibt man Péter.'],
   ['Johannes magas.','Johannes ist groß.'],
   ['Péter nem magas.','Peter ist nicht groß.','nem steht vor dem, was verneint wird.'],
   ['Boldog új évet!','Frohes neues Jahr!','boldog = glücklich, új = neu, év = Jahr'],
   ['Büdös vagy!','Du stinkst!','Wörtlich: Stinkend bist du. Wirst du brauchen.'],
   ['barát','Freund'],
   ['Péter a barátom.','Peter ist mein Freund.','Die Endung -om heißt „mein“. Meint hier den Kumpel.'],
   ['Mi a baj?','Was ist los?','Wörtlich: Was ist das Problem?']],
  quiz:[
   {q:'„Johannes ist groß“ heißt:',o:['Johannes magas.','Johannes van magas.','Johannes vagy magas.'],w:'In der dritten Person fällt „ist“ bei Eigenschaften weg.'},
   {q:'Ergänze „Du bist betrunken“: Részeg ___.',o:['vagy','vagyok','van'],w:'vagy = du bist, vagyok = ich bin.'},
   {q:'Wo steht nem?',o:['vor dem verneinten Wort','am Satzende','immer am Satzanfang'],w:'Péter nem magas: nicht groß.'}],
  story:{title:'Zwei Köpfe Unterschied',lines:[
   ['Peter','Hé! Ki vagy te?','Hey! Wer bist du?'],['Johannes','Johannes vagyok. És te?','Ich bin Johannes. Und du?'],['Peter','Péter vagyok. Nagyon magas vagy!','Ich bin Peter. Du bist sehr groß!'],['Johannes','Te nem vagy magas.','Du bist nicht groß.'],['Peter','Mi?!','Was?!'],['Paula','Péter, részeg vagy.','Peter, du bist betrunken.'],['Peter','Igen. Boldog új évet!','Ja. Frohes neues Jahr!']],
   q:[{q:'Was gibt Peter am Ende zu?',o:['dass er betrunken ist','dass er groß ist','dass er stinkt']},{q:'Was heißt „nagyon“ in „Nagyon magas vagy“?',o:['sehr','nicht','klein']}]}},

{ id:'grosseltern', when:'Januar', title:'Am Esstisch der Großeltern', color:'#e5484d', icon:'🍲',
  memory:'Im Januar warst du zum ersten Mal bei Johannes’ Großeltern. Am Esstisch hat er mit ihnen Ungarisch geredet, und du hast die Sprache zum ersten Mal so richtig gehört. Ab jetzt verstehst du mit.',
  tip:`<p><b>Was man haben will, bekommt ein -t.</b></p><p><i>leves → Kérek levest.</i> Ich möchte Suppe.<br><i>hús → Kérek húst.</i> Ich möchte Fleisch.</p><p>Manchmal rutscht ein Vokal dazwischen oder wird kurz: <i>kenyér → kenyeret</i>.</p>
  <p><b>Höflich</b> redet man wie über eine dritte Person: <i>Hogy vagy?</i> zu Johannes, <i>Hogy van?</i> zu Fremden und Älteren.</p>`,
  items:[
   ['nagymama','Oma'],['nagypapa','Opa'],['család','Familie'],
   ['Jó napot kívánok!','Guten Tag!','Höflich. Wörtlich: Ich wünsche einen guten Tag.',['Jó napot!']],
   ['Csókolom!','Küss die Hand! (Gruß an Ältere)','Altmodisch und sehr charmant bei Omas. Da steckt csók drin.',['Kezét csókolom!','Kezit csókolom!']],
   ['Hogy vagy?','Wie geht es dir?'],
   ['Hogy van?','Wie geht es Ihnen?','Die höfliche Form.'],
   ['köszönöm','danke'],
   ['Köszönöm, jól.','Danke, gut.','',['Jól, köszönöm.']],
   ['kérek','ich möchte (bitte)','Wörtlich: ich bitte um.'],
   ['leves','Suppe'],['kenyér','Brot'],
   ['hús','Fleisch'],
   ['Kérek levest.','Ich möchte Suppe, bitte.','leves + t',['Levest kérek.']],
   ['Nagyon finom!','Sehr lecker!','Mit diesem Satz gewinnst du jede ungarische Oma.'],
   ['Ez kóser?','Ist das koscher?','Gilt für alles auf dem Teller.'],
   ['Tele vagyok.','Ich bin satt.','Wörtlich: Ich bin voll. Oma ignoriert das.',['Jóllaktam.']],
   ['Jó étvágyat!','Guten Appetit!']],
  quiz:[
   {q:'„Ich möchte Brot“ heißt: Kérek ___.',o:['kenyeret','kenyér','kenyérek'],w:'Das Objekt bekommt -t. Aus kenyér wird kenyeret.'},
   {q:'Wie fragst du Oma höflich, wie es ihr geht?',o:['Hogy van?','Hogy vagy?','Hogy vagyok?'],w:'Höflich nimmt man die dritte Person.'},
   {q:'„Ich möchte Fleisch“ heißt: Kérek ___.',o:['húst','hús','húsban'],w:'hús + t = húst.'}],
  story:{title:'Noch ein bisschen',lines:[
   ['Paula','Jó napot kívánok!','Guten Tag!'],['Oma','Szia, Paula! Kérsz levest?','Hallo, Paula! Möchtest du Suppe?'],['Paula','Igen, kérek. Köszönöm!','Ja, bitte. Danke!'],['Oma','Még egy kicsit?','Noch ein bisschen?'],['Paula','Köszönöm, tele vagyok.','Danke, ich bin satt.'],['Opa','Kérsz húst?','Möchtest du Fleisch?'],['Paula','Johannes, ez kóser?','Johannes, ist das koscher?'],['Johannes','Igen. Nagyon finom!','Ja. Sehr lecker!']],
   q:[{q:'Was bietet Opa an?',o:['Fleisch','Suppe','Bier']},{q:'Was heißt „Még egy kicsit?“',o:['Noch ein bisschen?','Ist das koscher?','Bist du satt?']}]}},

{ id:'park', when:'Januar', title:'Die geheimen Fotos', color:'#1cb0f6', icon:'🐸',
  memory:'Am selben Tag wart ihr im Park und habt richtig tuffe Fotos gemacht: auf dem Spielplatz, auf der Brücke, auf der Bank. Bis heute hat sie niemand gesehen. Was der Froschmülleimer erlebt hat, bleibt unter euch dreien.',
  tip:`<p><b>„In“ und „auf“ hängen hinten am Wort.</b></p><table><tr><th>in</th><td>-ban / -ben: <i>parkban, kertben</i></td></tr><tr><th>auf</th><td>-on / -en / -ön: <i>padon, széken</i></td></tr></table>
  <p><b>Vokalharmonie:</b> Dunkle Wörter (a, o, u) nehmen dunkle Endungen, helle Wörter (e, i, ö, ü) nehmen helle. Ein paar Wörter mit í tanzen aus der Reihe: <i>híd → hídon</i>.</p><p><b>der, die, das</b> ist immer <i>a</i>, vor Vokalen <i>az</i>. Fertig.</p><p>Geht es um einen <b>Ort</b>, braucht man „ist“ doch: <i>A béka a parkban van.</i></p>`,
  items:[
   ['béka','Frosch'],['kuka','Mülleimer'],
   ['békás kuka','Froschmülleimer','Mülleimer mit Frosch. Er weiß Bescheid.'],
   ['park','Park'],['híd','Brücke'],['pad','Bank (zum Sitzen)'],
   ['játszótér','Spielplatz','játszó = spielend, tér = Platz'],
   ['fénykép','Foto','fény = Licht, kép = Bild. Ein Lichtbild.',['kép','fotó']],
   ['szép','schön'],['Hol van?','Wo ist er?','Oder sie. Oder es.'],['itt','hier'],['ott','dort'],
   ['a parkban','im Park'],['a hídon','auf der Brücke'],['a padon','auf der Bank'],
   ['A béka a parkban van.','Der Frosch ist im Park.','Bei Orten braucht man van.'],
   ['Szép vagy.','Du bist schön.'],
   ['Hol vannak a képek?','Wo sind die Bilder?','-k macht die Mehrzahl.',['A képek hol vannak?']]],
  quiz:[
   {q:'„im Haus“ heißt: a ház___',o:['ban','ben','on'],w:'á ist ein dunkler Vokal, also -ban.'},
   {q:'Welcher Artikel passt vor „anya“?',o:['az','a','ez a'],w:'Vor Vokalen wird a zu az.'},
   {q:'Welcher Satz ist richtig?',o:['A béka itt van.','A béka itt.','A béka itt vagy.'],w:'Bei Ortsangaben steht van.'}],
  story:{title:'Lächeln!',lines:[
   ['Johannes','Gyere ide!','Komm her!'],['Paula','Hol vagy?','Wo bist du?'],['Johannes','A hídon vagyok.','Ich bin auf der Brücke.'],['Paula','És hol van a béka?','Und wo ist der Frosch?'],['Johannes','Ott, a pad mellett.','Dort, neben der Bank.'],['Paula','Jaj, szegény kuka!','Oje, armer Mülleimer!'],['Johannes','Szép képek! Senki nem látja őket.','Schöne Bilder! Niemand sieht sie.']],
   q:[{q:'Wo ist Johannes?',o:['auf der Brücke','auf der Bank','im Mülleimer']},{q:'Wo ist der Frosch?',o:['neben der Bank','auf der Brücke','zu Hause']}]}},

{ id:'zahn', when:'Ende Januar', title:'Weisheitszähne raus', color:'#ce5bdb', icon:'🦷',
  memory:'Ende Januar hatte Johannes seine Weisheitszahn-OP. Du hast ihn eine ganze Woche lang gepflegt. Hier lernst du alles, was man am Krankenbett braucht.',
  tip:`<p><b>„Mein“ und „dein“ hängen hinten am Wort.</b></p><table><tr><th>mein</th><td>-m: <i>fogam, fejem, hasam</i></td></tr><tr><th>dein</th><td>-d: <i>fogad, fejed, hasad</i></td></tr></table><p>Davor kommt meist ein Vokal, damit man es aussprechen kann.</p><p><b>Wehtun:</b> <i>Fáj a …</i> plus Körperteil mit Endung. <i>Fáj a hasam.</i> Mein Bauch tut weh.</p>`,
  items:[
   ['fog','Zahn'],['fáj','tut weh'],['Fáj a fogam.','Mein Zahn tut weh.','fog + am = mein Zahn',['A fogam fáj.']],
   ['fej','Kopf'],['Fáj a fejem.','Mein Kopf tut weh.','Sagt man auch bei Kater. Siehe Peter.',['A fejem fáj.']],
   ['száj','Mund'],
   ['has','Bauch'],['Mid fáj?','Was tut dir weh?'],['orvos','Arzt'],['gyógyszer','Medikament','gyógy = Heil-, szer = Mittel'],['beteg','krank'],['fagyi','Eis (zum Essen)','Einziges Grundnahrungsmittel nach der OP.',['fagylalt']],
   ['puha','weich'],['szegény','arm / der Arme'],['Fáradt vagyok.','Ich bin müde.'],
   ['Segítesz?','Hilfst du mir?','',['Segítesz nekem?']],
   ['Pihenj egy kicsit!','Ruh dich ein bisschen aus!'],['Jobbulást!','Gute Besserung!']],
  quiz:[
   {q:'„Mein Bauch“ heißt:',o:['a hasam','a hasad','a has'],w:'-m = mein, -d = dein.'},
   {q:'„Dein Kopf“ heißt:',o:['a fejed','a fejem','a fejben'],w:'-d heißt dein.'},
   {q:'„Mein Kopf tut weh“ heißt:',o:['Fáj a fejem.','Fáj a fejed.','Fej fáj vagyok.'],w:'Fáj a + Körperteil mit -m.'}],
  story:{title:'Schwester Paula',lines:[
   ['Johannes','Jaj! Fáj a fogam!','Au! Mein Zahn tut weh!'],['Paula','Szegény. Kérsz gyógyszert?','Du Armer. Möchtest du ein Medikament?'],['Johannes','Igen. És fagyit is.','Ja. Und auch Eis.'],['Paula','Milyen fagyit kérsz?','Was für ein Eis möchtest du?'],['Johannes','Csokisat.','Schokolade.'],['Paula','Jó. Pihenj egy kicsit!','Gut. Ruh dich ein bisschen aus!'],['Johannes','Köszönöm. Te vagy a legjobb.','Danke. Du bist die Beste.']],
   q:[{q:'Was will Johannes außer dem Medikament?',o:['Eis','Suppe','Bier']},{q:'Was heißt „is“ in „fagyit is“?',o:['auch','ist','isst']}]}},

{ id:'paris', when:'Valentinstag', title:'Zwei Nächte in Paris', color:'#ff6fa5', icon:'🗼',
  memory:'Zum Valentinstag seid ihr mit dem Zug nach Paris gefahren, für zwei Nächte. Hier lernst du Zahlen, Tickets und den wichtigsten Satz von allen.',
  tip:`<p><b>Wo oder wohin?</b> Ein Buchstabe entscheidet.</p><table><tr><th>in Paris</th><td>Párizs<b>ban</b></td></tr><tr><th>nach Paris</th><td>Párizs<b>ba</b></td></tr></table><p><b>Nach Zahlen bleibt alles in der Einzahl:</b> <i>két jegy</i>, zwei Ticket. Die Zahl sagt ja schon, dass es mehrere sind.</p><p>Zwei heißt allein <i>kettő</i>, vor einem Wort <i>két</i>.</p>`,
  items:[
   ['egy','eins / ein'],['kettő','zwei','Vor einem Wort sagt man két.',['két']],['három','drei'],
   ['vonat','Zug'],['jegy','Ticket'],['Két jegyet kérek.','Zwei Tickets, bitte.','Nach Zahlen steht die Einzahl.',['Kérek két jegyet.']],
   ['négy','vier'],['öt','fünf'],['hét','sieben / Woche','Hat beide Bedeutungen. Eine Woche hat eben sieben Tage.'],
   ['nyolc','acht'],['Párizsba megyünk.','Wir fahren nach Paris.','-ba = nach, in … hinein',['Megyünk Párizsba.']],['Párizsban vagyunk.','Wir sind in Paris.','-ban = in, ohne Bewegung'],
   ['kilenc','neun'],['tíz','zehn'],['két éjszaka','zwei Nächte'],
   ['Szeretlek.','Ich liebe dich.','„Ich“ und „dich“ stecken beide schon in der Endung -lek.'],['Én is téged.','Ich dich auch.','',['Én is szeretlek.']],['Csókolj meg!','Küss mich!']],
  quiz:[
   {q:'„Wir fahren nach Paris“ heißt: ___ megyünk.',o:['Párizsba','Párizsban','Párizson'],w:'-ba zeigt die Richtung, -ban den Ort.'},
   {q:'„Drei Tickets“ heißt:',o:['három jegy','három jegyek','három jegyet van'],w:'Nach Zahlen steht die Einzahl.'},
   {q:'Was steckt in „szeretlek“ schon drin?',o:['ich und dich','nur ich','nur dich'],w:'-lek heißt: ich mache etwas mit dir.'}],
  story:{title:'Im Zug',lines:[
   ['Paula','Hova megyünk?','Wohin fahren wir?'],['Johannes','Párizsba megyünk!','Wir fahren nach Paris!'],['Paula','Hány éjszakára?','Für wie viele Nächte?'],['Johannes','Két éjszakára.','Für zwei Nächte.'],['Schaffner','Jó napot! Kérem a jegyeket.','Guten Tag! Die Tickets, bitte.'],['Johannes','Tessék, két jegy.','Bitte sehr, zwei Tickets.'],['Paula','Szeretlek.','Ich liebe dich.'],['Johannes','Én is téged.','Ich dich auch.']],
   q:[{q:'Wie lange bleiben sie?',o:['zwei Nächte','drei Nächte','eine Woche']},{q:'Was will der Schaffner?',o:['die Tickets','einen Kuss','ein Bier']}]}},

{ id:'biber', when:'Beim Spaziergang', title:'Der Biberangriff', color:'#a56b3f', icon:'🦫',
  memory:'Ihr wart spazieren und dachtet kurz, ihr werdet von einem Biber gefressen. Es war eine Plastikflasche im Wasser.',
  tip:`<p><b>Drei Arten von Nein:</b></p><table><tr><th>nem</th><td>nicht: <i>Ez nem hód.</i></td></tr><tr><th>nincs</th><td>es gibt nicht, ist nicht da: <i>Nincs itt hód.</i></td></tr><tr><th>ne</th><td>tu das nicht: <i>Ne félj!</i></td></tr></table><p>nincs ersetzt „nem van“. Das sagt niemand.</p>`,
  items:[
   ['hód','Biber','Laut Paula und Johannes: Menschenfresser.'],['folyó','Fluss'],['hang','Geräusch / Stimme'],
   ['Mi ez?','Was ist das?'],['Mi volt ez?','Was war das?'],['Félek.','Ich habe Angst.'],
   ['kutya','Hund'],['disznó','Schwein','So wie Muff.'],['madár','Vogel'],
   ['Ne félj!','Hab keine Angst!'],['Fuss!','Lauf!'],['veszélyes','gefährlich'],
   ['műanyag palack','Plastikflasche','Der wahre Täter.'],['csak','nur'],
   ['Ez csak egy palack.','Das ist nur eine Flasche.'],
   ['Ez nem hód.','Das ist kein Biber.'],['Nincs itt hód.','Hier ist kein Biber.','nincs = es gibt nicht',['Itt nincs hód.']],
   ['A hód nem veszélyes.','Der Biber ist nicht gefährlich.','Sagt der Biber.']],
  quiz:[
   {q:'„Hier ist kein Bier“ heißt: ___ itt sör.',o:['Nincs','Nem','Ne'],w:'Wenn etwas nicht da ist, nimmt man nincs.'},
   {q:'„Hab keine Angst!“ heißt: ___ félj!',o:['Ne','Nem','Nincs'],w:'Bei Aufforderungen steht ne.'},
   {q:'„Das ist kein Hund“ heißt: Ez ___ kutya.',o:['nem','nincs','ne'],w:'Etwas ist nicht das, was man denkt: nem.'}],
  story:{title:'Todesangst am Wasser',lines:[
   ['Paula','Pszt! Mi volt ez?','Pst! Was war das?'],['Johannes','Nem tudom.','Ich weiß es nicht.'],['Paula','Félek! Ez egy hód!','Ich habe Angst! Das ist ein Biber!'],['Johannes','Egy nagy hód?','Ein großer Biber?'],['Paula','Igen! Megesz minket!','Ja! Er frisst uns!'],['Johannes','Várj! Ez csak egy palack.','Warte! Das ist nur eine Flasche.'],['Paula','Büdös vagy!','Du stinkst!']],
   q:[{q:'Was war es wirklich?',o:['eine Flasche','ein Biber','Peter']},{q:'Was heißt „Megesz minket“?',o:['Er frisst uns','Er mag uns','Er sieht uns']}]}},

{ id:'motto', when:'Mottowoche', title:'Verkleiden für Fortgeschrittene', color:'#f5b700', icon:'🎭',
  memory:'Mottowoche in der Schule: jeden Tag verkleiden. Hier lernst du Klamotten und Farben, damit du beim nächsten Mal auf Ungarisch angeben kannst.',
  tip:`<p><b>Mehrzahl ist -k:</b> <i>cipő → cipők, ruha → ruhák</i>.</p><p><b>Vor dem Nomen bleibt das Adjektiv nackt:</b> <i>piros cipők</i>, rote Schuhe.</p><p><b>Dahinter bekommt es auch ein -k:</b> <i>A cipők pirosak.</i> Die Schuhe sind rot.</p><p>Auch hier gilt: kein „sind“.</p>`,
  items:[
   ['ruha','Kleid'],['nadrág','Hose'],['cipő','Schuh'],['piros','rot'],['zöld','grün','Froschfarben.'],['piros cipők','rote Schuhe'],
   ['kalap','Hut'],['póló','T-Shirt'],['fehér','weiß'],['fekete','schwarz'],['kék','blau'],['A cipők pirosak.','Die Schuhe sind rot.','Hinter dem Nomen bekommt auch die Farbe die Mehrzahl.'],
   ['jelmez','Kostüm'],['iskola','Schule'],['vicces','lustig'],
   ['Mit veszel fel?','Was ziehst du an?'],['Piros ruhát veszek fel.','Ich ziehe ein rotes Kleid an.','',['Felveszek egy piros ruhát.','Egy piros ruhát veszek fel.']],['Jól áll neked.','Das steht dir gut.','Wörtlich: Es steht dir gut.',['Ez jól áll neked.']]],
  quiz:[
   {q:'„Grüne Schuhe“ heißt:',o:['zöld cipők','zöldek cipők','zöldek cipő'],w:'Vor dem Nomen bleibt das Adjektiv unverändert.'},
   {q:'Die Mehrzahl von „kalap“ ist:',o:['kalapok','kalapt','kalapban'],w:'Die Mehrzahl endet auf -k.'},
   {q:'„Die Schuhe sind rot“ heißt:',o:['A cipők pirosak.','A cipők piros vagy.','A cipő pirosat.'],w:'Hinter dem Nomen bekommt das Adjektiv -k.'}],
  story:{title:'Das Kostüm',lines:[
   ['Johannes','Mit veszel fel ma?','Was ziehst du heute an?'],['Paula','Egy vicces jelmezt.','Ein lustiges Kostüm.'],['Johannes','Milyen színűt?','In welcher Farbe?'],['Paula','Zöldet. Béka vagyok!','Ein grünes. Ich bin ein Frosch!'],['Johannes','Jól áll neked. De hol van a kuka?','Steht dir gut. Aber wo ist der Mülleimer?'],['Paula','Büdös vagy!','Du stinkst!']],
   q:[{q:'Als was geht Paula?',o:['als Frosch','als Biber','als Mülleimer']},{q:'Was heißt „ma“?',o:['heute','morgen','gestern']}]}},

{ id:'thueringen', when:'Eine Woche Urlaub', title:'Das Ferienhaus in Thüringen', color:'#2b9d6e', icon:'🌲',
  memory:'Eine ganze Woche mit Johannes und seiner Familie im Ferienhaus in Thüringen. Ziemlich krass, wenn man drüber nachdenkt.',
  tip:`<p><b>„Mit“ heißt -val oder -vel</b> und hängt hinten dran. Das v gleicht sich dem letzten Konsonanten an:</p><table><tr><th>kávé</th><td>kávé<b>val</b></td></tr><tr><th>család</th><td>család<b>dal</b></td></tr><tr><th>barát</th><td>barát<b>tal</b></td></tr></table><p>mit mir = <i>velem</i>, mit dir = <i>veled</i>.</p>`,
  items:[
   ['reggel','Morgen / morgens'],['este','Abend / abends'],['ma','heute'],['holnap','morgen (am nächsten Tag)'],['kávé','Kaffee'],['Kávét iszom.','Ich trinke Kaffee.','',['Iszom kávét.','Iszom egy kávét.']],
   ['anyuka','Mama'],['apuka','Papa'],['reggeli','Frühstück','reggel mit i.'],['együtt','zusammen'],['nyaraló','Ferienhaus'],['Mikor eszünk?','Wann essen wir?','Die wichtigste Frage in jedem Urlaub.'],
   ['erdő','Wald'],['Az erdőbe megyünk.','Wir gehen in den Wald.','-be ist die helle Schwester von -ba.',['Megyünk az erdőbe.']],['egy hét','eine Woche'],
   ['velem','mit mir'],['veled','mit dir'],['a családdal','mit der Familie','család + val wird családdal']],
  quiz:[
   {q:'„Mit dem Freund“ heißt: a ___',o:['baráttal','barátval','barátban'],w:'Das v wird zum letzten Konsonanten: barát + tal.'},
   {q:'„In den Wald“ (wohin?) heißt:',o:['az erdőbe','az erdőben','az erdővel'],w:'-be zeigt die Richtung, -ben den Ort.'},
   {q:'„Mit dir“ heißt:',o:['veled','velem','neked'],w:'-d gehört zum Du, -m zum Ich.'}],
  story:{title:'Frühstück mit allen',lines:[
   ['Mama','Jó reggelt! Kértek kávét?','Guten Morgen! Möchtet ihr Kaffee?'],['Paula','Igen, köszönöm. Mikor eszünk?','Ja, danke. Wann essen wir?'],['Mama','Most. Mit csináltok ma?','Jetzt. Was macht ihr heute?'],['Paula','Az erdőbe megyünk.','Wir gehen in den Wald.'],['Johannes','Egy hét a családdal!','Eine Woche mit der Familie!'],['Paula','Nagyon jó veled.','Mit dir ist es sehr schön.']],
   q:[{q:'Wann gibt es Essen?',o:['jetzt','morgen','am Abend']},{q:'Wohin gehen Paula und Johannes?',o:['in den Wald','nach Paris','in die Schule']}]}},

{ id:'maibaum', when:'Mai', title:'Nacht-und-Nebel-Aktion', color:'#7a5cf0', icon:'🌳',
  memory:'Im Mai hat Johannes dir nachts mit seinem besten Freund heimlich einen Maibaum aufgestellt. Danach wart ihr zusammen auf dem Geburtstag eines Freundes, und du hast an einem Abend fast alle wichtigen Leute kennengelernt.',
  tip:`<p><b>Vergangenheit erkennt man am t.</b></p><table><tr><th>ich war</th><td>voltam</td></tr><tr><th>du warst</th><td>voltál</td></tr><tr><th>er/sie war</th><td>volt</td></tr></table><p><i>csinálsz → csináltál</i>: du machst, du hast gemacht. <i>látok → láttam</i>: ich sehe, ich habe gesehen.</p><p>Es gibt nur diese eine Vergangenheit. Kein „hatte gemacht gehabt“.</p>`,
  items:[
   ['fa','Baum'],['májusfa','Maibaum','május = Mai, fa = Baum'],['titok','Geheimnis'],['tegnap','gestern'],['volt','war'],['Jó volt.','Es war schön.'],
   ['voltam','ich war'],['Mit csináltál?','Was hast du gemacht?'],['láttam','ich habe gesehen'],['Láttad?','Hast du es gesehen?'],['buli','Party'],['A legjobb barátom segített.','Mein bester Freund hat geholfen.','',['Segített a legjobb barátom.']],
   ['Hogy hívnak?','Wie heißt du?','Wörtlich: Wie nennen sie dich?'],['Paulának hívnak.','Ich heiße Paula.','',['Paula vagyok.']],['Örülök, hogy megismertelek.','Freut mich, dich kennenzulernen.'],
   ['születésnap','Geburtstag'],['Boldog születésnapot!','Alles Gute zum Geburtstag!'],['sokan','viele Leute']],
  quiz:[
   {q:'„Ich war im Park“ heißt: A parkban ___.',o:['voltam','vagyok','volt'],w:'volt + am = ich war.'},
   {q:'„Du warst“ heißt:',o:['voltál','voltam','vagy'],w:'-ál gehört hier zum Du.'},
   {q:'Woran erkennt man die Vergangenheit?',o:['am t','am k','am ban'],w:'volt, láttam, csináltál, segített.'}],
  story:{title:'Woher kommt dieser Baum?',lines:[
   ['Paula','Mi ez a fa?','Was ist das für ein Baum?'],['Johannes','Milyen fa?','Was für ein Baum?'],['Paula','Az, ott! Egy májusfa!','Der da! Ein Maibaum!'],['Johannes','Nem tudom. Aludtam.','Keine Ahnung. Ich habe geschlafen.'],['Paula','Egész éjjel?','Die ganze Nacht?'],['Johannes','Jó, én voltam. A legjobb barátom segített.','Gut, ich war’s. Mein bester Freund hat geholfen.'],['Paula','Szeretlek, te őrült.','Ich liebe dich, du Verrückter.']],
   q:[{q:'Was behauptet Johannes zuerst?',o:['Er hat geschlafen','Er war in Paris','Er hat es gesehen']},{q:'Wer hat geholfen?',o:['sein bester Freund','Peter','der Biber']}]}},

{ id:'abi', when:'Abi', title:'Mathe, Kunst, Deutsch, Ball', color:'#1f7ae0', icon:'🎓',
  memory:'Abi geschrieben in Mathe und Kunst, mündlich in Deutsch. Danach wart ihr zusammen auf deinem Abiball. Gegen eine ungarische Endung ist das alles harmlos.',
  tip:`<p><b>Die Grundform endet auf -ni:</b> <i>tanulni</i> lernen, <i>táncolni</i> tanzen.</p><p><b>Müssen:</b> Die Person hängt an der Grundform, dann kommt <i>kell</i>:</p><table><tr><th>ich muss lernen</th><td>tanul<b>nom</b> kell</td></tr><tr><th>du musst lernen</th><td>tanul<b>nod</b> kell</td></tr></table>`,
  items:[
   ['érettségi','Abitur','Wörtlich ungefähr: Reifeprüfung.'],['vizsga','Prüfung'],['matek','Mathe'],['tanulni','lernen'],['Tanulnom kell.','Ich muss lernen.','',['Muszáj tanulnom.']],['Sok sikert!','Viel Erfolg!'],
   ['rajz','Kunst (Schulfach)','Heißt auch Zeichnung.'],['német','deutsch'],['nehéz','schwer'],['könnyű','leicht'],['tudom','ich weiß es'],['Nem tudom.','Ich weiß es nicht.','Der meistgesagte Satz in jeder Prüfung.'],
   ['okos','klug'],['Nagyon okos vagy.','Du bist sehr klug.'],['Sikerült!','Geschafft!'],['Gratulálok!','Herzlichen Glückwunsch!'],['táncolni','tanzen'],['Táncolsz velem?','Tanzt du mit mir?']],
  quiz:[
   {q:'„Du musst lernen“ heißt: ___ kell.',o:['Tanulnod','Tanulnom','Tanulni vagy'],w:'-nod gehört zum Du, -nom zum Ich.'},
   {q:'Woran erkennt man die Grundform?',o:['an -ni','an -ban','an -t'],w:'tanulni, táncolni, énekelni.'},
   {q:'„Ich muss tanzen“ heißt: ___ kell.',o:['Táncolnom','Táncolnod','Táncolok'],w:'táncol + nom kell.'}],
  story:{title:'Prüfung und Ball',lines:[
   ['Paula','Tanulnom kell. Holnap vizsga van.','Ich muss lernen. Morgen ist Prüfung.'],['Johannes','Milyen vizsga?','Was für eine Prüfung?'],['Paula','Matek. Nagyon nehéz!','Mathe. Sehr schwer!'],['Johannes','Nem baj. Nagyon okos vagy.','Macht nichts. Du bist sehr klug.'],['Paula','Sikerült!','Geschafft!'],['Johannes','Gratulálok! Táncolsz velem?','Herzlichen Glückwunsch! Tanzt du mit mir?']],
   q:[{q:'Welche Prüfung ist morgen?',o:['Mathe','Kunst','Deutsch']},{q:'Was will Johannes am Ende?',o:['tanzen','lernen','essen']}]}},

{ id:'high', when:'Sommer', title:'Einer spürt was, einer nicht', color:'#3fae49', icon:'🌿',
  memory:'Das erste Mal high. Also du. Johannes hat nichts gespürt. Hier lernst du Gefühle, Hunger und die doppelte Verneinung.',
  tip:`<p><b>Doppelt verneinen ist Pflicht.</b> <i>Nem érzek semmit.</i> Wörtlich: Ich spüre nicht nichts.</p><table><tr><th>valami</th><td>etwas</td></tr><tr><th>semmi</th><td>nichts, immer zusammen mit nem</td></tr></table><p><b>Ich</b> endet oft auf <b>-k</b> (<i>érzek</i>), <b>du</b> auf <b>-sz</b> oder <b>-l</b> (<i>érzel, nevetsz</i>).</p>`,
  items:[
   ['valami','etwas'],['semmi','nichts'],['furcsa','komisch'],['Érzel valamit?','Spürst du etwas?'],['Nem érzek semmit.','Ich spüre nichts.','Johannes, den ganzen Abend.',['Semmit nem érzek.','Semmit sem érzek.']],['Nyugi!','Ganz ruhig!'],
   ['boldog','glücklich'],['lassú','langsam'],['gyors','schnell'],['Miért nevetsz?','Warum lachst du?'],['mert','weil'],['Minden vicces.','Alles ist lustig.'],
   ['éhes','hungrig'],['szomjas','durstig'],['csipsz','Chips'],['Nagyon éhes vagyok.','Ich bin sehr hungrig.'],['Kérek csipszet.','Ich möchte Chips.','',['Csipszet kérek.']],['Be vagyok tépve.','Ich bin high.','Umgangssprachlich. Bitte nicht am Esstisch der Großeltern.']],
  quiz:[
   {q:'„Ich spüre nichts“ heißt: ___ érzek semmit.',o:['Nem','Ne','Nincs'],w:'semmi braucht zusätzlich nem.'},
   {q:'„Du bist high“ heißt: Be ___ tépve.',o:['vagy','vagyok','van'],w:'vagy = du bist.'},
   {q:'Welche Endung gehört zum Ich?',o:['-k','-sz','-tok'],w:'érzek, kérek, eszek.'}],
  story:{title:'Und, merkst du was?',lines:[
   ['Paula','Érzel valamit?','Spürst du etwas?'],['Johannes','Nem. Nem érzek semmit.','Nein. Ich spüre nichts.'],['Paula','Hahaha!','Hahaha!'],['Johannes','Miért nevetsz?','Warum lachst du?'],['Paula','Mert a szőnyeg vicces.','Weil der Teppich lustig ist.'],['Johannes','Be vagy tépve.','Du bist high.'],['Paula','Nem. Van csipsz?','Nein. Gibt es Chips?']],
   q:[{q:'Was findet Paula lustig?',o:['den Teppich','Johannes','die Chips']},{q:'Was spürt Johannes?',o:['nichts','alles','Hunger']}]}},

{ id:'brasilien', when:'Drei Wochen', title:'Johannes ist in Brasilien', color:'#00a878', icon:'🇧🇷',
  memory:'Drei endlose Wochen war Johannes mit dem Chor in Brasilien. Hier lernst du alles, was man sich über einen Ozean hinweg schreibt.',
  tip:`<p><b>-lak / -lek heißt „ich … dich“.</b> Eine Endung für zwei Personen:</p><table><tr><th>szeretlek</th><td>ich liebe dich</td></tr><tr><th>várlak</th><td>ich warte auf dich</td></tr><tr><th>látlak</th><td>ich sehe dich</td></tr></table><p><b>Hiányzol</b> ist andersrum gedacht als „ich vermisse dich“: Du fehlst mir.</p>`,
  items:[
   ['Hiányzol.','Du fehlst mir.','',['Hiányzol nekem.']],['messze','weit weg'],['három hét','drei Wochen'],['Brazília','Brasilien'],['kórus','Chor'],['énekelni','singen'],
   ['nap','Sonne / Tag'],['tenger','Meer'],['meleg','warm'],['hideg','kalt'],['üzenet','Nachricht'],['Írj nekem!','Schreib mir!'],
   ['Hívj fel!','Ruf mich an!'],['haza','nach Hause'],['Mikor jössz haza?','Wann kommst du nach Hause?'],['Várlak.','Ich warte auf dich.'],['Jó éjszakát!','Gute Nacht!','',['Jó éjt!']],['Álmodj szépeket!','Träum was Schönes!']],
  quiz:[
   {q:'„Ich sehe dich“ heißt:',o:['látlak','látok','látsz'],w:'-lak = ich mache etwas mit dir.'},
   {q:'Was heißt „Hiányzol“ wörtlich?',o:['Du fehlst','Ich fehle','Wir fehlen'],w:'Das Du ist hier das Subjekt.'},
   {q:'Warum várlak, aber szeretlek?',o:['wegen der Vokalharmonie','wegen der Höflichkeit','wegen der Zeit'],w:'Dunkles vár nimmt -lak, helles szeret nimmt -lek.'}],
  story:{title:'Anruf über den Ozean',lines:[
   ['Paula','Szia! Milyen Brazília?','Hallo! Wie ist Brasilien?'],['Johannes','Nagyon meleg van. Sokat énekelünk.','Es ist sehr warm. Wir singen viel.'],['Paula','Hiányzol.','Du fehlst mir.'],['Johannes','Te is nekem.','Du mir auch.'],['Paula','Mikor jössz haza?','Wann kommst du nach Hause?'],['Johannes','Három hét múlva.','In drei Wochen.'],['Paula','Három hét?! Büdös vagy!','Drei Wochen?! Du stinkst!']],
   q:[{q:'Wie ist das Wetter in Brasilien?',o:['warm','kalt','komisch']},{q:'Was heißt „múlva“ in „három hét múlva“?',o:['in (drei Wochen)','seit (drei Wochen)','vor (drei Wochen)']}]}},

{ id:'budapest', when:'Eine Woche', title:'Budapest!!!', color:'#d6336c', icon:'🌉',
  memory:'Eine ganze Woche zusammen in Budapest, der Stadt, aus der Johannes’ Großeltern kommen. Beim nächsten Mal bestellst du.',
  tip:`<p><b>Höflich etwas wollen:</b> <i>szeretnék</i> (ich möchte gern) plus Grundform. <i>Fizetni szeretnék.</i> Ich möchte zahlen.</p><p><b>Tessék</b> kann fast alles: Bitte sehr, hier bitte, ja bitte, wie bitte?</p><p><b>Beim Anstoßen</b> sagt man <i>Egészségedre!</i> Wer es zu schnell sagt, wünscht jemandem etwas für den Hintern.</p>`,
  items:[
   ['étterem','Restaurant'],['étlap','Speisekarte'],['Egy asztalt két főre, kérek.','Einen Tisch für zwei Personen, bitte.','',['Kérek egy asztalt két főre.']],['lángos','Lángos (Fladen aus der Fritteuse)','Mit Sauerrahm und Käse. Definitiv koscher. Im Sinne von: schmeckt.'],['Egészségedre!','Prost!','Zu einer Person. Auch nach dem Niesen.'],['Fizetni szeretnék.','Ich möchte zahlen.','',['Szeretnék fizetni.']],
   ['Mennyibe kerül?','Wie viel kostet das?','',['Ez mennyibe kerül?','Mennyi?']],['olcsó','billig'],['drága','teuer','Heißt auch Liebling. Passt ja.'],['Hol van a metró?','Wo ist die U-Bahn?','',['A metró hol van?']],['villamos','Straßenbahn'],['jobbra','nach rechts'],
   ['balra','nach links'],['egyenesen','geradeaus'],['Duna','Donau'],['fürdő','Thermalbad'],['Nem beszélek jól magyarul.','Ich spreche nicht gut Ungarisch.','Stimmt spätestens hier nicht mehr.'],['Beszél németül?','Sprechen Sie Deutsch?']],
  quiz:[
   {q:'„Ich möchte essen“ heißt: Enni ___.',o:['szeretnék','szeretlek','szép'],w:'Grundform + szeretnék. Szeretlek wäre eine Liebeserklärung.'},
   {q:'Der Kellner stellt den Teller hin und sagt:',o:['Tessék!','Hiányzol!','Jobbulást!'],w:'Tessék = Bitte sehr.'},
   {q:'„Nach rechts“ heißt:',o:['jobbra','balra','egyenesen'],w:'jobb heißt rechts und auch besser. Zufall? Ja.'}],
  story:{title:'Bestellen wie die Großen',lines:[
   ['Kellner','Jó estét kívánok!','Guten Abend!'],['Paula','Jó estét! Egy asztalt két főre, kérek.','Guten Abend! Einen Tisch für zwei Personen, bitte.'],['Kellner','Tessék. Mit hozhatok?','Bitte sehr. Was darf ich bringen?'],['Paula','Két lángost és két sört.','Zwei Lángos und zwei Bier.'],['Johannes','Ez kóser?','Ist das koscher?'],['Paula','Fogd be és egyél!','Halt die Klappe und iss!'],['Johannes','Fizetni szeretnék.','Ich möchte zahlen.']],
   q:[{q:'Was bestellt Paula?',o:['zwei Lángos und zwei Bier','einen Lángos und Wein','nur die Rechnung']},{q:'Was soll Johannes tun?',o:['still sein und essen','zahlen','tanzen']}]}},

{ id:'fern', when:'Herbst bis heute', title:'Jedes zweite Wochenende', color:'#5b6ee1', icon:'💌',
  memory:'Johannes ist zum Studium weggezogen. Seitdem seht ihr euch ungefähr alle zwei Wochen am Wochenende. Hier lernst du die Sätze für dazwischen und fürs Wiedersehen.',
  tip:`<p><b>„Bei“ und „zu“ mit Personen:</b></p><table><tr><th>bei mir</th><td>nálam</td></tr><tr><th>bei dir</th><td>nálad</td></tr><tr><th>zu mir</th><td>hozzám</td></tr><tr><th>zu dir</th><td>hozzád</td></tr></table><p><b>Zukunft:</b> Grundform + <i>fog</i>. <i>Szeretni foglak:</i> Ich werde dich lieben. Und ja, fog heißt auch Zahn.</p><p><b>Am Freitag:</b> <i>péntek → pénteken</i>.</p>`,
  items:[
   ['hétvége','Wochenende','hét = Woche, vége = Ende. Logisch.'],['péntek','Freitag'],['szombat','Samstag'],['vasárnap','Sonntag'],['Mikor találkozunk?','Wann treffen wir uns?'],['Pénteken jövök.','Ich komme am Freitag.','',['Jövök pénteken.']],
   ['város','Stadt'],['egyetem','Universität'],['lakás','Wohnung'],['otthon','zu Hause'],['Alig várom!','Ich kann es kaum erwarten!'],['Hozzád megyek.','Ich fahre zu dir.','',['Megyek hozzád.']],
   ['Maradj még!','Bleib noch!'],['Ölelj meg!','Umarme mich!'],['Főzzünk valamit!','Lass uns etwas kochen!'],['Nálam vagy.','Du bist bei mir.'],['minden második hétvégén','jedes zweite Wochenende'],['Mindig szeretni foglak.','Ich werde dich immer lieben.','Damit ist der Kurs eigentlich komplett.']],
  quiz:[
   {q:'„Am Samstag“ heißt:',o:['szombaton','szombatban','szombatot'],w:'Wochentage bekommen -on, -en oder -ön. Nur vasárnap bleibt nackt.'},
   {q:'„Bei dir“ heißt:',o:['nálad','nálam','hozzád'],w:'nálad = bei dir, hozzád = zu dir.'},
   {q:'„Ich werde dich lieben“ heißt: Szeretni ___.',o:['foglak','fogok','fogsz'],w:'Da ist wieder das -lak: ich … dich.'}],
  story:{title:'Endlich Freitag',lines:[
   ['Paula','Mikor jössz?','Wann kommst du?'],['Johannes','Pénteken jövök.','Ich komme am Freitag.'],['Paula','Alig várom! Mit csinálunk?','Ich kann es kaum erwarten! Was machen wir?'],['Johannes','Főzzünk valamit!','Lass uns etwas kochen!'],['Paula','Te főzöl? Ez kóser lesz?','Du kochst? Wird das koscher?'],['Johannes','Büdös vagy.','Du stinkst.'],['Paula','Én is szeretlek.','Ich liebe dich auch.']],
   q:[{q:'Was wollen sie zusammen machen?',o:['kochen','lernen','nach Paris fahren']},{q:'Wann kommt Johannes?',o:['am Freitag','am Samstag','heute']}]}},

/* Bonuskurse: werden im Laden freigeschaltet */
{ id:'streit', bonus:true, price:40, when:'Bonus', title:'Streiten und vertragen', color:'#e5484d', icon:'🥊',
  memory:'Für die Momente, in denen einer von euch beiden stinkt.',
  tip:`<p><b>Recht haben:</b> <i>Igazam van.</i> Wörtlich: Meine Wahrheit gibt es. Verneint mit nincs: <i>Nincs igazad.</i></p><p>Die Endungen kennst du schon: -m = mein, -d = dein.</p>`,
  items:[
   ['Igazam van.','Ich habe recht.'],['Nincs igazad.','Du hast nicht recht.'],['Haragszol?','Bist du sauer?'],['Haragszom rád.','Ich bin sauer auf dich.'],['Hagyj békén!','Lass mich in Ruhe!'],['Te kezdted!','Du hast angefangen!'],
   ['Nem én voltam!','Ich war’s nicht!'],['Bocsánat.','Entschuldigung.','',['Bocsi.','Bocs.','Elnézést.']],['Sajnálom.','Es tut mir leid.'],['Ne légy muff!','Sei kein Muff!'],['Béküljünk ki!','Lass uns wieder vertragen!'],['Imádlak, te muff!','Ich vergöttere dich, du Muff!']],
  quiz:[{q:'„Du hast recht“ heißt: ___ van.',o:['Igazad','Igazam','Igen'],w:'-d gehört zum Du.'},{q:'„Ich habe nicht recht“ heißt:',o:['Nincs igazam.','Nincs igazad.','Nem igaz vagyok.'],w:'Sagt hier nur leider nie jemand.'}],
  story:{title:'Wer stinkt?',lines:[
   ['Paula','Haragszom rád.','Ich bin sauer auf dich.'],['Johannes','Miért? Nem én voltam!','Warum? Ich war’s nicht!'],['Paula','De igen. Büdös vagy!','Doch. Du stinkst!'],['Johannes','Te vagy büdös!','Du stinkst!'],['Paula','Ne légy muff!','Sei kein Muff!'],['Johannes','Jó. Bocsánat.','Gut. Entschuldigung.']],
   q:[{q:'Wer entschuldigt sich?',o:['Johannes','Paula','niemand']}]}},

{ id:'bayern', bonus:true, price:20, when:'Landeskunde', title:'Warum Bayern scheiße ist', color:'#4a90d9', icon:'🥨',
  memory:'Pflichtkurs von Johannes. Paula sieht das anders, aber Paula hat die App nicht gemacht. Baden-Württemberg ist ganz klar besser.',
  tip:`<p><b>Steigern:</b> <i>jó</i> gut, <i>jobb</i> besser, <i>a legjobb</i> das beste.</p><p><b>Als</b> heißt <i>mint</i>: <i>Baden-Württemberg jobb, mint Bajorország.</i></p><p><b>Sváb</b> nennt man in Ungarn die Deutschstämmigen. Johannes hat über seinen Opa schwäbische Vorfahren. Die Sache ist also genetisch.</p>`,
  items:[
   ['Bajorország','Bayern','ország = Land'],['jobb','besser'],['Baden-Württemberg jobb.','Baden-Württemberg ist besser.'],['Utálom Bajorországot.','Ich hasse Bayern.','Aussprache mit Gefühl.',['Bajorországot utálom.']],['rossz','schlecht'],['Soha!','Niemals!'],
   ['bajor','bayerisch','Wird in dieser App als Schimpfwort geführt.'],['sváb','schwäbisch'],['a legjobb','das Beste'],['Bajorország szar.','Bayern ist scheiße.'],['Miért él ott bárki?','Warum wohnt da überhaupt jemand?'],['Baden-Württemberg jobb, mint Bajorország.','Baden-Württemberg ist besser als Bayern.','mint = als']],
  quiz:[{q:'Baden-Württemberg ___, mint Bajorország.',o:['jobb','rossz','szar'],w:'Andere Antworten wären grammatikalisch und moralisch falsch.'},{q:'Wie heißt „als“ im Vergleich?',o:['mint','mert','mit'],w:'jobb, mint = besser als.'}],
  story:{title:'Ein sachliches Gespräch',lines:[
   ['Paula','Bajorország szép.','Bayern ist schön.'],['Johannes','Mi?! Soha!','Was?! Niemals!'],['Paula','De a hegyek?','Aber die Berge?'],['Johannes','Baden-Württemberg jobb.','Baden-Württemberg ist besser.'],['Paula','Büdös vagy.','Du stinkst.']],
   q:[{q:'Was führt Paula für Bayern an?',o:['die Berge','das Bier','die Leute']}]}},

{ id:'fluchen', bonus:true, price:80, when:'Ab 18', title:'Schimpfen ohne Filter', color:'#333a45', icon:'🤬',
  memory:'Ungarisch gilt als eine der besten Sprachen zum Fluchen. Nichts davon gehört an den Esstisch der Großeltern.',
  tip:`<p>Ungarische Flüche lassen sich endlos verketten. Die Bausteine sind <i>kurva</i> (Hure, aber auch verstärkend wie „verfickt“), <i>fasz</i> (Schwanz) und <i>picsa</i> (Fotze, auch: Arsch).</p><p><b>Kurva jó</b> heißt „scheiße gut“ und ist ein Kompliment.</p>`,
  items:[
   ['szar','Scheiße'],['hülye','blöd'],['Hülye vagy!','Du bist blöd!'],['Fogd be!','Halt die Klappe!'],['A kurva életbe!','Verdammte Scheiße!','Wörtlich: Ins Hurenleben!'],['Leszarom.','Ist mir scheißegal.','Wörtlich: Ich scheiße drauf.'],
   ['seggfej','Arschloch','Wörtlich: Arschkopf. fej kennst du vom Zahnarzt.'],['Baszd meg!','Fick dich!','Geht auch als „Verdammt!“, wenn man sich den Zeh stößt.'],['Mi a fasz?','Was zum Fick?'],['Menj a picsába!','Verpiss dich!'],['Kapd be!','Leck mich!','Wörtlich deutlich expliziter.'],['Kurva jó!','Scheiße gut!','Ein Kompliment.']],
  quiz:[{q:'Was ist ein Kompliment?',o:['Kurva jó!','Kapd be!','Seggfej!'],w:'kurva verstärkt hier nur das jó.'},{q:'Wo sagst du diese Wörter nicht?',o:['bei den Großeltern','zu Johannes','im Stau'],w:'Außer Opa fängt an.'}],
  story:{title:'Zeh gegen Tischbein',lines:[
   ['Johannes','Baszd meg!','Verdammt!'],['Paula','Mi a baj?','Was ist los?'],['Johannes','A kurva életbe, a lábam!','Verdammte Scheiße, mein Fuß!'],['Paula','Hülye vagy.','Du bist blöd.'],['Johannes','Fogd be!','Halt die Klappe!'],['Paula','Kérsz fagyit?','Möchtest du Eis?'],['Johannes','Igen.','Ja.']],
   q:[{q:'Was tut Johannes weh?',o:['der Fuß','der Zahn','der Kopf']}]}}
];

const ITEMS = {};
UNITS.forEach((u,n)=>{
  u.n=n;
  u.list=u.items.map((x,i)=>{const id=u.id+'-'+i;return ITEMS[id]={id,unit:u.id,hu:x[0],de:x[1],note:x[2]||'',alts:x[3]||[],sentence:x[0].trim().split(/\s+/).length>=3};});
  u.lines=u.story.lines.map((x,i)=>({id:u.id+'-s'+i,who:x[0],hu:x[1],de:x[2]}));
});
if(typeof module!=='undefined') module.exports={UNITS,ITEMS};
