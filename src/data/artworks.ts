export type Language = 'en' | 'sk' | 'ru'

export type CollectionId =
  | 'people'
  | 'nature'
  | 'still-life'
  | 'places'
  | 'winter'

export type LocalizedText = Record<Language, string>

export interface Artwork {
  id: string
  title: LocalizedText
  image: string
  largeImage: string
  width: number
  height: number
  collection: CollectionId
  listingId: string
  dimensions?: string
  surface?: LocalizedText
}

// Public RinaArtSK shop statistics, checked on 14 December 2026.
export const etsyStats = {
  listings: 259,
  sales: 130,
  rating: 5,
  reviews: 53,
}

export const collectionOrder: CollectionId[] = [
  'people',
  'nature',
  'still-life',
  'places',
  'winter',
]

export const collectionNames: Record<CollectionId, LocalizedText> = {
  people: {
    en: 'People & Stories',
    sk: 'Ľudia a príbehy',
    ru: 'Люди и истории',
  },
  nature: {
    en: 'Nature & Animals',
    sk: 'Príroda a zvieratá',
    ru: 'Природа и животные',
  },
  'still-life': {
    en: 'Still Life & Food',
    sk: 'Zátišie a jedlo',
    ru: 'Натюрморт и еда',
  },
  places: {
    en: 'Places & Architecture',
    sk: 'Miesta a architektúra',
    ru: 'Места и архитектура',
  },
  winter: {
    en: 'Winter & Seasonal',
    sk: 'Zima a ročné obdobia',
    ru: 'Зима и сезонные сюжеты',
  },
}

