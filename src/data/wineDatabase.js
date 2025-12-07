// Lokale Wein-Datenbank mit echten Weinen aus aller Welt
export const wineDatabase = [
  // ROTWEINE - Frankreich
  {
    id: 1,
    wine: "Château Margaux 2015",
    winery: "Château Margaux",
    location: "Margaux, Bordeaux, Frankreich",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon, Merlot",
    description: "Eleganter Premier Grand Cru Classé mit Noten von Cassis und Veilchen"
  },
  {
    id: 2,
    wine: "Château Lafite Rothschild 2016",
    winery: "Château Lafite Rothschild",
    location: "Pauillac, Bordeaux, Frankreich",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon",
    description: "Einer der berühmtesten Weine der Welt"
  },
  {
    id: 3,
    wine: "Château Mouton Rothschild 2018",
    winery: "Château Mouton Rothschild",
    location: "Pauillac, Bordeaux, Frankreich",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon, Merlot",
    description: "Kraftvoll und elegant mit langem Abgang"
  },
  {
    id: 4,
    wine: "Domaine de la Romanée-Conti 2017",
    winery: "Domaine de la Romanée-Conti",
    location: "Vosne-Romanée, Burgund, Frankreich",
    type: "reds",
    typeName: "Rotwein",
    grape: "Pinot Noir",
    description: "Legendärer Burgunder, einer der teuersten Weine der Welt"
  },
  {
    id: 5,
    wine: "Châteauneuf-du-Pape Rouge 2019",
    winery: "Château de Beaucastel",
    location: "Châteauneuf-du-Pape, Rhône, Frankreich",
    type: "reds",
    typeName: "Rotwein",
    grape: "Grenache, Mourvèdre, Syrah",
    description: "Komplexer Rhône-Wein mit Kräuternoten"
  },
  {
    id: 6,
    wine: "Pétrus 2015",
    winery: "Château Pétrus",
    location: "Pomerol, Bordeaux, Frankreich",
    type: "reds",
    typeName: "Rotwein",
    grape: "Merlot",
    description: "Ikonischer Merlot aus Pomerol"
  },

  // ROTWEINE - Italien
  {
    id: 10,
    wine: "Barolo Monfortino Riserva 2014",
    winery: "Giacomo Conterno",
    location: "Barolo, Piemont, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Nebbiolo",
    description: "König der italienischen Weine"
  },
  {
    id: 11,
    wine: "Brunello di Montalcino 2016",
    winery: "Biondi-Santi",
    location: "Montalcino, Toskana, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Sangiovese",
    description: "Klassischer toskanischer Rotwein"
  },
  {
    id: 12,
    wine: "Tignanello 2018",
    winery: "Marchesi Antinori",
    location: "Chianti, Toskana, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Sangiovese, Cabernet Sauvignon",
    description: "Der erste Super-Toskaner"
  },
  {
    id: 13,
    wine: "Sassicaia 2017",
    winery: "Tenuta San Guido",
    location: "Bolgheri, Toskana, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon, Cabernet Franc",
    description: "Legendärer Bolgheri-Wein"
  },
  {
    id: 14,
    wine: "Amarone della Valpolicella 2015",
    winery: "Giuseppe Quintarelli",
    location: "Valpolicella, Venetien, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Corvina, Rondinella",
    description: "Kraftvoller Wein aus getrockneten Trauben"
  },
  {
    id: 15,
    wine: "Chianti Classico Riserva 2018",
    winery: "Castello di Ama",
    location: "Chianti, Toskana, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Sangiovese",
    description: "Eleganter Chianti mit Struktur"
  },

  // ROTWEINE - Spanien
  {
    id: 20,
    wine: "Vega Sicilia Único 2011",
    winery: "Vega Sicilia",
    location: "Ribera del Duero, Spanien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Tempranillo, Cabernet Sauvignon",
    description: "Spaniens berühmtester Wein"
  },
  {
    id: 21,
    wine: "Pingus 2018",
    winery: "Dominio de Pingus",
    location: "Ribera del Duero, Spanien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Tempranillo",
    description: "Kultiger Garagenwein"
  },
  {
    id: 22,
    wine: "Rioja Gran Reserva 904 2011",
    winery: "La Rioja Alta",
    location: "Rioja, Spanien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Tempranillo, Graciano",
    description: "Klassischer Rioja mit langer Reifung"
  },
  {
    id: 23,
    wine: "Clos Mogador 2017",
    winery: "Clos Mogador",
    location: "Priorat, Spanien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Garnacha, Cariñena",
    description: "Priorat-Pionier"
  },
  {
    id: 24,
    wine: "Marqués de Riscal Reserva 2017",
    winery: "Marqués de Riscal",
    location: "Rioja, Spanien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Tempranillo",
    description: "Traditionsreiches Rioja-Weingut"
  },

  // ROTWEINE - Deutschland & Österreich
  {
    id: 30,
    wine: "Spätburgunder GG 2019",
    winery: "Weingut Friedrich Becker",
    location: "Pfalz, Deutschland",
    type: "reds",
    typeName: "Rotwein",
    grape: "Pinot Noir",
    description: "Weltklasse Spätburgunder aus der Pfalz"
  },
  {
    id: 31,
    wine: "Blaufränkisch Leithaberg DAC 2018",
    winery: "Weingut Prieler",
    location: "Burgenland, Österreich",
    type: "reds",
    typeName: "Rotwein",
    grape: "Blaufränkisch",
    description: "Eleganter österreichischer Rotwein"
  },
  {
    id: 32,
    wine: "Assmannshäuser Höllenberg Spätburgunder 2018",
    winery: "Weingut August Kesseler",
    location: "Rheingau, Deutschland",
    type: "reds",
    typeName: "Rotwein",
    grape: "Pinot Noir",
    description: "Burgunderstil aus dem Rheingau"
  },

  // ROTWEINE - Neue Welt
  {
    id: 40,
    wine: "Opus One 2018",
    winery: "Opus One Winery",
    location: "Napa Valley, Kalifornien, USA",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon, Merlot",
    description: "Legendäres Joint Venture Mondavi-Rothschild"
  },
  {
    id: 41,
    wine: "Screaming Eagle 2017",
    winery: "Screaming Eagle",
    location: "Napa Valley, Kalifornien, USA",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon",
    description: "Einer der teuersten Weine der USA"
  },
  {
    id: 42,
    wine: "Penfolds Grange 2016",
    winery: "Penfolds",
    location: "South Australia, Australien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Shiraz",
    description: "Australiens Ikone"
  },
  {
    id: 43,
    wine: "Catena Zapata Malbec Argentino 2018",
    winery: "Bodega Catena Zapata",
    location: "Mendoza, Argentinien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Malbec",
    description: "Premium Malbec aus Höhenlagen"
  },
  {
    id: 44,
    wine: "Almaviva 2018",
    winery: "Viña Almaviva",
    location: "Maipo Valley, Chile",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon",
    description: "Chiles erster Ikonen-Wein"
  },
  {
    id: 45,
    wine: "Kanonkop Paul Sauer 2017",
    winery: "Kanonkop",
    location: "Stellenbosch, Südafrika",
    type: "reds",
    typeName: "Rotwein",
    grape: "Cabernet Sauvignon, Merlot",
    description: "Südafrikas Top-Bordeaux-Blend"
  },

  // WEISSWEINE - Frankreich
  {
    id: 50,
    wine: "Montrachet Grand Cru 2018",
    winery: "Domaine de la Romanée-Conti",
    location: "Puligny-Montrachet, Burgund, Frankreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Chardonnay",
    description: "Der beste Weißwein der Welt"
  },
  {
    id: 51,
    wine: "Chablis Grand Cru Les Clos 2019",
    winery: "Domaine William Fèvre",
    location: "Chablis, Burgund, Frankreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Chardonnay",
    description: "Mineralischer Chablis aus Top-Lage"
  },
  {
    id: 52,
    wine: "Condrieu La Doriane 2019",
    winery: "E. Guigal",
    location: "Condrieu, Rhône, Frankreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Viognier",
    description: "Aromatischer Viognier mit Aprikosennoten"
  },
  {
    id: 53,
    wine: "Sancerre 2020",
    winery: "Domaine Vacheron",
    location: "Sancerre, Loire, Frankreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Sauvignon Blanc",
    description: "Knackiger Loire Sauvignon Blanc"
  },
  {
    id: 54,
    wine: "Pouilly-Fumé 2020",
    winery: "Didier Dagueneau",
    location: "Pouilly-sur-Loire, Loire, Frankreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Sauvignon Blanc",
    description: "Legendärer Loire-Winzer"
  },

  // WEISSWEINE - Deutschland
  {
    id: 60,
    wine: "Scharzhofberger Riesling Auslese 2019",
    winery: "Egon Müller",
    location: "Saar, Mosel, Deutschland",
    type: "whites",
    typeName: "Weißwein",
    grape: "Riesling",
    description: "Einer der teuersten deutschen Weine"
  },
  {
    id: 61,
    wine: "Erdener Prälat Riesling Spätlese 2019",
    winery: "Weingut Dr. Loosen",
    location: "Mosel, Deutschland",
    type: "whites",
    typeName: "Weißwein",
    grape: "Riesling",
    description: "Eleganter Mosel-Riesling"
  },
  {
    id: 62,
    wine: "Kiedrich Gräfenberg Riesling GG 2019",
    winery: "Weingut Robert Weil",
    location: "Rheingau, Deutschland",
    type: "whites",
    typeName: "Weißwein",
    grape: "Riesling",
    description: "Großes Gewächs aus dem Rheingau"
  },
  {
    id: 63,
    wine: "Forster Ungeheuer Riesling GG 2019",
    winery: "Weingut von Winning",
    location: "Pfalz, Deutschland",
    type: "whites",
    typeName: "Weißwein",
    grape: "Riesling",
    description: "Opulenter Pfälzer Riesling"
  },
  {
    id: 64,
    wine: "Ürziger Würzgarten Riesling 2020",
    winery: "Weingut Markus Molitor",
    location: "Mosel, Deutschland",
    type: "whites",
    typeName: "Weißwein",
    grape: "Riesling",
    description: "Aus der berühmten Würzgarten-Lage"
  },
  {
    id: 65,
    wine: "Grauburgunder GG 2019",
    winery: "Weingut Franz Keller",
    location: "Baden, Deutschland",
    type: "whites",
    typeName: "Weißwein",
    grape: "Pinot Gris",
    description: "Eleganter Grauburgunder aus Baden"
  },

  // WEISSWEINE - Österreich
  {
    id: 70,
    wine: "Grüner Veltliner Smaragd Kellerberg 2019",
    winery: "Weingut F.X. Pichler",
    location: "Wachau, Österreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Grüner Veltliner",
    description: "Österreichs bekannteste Rebsorte in Perfektion"
  },
  {
    id: 71,
    wine: "Riesling Smaragd Achleiten 2019",
    winery: "Weingut Knoll",
    location: "Wachau, Österreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Riesling",
    description: "Kraftvoller Wachauer Riesling"
  },
  {
    id: 72,
    wine: "Grüner Veltliner Lamm 2019",
    winery: "Weingut Bründlmayer",
    location: "Kamptal, Österreich",
    type: "whites",
    typeName: "Weißwein",
    grape: "Grüner Veltliner",
    description: "Aus der Top-Lage Lamm"
  },

  // WEISSWEINE - Italien & andere
  {
    id: 75,
    wine: "Cervaro della Sala 2019",
    winery: "Castello della Sala (Antinori)",
    location: "Umbrien, Italien",
    type: "whites",
    typeName: "Weißwein",
    grape: "Chardonnay, Grechetto",
    description: "Italiens antwort auf weißen Burgunder"
  },
  {
    id: 76,
    wine: "Gavi di Gavi 2020",
    winery: "La Scolca",
    location: "Piemont, Italien",
    type: "whites",
    typeName: "Weißwein",
    grape: "Cortese",
    description: "Frischer italienischer Weißwein"
  },
  {
    id: 77,
    wine: "Cloudy Bay Sauvignon Blanc 2021",
    winery: "Cloudy Bay",
    location: "Marlborough, Neuseeland",
    type: "whites",
    typeName: "Weißwein",
    grape: "Sauvignon Blanc",
    description: "Der Klassiker aus Neuseeland"
  },

  // SCHAUMWEINE
  {
    id: 80,
    wine: "Dom Pérignon 2012",
    winery: "Moët & Chandon",
    location: "Champagne, Frankreich",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Chardonnay, Pinot Noir",
    description: "Ikone der Champagne"
  },
  {
    id: 81,
    wine: "Krug Grande Cuvée",
    winery: "Krug",
    location: "Champagne, Frankreich",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Chardonnay, Pinot Noir, Pinot Meunier",
    description: "Luxus-Champagner par excellence"
  },
  {
    id: 82,
    wine: "Cristal 2014",
    winery: "Louis Roederer",
    location: "Champagne, Frankreich",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Chardonnay, Pinot Noir",
    description: "Legendärer Prestige-Champagner"
  },
  {
    id: 83,
    wine: "Bollinger La Grande Année 2012",
    winery: "Bollinger",
    location: "Champagne, Frankreich",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Pinot Noir, Chardonnay",
    description: "James Bonds Lieblings-Champagner"
  },
  {
    id: 84,
    wine: "Veuve Clicquot Yellow Label Brut",
    winery: "Veuve Clicquot",
    location: "Champagne, Frankreich",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Pinot Noir, Chardonnay, Pinot Meunier",
    description: "Der weltberühmte gelbe Champagner"
  },
  {
    id: 85,
    wine: "Ruinart Blanc de Blancs",
    winery: "Ruinart",
    location: "Champagne, Frankreich",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Chardonnay",
    description: "Ältestes Champagnerhaus"
  },
  {
    id: 86,
    wine: "Franciacorta Satèn",
    winery: "Ca' del Bosco",
    location: "Lombardei, Italien",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Chardonnay",
    description: "Italiens Antwort auf Champagner"
  },
  {
    id: 87,
    wine: "Cava Gran Reserva",
    winery: "Gramona",
    location: "Penedès, Spanien",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Xarel·lo, Macabeo",
    description: "Premium spanischer Schaumwein"
  },
  {
    id: 88,
    wine: "Sekt Brut Reserve",
    winery: "Weingut Raumland",
    location: "Rheinhessen, Deutschland",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Pinot Noir, Chardonnay",
    description: "Deutscher Premium-Sekt"
  },

  // ROSÉ
  {
    id: 90,
    wine: "Whispering Angel Rosé 2021",
    winery: "Château d'Esclans",
    location: "Provence, Frankreich",
    type: "rose",
    typeName: "Rosé",
    grape: "Grenache, Rolle",
    description: "Der berühmteste Provence Rosé"
  },
  {
    id: 91,
    wine: "Garrus Rosé 2020",
    winery: "Château d'Esclans",
    location: "Provence, Frankreich",
    type: "rose",
    typeName: "Rosé",
    grape: "Grenache, Rolle",
    description: "Premium Provence Rosé"
  },
  {
    id: 92,
    wine: "Miraval Rosé 2021",
    winery: "Château Miraval",
    location: "Provence, Frankreich",
    type: "rose",
    typeName: "Rosé",
    grape: "Cinsault, Grenache",
    description: "Brad Pitts Weingut"
  },
  {
    id: 93,
    wine: "Bandol Rosé 2021",
    winery: "Domaine Tempier",
    location: "Bandol, Provence, Frankreich",
    type: "rose",
    typeName: "Rosé",
    grape: "Mourvèdre, Grenache",
    description: "Gastronomischer Rosé mit Tiefe"
  },
  {
    id: 94,
    wine: "Tavel Rosé 2021",
    winery: "Château d'Aquéria",
    location: "Tavel, Rhône, Frankreich",
    type: "rose",
    typeName: "Rosé",
    grape: "Grenache, Cinsault",
    description: "Der König der Rosés"
  },

  // DESSERTWEINE
  {
    id: 100,
    wine: "Château d'Yquem 2015",
    winery: "Château d'Yquem",
    location: "Sauternes, Bordeaux, Frankreich",
    type: "dessert",
    typeName: "Dessertwein",
    grape: "Sémillon, Sauvignon Blanc",
    description: "Der beste Süßwein der Welt"
  },
  {
    id: 101,
    wine: "Tokaji Aszú 6 Puttonyos 2013",
    winery: "Royal Tokaji",
    location: "Tokaj, Ungarn",
    type: "dessert",
    typeName: "Dessertwein",
    grape: "Furmint, Hárslevelű",
    description: "Legendärer ungarischer Süßwein"
  },
  {
    id: 102,
    wine: "Trockenbeerenauslese 2018",
    winery: "Weingut Kracher",
    location: "Neusiedlersee, Österreich",
    type: "dessert",
    typeName: "Dessertwein",
    grape: "Welschriesling, Chardonnay",
    description: "Österreichische Süßwein-Legende"
  },
  {
    id: 103,
    wine: "Eiswein 2019",
    winery: "Weingut Dr. Loosen",
    location: "Mosel, Deutschland",
    type: "dessert",
    typeName: "Dessertwein",
    grape: "Riesling",
    description: "Deutscher Eiswein aus der Mosel"
  },
  {
    id: 104,
    wine: "Vin Santo del Chianti Classico 2012",
    winery: "Isole e Olena",
    location: "Toskana, Italien",
    type: "dessert",
    typeName: "Dessertwein",
    grape: "Malvasia, Trebbiano",
    description: "Toskanischer Meditationswein"
  },

  // PORTWEIN
  {
    id: 110,
    wine: "Vintage Port 2017",
    winery: "Taylor's",
    location: "Douro, Portugal",
    type: "port",
    typeName: "Portwein",
    grape: "Touriga Nacional, Touriga Franca",
    description: "Klassischer Vintage Port"
  },
  {
    id: 111,
    wine: "Vintage Port 2016",
    winery: "Graham's",
    location: "Douro, Portugal",
    type: "port",
    typeName: "Portwein",
    grape: "Touriga Nacional",
    description: "Eleganter Vintage Port"
  },
  {
    id: 112,
    wine: "20 Year Old Tawny",
    winery: "Niepoort",
    location: "Douro, Portugal",
    type: "port",
    typeName: "Portwein",
    grape: "Diverse",
    description: "Komplexer gereifter Tawny"
  },
  {
    id: 113,
    wine: "Late Bottled Vintage 2016",
    winery: "Fonseca",
    location: "Douro, Portugal",
    type: "port",
    typeName: "Portwein",
    grape: "Touriga Nacional, Touriga Franca",
    description: "Zugänglicher LBV Port"
  },
  {
    id: 114,
    wine: "White Port Reserve",
    winery: "Kopke",
    location: "Douro, Portugal",
    type: "port",
    typeName: "Portwein",
    grape: "Malvasia, Rabigato",
    description: "Erfrischender weißer Port"
  },

  // Weitere beliebte Weine für die Suche
  {
    id: 120,
    wine: "Primitivo di Manduria 2019",
    winery: "Gianfranco Fino",
    location: "Apulien, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Primitivo",
    description: "Kräftiger süditalienischer Rotwein"
  },
  {
    id: 121,
    wine: "Nero d'Avola 2020",
    winery: "Planeta",
    location: "Sizilien, Italien",
    type: "reds",
    typeName: "Rotwein",
    grape: "Nero d'Avola",
    description: "Siziliens Star-Rebsorte"
  },
  {
    id: 122,
    wine: "Prosecco Superiore DOCG",
    winery: "Bisol",
    location: "Valdobbiadene, Venetien, Italien",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Glera",
    description: "Premium Prosecco"
  },
  {
    id: 123,
    wine: "Moscato d'Asti 2021",
    winery: "Paolo Saracco",
    location: "Piemont, Italien",
    type: "sparkling",
    typeName: "Schaumwein",
    grape: "Moscato",
    description: "Leicht süßer Perlwein"
  },
  {
    id: 124,
    wine: "Gewürztraminer 2020",
    winery: "Kellerei Tramin",
    location: "Südtirol, Italien",
    type: "whites",
    typeName: "Weißwein",
    grape: "Gewürztraminer",
    description: "Aromatischer Südtiroler"
  },
  {
    id: 125,
    wine: "Pinot Grigio 2021",
    winery: "Alois Lageder",
    location: "Südtirol, Italien",
    type: "whites",
    typeName: "Weißwein",
    grape: "Pinot Grigio",
    description: "Eleganter Alto Adige Weißwein"
  }
]

// Funktion zum Suchen in der Datenbank
export function searchLocalWines(query) {
  if (!query || !query.trim()) return wineDatabase
  
  const lowerQuery = query.toLowerCase().trim()
  
  return wineDatabase.filter(wine => 
    wine.wine?.toLowerCase().includes(lowerQuery) ||
    wine.winery?.toLowerCase().includes(lowerQuery) ||
    wine.location?.toLowerCase().includes(lowerQuery) ||
    wine.grape?.toLowerCase().includes(lowerQuery) ||
    wine.typeName?.toLowerCase().includes(lowerQuery) ||
    wine.description?.toLowerCase().includes(lowerQuery)
  )
}

// Funktion zum Filtern nach Typ
export function filterByType(wines, type) {
  if (!type || type === 'all') return wines
  return wines.filter(wine => wine.type === type)
}

