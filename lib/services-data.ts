export interface ServiceData {
  slug: string
  title: string
  subtitle: string
  description: string
  fullDescription: string[]
  benefits: string[]
  indications: string[]
  contraindications?: string[]
  duration: string
  icon: string
}

export const servicesData: ServiceData[] = [
  {
    slug: "diagnostyka",
    title: "Diagnostyka",
    subtitle: "Podstawa skutecznej terapii",
    description: "Kompleksowa ocena stanu zdrowia, analiza postawy i funkcji ruchu.",
    fullDescription: [
      "Diagnostyka to fundament kazdej skutecznej terapii. Przed rozpoczeciem leczenia przeprowadzam dokladny wywiad medyczny oraz szczegolowe badanie funkcjonalne, ktore pozwala zidentyfikowac zrodlo problemu.",
      "Wykorzystuje zarowno tradycyjne metody badania jak i nowoczesne techniki diagnostyczne. Oceniam postawe ciala, zakres ruchomosci stawow, sile miesniowa oraz wzorce ruchowe.",
      "Na podstawie zebranych informacji tworze indywidualny plan terapii, ktory jest dostosowany do Twoich potrzeb i mozliwosci. Regularnie monitoruje postepy, aby w razie potrzeby modyfikowac podejscie terapeutyczne.",
    ],
    benefits: [
      "Dokladne okreslenie przyczyny dolegliwosci",
      "Indywidualny plan terapii",
      "Monitorowanie postepow leczenia",
      "Zapobieganie nawrotom problemu",
      "Kompleksowe podejscie do zdrowia",
    ],
    indications: [
      "Bol kregoslupa i stawow",
      "Ograniczenia ruchomosci",
      "Problemy z postawa ciala",
      "Chroniczne dolegliwosci bolowe",
      "Urazy i przeciazenia",
      "Profilaktyka zdrowotna",
    ],
    duration: "45-60 minut",
    icon: "clipboard",
  },
  {
    slug: "terapia-manualna",
    title: "Terapia Manualna",
    subtitle: "Specjalistyczne techniki reczne",
    description: "Przywracanie prawidlowej funkcji stawow, miesni i wiazadel.",
    fullDescription: [
      "Terapia manualna to zaawansowana forma fizjoterapii, ktora wykorzystuje precyzyjne techniki reczne do leczenia dysfunkcji ukladu ruchu. Jest to jedna z najskuteczniejszych metod w walce z bolem i ograniczeniami ruchomosci.",
      "Podczas sesji stosuje roznorodne techniki: mobilizacje stawowe, manipulacje, techniki tkanek miekkich oraz stretching. Kazda technika jest dobierana indywidualnie, w zaleznosci od problemu i reakcji organizmu.",
      "Terapia manualna nie tylko lagodzi bol, ale przede wszystkim przywraca prawidlowa funkcje. Dzieki temu efekty sa dlugotrwale, a organizm odzyskuje naturalna zdolnosc do samoregulacji.",
    ],
    benefits: [
      "Szybkie zmniejszenie bolu",
      "Przywrocenie pelnego zakresu ruchu",
      "Poprawa funkcji stawow",
      "Rozluznienie napietych miesni",
      "Dlugotrwale efekty terapii",
    ],
    indications: [
      "Bole kregoslupa (szyjny, piersiowy, ledzwiowy)",
      "Bole glowy i migreny",
      "Rwa kulszowa i ramieniona",
      "Ograniczenia ruchomosci stawow",
      "Zespoly bolowe barku, lokcia, nadgarstka",
      "Dysfunkcje stawow biodrowych i kolanowych",
    ],
    contraindications: [
      "Ostre stany zapalne",
      "Swiezo zrośnięte zlamania",
      "Nowotwory w obszarze terapii",
      "Ciezka osteoporoza",
      "Niewydolnosc krazenia",
    ],
    duration: "45-60 minut",
    icon: "hand",
  },
  {
    slug: "terapia-czaszkowo-krzyzowa",
    title: "Terapia Czaszkowo-Krzyzowa",
    subtitle: "Harmonia ciala i umyslu",
    description: "Delikatna metoda przywracajaca rownowage ukladu nerwowego.",
    fullDescription: [
      "Terapia czaszkowo-krzyzowa (craniosacral therapy) to niezwykle delikatna, ale zarazem glebooko dzialajaca metoda terapeutyczna. Pracuje z naturalnym rytmem plynow miedzy czaszka a kregoslupem krzyzowym.",
      "Podczas sesji uzywa sie bardzo lagodnego dotyku - naciski nie przekraczaja 5 gramow. Pomimo delikatnosci, terapia ta ma gleboki wplyw na uklad nerwowy, pomagajac w redukcji stresu i napiec.",
      "Ta metoda jest szczegolnie skuteczna w przypadku dolegliwosci zwiazanych z napiecie, stresem i dysregulacja ukladu nerwowego. Pacjenci czesto doswiadczaja glebokiego relaksu i poprawy jakosci snu.",
    ],
    benefits: [
      "Gleboki relaks i odprężenie",
      "Redukcja stresu i napiec",
      "Poprawa jakosci snu",
      "Lagodzenie bolow glowy i migren",
      "Harmonizacja ukladu nerwowego",
    ],
    indications: [
      "Chroniczne bole glowy i migreny",
      "Zaburzenia snu",
      "Stres i napiecie emocjonalne",
      "Problemy z koncentracja",
      "Dysfunkcje stawu skroniowo-zuchwowego",
      "Stany pourazowe",
    ],
    duration: "50-70 minut",
    icon: "brain",
  },
  {
    slug: "masaz-breussa",
    title: "Masaz Kregoslupa Metoda Breussa",
    subtitle: "Regeneracja krazkow miedzykregowych",
    description: "Lagodny masaz z uzyciem naturalnego oleju swietojanowego.",
    fullDescription: [
      "Masaz Breussa to wyjatkowo delikatna technika masazu kregoslupa, opracowana przez austriackiego uzdrowiciela Rudolfa Breussa. Charakteryzuje sie uzyciem oleju z dziurawca (oleju swietojanskiego) oraz bardzo lagodnymi, powolnymi ruchami.",
      "Glownym celem tej metody jest regeneracja krazkow miedzykregowych. Teoria zaklada, ze krazki, podobnie jak gabka, moga odzyskac elastycznosc i objetosc dzieki odpowiedniemu odciazeniu i nawilzeniu.",
      "Sesja masazu Breussa trwa okolo godziny i jest niezwykle relaksujaca. Pacjenci czesto zasypiaja podczas zabiegu, a po jego zakonczeniu odczuwaja znaczna ulge w kregoslupie i gleboki relaks.",
    ],
    benefits: [
      "Regeneracja krazkow miedzykregowych",
      "Zmniejszenie napiec w kregoslupie",
      "Gleboki relaks calego ciala",
      "Poprawa elastycznosci kregoslupa",
      "Korzystny wplyw na uklad nerwowy",
    ],
    indications: [
      "Przewlekle bole kregoslupa",
      "Zwyrodnienia kregoslupa",
      "Dyskopatia",
      "Napieciowe bole plecow",
      "Stres i zmeczenie",
      "Profilaktyka schorzen kregoslupa",
    ],
    duration: "60 minut",
    icon: "spine",
  },
  {
    slug: "funkcjonalna-terapia-trzewi",
    title: "Funkcjonalna Terapia Trzewi",
    subtitle: "Zdrowie zaczyna sie od wnetrza",
    description: "Praca z narzadami wewnetrznymi wspomagajaca funkcjonowanie organizmu.",
    fullDescription: [
      "Funkcjonalna Terapia Trzewi to specjalistyczna metoda pracy z narzadami wewnetrznymi. Opiera sie na zalozeniu, ze narzady musza miec swobode ruchu, aby prawidlowo funkcjonowac. Ograniczenia tej ruchomosci moga prowadzic do roznych dolegliwosci.",
      "Podczas sesji pracuje z brzuchem i klatka piersiowa, stosujac delikatne techniki, ktore przywracaja prawidlowa ruchomosc narzadom. Moze to wplywac nie tylko na trawienie, ale rowniez na postawe ciala i samopoczucie.",
      "Ta terapia jest szczegolnie pomocna przy problemach trawiennych, ale rowniez przy przewleklych bolach kregoslupa, gdzie przyczyna moze lezec w napienciach trzewnych. Lacze ja czesto z innymi metodami dla lepszych efektow.",
    ],
    benefits: [
      "Poprawa funkcji trawiennych",
      "Redukcja wzdec i zaparc",
      "Zmniejszenie napiec brzusznych",
      "Poprawa postawy ciala",
      "Wsparcie detoksykacji organizmu",
    ],
    indications: [
      "Problemy trawienne",
      "Zespol jelita drazliwego",
      "Chroniczne bole brzucha",
      "Refluks zoladkowo-przelykowy",
      "Przewlekle bole kregoslupa",
      "Stany po operacjach brzusznych",
    ],
    contraindications: [
      "Ostre stany zapalne w jamie brzusznej",
      "Ciaza",
      "Nowotwory w obszarze terapii",
      "Tetniak aorty brzusznej",
    ],
    duration: "45-60 minut",
    icon: "heart",
  },
  {
    slug: "hirudoterapia",
    title: "Hirudoterapia Medyczna",
    subtitle: "Naturalna moc pijawek lekarskich",
    description: "Metoda wykorzystujaca pijawki do oczyszczenia i regeneracji organizmu.",
    fullDescription: [
      "Hirudoterapia to jedna z najstarszych metod leczniczych, ktora przezyla renesans wspolczesnej medycyny. Wykorzystuje pijawki lekarskie (Hirudo medicinalis), ktore podczas ssania krwi wprowadzaja do organizmu ponad 100 substancji biologicznie czynnych.",
      "Najwazniejsza z tych substancji jest hirudyna - naturalny antykoagulant, ktory rozrzedza krew i poprawia mikrokrazenie. Inne skladniki dzialaja przeciwzapalnie, przeciwbolowo i przyspieszaja gojenie.",
      "Stosuje wylacznie pijawki z certyfikowanych hodowli, ktore sa uzywane jednokrotnie. Zabieg jest bezpieczny i praktycznie bezbolesny. Miejsca po ugryzienciu goja sie w ciagu 2-3 tygodni.",
    ],
    benefits: [
      "Poprawa krazenia krwi",
      "Redukcja stanow zapalnych",
      "Dzialanie przeciwbolowe",
      "Przyspieszenie gojenia ran",
      "Detoksykacja organizmu",
    ],
    indications: [
      "Zylaki i niewydolnosc zylna",
      "Zatorowosc i zakrzepica",
      "Choroby stawow (artrozy, artretyzm)",
      "Nadcisnienie tetnicze",
      "Migreny i bole glowy",
      "Problemy skorne (tradzik, liszaje)",
    ],
    contraindications: [
      "Hemofilia i zaburzenia krzepniecia",
      "Cieza niedokrwistosc",
      "Stosowanie lekow przeciwzakrzepowych",
      "Alergia na slinie pijawek",
      "Ciaza",
    ],
    duration: "60-90 minut",
    icon: "droplet",
  },
  {
    slug: "banki",
    title: "Banki w Fizjoterapii",
    subtitle: "Starozytna metoda, nowoczesne zastosowanie",
    description: "Terapia bankowa poprawiajaca krazenie i zmniejszajaca napieciemiesniowe.",
    fullDescription: [
      "Terapia bankowa (cupping therapy) to metoda znana od tysiecleci, wykorzystywana zarowno w medycynie chinskiej, jak i europejskiej. Polega na stosowaniu specjalnych naczyń (baniek), ktore poprzez podcisniene przyciagaja skore i tkanki glebsze.",
      "Stosuje zarowno banki suche (tworzace tylko podcisnenie), jak i mokre (z dodatkowym nacinaneniemskory). Wybor metody zalezy od problemu i indywidualnych potrzeb pacjenta.",
      "Terapia bankowa doskonale sprawdza sie w leczeniu napiec miesniowych, bolow kregoslupa oraz jako metoda wspierajaca detoksykacje. Jest czesto stosowana u sportowcow do przyspieszenia regeneracji.",
    ],
    benefits: [
      "Zmniejszenie napiec miesniowych",
      "Poprawa krazenia krwi i limfy",
      "Redukcja bolu",
      "Przyspieszenie regeneracji",
      "Rozluznienie powiezii",
    ],
    indications: [
      "Napiecia miesniowe i kontraktury",
      "Bole kregoslupa",
      "Cellulit i zastoje limfatyczne",
      "Przeziebienia i kaszel",
      "Migreny",
      "Regeneracja sportowa",
    ],
    contraindications: [
      "Choroby skory w obszarze terapii",
      "Zylaki w obszarze terapii",
      "Zaburzenia krzepniecia",
      "Ciaza (brzuch i dolna czesc plecow)",
      "Goraczka",
    ],
    duration: "30-45 minut",
    icon: "circle",
  },
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find((service) => service.slug === slug)
}

export function getAllServiceSlugs(): string[] {
  return servicesData.map((service) => service.slug)
}