export const artworks: Artwork[] = [
  {
    "id": "work-4462265713",
    "title": {
      "en": "Afro-Cuban Woman Smoking a Cigar",
      "sk": "Afro-kubánska žena fajčiaca cigaru",
      "ru": "Афрокубинка, курящая сигару"
    },
    "image": "./artworks/catalog/4462265713.webp",
    "largeImage": "./artworks/large/4462265713.webp",
    "width": 975,
    "height": 1000,
    "collection": "people",
    "listingId": "4462265713"
  },
  {
    "id": "work-4298385367",
    "title": {
      "en": "Woman in Blue and Yellow",
      "sk": "Žena v modrom a žltom",
      "ru": "Женщина в синем и желтом"
    },
    "image": "./artworks/catalog/4298385367.webp",
    "largeImage": "./artworks/large/4298385367.webp",
    "width": 565,
    "height": 1100,
    "collection": "people",
    "listingId": "4298385367"
  },
  {
    "id": "work-4497909907",
    "title": {
      "en": "African Woman with Red Gerberas",
      "sk": "Africká žena s červenými gerberami",
      "ru": "Африканская женщина с красными герберами"
    },
    "image": "./artworks/catalog/4497909907.webp",
    "largeImage": "./artworks/large/4497909907.webp",
    "width": 884,
    "height": 1100,
    "collection": "people",
    "listingId": "4497909907"
  },
  {
    "id": "work-1850731686",
    "title": {
      "en": "Sheep on Green Hills",
      "sk": "Ovce na Zelených vrchoch",
      "ru": "Овцы на зеленых холмах"
    },
    "image": "./artworks/catalog/1850731686.webp",
    "largeImage": "./artworks/large/1850731686.webp",
    "width": 1100,
    "height": 806,
    "collection": "nature",
    "listingId": "1850731686"
  },
  {
    "id": "work-1906291385",
    "title": {
      "en": "Red-Crowned Cranes",
      "sk": "Žeriavy červenokorunové",
      "ru": "Японские журавли"
    },
    "image": "./artworks/catalog/1906291385.webp",
    "largeImage": "./artworks/large/1906291385.webp",
    "width": 895,
    "height": 1100,
    "collection": "nature",
    "listingId": "1906291385"
  },
  {
    "id": "work-4485036597",
    "title": {
      "en": "Ginger Cat with Green Eyes",
      "sk": "Ryšavá mačka so zelenými očami",
      "ru": "Рыжий кот с зелеными глазами"
    },
    "image": "./artworks/catalog/4485036597.webp",
    "largeImage": "./artworks/large/4485036597.webp",
    "width": 898,
    "height": 1100,
    "collection": "nature",
    "listingId": "4485036597"
  },
  {
    "id": "work-4364751172",
    "title": {
      "en": "Pink Peonies in a Jar",
      "sk": "Ružové pivonky v sklenenej nádobe",
      "ru": "Розовые пионы в вазе"
    },
    "image": "./artworks/catalog/4364751172.webp",
    "largeImage": "./artworks/large/4364751172.webp",
    "width": 1092,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4364751172"
  },
  {
    "id": "work-4448231867",
    "title": {
      "en": "Berry Chocolate Cake Slice",
      "sk": "Plátok bobuľového čokoládového koláča",
      "ru": "Кусочек шоколадного торта с ягодами"
    },
    "image": "./artworks/catalog/4448231867.webp",
    "largeImage": "./artworks/large/4448231867.webp",
    "width": 1100,
    "height": 1065,
    "collection": "still-life",
    "listingId": "4448231867"
  },
  {
    "id": "work-4462028966",
    "title": {
      "en": "Bougainvillea Street",
      "sk": "Ulica s bugenvíleou",
      "ru": "Улица бугенвиллий"
    },
    "image": "./artworks/catalog/4462028966.webp",
    "largeImage": "./artworks/large/4462028966.webp",
    "width": 753,
    "height": 1100,
    "collection": "places",
    "listingId": "4462028966"
  },
  {
    "id": "work-4464820413",
    "title": {
      "en": "Dutch Windmill",
      "sk": "Holandský veterný mlyn",
      "ru": "Голландская ветряная мельница"
    },
    "image": "./artworks/catalog/4464820413.webp",
    "largeImage": "./artworks/large/4464820413.webp",
    "width": 779,
    "height": 1100,
    "collection": "places",
    "listingId": "4464820413"
  },
  {
    "id": "work-1806923726",
    "title": {
      "en": "Orange Cat in the Snow",
      "sk": "Oranžová mačka na snehu",
      "ru": "Рыжий кот на снегу"
    },
    "image": "./artworks/catalog/1806923726.webp",
    "largeImage": "./artworks/large/1806923726.webp",
    "width": 1093,
    "height": 1100,
    "collection": "winter",
    "listingId": "1806923726"
  },
  {
    "id": "work-4393252561",
    "title": {
      "en": "Little Girl with a Violin in a Winter Forest",
      "sk": "Dievčatko s husľami v zimnom lese",
      "ru": "Девочка со скрипкой в зимнем лесу"
    },
    "image": "./artworks/catalog/4393252561.webp",
    "largeImage": "./artworks/large/4393252561.webp",
    "width": 816,
    "height": 1100,
    "collection": "winter",
    "listingId": "4393252561"
  },
  {
    "id": "work-4334335308",
    "title": {
      "en": "Cherries in a Bowl",
      "sk": "Čerešne v miske",
      "ru": "Вишня в миске"
    },
    "image": "./artworks/catalog/4334335308.webp",
    "largeImage": "./artworks/large/4334335308.webp",
    "width": 540,
    "height": 720,
    "collection": "still-life",
    "listingId": "4334335308",
    "dimensions": "20 × 25 cm"
  },
  {
    "id": "work-4335370548",
    "title": {
      "en": "Pink Pig Portrait",
      "sk": "Portrét ružového prasaťa",
      "ru": "Портрет розовой свиньи"
    },
    "image": "./artworks/catalog/4335370548.webp",
    "largeImage": "./artworks/large/4335370548.webp",
    "width": 540,
    "height": 720,
    "collection": "nature",
    "listingId": "4335370548"
  },
  {
    "id": "work-4337707382",
    "title": {
      "en": "Muscari Hyacinths in a Vintage Jug",
      "sk": "Muscari hyacinty vo vintage džbáne",
      "ru": "Мускари в винтажном кувшине"
    },
    "image": "./artworks/catalog/4337707382.webp",
    "largeImage": "./artworks/large/4337707382.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4337707382"
  },
  {
    "id": "work-4341826793",
    "title": {
      "en": "Double Bass on the Seashore",
      "sk": "Kontrabas na pobreží",
      "ru": "Контрабас на берегу моря"
    },
    "image": "./artworks/catalog/4341826793.webp",
    "largeImage": "./artworks/large/4341826793.webp",
    "width": 600,
    "height": 600,
    "collection": "people",
    "listingId": "4341826793"
  },
  {
    "id": "work-4348154349",
    "title": {
      "en": "Girl with Peaches in Red Curls",
      "sk": "Dievča s broskyňami v červených kučerách",
      "ru": "Девушка с персиками в рыжих кудрях"
    },
    "image": "./artworks/catalog/4348154349.webp",
    "largeImage": "./artworks/large/4348154349.webp",
    "width": 600,
    "height": 600,
    "collection": "people",
    "listingId": "4348154349"
  },
  {
    "id": "work-4349191780",
    "title": {
      "en": "Butterfly Mask",
      "sk": "Maska motýľa",
      "ru": "Маска бабочки"
    },
    "image": "./artworks/catalog/4349191780.webp",
    "largeImage": "./artworks/large/4349191780.webp",
    "width": 640,
    "height": 800,
    "collection": "people",
    "listingId": "4349191780",
    "dimensions": "40 × 50 cm",
    "surface": {
      "en": "Acrylic on stretched canvas",
      "sk": "Akril na plátne napnutom na ráme",
      "ru": "Акрил на холсте на подрамнике"
    }
  },
  {
    "id": "work-4415700060",
    "title": {
      "en": "Cherry Cake",
      "sk": "Višňový koláč",
      "ru": "Вишневый торт"
    },
    "image": "./artworks/catalog/4415700060.webp",
    "largeImage": "./artworks/large/4415700060.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4415700060"
  },
  {
    "id": "work-4417143474",
    "title": {
      "en": "Cinnamon Rolls with Berries",
      "sk": "Škoricové rolky s bobuľami",
      "ru": "Булочки с корицей и ягодами"
    },
    "image": "./artworks/catalog/4417143474.webp",
    "largeImage": "./artworks/large/4417143474.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4417143474"
  },
  {
    "id": "work-4418605888",
    "title": {
      "en": "Cheese And Grapes",
      "sk": "Syr A Hrozno",
      "ru": "Сыр и виноград"
    },
    "image": "./artworks/catalog/4418605888.webp",
    "largeImage": "./artworks/large/4418605888.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4418605888"
  },
  {
    "id": "work-4419769124",
    "title": {
      "en": "Blueberry Chocolate Cake",
      "sk": "Čučoriedkový čokoládový koláč",
      "ru": "Чернично-шоколадный торт"
    },
    "image": "./artworks/catalog/4419769124.webp",
    "largeImage": "./artworks/large/4419769124.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4419769124"
  },
  {
    "id": "work-4458639901",
    "title": {
      "en": "Maine Coon Cat",
      "sk": "Mainská mývalia mačka",
      "ru": "Кот породы мейн-кун"
    },
    "image": "./artworks/catalog/4458639901.webp",
    "largeImage": "./artworks/large/4458639901.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4458639901"
  },
  {
    "id": "work-4462290124",
    "title": {
      "en": "Vietnamese Boy Riding a Buffalo",
      "sk": "Vietnamský chlapec jazdiaci na byvolovi",
      "ru": "Вьетнамский мальчик, сидящий на буйволе"
    },
    "image": "./artworks/catalog/4462290124.webp",
    "largeImage": "./artworks/large/4462290124.webp",
    "width": 600,
    "height": 600,
    "collection": "people",
    "listingId": "4462290124"
  },
  {
    "id": "work-4470846296",
    "title": {
      "en": "Blueberry Cheesecake",
      "sk": "Čučoriedkový tvarohový koláč",
      "ru": "Чизкейк с черникой"
    },
    "image": "./artworks/catalog/4470846296.webp",
    "largeImage": "./artworks/large/4470846296.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4470846296"
  },
  {
    "id": "work-4475846342",
    "title": {
      "en": "White Mane Horse Portrait",
      "sk": "Portrét koňa s bielou hrivou",
      "ru": "Портрет лошади с белой гривой"
    },
    "image": "./artworks/catalog/4475846342.webp",
    "largeImage": "./artworks/large/4475846342.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4475846342"
  },
  {
    "id": "work-4476268276",
    "title": {
      "en": "White Daisies in a Blue Pitcher",
      "sk": "Biele sedmokrásky v modrom džbáne",
      "ru": "Белые ромашки в синем кувшине"
    },
    "image": "./artworks/catalog/4476268276.webp",
    "largeImage": "./artworks/large/4476268276.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4476268276"
  },
  {
    "id": "work-4476634704",
    "title": {
      "en": "Lilacs in a Glass Jar",
      "sk": "Orgován v sklenenej nádobe",
      "ru": "Сирень в стеклянной банке"
    },
    "image": "./artworks/catalog/4476634704.webp",
    "largeImage": "./artworks/large/4476634704.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4476634704"
  },
  {
    "id": "work-4478188966",
    "title": {
      "en": "Girl with a Chicken in a Field",
      "sk": "Dievča s kuracím v poli",
      "ru": "Девочка с курицей в поле"
    },
    "image": "./artworks/catalog/4478188966.webp",
    "largeImage": "./artworks/large/4478188966.webp",
    "width": 600,
    "height": 600,
    "collection": "people",
    "listingId": "4478188966"
  },
  {
    "id": "work-4539550791",
    "title": {
      "en": "White Geese among Yellow Daffodils",
      "sk": "Biele husi medzi žltými narcismi",
      "ru": "Белые гуси среди желтых нарциссов"
    },
    "image": "./artworks/catalog/4539550791.webp",
    "largeImage": "./artworks/large/4539550791.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4539550791"
  },
  {
    "id": "work-4541705335",
    "title": {
      "en": "Three White Geese by the Pond",
      "sk": "Tri biele husi pri rybníku",
      "ru": "Три белых гуся у пруда"
    },
    "image": "./artworks/catalog/4541705335.webp",
    "largeImage": "./artworks/large/4541705335.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4541705335"
  },
  {
    "id": "work-4575286701",
    "title": {
      "en": "Monument Valley",
      "sk": "Monument Valley",
      "ru": "Долина Монументов"
    },
    "image": "./artworks/catalog/4575286701.webp",
    "largeImage": "./artworks/large/4575286701.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4575286701"
  },
  {
    "id": "work-4587659875",
    "title": {
      "en": "Winter Mother and Child",
      "sk": "Zimná matka a dieťa",
      "ru": "Зимняя мать и дитя"
    },
    "image": "./artworks/catalog/4587659875.webp",
    "largeImage": "./artworks/large/4587659875.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4587659875"
  },
  {
    "id": "work-4592780492",
    "title": {
      "en": "Blue Tit with Red Berries",
      "sk": "Modrina s červenými bobuľami",
      "ru": "Синичка с красными ягодами"
    },
    "image": "./artworks/catalog/4592780492.webp",
    "largeImage": "./artworks/large/4592780492.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592780492"
  },
  {
    "id": "work-4597837955",
    "title": {
      "en": "Alpine Meadow Mountain Wildflower",
      "sk": "Alpská lúčna hora Wildflower",
      "ru": "Горный луг, горный полевой цветок"
    },
    "image": "./artworks/catalog/4597837955.webp",
    "largeImage": "./artworks/large/4597837955.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4597837955"
  },
  {
    "id": "work-4623234221",
    "title": {
      "en": "Red Squirrel Woodland Animal",
      "sk": "Lesné zviera veverička",
      "ru": "Белка-краснушка, лесной зверь"
    },
    "image": "./artworks/catalog/4623234221.webp",
    "largeImage": "./artworks/large/4623234221.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4623234221"
  },
  {
    "id": "work-4623278850",
    "title": {
      "en": "Winter Deer and Red Berries",
      "sk": "Zimný jeleň a červené bobule",
      "ru": "Зимний олень и красные ягоды"
    },
    "image": "./artworks/catalog/4623278850.webp",
    "largeImage": "./artworks/large/4623278850.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4623278850"
  },
  {
    "id": "work-4623289620",
    "title": {
      "en": "Dark Pink Carnations",
      "sk": "Tmavo ružové karafiáty",
      "ru": "Темно-розовые гвоздики"
    },
    "image": "./artworks/catalog/4623289620.webp",
    "largeImage": "./artworks/large/4623289620.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4623289620"
  },
  {
    "id": "work-4624033996",
    "title": {
      "en": "Winter Night Village",
      "sk": "Zimná nočná dedina",
      "ru": "Зимняя ночь в деревне"
    },
    "image": "./artworks/catalog/4624033996.webp",
    "largeImage": "./artworks/large/4624033996.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4624033996"
  },
  {
    "id": "work-4624037041",
    "title": {
      "en": "Winter Birch Forest",
      "sk": "Zimný brezový les",
      "ru": "Зимний березовый лес"
    },
    "image": "./artworks/catalog/4624037041.webp",
    "largeImage": "./artworks/large/4624037041.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4624037041"
  },
  {
    "id": "work-4624052050",
    "title": {
      "en": "Winter Birds",
      "sk": "Zimné vtáky",
      "ru": "Зимние птицы"
    },
    "image": "./artworks/catalog/4624052050.webp",
    "largeImage": "./artworks/large/4624052050.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4624052050"
  },
  {
    "id": "work-4624052927",
    "title": {
      "en": "Red Squirrel",
      "sk": "Červená veverička",
      "ru": "Белка-краснушка"
    },
    "image": "./artworks/catalog/4624052927.webp",
    "largeImage": "./artworks/large/4624052927.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4624052927"
  },
  {
    "id": "work-4624068050",
    "title": {
      "en": "Winter Birds",
      "sk": "Zimné vtáky",
      "ru": "Зимние птицы"
    },
    "image": "./artworks/catalog/4624068050.webp",
    "largeImage": "./artworks/large/4624068050.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4624068050"
  },
  {
    "id": "work-4624744707",
    "title": {
      "en": "Framed Wine",
      "sk": "Zarámované víno",
      "ru": "Вино в рамке"
    },
    "image": "./artworks/catalog/4624744707.webp",
    "largeImage": "./artworks/large/4624744707.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4624744707"
  },
  {
    "id": "work-4636396383",
    "title": {
      "en": "Elderly Couple on Hay Sled",
      "sk": "Starší pár na saniach na seno",
      "ru": "Пожилая пара на санях с сеном"
    },
    "image": "./artworks/catalog/4636396383.webp",
    "largeImage": "./artworks/large/4636396383.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4636396383"
  },
  {
    "id": "work-4637715952",
    "title": {
      "en": "Elderly Farmers Feeding Pigs",
      "sk": "Starší farmári kŕmia ošípané",
      "ru": "Пожилые фермеры кормят свиней"
    },
    "image": "./artworks/catalog/4637715952.webp",
    "largeImage": "./artworks/large/4637715952.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4637715952"
  },
  {
    "id": "work-4637720650",
    "title": {
      "en": "Woman Milking Goat",
      "sk": "Žena doja kozu",
      "ru": "Женщина доит козу"
    },
    "image": "./artworks/catalog/4637720650.webp",
    "largeImage": "./artworks/large/4637720650.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4637720650"
  },
  {
    "id": "work-1696007353",
    "title": {
      "en": "Boy and Dog",
      "sk": "Chlapec a pes",
      "ru": "Мальчик и собака"
    },
    "image": "./artworks/catalog/1696007353.webp",
    "largeImage": "./artworks/large/1696007353.webp",
    "width": 871,
    "height": 1100,
    "collection": "people",
    "listingId": "1696007353"
  },
  {
    "id": "work-1788444731",
    "title": {
      "en": "Olive Oil and Green Olives",
      "sk": "Olivový olej a zelené olivy",
      "ru": "Оливковое масло и зеленые оливки"
    },
    "image": "./artworks/catalog/1788444731.webp",
    "largeImage": "./artworks/large/1788444731.webp",
    "width": 824,
    "height": 1100,
    "collection": "still-life",
    "listingId": "1788444731"
  },
  {
    "id": "work-1807460656",
    "title": {
      "en": "Red-Crowned Cranes",
      "sk": "Žeriavy červenokorunové",
      "ru": "Японские журавли"
    },
    "image": "./artworks/catalog/1807460656.webp",
    "largeImage": "./artworks/large/1807460656.webp",
    "width": 823,
    "height": 1100,
    "collection": "winter",
    "listingId": "1807460656"
  },
  {
    "id": "work-1816408904",
    "title": {
      "en": "White Geese in Winter",
      "sk": "Biele husi v zime",
      "ru": "Белые гуси зимой"
    },
    "image": "./artworks/catalog/1816408904.webp",
    "largeImage": "./artworks/large/1816408904.webp",
    "width": 821,
    "height": 1100,
    "collection": "winter",
    "listingId": "1816408904"
  },
  {
    "id": "work-1831655491",
    "title": {
      "en": "Geese in the Snow",
      "sk": "Husi na snehu",
      "ru": "Гуси на снегу"
    },
    "image": "./artworks/catalog/1831655491.webp",
    "largeImage": "./artworks/large/1831655491.webp",
    "width": 1100,
    "height": 1065,
    "collection": "winter",
    "listingId": "1831655491"
  },
  {
    "id": "work-1854048253",
    "title": {
      "en": "Cat on a Birch Tree",
      "sk": "Mačka na breze",
      "ru": "Кошка на березе"
    },
    "image": "./artworks/catalog/1854048253.webp",
    "largeImage": "./artworks/large/1854048253.webp",
    "width": 830,
    "height": 1100,
    "collection": "nature",
    "listingId": "1854048253"
  },
  {
    "id": "work-4311498479",
    "title": {
      "en": "Daffodils in a Vase",
      "sk": "Narcisy vo váze",
      "ru": "Нарциссы в вазе"
    },
    "image": "./artworks/catalog/4311498479.webp",
    "largeImage": "./artworks/large/4311498479.webp",
    "width": 1100,
    "height": 1055,
    "collection": "still-life",
    "listingId": "4311498479"
  },
  {
    "id": "work-4315128730",
    "title": {
      "en": "Girl with a Lantern at Sunset",
      "sk": "Dievča s lampášom pri západe slnka",
      "ru": "Девушка с фонарем на закате"
    },
    "image": "./artworks/catalog/4315128730.webp",
    "largeImage": "./artworks/large/4315128730.webp",
    "width": 881,
    "height": 1100,
    "collection": "people",
    "listingId": "4315128730",
    "dimensions": "24 × 30 cm"
  },
  {
    "id": "work-4316227773",
    "title": {
      "en": "Girl in a Flower Field",
      "sk": "Dievča v kvetinovom poli",
      "ru": "Девушка в поле цветов"
    },
    "image": "./artworks/catalog/4316227773.webp",
    "largeImage": "./artworks/large/4316227773.webp",
    "width": 856,
    "height": 1100,
    "collection": "people",
    "listingId": "4316227773"
  },
  {
    "id": "work-4339660775",
    "title": {
      "en": "Lighthouse",
      "sk": "Maják",
      "ru": "Маяк"
    },
    "image": "./artworks/catalog/4339660775.webp",
    "largeImage": "./artworks/large/4339660775.webp",
    "width": 885,
    "height": 1100,
    "collection": "places",
    "listingId": "4339660775"
  },
  {
    "id": "work-4380068555",
    "title": {
      "en": "Avocado Still Life",
      "sk": "Avokádové zátišie",
      "ru": "Натюрморт с авокадо"
    },
    "image": "./artworks/catalog/4380068555.webp",
    "largeImage": "./artworks/large/4380068555.webp",
    "width": 900,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4380068555"
  },
  {
    "id": "work-4381203748",
    "title": {
      "en": "Sheep in a Lavender Field",
      "sk": "Ovečka v levanduľovom poli",
      "ru": "Овцы на лавандовом поле"
    },
    "image": "./artworks/catalog/4381203748.webp",
    "largeImage": "./artworks/large/4381203748.webp",
    "width": 854,
    "height": 1100,
    "collection": "nature",
    "listingId": "4381203748"
  },
  {
    "id": "work-4400154375",
    "title": {
      "en": "Calico Cat in the Snow",
      "sk": "Trojfarebná mačka na snehu",
      "ru": "Трехцветная кошка на снегу"
    },
    "image": "./artworks/catalog/4400154375.webp",
    "largeImage": "./artworks/large/4400154375.webp",
    "width": 838,
    "height": 1100,
    "collection": "winter",
    "listingId": "4400154375"
  },
  {
    "id": "work-4401347239",
    "title": {
      "en": "Red Apples in the Snow",
      "sk": "Červené jablká na snehu",
      "ru": "Красные яблоки на снегу"
    },
    "image": "./artworks/catalog/4401347239.webp",
    "largeImage": "./artworks/large/4401347239.webp",
    "width": 750,
    "height": 1100,
    "collection": "winter",
    "listingId": "4401347239"
  },
  {
    "id": "work-4401842040",
    "title": {
      "en": "Persimmons in the Snow",
      "sk": "Tomel v snehu",
      "ru": "Хурма на снегу"
    },
    "image": "./artworks/catalog/4401842040.webp",
    "largeImage": "./artworks/large/4401842040.webp",
    "width": 853,
    "height": 1100,
    "collection": "winter",
    "listingId": "4401842040"
  },
  {
    "id": "work-4425236776",
    "title": {
      "en": "Blueberry Cupcake",
      "sk": "Čučoriedkový koláčik",
      "ru": "Черничный кекс"
    },
    "image": "./artworks/catalog/4425236776.webp",
    "largeImage": "./artworks/large/4425236776.webp",
    "width": 827,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4425236776"
  },
  {
    "id": "work-4449405618",
    "title": {
      "en": "Waffles with Berries",
      "sk": "Vafle s bobuľami",
      "ru": "Вафли с ягодами"
    },
    "image": "./artworks/catalog/4449405618.webp",
    "largeImage": "./artworks/large/4449405618.webp",
    "width": 1100,
    "height": 1060,
    "collection": "still-life",
    "listingId": "4449405618"
  },
  {
    "id": "work-4450247244",
    "title": {
      "en": "Hot Cocoa and Churros",
      "sk": "Horúce kakao a Churros",
      "ru": "Горячий какао и чуррос"
    },
    "image": "./artworks/catalog/4450247244.webp",
    "largeImage": "./artworks/large/4450247244.webp",
    "width": 1097,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4450247244"
  },
  {
    "id": "work-4451343941",
    "title": {
      "en": "Hot Chocolate and Fresh Pastries",
      "sk": "Horúca čokoláda a čerstvé pečivo",
      "ru": "Горячий шоколад и свежая выпечка"
    },
    "image": "./artworks/catalog/4451343941.webp",
    "largeImage": "./artworks/large/4451343941.webp",
    "width": 1100,
    "height": 1091,
    "collection": "still-life",
    "listingId": "4451343941"
  },
  {
    "id": "work-4452598486",
    "title": {
      "en": "Cat among Geraniums",
      "sk": "Mačka medzi muškátmi",
      "ru": "Кошка среди гераней"
    },
    "image": "./artworks/catalog/4452598486.webp",
    "largeImage": "./artworks/large/4452598486.webp",
    "width": 893,
    "height": 1100,
    "collection": "nature",
    "listingId": "4452598486"
  },
  {
    "id": "work-4453715644",
    "title": {
      "en": "Ginger Cat Portrait",
      "sk": "Portrét zázvorovej mačky",
      "ru": "Портрет рыжего кота"
    },
    "image": "./artworks/catalog/4453715644.webp",
    "largeImage": "./artworks/large/4453715644.webp",
    "width": 1100,
    "height": 1083,
    "collection": "nature",
    "listingId": "4453715644"
  },
  {
    "id": "work-4454670781",
    "title": {
      "en": "Mother Cat and Kitten",
      "sk": "Matka mačka a mačiatko",
      "ru": "Кошка-мама и котенок"
    },
    "image": "./artworks/catalog/4454670781.webp",
    "largeImage": "./artworks/large/4454670781.webp",
    "width": 1100,
    "height": 1096,
    "collection": "nature",
    "listingId": "4454670781"
  },
  {
    "id": "work-4459374090",
    "title": {
      "en": "Coastal Church",
      "sk": "Pobrežný kostol",
      "ru": "Прибрежная церковь"
    },
    "image": "./artworks/catalog/4459374090.webp",
    "largeImage": "./artworks/large/4459374090.webp",
    "width": 740,
    "height": 1100,
    "collection": "places",
    "listingId": "4459374090"
  },
  {
    "id": "work-4484479748",
    "title": {
      "en": "African Mother with Baby and Lemons",
      "sk": "Africká matka s dieťaťom a citrónmi",
      "ru": "Африканская мать с ребенком и лимонами"
    },
    "image": "./artworks/catalog/4484479748.webp",
    "largeImage": "./artworks/large/4484479748.webp",
    "width": 840,
    "height": 1100,
    "collection": "people",
    "listingId": "4484479748"
  },
  {
    "id": "work-4513362921",
    "title": {
      "en": "Mediterranean Fish with Lemon",
      "sk": "Stredomorská ryba s citrónom",
      "ru": "Средиземноморская рыба с лимоном"
    },
    "image": "./artworks/catalog/4513362921.webp",
    "largeImage": "./artworks/large/4513362921.webp",
    "width": 843,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4513362921"
  },
  {
    "id": "work-4575949766",
    "title": {
      "en": "Wild Strawberries in a Blue Teapot",
      "sk": "Lesné jahody v modrom čajníku",
      "ru": "Лесная земляника в синем чайнике"
    },
    "image": "./artworks/catalog/4575949766.webp",
    "largeImage": "./artworks/large/4575949766.webp",
    "width": 788,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4575949766"
  },
  {
    "id": "work-4577404479",
    "title": {
      "en": "Cowboy Crossing the River",
      "sk": "Cowboy Cross the River",
      "ru": "Ковбой, переправляющийся через реку"
    },
    "image": "./artworks/catalog/4577404479.webp",
    "largeImage": "./artworks/large/4577404479.webp",
    "width": 772,
    "height": 1100,
    "collection": "people",
    "listingId": "4577404479"
  },
  {
    "id": "work-4588923950",
    "title": {
      "en": "Saxophone Player",
      "sk": "Saxofónista",
      "ru": "Саксофонист"
    },
    "image": "./artworks/catalog/4588923950.webp",
    "largeImage": "./artworks/large/4588923950.webp",
    "width": 877,
    "height": 1100,
    "collection": "people",
    "listingId": "4588923950"
  },
  {
    "id": "work-4588931098",
    "title": {
      "en": "Woman Playing a Frame Drum",
      "sk": "Žena hrajúca na rámový bubon",
      "ru": "Женщина, играющая на бубне"
    },
    "image": "./artworks/catalog/4588931098.webp",
    "largeImage": "./artworks/large/4588931098.webp",
    "width": 900,
    "height": 1100,
    "collection": "people",
    "listingId": "4588931098"
  },
  {
    "id": "work-4588938215",
    "title": {
      "en": "Elderly Violinist in the Park",
      "sk": "Starší huslista v parku",
      "ru": "Пожилой скрипач в парке"
    },
    "image": "./artworks/catalog/4588938215.webp",
    "largeImage": "./artworks/large/4588938215.webp",
    "width": 829,
    "height": 1100,
    "collection": "people",
    "listingId": "4588938215"
  },
  {
    "id": "work-4588944207",
    "title": {
      "en": "Smiling Street Violinist",
      "sk": "Usmievavá pouličná huslistka",
      "ru": "Улыбающийся уличный скрипач"
    },
    "image": "./artworks/catalog/4588944207.webp",
    "largeImage": "./artworks/large/4588944207.webp",
    "width": 725,
    "height": 1100,
    "collection": "people",
    "listingId": "4588944207"
  },
  {
    "id": "work-4589041714",
    "title": {
      "en": "Jazz Trumpet Player",
      "sk": "Džezový trúbkár",
      "ru": "Джазовый трубач"
    },
    "image": "./artworks/catalog/4589041714.webp",
    "largeImage": "./artworks/large/4589041714.webp",
    "width": 832,
    "height": 1100,
    "collection": "people",
    "listingId": "4589041714"
  },
  {
    "id": "work-4589069079",
    "title": {
      "en": "Double Bass Player",
      "sk": "Kontrabasista",
      "ru": "Контрабасист"
    },
    "image": "./artworks/catalog/4589069079.webp",
    "largeImage": "./artworks/large/4589069079.webp",
    "width": 826,
    "height": 1100,
    "collection": "people",
    "listingId": "4589069079"
  },
  {
    "id": "work-4593657165",
    "title": {
      "en": "Cobblestone Street",
      "sk": "Dláždená ulica",
      "ru": "Мощеная улица"
    },
    "image": "./artworks/catalog/4593657165.webp",
    "largeImage": "./artworks/large/4593657165.webp",
    "width": 1100,
    "height": 1096,
    "collection": "places",
    "listingId": "4593657165"
  },
  {
    "id": "work-1781709062",
    "title": {
      "en": "Mussels in a Pan",
      "sk": "Mušle na panvici",
      "ru": "Мидии в сковороде"
    },
    "image": "./artworks/catalog/1781709062.webp",
    "largeImage": "./artworks/large/1781709062.webp",
    "width": 838,
    "height": 1100,
    "collection": "still-life",
    "listingId": "1781709062"
  },
  {
    "id": "work-1830047288",
    "title": {
      "en": "Persimmons on a Frosted Branch",
      "sk": "Persimmons na matnom konári",
      "ru": "Хурма на замерзшей ветке"
    },
    "image": "./artworks/catalog/1830047288.webp",
    "largeImage": "./artworks/large/1830047288.webp",
    "width": 832,
    "height": 1100,
    "collection": "winter",
    "listingId": "1830047288"
  },
  {
    "id": "work-4307712996",
    "title": {
      "en": "Little Girl in a Daisy Field",
      "sk": "Dievčatko v poli sedmokrásky",
      "ru": "Маленькая девочка в поле маргариток"
    },
    "image": "./artworks/catalog/4307712996.webp",
    "largeImage": "./artworks/large/4307712996.webp",
    "width": 894,
    "height": 1100,
    "collection": "people",
    "listingId": "4307712996"
  },
  {
    "id": "work-4308757739",
    "title": {
      "en": "Old Man with Birds",
      "sk": "Starec s vtákmi",
      "ru": "Старик с птицами"
    },
    "image": "./artworks/catalog/4308757739.webp",
    "largeImage": "./artworks/large/4308757739.webp",
    "width": 903,
    "height": 1100,
    "collection": "people",
    "listingId": "4308757739"
  },
  {
    "id": "work-4361352396",
    "title": {
      "en": "Vietnamese Lady",
      "sk": "Vietnamská dáma",
      "ru": "Вьетнамская дама"
    },
    "image": "./artworks/catalog/4361352396.webp",
    "largeImage": "./artworks/large/4361352396.webp",
    "width": 735,
    "height": 1100,
    "collection": "people",
    "listingId": "4361352396"
  },
  {
    "id": "work-4364760956",
    "title": {
      "en": "Daffodils in a Vase",
      "sk": "Narcisy vo váze",
      "ru": "Нарциссы в вазе"
    },
    "image": "./artworks/catalog/4364760956.webp",
    "largeImage": "./artworks/large/4364760956.webp",
    "width": 1100,
    "height": 1091,
    "collection": "still-life",
    "listingId": "4364760956"
  },
  {
    "id": "work-4375486151",
    "title": {
      "en": "Purple Violets",
      "sk": "Fialové fialky",
      "ru": "Фиолетовые фиалки"
    },
    "image": "./artworks/catalog/4375486151.webp",
    "largeImage": "./artworks/large/4375486151.webp",
    "width": 855,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4375486151"
  },
  {
    "id": "work-4376692594",
    "title": {
      "en": "Marigold Bouquet",
      "sk": "Kytica z nechtíka",
      "ru": "Букет бархатцев"
    },
    "image": "./artworks/catalog/4376692594.webp",
    "largeImage": "./artworks/large/4376692594.webp",
    "width": 830,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4376692594"
  },
  {
    "id": "work-4388268065",
    "title": {
      "en": "Autumn Sheep Flock",
      "sk": "Jesenné stádo oviec",
      "ru": "Осеннее стадо овец"
    },
    "image": "./artworks/catalog/4388268065.webp",
    "largeImage": "./artworks/large/4388268065.webp",
    "width": 872,
    "height": 1100,
    "collection": "nature",
    "listingId": "4388268065"
  },
  {
    "id": "work-4408099391",
    "title": {
      "en": "Winter Still Life with a Bullfinch",
      "sk": "Zimné zátišie s hýľom",
      "ru": "Зимний натюрморт со снегирем"
    },
    "image": "./artworks/catalog/4408099391.webp",
    "largeImage": "./artworks/large/4408099391.webp",
    "width": 848,
    "height": 1100,
    "collection": "winter",
    "listingId": "4408099391"
  },
  {
    "id": "work-4410502424",
    "title": {
      "en": "Winter Stag",
      "sk": "Zimný jeleň",
      "ru": "Зимний олень"
    },
    "image": "./artworks/catalog/4410502424.webp",
    "largeImage": "./artworks/large/4410502424.webp",
    "width": 828,
    "height": 1100,
    "collection": "winter",
    "listingId": "4410502424"
  },
  {
    "id": "work-4443801287",
    "title": {
      "en": "Cherries in a Mug",
      "sk": "Čerešne v hrnčeku",
      "ru": "Вишня в кружке"
    },
    "image": "./artworks/catalog/4443801287.webp",
    "largeImage": "./artworks/large/4443801287.webp",
    "width": 848,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4443801287"
  },
  {
    "id": "work-4446154061",
    "title": {
      "en": "Apples in a Metal Bucket",
      "sk": "Jablká v kovovom vedre",
      "ru": "Яблоки в металлическом ведре"
    },
    "image": "./artworks/catalog/4446154061.webp",
    "largeImage": "./artworks/large/4446154061.webp",
    "width": 890,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4446154061"
  },
  {
    "id": "work-4459408248",
    "title": {
      "en": "Oranges with Leaves",
      "sk": "Pomaranče s listami",
      "ru": "Апельсины с листьями"
    },
    "image": "./artworks/catalog/4459408248.webp",
    "largeImage": "./artworks/large/4459408248.webp",
    "width": 859,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4459408248"
  },
  {
    "id": "work-4459451691",
    "title": {
      "en": "Girl Walking along a Forest Path",
      "sk": "Dievča na prechádzke lesnou cestou",
      "ru": "Девушка, идущая по лесной тропинке"
    },
    "image": "./artworks/catalog/4459451691.webp",
    "largeImage": "./artworks/large/4459451691.webp",
    "width": 850,
    "height": 1100,
    "collection": "people",
    "listingId": "4459451691"
  },
  {
    "id": "work-4459836670",
    "title": {
      "en": "Pink Roses in a Pitcher",
      "sk": "Ružové ruže v džbáne",
      "ru": "Розовые розы в кувшине"
    },
    "image": "./artworks/catalog/4459836670.webp",
    "largeImage": "./artworks/large/4459836670.webp",
    "width": 748,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4459836670"
  },
  {
    "id": "work-4460362965",
    "title": {
      "en": "Lilac Bouquet in a White Pitcher",
      "sk": "Lila kytica v bielom džbáne",
      "ru": "Букет сирени в белом кувшине"
    },
    "image": "./artworks/catalog/4460362965.webp",
    "largeImage": "./artworks/large/4460362965.webp",
    "width": 916,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4460362965"
  },
  {
    "id": "work-4460794042",
    "title": {
      "en": "African Woman with Flowers",
      "sk": "Africká žena s kvetmi",
      "ru": "Африканская женщина с цветами"
    },
    "image": "./artworks/catalog/4460794042.webp",
    "largeImage": "./artworks/large/4460794042.webp",
    "width": 790,
    "height": 1100,
    "collection": "people",
    "listingId": "4460794042"
  },
  {
    "id": "work-4465943449",
    "title": {
      "en": "Woman with Tropical Fruits",
      "sk": "Žena s tropickým ovocím",
      "ru": "Женщина с тропическими фруктами"
    },
    "image": "./artworks/catalog/4465943449.webp",
    "largeImage": "./artworks/large/4465943449.webp",
    "width": 876,
    "height": 1100,
    "collection": "people",
    "listingId": "4465943449"
  },
  {
    "id": "work-4466364078",
    "title": {
      "en": "African Woman Carrying a Basket",
      "sk": "Africká žena nesúca košík",
      "ru": "Африканская женщина с корзиной"
    },
    "image": "./artworks/catalog/4466364078.webp",
    "largeImage": "./artworks/large/4466364078.webp",
    "width": 749,
    "height": 1100,
    "collection": "people",
    "listingId": "4466364078"
  },
  {
    "id": "work-4466369886",
    "title": {
      "en": "Afro-Tropical Woman with Fruits",
      "sk": "Afro-tropická žena s ovocím",
      "ru": "Афро-тропическая женщина с фруктами"
    },
    "image": "./artworks/catalog/4466369886.webp",
    "largeImage": "./artworks/large/4466369886.webp",
    "width": 747,
    "height": 1100,
    "collection": "people",
    "listingId": "4466369886"
  },
  {
    "id": "work-4478209231",
    "title": {
      "en": "Girl in a Poppy Field",
      "sk": "Dievča v makovom poli",
      "ru": "Девушка в маковом поле"
    },
    "image": "./artworks/catalog/4478209231.webp",
    "largeImage": "./artworks/large/4478209231.webp",
    "width": 1100,
    "height": 1091,
    "collection": "people",
    "listingId": "4478209231"
  },
  {
    "id": "work-4508001676",
    "title": {
      "en": "Two Sleeping Cats on an Autumn Roof",
      "sk": "Dve spiace mačky na jesennej streche",
      "ru": "Две спящие кошки на осенней крыше"
    },
    "image": "./artworks/catalog/4508001676.webp",
    "largeImage": "./artworks/large/4508001676.webp",
    "width": 886,
    "height": 1100,
    "collection": "nature",
    "listingId": "4508001676"
  },
  {
    "id": "work-4509275627",
    "title": {
      "en": "Vibrant Rooster",
      "sk": "Vibrujúci kohút",
      "ru": "Яркий петух"
    },
    "image": "./artworks/catalog/4509275627.webp",
    "largeImage": "./artworks/large/4509275627.webp",
    "width": 1100,
    "height": 1096,
    "collection": "nature",
    "listingId": "4509275627"
  },
  {
    "id": "work-4573554255",
    "title": {
      "en": "Flamingos in Love",
      "sk": "Zamilované plameniaky",
      "ru": "Влюбленные фламинго"
    },
    "image": "./artworks/catalog/4573554255.webp",
    "largeImage": "./artworks/large/4573554255.webp",
    "width": 769,
    "height": 1100,
    "collection": "nature",
    "listingId": "4573554255"
  },
  {
    "id": "work-4574131195",
    "title": {
      "en": "Rooster Portrait",
      "sk": "Portrét kohúta",
      "ru": "Портрет петуха"
    },
    "image": "./artworks/catalog/4574131195.webp",
    "largeImage": "./artworks/large/4574131195.webp",
    "width": 766,
    "height": 1100,
    "collection": "nature",
    "listingId": "4574131195"
  },
  {
    "id": "work-4574147287",
    "title": {
      "en": "Oysters with Lemon",
      "sk": "Ustrice s citrónom",
      "ru": "Устрицы с лимоном"
    },
    "image": "./artworks/catalog/4574147287.webp",
    "largeImage": "./artworks/large/4574147287.webp",
    "width": 804,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4574147287"
  },
  {
    "id": "work-4574156538",
    "title": {
      "en": "Blueberry Pancakes",
      "sk": "Čučoriedkové palacinky",
      "ru": "Блинчики с черникой"
    },
    "image": "./artworks/catalog/4574156538.webp",
    "largeImage": "./artworks/large/4574156538.webp",
    "width": 782,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4574156538"
  },
  {
    "id": "work-4574480824",
    "title": {
      "en": "Colorful Rooster",
      "sk": "Farebný kohút",
      "ru": "Красочный петух"
    },
    "image": "./artworks/catalog/4574480824.webp",
    "largeImage": "./artworks/large/4574480824.webp",
    "width": 791,
    "height": 1100,
    "collection": "nature",
    "listingId": "4574480824"
  },
  {
    "id": "work-4574491640",
    "title": {
      "en": "Elderly Man Dozing",
      "sk": "Postarší muž drieme",
      "ru": "Дремлющий пожилой мужчина"
    },
    "image": "./artworks/catalog/4574491640.webp",
    "largeImage": "./artworks/large/4574491640.webp",
    "width": 774,
    "height": 1100,
    "collection": "people",
    "listingId": "4574491640"
  },
  {
    "id": "work-4575905599",
    "title": {
      "en": "Saguaro Cactus at Sunset",
      "sk": "Kaktus Saguaro pri západe slnka",
      "ru": "Кактус сагуаро на закате"
    },
    "image": "./artworks/catalog/4575905599.webp",
    "largeImage": "./artworks/large/4575905599.webp",
    "width": 791,
    "height": 1100,
    "collection": "places",
    "listingId": "4575905599"
  },
  {
    "id": "work-1779831806",
    "title": {
      "en": "Pink Rosehip in a Glass",
      "sk": "Ružový šípkový v pohári",
      "ru": "Розовый шиповник в стакане"
    },
    "image": "./artworks/catalog/1779831806.webp",
    "largeImage": "./artworks/large/1779831806.webp",
    "width": 830,
    "height": 1100,
    "collection": "still-life",
    "listingId": "1779831806"
  },
  {
    "id": "work-4317545987",
    "title": {
      "en": "Samurai Woman",
      "sk": "Samurajská žena",
      "ru": "Женщина-самурай"
    },
    "image": "./artworks/catalog/4317545987.webp",
    "largeImage": "./artworks/large/4317545987.webp",
    "width": 739,
    "height": 1100,
    "collection": "people",
    "listingId": "4317545987"
  },
  {
    "id": "work-4319628784",
    "title": {
      "en": "Church and Boat at Pink Sunset",
      "sk": "Kostol a loď pri ružovom západe slnka",
      "ru": "Церковь и лодка на фоне розового заката"
    },
    "image": "./artworks/catalog/4319628784.webp",
    "largeImage": "./artworks/large/4319628784.webp",
    "width": 746,
    "height": 1100,
    "collection": "places",
    "listingId": "4319628784"
  },
  {
    "id": "work-4383526562",
    "title": {
      "en": "Haystacks in an Autumn Valley",
      "sk": "Kopy sena v jesennom údolí",
      "ru": "Стога сена в осенней долине"
    },
    "image": "./artworks/catalog/4383526562.webp",
    "largeImage": "./artworks/large/4383526562.webp",
    "width": 826,
    "height": 1100,
    "collection": "places",
    "listingId": "4383526562"
  },
  {
    "id": "work-4385819559",
    "title": {
      "en": "Shrimp on a Wooden Board",
      "sk": "Krevety na drevenej doske",
      "ru": "Креветки на деревянной доске"
    },
    "image": "./artworks/catalog/4385819559.webp",
    "largeImage": "./artworks/large/4385819559.webp",
    "width": 768,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4385819559"
  },
  {
    "id": "work-4386987548",
    "title": {
      "en": "Lobster on a Blue Striped Towel",
      "sk": "Homár na modrom pruhovanom uteráku",
      "ru": "Лобстер на полотенце в синюю полоску"
    },
    "image": "./artworks/catalog/4386987548.webp",
    "largeImage": "./artworks/large/4386987548.webp",
    "width": 751,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4386987548"
  },
  {
    "id": "work-4403130098",
    "title": {
      "en": "Snowy Mountain Village",
      "sk": "Zasnežená horská dedina",
      "ru": "Заснеженная горная деревня"
    },
    "image": "./artworks/catalog/4403130098.webp",
    "largeImage": "./artworks/large/4403130098.webp",
    "width": 1100,
    "height": 1076,
    "collection": "winter",
    "listingId": "4403130098"
  },
  {
    "id": "work-4405572072",
    "title": {
      "en": "Geese in the Snow",
      "sk": "Husi na snehu",
      "ru": "Гуси на снегу"
    },
    "image": "./artworks/catalog/4405572072.webp",
    "largeImage": "./artworks/large/4405572072.webp",
    "width": 1093,
    "height": 1100,
    "collection": "winter",
    "listingId": "4405572072"
  },
  {
    "id": "work-4406683240",
    "title": {
      "en": "Snowy Winter Landscape",
      "sk": "Zasnežená zimná krajina",
      "ru": "Заснеженный зимний пейзаж"
    },
    "image": "./artworks/catalog/4406683240.webp",
    "largeImage": "./artworks/large/4406683240.webp",
    "width": 1100,
    "height": 1060,
    "collection": "winter",
    "listingId": "4406683240"
  },
  {
    "id": "work-4409337561",
    "title": {
      "en": "Alpine Winter Cabin",
      "sk": "Alpská zimná chata",
      "ru": "Альпийский зимний домик"
    },
    "image": "./artworks/catalog/4409337561.webp",
    "largeImage": "./artworks/large/4409337561.webp",
    "width": 838,
    "height": 1100,
    "collection": "winter",
    "listingId": "4409337561"
  },
  {
    "id": "work-4414341504",
    "title": {
      "en": "Little Church in Yosemite Valley",
      "sk": "Malý kostol v Yosemitskom údolí",
      "ru": "Маленькая церковь в долине Йосемити"
    },
    "image": "./artworks/catalog/4414341504.webp",
    "largeImage": "./artworks/large/4414341504.webp",
    "width": 748,
    "height": 1100,
    "collection": "winter",
    "listingId": "4414341504"
  },
  {
    "id": "work-4484585411",
    "title": {
      "en": "Gray Horse with a Flowing Mane",
      "sk": "Sivý kôň s vlajúcou hrivou",
      "ru": "Серая лошадь с развевающейся гривой"
    },
    "image": "./artworks/catalog/4484585411.webp",
    "largeImage": "./artworks/large/4484585411.webp",
    "width": 742,
    "height": 1100,
    "collection": "nature",
    "listingId": "4484585411"
  },
  {
    "id": "work-4523666296",
    "title": {
      "en": "White Cottage by the Lake",
      "sk": "Biela chata pri jazere",
      "ru": "Белый коттедж у озера"
    },
    "image": "./artworks/catalog/4523666296.webp",
    "largeImage": "./artworks/large/4523666296.webp",
    "width": 884,
    "height": 1100,
    "collection": "places",
    "listingId": "4523666296"
  },
  {
    "id": "work-4573559540",
    "title": {
      "en": "Prawns with Lemon and Garlic",
      "sk": "Krevety s citrónom a cesnakom",
      "ru": "Креветки с лимоном и чесноком"
    },
    "image": "./artworks/catalog/4573559540.webp",
    "largeImage": "./artworks/large/4573559540.webp",
    "width": 784,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4573559540"
  },
  {
    "id": "work-4587586080",
    "title": {
      "en": "Winter Cyclist",
      "sk": "Zimný cyklista",
      "ru": "Зимний велосипедист"
    },
    "image": "./artworks/catalog/4587586080.webp",
    "largeImage": "./artworks/large/4587586080.webp",
    "width": 817,
    "height": 1100,
    "collection": "winter",
    "listingId": "4587586080"
  },
  {
    "id": "work-4587594108",
    "title": {
      "en": "Winter Boat",
      "sk": "Zimná loď",
      "ru": "Зимняя лодка"
    },
    "image": "./artworks/catalog/4587594108.webp",
    "largeImage": "./artworks/large/4587594108.webp",
    "width": 895,
    "height": 1100,
    "collection": "winter",
    "listingId": "4587594108"
  },
  {
    "id": "work-4587636219",
    "title": {
      "en": "Eiffel Tower in Winter",
      "sk": "Eiffelova veža v zime",
      "ru": "Эйфелева башня зимой"
    },
    "image": "./artworks/catalog/4587636219.webp",
    "largeImage": "./artworks/large/4587636219.webp",
    "width": 551,
    "height": 1100,
    "collection": "winter",
    "listingId": "4587636219"
  },
  {
    "id": "work-4587663661",
    "title": {
      "en": "Winter Freedom",
      "sk": "Zimná sloboda",
      "ru": "Зимняя свобода"
    },
    "image": "./artworks/catalog/4587663661.webp",
    "largeImage": "./artworks/large/4587663661.webp",
    "width": 834,
    "height": 1100,
    "collection": "winter",
    "listingId": "4587663661"
  },
  {
    "id": "work-4587668511",
    "title": {
      "en": "Pink House in Winter",
      "sk": "Ružový dom v zime",
      "ru": "Розовый дом зимой"
    },
    "image": "./artworks/catalog/4587668511.webp",
    "largeImage": "./artworks/large/4587668511.webp",
    "width": 1100,
    "height": 1094,
    "collection": "winter",
    "listingId": "4587668511"
  },
  {
    "id": "work-4588931329",
    "title": {
      "en": "Double Bass on a City Street",
      "sk": "Kontrabas na mestskej ulici",
      "ru": "Контрабас на городской улице"
    },
    "image": "./artworks/catalog/4588931329.webp",
    "largeImage": "./artworks/large/4588931329.webp",
    "width": 868,
    "height": 1100,
    "collection": "people",
    "listingId": "4588931329"
  },
  {
    "id": "work-4588951327",
    "title": {
      "en": "Street Violinist",
      "sk": "Pouličný huslista",
      "ru": "Уличный скрипач"
    },
    "image": "./artworks/catalog/4588951327.webp",
    "largeImage": "./artworks/large/4588951327.webp",
    "width": 738,
    "height": 1100,
    "collection": "people",
    "listingId": "4588951327"
  },
  {
    "id": "work-4588966792",
    "title": {
      "en": "Trumpet Player in a White Suit",
      "sk": "Hráč na trúbku v bielom obleku",
      "ru": "Трубач в белом костюме"
    },
    "image": "./artworks/catalog/4588966792.webp",
    "largeImage": "./artworks/large/4588966792.webp",
    "width": 725,
    "height": 1100,
    "collection": "people",
    "listingId": "4588966792"
  },
  {
    "id": "work-4589034326",
    "title": {
      "en": "Woman Playing a Frame Drum",
      "sk": "Žena hrajúca na rámový bubon",
      "ru": "Женщина, играющая на бубне"
    },
    "image": "./artworks/catalog/4589034326.webp",
    "largeImage": "./artworks/large/4589034326.webp",
    "width": 833,
    "height": 1100,
    "collection": "people",
    "listingId": "4589034326"
  },
  {
    "id": "work-4592757694",
    "title": {
      "en": "Blue Tit with Red Berries",
      "sk": "Sýkorka modrá s červenými plodmi",
      "ru": "Лазоревка с красными ягодами"
    },
    "image": "./artworks/catalog/4592757694.webp",
    "largeImage": "./artworks/large/4592757694.webp",
    "width": 828,
    "height": 1100,
    "collection": "winter",
    "listingId": "4592757694"
  },
  {
    "id": "work-4593609479",
    "title": {
      "en": "Central Park Rowboat",
      "sk": "Veslovka v Central Parku",
      "ru": "Лодка в Центральном парке"
    },
    "image": "./artworks/catalog/4593609479.webp",
    "largeImage": "./artworks/large/4593609479.webp",
    "width": 891,
    "height": 1100,
    "collection": "places",
    "listingId": "4593609479"
  },
  {
    "id": "work-4593615727",
    "title": {
      "en": "Stone Bridge Village",
      "sk": "Dedina s kamenným mostom",
      "ru": "Деревня с каменным мостом"
    },
    "image": "./artworks/catalog/4593615727.webp",
    "largeImage": "./artworks/large/4593615727.webp",
    "width": 883,
    "height": 1100,
    "collection": "places",
    "listingId": "4593615727"
  },
  {
    "id": "work-4594769360",
    "title": {
      "en": "Thatched Cottage with Flowers",
      "sk": "Došková chalúpka s kvetmi",
      "ru": "Коттедж с соломенной крышей и цветами"
    },
    "image": "./artworks/catalog/4594769360.webp",
    "largeImage": "./artworks/large/4594769360.webp",
    "width": 774,
    "height": 1100,
    "collection": "places",
    "listingId": "4594769360"
  },
  {
    "id": "work-4595050396",
    "title": {
      "en": "Pink Cottage with Roses",
      "sk": "Ružová chalúpka s ružami",
      "ru": "Розовый коттедж с розами"
    },
    "image": "./artworks/catalog/4595050396.webp",
    "largeImage": "./artworks/large/4595050396.webp",
    "width": 785,
    "height": 1100,
    "collection": "places",
    "listingId": "4595050396"
  },
  {
    "id": "work-4596185501",
    "title": {
      "en": "Red Cabin in a Flower Meadow",
      "sk": "Červená chatka na kvetinovej lúke",
      "ru": "Красный домик на цветущем лугу"
    },
    "image": "./artworks/catalog/4596185501.webp",
    "largeImage": "./artworks/large/4596185501.webp",
    "width": 802,
    "height": 1100,
    "collection": "places",
    "listingId": "4596185501"
  },
  {
    "id": "work-4597437427",
    "title": {
      "en": "Winter Deer in a Forest",
      "sk": "Zimný jeleň v lese",
      "ru": "Зимний олень в лесу"
    },
    "image": "./artworks/catalog/4597437427.webp",
    "largeImage": "./artworks/large/4597437427.webp",
    "width": 750,
    "height": 1100,
    "collection": "winter",
    "listingId": "4597437427"
  },
  {
    "id": "work-4597855563",
    "title": {
      "en": "Cottage Rose Garden",
      "sk": "Chata Ružová záhrada",
      "ru": "Розовый сад у коттеджа"
    },
    "image": "./artworks/catalog/4597855563.webp",
    "largeImage": "./artworks/large/4597855563.webp",
    "width": 1100,
    "height": 1093,
    "collection": "places",
    "listingId": "4597855563"
  },
  {
    "id": "work-4597857460",
    "title": {
      "en": "Sunflower Farmhouse",
      "sk": "Slnečnicový statok",
      "ru": "Фермерский дом с подсолнухами"
    },
    "image": "./artworks/catalog/4597857460.webp",
    "largeImage": "./artworks/large/4597857460.webp",
    "width": 905,
    "height": 1100,
    "collection": "places",
    "listingId": "4597857460"
  },
  {
    "id": "work-4597858575",
    "title": {
      "en": "Cottage Garden",
      "sk": "Chata Záhrada",
      "ru": "Сад у коттеджа"
    },
    "image": "./artworks/catalog/4597858575.webp",
    "largeImage": "./artworks/large/4597858575.webp",
    "width": 862,
    "height": 1100,
    "collection": "places",
    "listingId": "4597858575"
  },
  {
    "id": "work-4597979056",
    "title": {
      "en": "Winter Forest Stream",
      "sk": "Zimný lesný potok",
      "ru": "Зимний лесной ручей"
    },
    "image": "./artworks/catalog/4597979056.webp",
    "largeImage": "./artworks/large/4597979056.webp",
    "width": 764,
    "height": 1100,
    "collection": "winter",
    "listingId": "4597979056"
  },
  {
    "id": "work-1839050545",
    "title": {
      "en": "Fisherman at Rest",
      "sk": "Rybár na odpočinku",
      "ru": "Отдыхающий рыбак"
    },
    "image": "./artworks/catalog/1839050545.webp",
    "largeImage": "./artworks/large/1839050545.webp",
    "width": 870,
    "height": 1100,
    "collection": "people",
    "listingId": "1839050545"
  },
  {
    "id": "work-1886589514",
    "title": {
      "en": "Caribbean Woman with a Fruit Basket",
      "sk": "Karibská žena s košíkom ovocia",
      "ru": "Карибская женщина с корзиной фруктов"
    },
    "image": "./artworks/catalog/1886589514.webp",
    "largeImage": "./artworks/large/1886589514.webp",
    "width": 889,
    "height": 1100,
    "collection": "people",
    "listingId": "1886589514"
  },
  {
    "id": "work-1901772323",
    "title": {
      "en": "Girl with a Sunflower",
      "sk": "Dievča so slnečnicou",
      "ru": "Девушка с подсолнухом"
    },
    "image": "./artworks/catalog/1901772323.webp",
    "largeImage": "./artworks/large/1901772323.webp",
    "width": 837,
    "height": 1100,
    "collection": "people",
    "listingId": "1901772323"
  },
  {
    "id": "work-4350287064",
    "title": {
      "en": "Black Horse with a Blonde Mane",
      "sk": "Čierny kôň s blond hrivou",
      "ru": "Черная лошадь со светлой гривой"
    },
    "image": "./artworks/catalog/4350287064.webp",
    "largeImage": "./artworks/large/4350287064.webp",
    "width": 734,
    "height": 1100,
    "collection": "nature",
    "listingId": "4350287064"
  },
  {
    "id": "work-4422599707",
    "title": {
      "en": "Lime Pie",
      "sk": "Limetkový koláč",
      "ru": "Лаймовый пирог"
    },
    "image": "./artworks/catalog/4422599707.webp",
    "largeImage": "./artworks/large/4422599707.webp",
    "width": 738,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4422599707"
  },
  {
    "id": "work-4423930664",
    "title": {
      "en": "Strawberries with Whipped Cream",
      "sk": "Jahody so šľahačkou",
      "ru": "Клубника со взбитыми сливками"
    },
    "image": "./artworks/catalog/4423930664.webp",
    "largeImage": "./artworks/large/4423930664.webp",
    "width": 745,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4423930664"
  },
  {
    "id": "work-4488650139",
    "title": {
      "en": "English Cottage Garden",
      "sk": "Záhrada anglickej chaty",
      "ru": "Английский коттеджный сад"
    },
    "image": "./artworks/catalog/4488650139.webp",
    "largeImage": "./artworks/large/4488650139.webp",
    "width": 1093,
    "height": 1100,
    "collection": "places",
    "listingId": "4488650139"
  },
  {
    "id": "work-4327866489",
    "title": {
      "en": "White Horse Running on a Beach",
      "sk": "Biely kôň beží po pláži",
      "ru": "Белая лошадь, бегущая по пляжу"
    },
    "image": "./artworks/catalog/4327866489.webp",
    "largeImage": "./artworks/large/4327866489.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4327866489"
  },
  {
    "id": "work-4328820784",
    "title": {
      "en": "Cat on the Window",
      "sk": "Mačka na okne",
      "ru": "Кот на окне"
    },
    "image": "./artworks/catalog/4328820784.webp",
    "largeImage": "./artworks/large/4328820784.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4328820784"
  },
  {
    "id": "work-4329875199",
    "title": {
      "en": "Orange Tabby Cat on a Greek Rooftop",
      "sk": "Oranžová tabby mačka na gréckej streche",
      "ru": "Рыжий полосатый кот на греческой крыше"
    },
    "image": "./artworks/catalog/4329875199.webp",
    "largeImage": "./artworks/large/4329875199.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4329875199"
  },
  {
    "id": "work-4330731590",
    "title": {
      "en": "Black Toro",
      "sk": "Čierny býk",
      "ru": "Черный бык"
    },
    "image": "./artworks/catalog/4330731590.webp",
    "largeImage": "./artworks/large/4330731590.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4330731590"
  },
  {
    "id": "work-4331743027",
    "title": {
      "en": "Toro Bravo",
      "sk": "Bojový býk",
      "ru": "Бойцовый бык"
    },
    "image": "./artworks/catalog/4331743027.webp",
    "largeImage": "./artworks/large/4331743027.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4331743027"
  },
  {
    "id": "work-4332824788",
    "title": {
      "en": "Black Toro Bravo",
      "sk": "Čierne Toro Bravo",
      "ru": "Черный боевой бык"
    },
    "image": "./artworks/catalog/4332824788.webp",
    "largeImage": "./artworks/large/4332824788.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4332824788"
  },
  {
    "id": "work-4389319113",
    "title": {
      "en": "Kitten by the Christmas Tree",
      "sk": "Mačiatko pri vianočnom stromčeku",
      "ru": "Котенок у рождественской елки"
    },
    "image": "./artworks/catalog/4389319113.webp",
    "largeImage": "./artworks/large/4389319113.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4389319113"
  },
  {
    "id": "work-4389814621",
    "title": {
      "en": "Boy with a Snowy Christmas Tree",
      "sk": "Chlapec so zasneženým vianočným stromčekom",
      "ru": "Мальчик с заснеженной рождественской елкой"
    },
    "image": "./artworks/catalog/4389814621.webp",
    "largeImage": "./artworks/large/4389814621.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4389814621"
  },
  {
    "id": "work-4394163697",
    "title": {
      "en": "Child and Snowman",
      "sk": "Dieťa a snehuliak",
      "ru": "Ребенок и снеговик"
    },
    "image": "./artworks/catalog/4394163697.webp",
    "largeImage": "./artworks/large/4394163697.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4394163697"
  },
  {
    "id": "work-4395387668",
    "title": {
      "en": "Cat and Christmas Presents",
      "sk": "Mačka a vianočné darčeky",
      "ru": "Кот и рождественские подарки"
    },
    "image": "./artworks/catalog/4395387668.webp",
    "largeImage": "./artworks/large/4395387668.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4395387668"
  },
  {
    "id": "work-4396552516",
    "title": {
      "en": "White Cat at Christmas",
      "sk": "Biela mačka na Vianoce",
      "ru": "Белая кошка на Рождество"
    },
    "image": "./artworks/catalog/4396552516.webp",
    "largeImage": "./artworks/large/4396552516.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4396552516"
  },
  {
    "id": "work-4459442076",
    "title": {
      "en": "Tulips in a Vintage Pitcher",
      "sk": "Tulipány vo vintage džbáne",
      "ru": "Тюльпаны в винтажном кувшине"
    },
    "image": "./artworks/catalog/4459442076.webp",
    "largeImage": "./artworks/large/4459442076.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4459442076"
  },
  {
    "id": "work-4528582316",
    "title": {
      "en": "White Cottage with Climbing Roses",
      "sk": "Biela chata s popínavými ružami",
      "ru": "Белый коттедж с плетистыми розами"
    },
    "image": "./artworks/catalog/4528582316.webp",
    "largeImage": "./artworks/large/4528582316.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4528582316"
  },
  {
    "id": "work-4530535259",
    "title": {
      "en": "White Cottage in a Blooming Garden",
      "sk": "Biela chata v rozkvitnutej záhrade",
      "ru": "Белый коттедж в цветущем саду"
    },
    "image": "./artworks/catalog/4530535259.webp",
    "largeImage": "./artworks/large/4530535259.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4530535259"
  },
  {
    "id": "work-4531688846",
    "title": {
      "en": "Country Cottage with Chickens",
      "sk": "Vidiecka chata s kurčatami",
      "ru": "Загородный коттедж с курами"
    },
    "image": "./artworks/catalog/4531688846.webp",
    "largeImage": "./artworks/large/4531688846.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4531688846"
  },
  {
    "id": "work-4533052929",
    "title": {
      "en": "Country House with Chickens",
      "sk": "Vidiecky dom s kurčatami",
      "ru": "Загородный дом с курами"
    },
    "image": "./artworks/catalog/4533052929.webp",
    "largeImage": "./artworks/large/4533052929.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4533052929"
  },
  {
    "id": "work-4537329444",
    "title": {
      "en": "Proud Rooster",
      "sk": "Hrdý kohút",
      "ru": "Гордый петух"
    },
    "image": "./artworks/catalog/4537329444.webp",
    "largeImage": "./artworks/large/4537329444.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4537329444"
  },
  {
    "id": "work-4538460725",
    "title": {
      "en": "Colorful Rooster",
      "sk": "Farebný kohút",
      "ru": "Разноцветный петух"
    },
    "image": "./artworks/catalog/4538460725.webp",
    "largeImage": "./artworks/large/4538460725.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4538460725"
  },
  {
    "id": "work-4573548363",
    "title": {
      "en": "Pancakes with Berries",
      "sk": "Palacinky s bobuľami",
      "ru": "Блины с ягодами"
    },
    "image": "./artworks/catalog/4573548363.webp",
    "largeImage": "./artworks/large/4573548363.webp",
    "width": 600,
    "height": 600,
    "collection": "still-life",
    "listingId": "4573548363"
  },
  {
    "id": "work-4574454999",
    "title": {
      "en": "White Rooster",
      "sk": "Biely kohút",
      "ru": "Белый петух"
    },
    "image": "./artworks/catalog/4574454999.webp",
    "largeImage": "./artworks/large/4574454999.webp",
    "width": 600,
    "height": 600,
    "collection": "nature",
    "listingId": "4574454999"
  },
  {
    "id": "work-4587589864",
    "title": {
      "en": "Bullfinches in the Snow",
      "sk": "Hýly na snehu",
      "ru": "Снегири на снегу"
    },
    "image": "./artworks/catalog/4587589864.webp",
    "largeImage": "./artworks/large/4587589864.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4587589864"
  },
  {
    "id": "work-4587646388",
    "title": {
      "en": "Winter Night Village",
      "sk": "Zimná nočná dedina",
      "ru": "Зимняя ночь в деревне"
    },
    "image": "./artworks/catalog/4587646388.webp",
    "largeImage": "./artworks/large/4587646388.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4587646388"
  },
  {
    "id": "work-4587649325",
    "title": {
      "en": "Winter Sunrise",
      "sk": "Zimný východ slnka",
      "ru": "Зимний восход солнца"
    },
    "image": "./artworks/catalog/4587649325.webp",
    "largeImage": "./artworks/large/4587649325.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4587649325"
  },
  {
    "id": "work-4587654653",
    "title": {
      "en": "Winter River Sunset",
      "sk": "Zimný západ slnka pri rieke",
      "ru": "Закат над зимней рекой"
    },
    "image": "./artworks/catalog/4587654653.webp",
    "largeImage": "./artworks/large/4587654653.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4587654653"
  },
  {
    "id": "work-4592683384",
    "title": {
      "en": "Red Cardinal",
      "sk": "Červený kardinál",
      "ru": "Красный кардинал"
    },
    "image": "./artworks/catalog/4592683384.webp",
    "largeImage": "./artworks/large/4592683384.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592683384"
  },
  {
    "id": "work-4592766532",
    "title": {
      "en": "Two Tits with Red Berries",
      "sk": "Dve sýkorky s červenými bobuľami",
      "ru": "Две синицы с красными ягодами"
    },
    "image": "./artworks/catalog/4592766532.webp",
    "largeImage": "./artworks/large/4592766532.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592766532"
  },
  {
    "id": "work-4592773538",
    "title": {
      "en": "Yellow Bird on a Snowy Branch",
      "sk": "Žltý vták na zasneženej vetve",
      "ru": "Желтая птица на заснеженной ветке"
    },
    "image": "./artworks/catalog/4592773538.webp",
    "largeImage": "./artworks/large/4592773538.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592773538"
  },
  {
    "id": "work-4592773635",
    "title": {
      "en": "Orange Cat in the Snow",
      "sk": "Oranžová mačka na snehu",
      "ru": "Рыжий кот на снегу"
    },
    "image": "./artworks/catalog/4592773635.webp",
    "largeImage": "./artworks/large/4592773635.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592773635"
  },
  {
    "id": "work-4592800798",
    "title": {
      "en": "Red Squirrel in the Snow",
      "sk": "Červená veverička v snehu",
      "ru": "Рыжая белка на снегу"
    },
    "image": "./artworks/catalog/4592800798.webp",
    "largeImage": "./artworks/large/4592800798.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592800798"
  },
  {
    "id": "work-4592807642",
    "title": {
      "en": "Geese at a Winter Pond",
      "sk": "Husi pri zimnom rybníku",
      "ru": "Гуси на зимнем пруду"
    },
    "image": "./artworks/catalog/4592807642.webp",
    "largeImage": "./artworks/large/4592807642.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592807642"
  },
  {
    "id": "work-4592816090",
    "title": {
      "en": "Red-Crowned Cranes in the Snow",
      "sk": "Žeriavy na snehu",
      "ru": "Японские журавли на снегу"
    },
    "image": "./artworks/catalog/4592816090.webp",
    "largeImage": "./artworks/large/4592816090.webp",
    "width": 600,
    "height": 600,
    "collection": "winter",
    "listingId": "4592816090"
  },
  {
    "id": "work-4595055020",
    "title": {
      "en": "Stone Cottage by the Water",
      "sk": "Kamenná chata pri vode",
      "ru": "Каменный коттедж у воды"
    },
    "image": "./artworks/catalog/4595055020.webp",
    "largeImage": "./artworks/large/4595055020.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4595055020"
  },
  {
    "id": "work-4595390667",
    "title": {
      "en": "White Cottage and Flower Garden",
      "sk": "Biela chata a kvetinová záhrada",
      "ru": "Белый коттедж и цветник"
    },
    "image": "./artworks/catalog/4595390667.webp",
    "largeImage": "./artworks/large/4595390667.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4595390667"
  },
  {
    "id": "work-4596688494",
    "title": {
      "en": "Farmhouse with Chickens",
      "sk": "Farma s kurčatami",
      "ru": "Фермерский дом с курами"
    },
    "image": "./artworks/catalog/4596688494.webp",
    "largeImage": "./artworks/large/4596688494.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4596688494"
  },
  {
    "id": "work-4597840219",
    "title": {
      "en": "English Cottage Rose Garden",
      "sk": "Ružová záhrada anglickej chaty",
      "ru": "Розовый сад у английского коттеджа"
    },
    "image": "./artworks/catalog/4597840219.webp",
    "largeImage": "./artworks/large/4597840219.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4597840219"
  },
  {
    "id": "work-4597953201",
    "title": {
      "en": "Coastal Cottage Garden",
      "sk": "Záhrada pobrežnej chaty",
      "ru": "Сад при коттедже на побережье"
    },
    "image": "./artworks/catalog/4597953201.webp",
    "largeImage": "./artworks/large/4597953201.webp",
    "width": 600,
    "height": 600,
    "collection": "places",
    "listingId": "4597953201"
  },
  {
    "id": "work-1737685376",
    "title": {
      "en": "Longhorn Bull",
      "sk": "Býk longhorn",
      "ru": "Бык породы лонгхорн"
    },
    "image": "./artworks/catalog/1737685376.webp",
    "largeImage": "./artworks/large/1737685376.webp",
    "width": 880,
    "height": 1100,
    "collection": "nature",
    "listingId": "1737685376"
  },
  {
    "id": "work-1762265164",
    "title": {
      "en": "Wine and Cheese",
      "sk": "Víno a syr",
      "ru": "Вино и сыр"
    },
    "image": "./artworks/catalog/1762265164.webp",
    "largeImage": "./artworks/large/1762265164.webp",
    "width": 881,
    "height": 1100,
    "collection": "still-life",
    "listingId": "1762265164"
  },
  {
    "id": "work-1776004771",
    "title": {
      "en": "Wine Glass with Grapevine",
      "sk": "Pohár na víno s viničom",
      "ru": "Бокал вина с виноградной лозой"
    },
    "image": "./artworks/catalog/1776004771.webp",
    "largeImage": "./artworks/large/1776004771.webp",
    "width": 887,
    "height": 1100,
    "collection": "still-life",
    "listingId": "1776004771"
  },
  {
    "id": "work-1850729339",
    "title": {
      "en": "Girl with a Parasol by the Sea",
      "sk": "Dievča so slnečníkom pri mori",
      "ru": "Девушка с зонтиком у моря"
    },
    "image": "./artworks/catalog/1850729339.webp",
    "largeImage": "./artworks/large/1850729339.webp",
    "width": 1100,
    "height": 1075,
    "collection": "people",
    "listingId": "1850729339"
  },
  {
    "id": "work-4297435540",
    "title": {
      "en": "Fruit Seller",
      "sk": "Predajca ovocia",
      "ru": "Продавец фруктов"
    },
    "image": "./artworks/catalog/4297435540.webp",
    "largeImage": "./artworks/large/4297435540.webp",
    "width": 1088,
    "height": 1100,
    "collection": "people",
    "listingId": "4297435540"
  },
  {
    "id": "work-4351549052",
    "title": {
      "en": "Mediterranean House with Blue Balconies",
      "sk": "Stredomorský dom s modrými balkónmi",
      "ru": "Средиземноморский дом с голубыми балконами"
    },
    "image": "./artworks/catalog/4351549052.webp",
    "largeImage": "./artworks/large/4351549052.webp",
    "width": 736,
    "height": 1100,
    "collection": "places",
    "listingId": "4351549052"
  },
  {
    "id": "work-4353725165",
    "title": {
      "en": "Brown and White Dog",
      "sk": "Hnedý a biely pes",
      "ru": "Коричнево-белая собака"
    },
    "image": "./artworks/catalog/4353725165.webp",
    "largeImage": "./artworks/large/4353725165.webp",
    "width": 736,
    "height": 1100,
    "collection": "nature",
    "listingId": "4353725165"
  },
  {
    "id": "work-4354972020",
    "title": {
      "en": "Horse Portrait",
      "sk": "Portrét koňa",
      "ru": "Портрет лошади"
    },
    "image": "./artworks/catalog/4354972020.webp",
    "largeImage": "./artworks/large/4354972020.webp",
    "width": 729,
    "height": 1100,
    "collection": "nature",
    "listingId": "4354972020"
  },
  {
    "id": "work-4357279827",
    "title": {
      "en": "Mediterranean House with Bougainvillea",
      "sk": "Stredomorský dom s bugenvileami",
      "ru": "Средиземноморский дом с бугенвиллеей"
    },
    "image": "./artworks/catalog/4357279827.webp",
    "largeImage": "./artworks/large/4357279827.webp",
    "width": 733,
    "height": 1100,
    "collection": "places",
    "listingId": "4357279827",
    "dimensions": "20 × 30 cm",
    "surface": {
      "en": "Acrylic on canvas board",
      "sk": "Akril na maliarskom kartóne",
      "ru": "Акрил на картоне"
    }
  },
  {
    "id": "work-4358251592",
    "title": {
      "en": "Spanish Street with Red Bougainvillea",
      "sk": "Španielska ulica s červenou bugenvileou",
      "ru": "Испанская улица с красной бугенвиллией"
    },
    "image": "./artworks/catalog/4358251592.webp",
    "largeImage": "./artworks/large/4358251592.webp",
    "width": 727,
    "height": 1100,
    "collection": "places",
    "listingId": "4358251592"
  },
  {
    "id": "work-4359395612",
    "title": {
      "en": "Asian Warrior in a Bamboo Grove",
      "sk": "Ázijský bojovník v bambusovom háji",
      "ru": "Азиатский воин в бамбуковой роще"
    },
    "image": "./artworks/catalog/4359395612.webp",
    "largeImage": "./artworks/large/4359395612.webp",
    "width": 732,
    "height": 1100,
    "collection": "people",
    "listingId": "4359395612"
  },
  {
    "id": "work-4426584857",
    "title": {
      "en": "Pistachio Cake Slice",
      "sk": "Pistáciový koláčový rez",
      "ru": "Кусочек фисташкового торта"
    },
    "image": "./artworks/catalog/4426584857.webp",
    "largeImage": "./artworks/large/4426584857.webp",
    "width": 833,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4426584857"
  },
  {
    "id": "work-4428751576",
    "title": {
      "en": "Lobster on a Wooden Table",
      "sk": "Homár na drevenom stole",
      "ru": "Лобстер на деревянном столе"
    },
    "image": "./artworks/catalog/4428751576.webp",
    "largeImage": "./artworks/large/4428751576.webp",
    "width": 750,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4428751576"
  },
  {
    "id": "work-4429830635",
    "title": {
      "en": "Hare Portrait",
      "sk": "Portrét zajaca",
      "ru": "Портрет зайца"
    },
    "image": "./artworks/catalog/4429830635.webp",
    "largeImage": "./artworks/large/4429830635.webp",
    "width": 839,
    "height": 1100,
    "collection": "nature",
    "listingId": "4429830635"
  },
  {
    "id": "work-4430729490",
    "title": {
      "en": "Bunny on Emerald Green",
      "sk": "Zajačik na Emerald Green",
      "ru": "Кролик на изумрудно-зеленом фоне"
    },
    "image": "./artworks/catalog/4430729490.webp",
    "largeImage": "./artworks/large/4430729490.webp",
    "width": 743,
    "height": 1100,
    "collection": "nature",
    "listingId": "4430729490"
  },
  {
    "id": "work-4431690620",
    "title": {
      "en": "Avocado on Wood",
      "sk": "Avokádo na dreve",
      "ru": "Авокадо на дереве"
    },
    "image": "./artworks/catalog/4431690620.webp",
    "largeImage": "./artworks/large/4431690620.webp",
    "width": 772,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4431690620"
  },
  {
    "id": "work-4434145704",
    "title": {
      "en": "Fluffy Cat Portrait",
      "sk": "Portrét načechranej mačky",
      "ru": "Портрет пушистой кошки"
    },
    "image": "./artworks/catalog/4434145704.webp",
    "largeImage": "./artworks/large/4434145704.webp",
    "width": 738,
    "height": 1100,
    "collection": "nature",
    "listingId": "4434145704"
  },
  {
    "id": "work-4460371757",
    "title": {
      "en": "Pink Magnolia",
      "sk": "Ružová magnólia",
      "ru": "Розовая магнолия"
    },
    "image": "./artworks/catalog/4460371757.webp",
    "largeImage": "./artworks/large/4460371757.webp",
    "width": 843,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4460371757"
  },
  {
    "id": "work-4470825613",
    "title": {
      "en": "Scallop Shells",
      "sk": "Mušle z hrebenatiek",
      "ru": "Раковины морских гребешков"
    },
    "image": "./artworks/catalog/4470825613.webp",
    "largeImage": "./artworks/large/4470825613.webp",
    "width": 893,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4470825613"
  },
  {
    "id": "work-4484487528",
    "title": {
      "en": "Girl among Sunflowers",
      "sk": "Dievča medzi slnečnicami",
      "ru": "Девушка среди подсолнухов"
    },
    "image": "./artworks/catalog/4484487528.webp",
    "largeImage": "./artworks/large/4484487528.webp",
    "width": 849,
    "height": 1100,
    "collection": "people",
    "listingId": "4484487528"
  },
  {
    "id": "work-4485052927",
    "title": {
      "en": "Sheep by an Old Stone Barn",
      "sk": "Ovce pri starej kamennej stodole",
      "ru": "Овцы у старого каменного амбара"
    },
    "image": "./artworks/catalog/4485052927.webp",
    "largeImage": "./artworks/large/4485052927.webp",
    "width": 888,
    "height": 1100,
    "collection": "nature",
    "listingId": "4485052927"
  },
  {
    "id": "work-4485068748",
    "title": {
      "en": "Tabby Cat with a White Chest",
      "sk": "Mačka s bielou hruďou",
      "ru": "Полосатый кот с белой грудью"
    },
    "image": "./artworks/catalog/4485068748.webp",
    "largeImage": "./artworks/large/4485068748.webp",
    "width": 872,
    "height": 1100,
    "collection": "nature",
    "listingId": "4485068748"
  },
  {
    "id": "work-4485075302",
    "title": {
      "en": "Rooster with a Blue Tail",
      "sk": "Kohút s modrým chvostom",
      "ru": "Петух с синим хвостом"
    },
    "image": "./artworks/catalog/4485075302.webp",
    "largeImage": "./artworks/large/4485075302.webp",
    "width": 919,
    "height": 1100,
    "collection": "nature",
    "listingId": "4485075302"
  },
  {
    "id": "work-4556973487",
    "title": {
      "en": "White Flowers in a Turquoise Pitcher",
      "sk": "Biele kvety v tyrkysovom džbáne",
      "ru": "Белые цветы в бирюзовом кувшине"
    },
    "image": "./artworks/catalog/4556973487.webp",
    "largeImage": "./artworks/large/4556973487.webp",
    "width": 800,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4556973487"
  },
  {
    "id": "work-4558313919",
    "title": {
      "en": "Strawberries in a Ceramic Cup",
      "sk": "Jahody v keramickom pohári",
      "ru": "Клубника в керамической чашке"
    },
    "image": "./artworks/catalog/4558313919.webp",
    "largeImage": "./artworks/large/4558313919.webp",
    "width": 779,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4558313919"
  },
  {
    "id": "work-4559603900",
    "title": {
      "en": "Lilac Bouquet in a Glass Vase",
      "sk": "Lila kytica v sklenenej váze",
      "ru": "Букет сирени в стеклянной вазе"
    },
    "image": "./artworks/catalog/4559603900.webp",
    "largeImage": "./artworks/large/4559603900.webp",
    "width": 782,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4559603900"
  },
  {
    "id": "work-4560774490",
    "title": {
      "en": "Fresh Fish with Lemon",
      "sk": "Čerstvá ryba s citrónom",
      "ru": "Свежая рыба с лимоном"
    },
    "image": "./artworks/catalog/4560774490.webp",
    "largeImage": "./artworks/large/4560774490.webp",
    "width": 796,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4560774490"
  },
  {
    "id": "work-4562603060",
    "title": {
      "en": "Salted Fish with a Silver Spoon",
      "sk": "Solená ryba so striebornou lyžičkou",
      "ru": "Соленая рыба с серебряной ложкой"
    },
    "image": "./artworks/catalog/4562603060.webp",
    "largeImage": "./artworks/large/4562603060.webp",
    "width": 785,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4562603060"
  },
  {
    "id": "work-4563850091",
    "title": {
      "en": "Three Red Peppers",
      "sk": "Tri červené papriky",
      "ru": "Три красных перца"
    },
    "image": "./artworks/catalog/4563850091.webp",
    "largeImage": "./artworks/large/4563850091.webp",
    "width": 786,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4563850091"
  },
  {
    "id": "work-4565058038",
    "title": {
      "en": "Chocolate Cupcakes",
      "sk": "Čokoládové košíčky",
      "ru": "Шоколадные кексы"
    },
    "image": "./artworks/catalog/4565058038.webp",
    "largeImage": "./artworks/large/4565058038.webp",
    "width": 777,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4565058038"
  },
  {
    "id": "work-4566256123",
    "title": {
      "en": "Red Velvet Cake",
      "sk": "Červená zamatová torta",
      "ru": "Торт «Красный бархат»"
    },
    "image": "./artworks/catalog/4566256123.webp",
    "largeImage": "./artworks/large/4566256123.webp",
    "width": 801,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4566256123"
  },
  {
    "id": "work-4567841163",
    "title": {
      "en": "Autumn Girl with an Umbrella",
      "sk": "Jesenné dievča s dáždnikom",
      "ru": "Осенняя девочка с зонтиком"
    },
    "image": "./artworks/catalog/4567841163.webp",
    "largeImage": "./artworks/large/4567841163.webp",
    "width": 828,
    "height": 1100,
    "collection": "people",
    "listingId": "4567841163"
  },
  {
    "id": "work-4567845162",
    "title": {
      "en": "Autumn in Central Park",
      "sk": "Jeseň v Central Parku",
      "ru": "Осень в Центральном парке"
    },
    "image": "./artworks/catalog/4567845162.webp",
    "largeImage": "./artworks/large/4567845162.webp",
    "width": 896,
    "height": 1100,
    "collection": "places",
    "listingId": "4567845162"
  },
  {
    "id": "work-4567865356",
    "title": {
      "en": "Child in a Yellow Raincoat with a Duckling",
      "sk": "Dieťa v žltom pršiplášte s káčatkom",
      "ru": "Ребенок в желтом дождевике с утенком"
    },
    "image": "./artworks/catalog/4567865356.webp",
    "largeImage": "./artworks/large/4567865356.webp",
    "width": 873,
    "height": 1100,
    "collection": "people",
    "listingId": "4567865356"
  },
  {
    "id": "work-1771906418",
    "title": {
      "en": "Flamingos in a Blue Lagoon",
      "sk": "Plameniaky v modrej lagúne",
      "ru": "Фламинго в голубой лагуне"
    },
    "image": "./artworks/catalog/1771906418.webp",
    "largeImage": "./artworks/large/1771906418.webp",
    "width": 817,
    "height": 1100,
    "collection": "nature",
    "listingId": "1771906418"
  },
  {
    "id": "work-1789055909",
    "title": {
      "en": "Ripe Plums",
      "sk": "Zrelé slivky",
      "ru": "Спелые сливы"
    },
    "image": "./artworks/catalog/1789055909.webp",
    "largeImage": "./artworks/large/1789055909.webp",
    "width": 801,
    "height": 1100,
    "collection": "still-life",
    "listingId": "1789055909"
  },
  {
    "id": "work-4303124341",
    "title": {
      "en": "Girl with a Lantern on a Sunset Beach",
      "sk": "Dievča s lampášom na pláži pri západe slnka",
      "ru": "Девочка с фонарем на пляже на закате"
    },
    "image": "./artworks/catalog/4303124341.webp",
    "largeImage": "./artworks/large/4303124341.webp",
    "width": 923,
    "height": 1100,
    "collection": "people",
    "listingId": "4303124341"
  },
  {
    "id": "work-4304912656",
    "title": {
      "en": "Boy Picking Lotus Flowers",
      "sk": "Chlapec zbiera lotosové kvety",
      "ru": "Мальчик, собирающий цветы лотоса"
    },
    "image": "./artworks/catalog/4304912656.webp",
    "largeImage": "./artworks/large/4304912656.webp",
    "width": 907,
    "height": 1100,
    "collection": "people",
    "listingId": "4304912656"
  },
  {
    "id": "work-4309759643",
    "title": {
      "en": "Tulips in a Vase",
      "sk": "Tulipány vo váze",
      "ru": "Тюльпаны в вазе"
    },
    "image": "./artworks/catalog/4309759643.webp",
    "largeImage": "./artworks/large/4309759643.webp",
    "width": 841,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4309759643"
  },
  {
    "id": "work-4362340411",
    "title": {
      "en": "Korean Warrior in a Hanbok",
      "sk": "Kórejský bojovník v Hanboku",
      "ru": "Корейский воин в ханбоке"
    },
    "image": "./artworks/catalog/4362340411.webp",
    "largeImage": "./artworks/large/4362340411.webp",
    "width": 856,
    "height": 1100,
    "collection": "people",
    "listingId": "4362340411"
  },
  {
    "id": "work-4364741716",
    "title": {
      "en": "Nasturtiums in a Glass Vase",
      "sk": "Nasturtiums v sklenenej váze",
      "ru": "Настурции в стеклянной вазе"
    },
    "image": "./artworks/catalog/4364741716.webp",
    "largeImage": "./artworks/large/4364741716.webp",
    "width": 1100,
    "height": 1075,
    "collection": "still-life",
    "listingId": "4364741716"
  },
  {
    "id": "work-4364747616",
    "title": {
      "en": "Pink Orchid in a Blue Vase",
      "sk": "Ružová orchidea v modrej váze",
      "ru": "Розовая орхидея в синей вазе"
    },
    "image": "./artworks/catalog/4364747616.webp",
    "largeImage": "./artworks/large/4364747616.webp",
    "width": 1100,
    "height": 1091,
    "collection": "still-life",
    "listingId": "4364747616"
  },
  {
    "id": "work-4365181786",
    "title": {
      "en": "Ikebana with Red Flowers",
      "sk": "Ikebana s červenými kvetmi",
      "ru": "Икебана с красными цветами"
    },
    "image": "./artworks/catalog/4365181786.webp",
    "largeImage": "./artworks/large/4365181786.webp",
    "width": 1100,
    "height": 1079,
    "collection": "still-life",
    "listingId": "4365181786"
  },
  {
    "id": "work-4365880498",
    "title": {
      "en": "Pink Cyclamen",
      "sk": "Ružový cyklámen",
      "ru": "Розовый цикламен"
    },
    "image": "./artworks/catalog/4365880498.webp",
    "largeImage": "./artworks/large/4365880498.webp",
    "width": 844,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4365880498"
  },
  {
    "id": "work-4435116922",
    "title": {
      "en": "Cherry Chocolate Dessert",
      "sk": "Čerešňový čokoládový dezert",
      "ru": "Вишнево-шоколадный десерт"
    },
    "image": "./artworks/catalog/4435116922.webp",
    "largeImage": "./artworks/large/4435116922.webp",
    "width": 1100,
    "height": 1091,
    "collection": "still-life",
    "listingId": "4435116922"
  },
  {
    "id": "work-4436187321",
    "title": {
      "en": "Lavender Fields and Sunflowers",
      "sk": "Levanduľové polia a slnečnice",
      "ru": "Лавандовые поля и подсолнухи"
    },
    "image": "./artworks/catalog/4436187321.webp",
    "largeImage": "./artworks/large/4436187321.webp",
    "width": 1100,
    "height": 725,
    "collection": "places",
    "listingId": "4436187321"
  },
  {
    "id": "work-4437351870",
    "title": {
      "en": "Ripe Cherries in a Mug",
      "sk": "Zrelé čerešne v hrnčeku",
      "ru": "Спелая вишня в кружке"
    },
    "image": "./artworks/catalog/4437351870.webp",
    "largeImage": "./artworks/large/4437351870.webp",
    "width": 1100,
    "height": 1070,
    "collection": "still-life",
    "listingId": "4437351870"
  },
  {
    "id": "work-4438517762",
    "title": {
      "en": "Toro",
      "sk": "Býk",
      "ru": "Торо"
    },
    "image": "./artworks/catalog/4438517762.webp",
    "largeImage": "./artworks/large/4438517762.webp",
    "width": 1078,
    "height": 1100,
    "collection": "nature",
    "listingId": "4438517762"
  },
  {
    "id": "work-4440652999",
    "title": {
      "en": "Brown Hare on Green",
      "sk": "Hnedý zajac na zelenom",
      "ru": "Бурый заяц на зеленом фоне"
    },
    "image": "./artworks/catalog/4440652999.webp",
    "largeImage": "./artworks/large/4440652999.webp",
    "width": 885,
    "height": 1100,
    "collection": "nature",
    "listingId": "4440652999"
  },
  {
    "id": "work-4441763107",
    "title": {
      "en": "Red Onions",
      "sk": "Červená Cibuľa",
      "ru": "Красный лук"
    },
    "image": "./artworks/catalog/4441763107.webp",
    "largeImage": "./artworks/large/4441763107.webp",
    "width": 832,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4441763107"
  },
  {
    "id": "work-4442833221",
    "title": {
      "en": "Sheep Flock and Shepherd",
      "sk": "Stádo oviec a pastier",
      "ru": "Стадо овец и пастух"
    },
    "image": "./artworks/catalog/4442833221.webp",
    "largeImage": "./artworks/large/4442833221.webp",
    "width": 832,
    "height": 1100,
    "collection": "people",
    "listingId": "4442833221"
  },
  {
    "id": "work-4464820490",
    "title": {
      "en": "Golden Gate Bridge",
      "sk": "Most Golden Gate",
      "ru": "Мост Золотые Ворота"
    },
    "image": "./artworks/catalog/4464820490.webp",
    "largeImage": "./artworks/large/4464820490.webp",
    "width": 782,
    "height": 1100,
    "collection": "places",
    "listingId": "4464820490"
  },
  {
    "id": "work-4464827751",
    "title": {
      "en": "Skateboarding Sadhu",
      "sk": "Sadhu na skateboarde",
      "ru": "Садху на скейтборде"
    },
    "image": "./artworks/catalog/4464827751.webp",
    "largeImage": "./artworks/large/4464827751.webp",
    "width": 1100,
    "height": 1098,
    "collection": "people",
    "listingId": "4464827751"
  },
  {
    "id": "work-4499938193",
    "title": {
      "en": "Sunflower Woman",
      "sk": "Slnečnicová žena",
      "ru": "Женщина с подсолнухами"
    },
    "image": "./artworks/catalog/4499938193.webp",
    "largeImage": "./artworks/large/4499938193.webp",
    "width": 823,
    "height": 1100,
    "collection": "people",
    "listingId": "4499938193"
  },
  {
    "id": "work-4503265332",
    "title": {
      "en": "Purple Butterfly Woman",
      "sk": "Fialová motýľová žena",
      "ru": "Женщина с фиолетовой бабочкой"
    },
    "image": "./artworks/catalog/4503265332.webp",
    "largeImage": "./artworks/large/4503265332.webp",
    "width": 878,
    "height": 1100,
    "collection": "people",
    "listingId": "4503265332"
  },
  {
    "id": "work-4504572257",
    "title": {
      "en": "African Woman in Red Sunglasses",
      "sk": "Africká žena v červených slnečných okuliaroch",
      "ru": "Африканская женщина в красных солнцезащитных очках"
    },
    "image": "./artworks/catalog/4504572257.webp",
    "largeImage": "./artworks/large/4504572257.webp",
    "width": 865,
    "height": 1100,
    "collection": "people",
    "listingId": "4504572257"
  },
  {
    "id": "work-4570195228",
    "title": {
      "en": "Red and White Wine with Grapes",
      "sk": "Červené a biele víno s hroznom",
      "ru": "Красное и белое вино с виноградом"
    },
    "image": "./artworks/catalog/4570195228.webp",
    "largeImage": "./artworks/large/4570195228.webp",
    "width": 780,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4570195228"
  },
  {
    "id": "work-4571471869",
    "title": {
      "en": "Figs in a Wooden Bowl",
      "sk": "Figy v drevenej miske",
      "ru": "Инжир в деревянной миске"
    },
    "image": "./artworks/catalog/4571471869.webp",
    "largeImage": "./artworks/large/4571471869.webp",
    "width": 787,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4571471869"
  },
  {
    "id": "work-4572843377",
    "title": {
      "en": "Mediterranean Flower Street",
      "sk": "Stredomorská kvetinová ulica",
      "ru": "Средиземноморская улица цветов"
    },
    "image": "./artworks/catalog/4572843377.webp",
    "largeImage": "./artworks/large/4572843377.webp",
    "width": 780,
    "height": 1100,
    "collection": "places",
    "listingId": "4572843377"
  },
  {
    "id": "work-4573502316",
    "title": {
      "en": "Berry Cheesecake",
      "sk": "Berry cheesecake",
      "ru": "Чизкейк с ягодами"
    },
    "image": "./artworks/catalog/4573502316.webp",
    "largeImage": "./artworks/large/4573502316.webp",
    "width": 775,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4573502316"
  },
  {
    "id": "work-4573518102",
    "title": {
      "en": "Chocolate Cake with Berries",
      "sk": "Čokoládová torta s ovocím",
      "ru": "Шоколадный торт с ягодами"
    },
    "image": "./artworks/catalog/4573518102.webp",
    "largeImage": "./artworks/large/4573518102.webp",
    "width": 801,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4573518102"
  },
  {
    "id": "work-4574124905",
    "title": {
      "en": "Sleeping Cat on Stone Steps",
      "sk": "Spiaca mačka na kamenných schodoch",
      "ru": "Спящая кошка на каменных ступенях"
    },
    "image": "./artworks/catalog/4574124905.webp",
    "largeImage": "./artworks/large/4574124905.webp",
    "width": 775,
    "height": 1100,
    "collection": "nature",
    "listingId": "4574124905"
  },
  {
    "id": "work-4574497798",
    "title": {
      "en": "Olives in a Wooden Bowl",
      "sk": "Olivy v drevenej miske",
      "ru": "Оливки в деревянной миске"
    },
    "image": "./artworks/catalog/4574497798.webp",
    "largeImage": "./artworks/large/4574497798.webp",
    "width": 799,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4574497798"
  },
  {
    "id": "work-4575267545",
    "title": {
      "en": "Desert Agave in Monument Valley",
      "sk": "Púštna agáve v Monument Valley",
      "ru": "Пустынная агава в Долине Монументов"
    },
    "image": "./artworks/catalog/4575267545.webp",
    "largeImage": "./artworks/large/4575267545.webp",
    "width": 811,
    "height": 1100,
    "collection": "places",
    "listingId": "4575267545"
  },
  {
    "id": "work-4575919741",
    "title": {
      "en": "Watering Can with Strawberries",
      "sk": "Konvička s jahodami",
      "ru": "Лейка с клубникой"
    },
    "image": "./artworks/catalog/4575919741.webp",
    "largeImage": "./artworks/large/4575919741.webp",
    "width": 790,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4575919741"
  },
  {
    "id": "work-4576702042",
    "title": {
      "en": "Fresh Strawberries in a Bowl",
      "sk": "Čerstvé jahody v miske",
      "ru": "Свежая клубника в миске"
    },
    "image": "./artworks/catalog/4576702042.webp",
    "largeImage": "./artworks/large/4576702042.webp",
    "width": 790,
    "height": 1100,
    "collection": "still-life",
    "listingId": "4576702042"
  },
  {
    "id": "work-4577414391",
    "title": {
      "en": "Western Rider and Snowy Peaks",
      "sk": "Western Rider a Snowy Peaks",
      "ru": "Всадник на Западе и заснеженные вершины"
    },
    "image": "./artworks/catalog/4577414391.webp",
    "largeImage": "./artworks/large/4577414391.webp",
    "width": 780,
    "height": 1100,
    "collection": "people",
    "listingId": "4577414391"
  },
  {
    "id": "work-4578093585",
    "title": {
      "en": "Red Deer Stag in Winter",
      "sk": "Jeleň jeleň v zime",
      "ru": "Самец благородного оленя зимой"
    },
    "image": "./artworks/catalog/4578093585.webp",
    "largeImage": "./artworks/large/4578093585.webp",
    "width": 771,
    "height": 1100,
    "collection": "winter",
    "listingId": "4578093585"
  }
]

