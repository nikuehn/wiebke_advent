// Inhalte der 24 Türchen: eine Geschichte in 24 Teilen.
// Felder (alle optional):
//   title: Überschrift
//   text:  Text (Absätze mit einer Leerzeile trennen, also \n\n)
//   image: Pfad zu einem Bild oder GIF, z. B. "images/tag-08.jpg"
//   alt:   Bildbeschreibung
// Gute Stellen für Bilder: Tag 2, 8, 12, 17, 23, 24.

const CONTENT = {
  1: { title: "Der erste Schnee",
    text: "Als Wiebke an diesem Morgen die Vorhänge aufzog, blieb ihr der Mund offen stehen. Alles war weiß! Die Dächer, die Straße, sogar ihr rotes Fahrrad im Hof trug eine kleine Schneemütze.\n\nSie frühstückte so schnell wie noch nie, zog Mütze und Handschuhe an und schob das Rad aus dem Hof. „Heute fahre ich zum Wald“, sagte sie. „Da ist bestimmt alles am schönsten.“" },

  2: { title: "Ein leises Schniefen",
    text: "Am Waldrand war es ganz still. Nur der Schnee knirschte unter den Reifen. Plötzlich hörte Wiebke ein leises Schniefen. Sie hielt an und lauschte.\n\nDas Geräusch kam von hinter einer dicken Tanne. Vorsichtig schaute Wiebke um den Stamm. Da stand ein winziges Einhorn! Sein Fell war weiß wie frischer Schnee, seine Mähne glitzerte silbern. Nur das Horn auf seiner Stirn war grau und dunkel." },

  3: { title: "Flocke erzählt",
    text: "„Hallo“, flüsterte Wiebke. Das Einhorn erschrak, aber dann sagte es mit zarter Stimme: „Du kannst mich sehen? Ich heiße Flocke.“\n\nFlocke erzählte: Im Glitzerwald steht der Sternenbaum. Jedes Jahr an Heiligabend bringen ihn alle Einhörner mit ihren Hörnern zum Leuchten. „Aber ich bin das Jüngste, und mein Horn leuchtet noch nicht. Dafür brauche ich vier Winterlichter. Und ich weiß nicht, wo ich sie finden soll!“" },

  4: { title: "Ein Versprechen",
    text: "Wiebke überlegte nicht lange. „Ich helfe dir“, sagte sie. „Ich kenne mich hier gut aus. Und mit meinem Fahrrad bin ich schnell.“\n\nFlocke machte große Augen. „Schnell? Das wollen wir sehen!“ Und schon rannte er los. Wiebke trat in die Pedale, so fest sie konnte. Sie fuhren um die Wette bis zur großen Eiche. Wer gewonnen hat? Das blieb unentschieden. Beide lachten, bis ihnen die Bäuche wehtaten." },

  5: { title: "Frau Eule hilft",
    text: "Oben in der Eiche wohnte Frau Eule. Sie blinzelte verschlafen, als die beiden ihr alles erzählten. „Vier Winterlichter also“, brummte sie. „Das erste versteckt sich dort, wo das Wasser stillsteht und trotzdem singt.“\n\nWiebke und Flocke sahen sich an. „Wo steht Wasser still und singt trotzdem?“, fragte Flocke. Wiebke dachte nach, und dann hatte sie eine Idee. „Der Eisbach! Komm mit!“" },

  6: { title: "Der Weg zum Eisbach",
    text: "Der Weg zum Eisbach war holprig und verschneit. Wiebke musste ihr Fahrrad oft schieben. Flocke sprang vorneweg und wirbelte kleine Schneewolken auf.\n\n„Warum bist du so ein Wirbelwind?“, fragte Wiebke lachend. „Weil Schnee das Beste ist, was es gibt!“, rief Flocke. Da waren sie sich einig. Draußen sein, sich bewegen, Schnee im Gesicht – besser kann ein Tag nicht sein. Dann hörten sie es: ein feines Klingen, ganz in der Nähe." },

  7: { title: "Der singende Eisbach",
    text: "Der Bach war zugefroren, und das Eis klang wie ein einziger langer Ton. „Das Licht ist unter dem Eis“, flüsterte Flocke. „Aber wie kommen wir da dran?“\n\nWiebke hatte ihren Rucksack dabei. Darin steckte ihre Oboe, denn am Nachmittag hatte sie Unterricht. Sie holte sie heraus, hörte genau hin und suchte den Ton des Eises. Da! Sie spielte ihn, ganz leise und sanft." },

  8: { title: "Das erste Winterlicht",
    text: "Das Eis fing an zu glitzern. Mitten im Bach öffnete sich ein kleines Fenster, rund wie ein Spiegel. Heraus schwebte ein blaues Licht, so klein wie eine Erbse und so hell wie ein Stern.\n\nEs tanzte einmal um Wiebkes Nase und setzte sich auf Flockes Horn. Das Horn leuchtete blau! „Es leuchtet!“, rief Flocke und hüpfte vor Freude dreimal im Kreis. Wiebke packte ihre Oboe wieder ein. „Eins von vier“, sagte sie stolz." },

  9: { title: "Heißer Kakao",
    text: "Auf dem Heimweg rutschten sie noch einen langen Hügel hinunter. Wiebke auf dem Hosenboden, Flocke auf allen vieren, mal vorne, mal hinten. Am Ende lagen sie beide im Schnee und lachten.\n\nZu Hause wartete heißer Kakao auf Wiebke. Sie trank ihn am Fenster und sah hinaus. Ganz weit hinten im Garten blinkte etwas Blaues. „Bis morgen, Flocke“, flüsterte sie." },

  10: { title: "Das zweite Rätsel",
    text: "Am nächsten Tag war Frau Eule schon wach. „Das zweite Winterlicht“, sagte sie, „wohnt dort, wo viele Ohren in den Himmel ragen und niemand still sitzen kann.“\n\n„Hasen!“, rief Wiebke sofort. „Der Hasenhügel!“ Flocke klatschte mit den Hufen. „Du bist richtig gut im Rätsellösen!“ Wiebke wurde ein bisschen rot und strahlte. Dann schwang sie sich aufs Rad." },

  11: { title: "Bergauf",
    text: "Der Hasenhügel war steil. Wiebke strampelte und schnaufte, aber das Rad rutschte immer wieder weg. „Ich schaffe das!“, sagte sie und biss die Zähne zusammen.\n\nFlocke stellte sich hinter das Rad und schob mit der Nase. „Zusammen sind wir stark“, keuchte er. Und tatsächlich, Stück für Stück kamen sie hoch. Oben angekommen, ließen sie sich in den Schnee plumpsen und schnauften wie zwei kleine Dampfloks." },

  12: { title: "Das Hasenversteck",
    text: "Oben wartete eine ganze Hasenfamilie. Die Hasenmutter sah die beiden an. „Das Winterlicht gebe ich gern her“, sagte sie. „Aber zuerst müsst ihr meine fünf Kinder finden. Sie spielen Verstecken, und ich habe sie seit dem Frühstück nicht gesehen!“\n\nWiebke und Flocke suchten hinter Bäumen, unter Ästen und in einem alten Schneehaufen. Zwei Hasenkinder fanden sie schnell. Das dritte kicherte dabei so laut, dass es sich selbst verriet." },

  13: { title: "Das zweite Winterlicht",
    text: "Das vierte Hasenkind saß mucksmäuschenstill unter Wiebkes Fahrrad. Und das fünfte? Das hatte sich in Flockes Mähne versteckt! Alle lachten.\n\nDie Hasenmutter pustete in ihre Pfoten, und ein goldenes Licht schwebte heraus. Es setzte sich neben das blaue auf Flockes Horn. Nun leuchtete es blau und golden. „Zwei von vier!“, jubelte Wiebke. Die Hasenkinder winkten ihnen noch lange hinterher." },

  14: { title: "Schneesturm",
    text: "Auf einmal wurde der Himmel grau. Der Wind pfiff, und dicke Flocken wirbelten ihnen ins Gesicht. „Schnell, hier lang!“, rief eine Stimme. Ein Fuchs steckte seinen Kopf aus einem Bau. „Kommt herein, hier ist es warm!“\n\nWiebke schob ihr Rad hinterher und krabbelte in die Höhle. Drinnen roch es nach Tannennadeln und Äpfeln. Flocke schüttelte sich, und der Schnee flog in alle Richtungen. Der Fuchs hieß Herr Rotschwanz, und er hatte Tannentee gekocht." },

  15: { title: "Im Fuchsbau",
    text: "Während draußen der Wind heulte, erzählte Herr Rotschwanz Geschichten. Auch vom Mondsee, wo das dritte Winterlicht wohnt. „Der See ist ganz still“, sagte er. „Wer dort laut ist, verschreckt das Licht. Aber wer etwas Schönes mitbringt, dem zeigt es sich.“\n\nWiebke wurde nachdenklich. „Etwas Schönes“, murmelte sie. Draußen ließ der Sturm langsam nach. Als sie sich verabschiedeten, schenkte der Fuchs ihnen zwei Äpfel für den Weg." },

  16: { title: "Besuch am Abend",
    text: "Am Abend übte Wiebke Oboe in ihrem Zimmer. Erst klang es ein bisschen quietschig, dann immer runder. Plötzlich klopfte es leise am Fenster. Wer stand da im Garten? Flocke!\n\nEr hatte den Kopf auf das Fensterbrett gelegt und lauschte mit geschlossenen Augen. „Das klingt wie Sternenstaub“, sagte er leise. Wiebke lächelte. Sie spielte noch ein Lied, bis es Zeit fürs Bett war." },

  17: { title: "Zum Mondsee",
    text: "Früh am Morgen fuhr Wiebke los. Die Sonne ging gerade auf, und der Schnee glitzerte rosa. Flocke wartete schon am Waldrand und scharrte mit dem Huf.\n\nDer Mondsee lag still und rund mitten im Wald. Das Eis war glatt wie ein Spiegel. Kein Vogel sang, kein Ast knackte. „Hier müssen wir ganz leise sein“, flüsterte Wiebke, und sie stellte ihr Rad behutsam ab." },

  18: { title: "Etwas Schönes",
    text: "Wiebke setzte sich ans Ufer und nahm ihre Oboe aus dem Rucksack. Was sollte sie spielen? Sie wählte ein ruhiges Schlaflied, das sie gerade gelernt hatte. Zuerst wackelte ein Ton. Sie atmete tief durch und spielte weiter.\n\nÜber dem See erschien ein Schimmern, silbern und rosa. Es wuchs und wurde heller. Flocke hielt den Atem an. Das Licht schwebte über das Eis, ganz langsam, als würde es mitsummen." },

  19: { title: "Das dritte Winterlicht",
    text: "Das silberrosa Licht setzte sich zu den anderen beiden auf Flockes Horn. Jetzt leuchtete es in drei Farben! Flocke strahlte, und sein Fell glitzerte.\n\n„Nur noch eins“, sagte Wiebke. Sie schaute zu Frau Eule, die auf einem Ast saß. „Das letzte findet ihr auf dem höchsten Punkt“, sagte die Eule. „Auf dem Eulenberg. Aber den Weg müsst ihr selbst finden.“ Dann flog sie mit lautlosen Flügeln davon." },

  20: { title: "Der Eulenberg",
    text: "Der Eulenberg war der höchste Hügel im ganzen Wald. Das Fahrrad ließ Wiebke unten stehen, an einem dicken Baumstamm. Zu Fuß ging es weiter. Der Pfad war schmal und manchmal glatt.\n\nWiebke hielt sich an Flockes Mähne fest, wenn sie ausrutschte, und Flocke ließ sich von Wiebke die Richtung zeigen, wenn er sie nicht wusste. Sie sangen, zählten Schritte und aßen die Äpfel vom Fuchs. Bald konnten sie über die Baumwipfel sehen." },

  21: { title: "Das vierte Licht",
    text: "Oben auf dem Berg stand ein kleiner, runder Stein, und in der Mitte war eine Mulde. Aber sie war leer! Flocke suchte hinter dem Stein, unter dem Schnee, und fand nichts.\n\nDa tauchte Frau Eule neben ihnen auf. „Das letzte Winterlicht trägt jeder in sich“, sagte sie. „Es entsteht, wenn man jemanden gernhat.“ Flocke schaute Wiebke an. Sein Horn fing an zu strahlen, heller als alle anderen Lichter zusammen. Es war wunderschön." },

  22: { title: "Im Glitzerwald",
    text: "„Wir haben es geschafft!“, rief Wiebke. Flockes Horn leuchtete in Blau, Gold, Silber und im allerhellsten Weiß. Der Wald schien sich zu freuen. Die Zweige glitzerten, und die Tannen knisterten.\n\nWiebke radelte, Flocke galoppierte, bis sie im Glitzerwald ankamen, einem Teil des Waldes, den Wiebke noch nie gesehen hatte. Auf einer Lichtung stand der Sternenbaum, riesengroß und dunkel. Noch brannte kein einziges Licht. „Bald ist es so weit“, sagte Flocke leise." },

  23: { title: "Die Herde kommt",
    text: "Am Abend vor Heiligabend knirschte der Schnee im ganzen Wald. Aus allen Richtungen kamen Einhörner! Große und kleine, weiße und silberne, manche mit Mähnen in Rosa und Lila. Sie begrüßten Flocke und sahen sein leuchtendes Horn.\n\n„Das ist das hellste Horn, das wir je gesehen haben“, sagte das älteste Einhorn. Flocke wurde ein kleines bisschen rot. „Das habe ich nicht allein geschafft“, sagte er und nickte zu Wiebke. Die ganze Herde verneigte sich vor ihr." },

  24: { title: "Frohe Weihnachten!",
    text: "Am Heiligabend, als es dämmerte, durfte Wiebke noch einmal in den Glitzerwald. Alle Einhörner standen im Kreis um den Sternenbaum. Flocke trat vor und senkte sein Horn, und der ganze Baum begann zu strahlen.\n\nDann hielten alle Einhörner ihre Hörner hoch, und der Wald funkelte wie tausend Sterne. Wiebke holte ihre Oboe heraus und spielte „Stille Nacht“. Flocke flüsterte: „Danke, Wiebke.“ Dann radelte sie nach Hause, wo ein warmes Licht im Fenster auf sie wartete.\n\nFrohe Weihnachten, liebe Wiebke!" }
};