export const heroArtworkIds = [
  "4462265713",
  "4315128730",
  "1806923726",
  "4364751172",
  "4588923950",
  "1850731686",
  "4298385367",
  "4339660775",
  "4460794042",
  "1906291385",
  "4478209231",
  "4556973487",
  "4317545987",
  "4485036597",
  "1839050545",
  "4462028966",
  "4497909907",
  "4573554255",
  "4504572257",
  "4364747616",
  "4484585411",
  "4459374090",
  "4429830635",
  "4448231867",
  "4410502424",
  "4593609479",
  "4393252561",
  "4464820413",
  "4403130098",
  "4587636219"
]

export const selectedArtworkIds = [
  "4462265713",
  "4298385367",
  "4497909907",
  "1850731686",
  "1906291385",
  "4485036597",
  "4364751172",
  "4448231867",
  "4462028966",
  "4464820413",
  "1806923726",
  "4393252561"
]

export const artworkById = (id: string) =>
  artworks.find((artwork) => artwork.id === id)

export const heroWorks = heroArtworkIds.map(
  (id) => artworks.find((artwork) => artwork.id === `work-${id}`)!,
)

export const selectedWorks = selectedArtworkIds.map(
  (id) => artworks.find((artwork) => artwork.id === `work-${id}`)!,
)

export const etsyUrl = (artwork: Artwork) =>
  `https://www.etsy.com/listing/${artwork.listingId}`
