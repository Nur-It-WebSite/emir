/* ==========================================================================
   КАНВА — каталог товаров
   Единый источник данных для всех страниц магазина.
   ========================================================================== */

const PRODUCTS = [
  {
    id: "p01",
    title: "Рубашка оверсайз «Полотно»",
    category: "Рубашки",
    price: 4290,
    oldPrice: null,
    colors: ["Молочный", "Хаки", "Чёрный"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-shirt-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-shirt-1/700/900",
      "https://picsum.photos/seed/canva-shirt-1b/700/900",
      "https://picsum.photos/seed/canva-shirt-1c/700/900"
    ],
    tag: "новинка",
    description:
      "Прямой крой, плотный хлопок с эффектом стирки. Рубашка держит форму весь день и одинаково хорошо смотрится поверх футболки и в качестве самостоятельного слоя."
  },
  {
    id: "p02",
    title: "Футболка базовая «Основа»",
    category: "Футболки",
    price: 1690,
    oldPrice: 2190,
    colors: ["Белый", "Чёрный", "Серый меланж"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-tee-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-tee-1/700/900",
      "https://picsum.photos/seed/canva-tee-1b/700/900"
    ],
    tag: "скидка",
    description:
      "Плотность 220 г/м², без просвечивания. Один из тех редких базовых кроёв, что не теряют форму после стирки — сели один раз и остались такими."
  },
  {
    id: "p03",
    title: "Джинсы прямые «Штрих»",
    category: "Джинсы",
    price: 5490,
    oldPrice: null,
    colors: ["Синий", "Чёрный"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-jeans-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-jeans-1/700/900",
      "https://picsum.photos/seed/canva-jeans-1b/700/900"
    ],
    tag: null,
    description:
      "Плотный деним 13 унций, прямой силуэт без зауженности к низу. Сидят одинаково хорошо и с ботинками, и с кроссовками."
  },
  {
    id: "p04",
    title: "Платье миди «Линия»",
    category: "Платья",
    price: 6290,
    oldPrice: null,
    colors: ["Терракотовый", "Чёрный", "Молочный"],
    sizes: ["S", "M", "L"],
    image: "https://picsum.photos/seed/canva-dress-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-dress-1/700/900",
      "https://picsum.photos/seed/canva-dress-1b/700/900",
      "https://picsum.photos/seed/canva-dress-1c/700/900"
    ],
    tag: "новинка",
    description:
      "Свободный крой по косой, длина миди. Ткань держит драпировку и не мнётся в поездке — платье, которое можно скатать в сумку и достать готовым к выходу."
  },
  {
    id: "p05",
    title: "Куртка стёганая «Слой»",
    category: "Куртки",
    price: 8990,
    oldPrice: 10490,
    colors: ["Хаки", "Чёрный"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-jacket-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-jacket-1/700/900",
      "https://picsum.photos/seed/canva-jacket-1b/700/900"
    ],
    tag: "скидка",
    description:
      "Лёгкий утеплитель, простёжка ромбом. Куртка рассчитана на межсезонье — достаточно тёплая для ветра, но не превращается в спальный мешок в помещении."
  },
  {
    id: "p06",
    title: "Свитер крупной вязки «Ворс»",
    category: "Свитеры",
    price: 3990,
    oldPrice: null,
    colors: ["Молочный", "Серый меланж", "Хаки"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-sweater-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-sweater-1/700/900",
      "https://picsum.photos/seed/canva-sweater-1b/700/900"
    ],
    tag: null,
    description:
      "Крупная вязка из смесовой пряжи с шерстью. Объёмный, но не тяжёлый — хорошо сидит и под пальто, и сам по себе."
  },
  {
    id: "p07",
    title: "Брюки широкие «Створ»",
    category: "Брюки",
    price: 4790,
    oldPrice: null,
    colors: ["Чёрный", "Хаки", "Серый меланж"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-pants-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-pants-1/700/900",
      "https://picsum.photos/seed/canva-pants-1b/700/900"
    ],
    tag: null,
    description:
      "Широкий крой от бедра, складка спереди. Плотная костюмная ткань держит форму и не требует глажки после каждой стирки."
  },
  {
    id: "p08",
    title: "Футболка с принтом «Контур»",
    category: "Футболки",
    price: 1990,
    oldPrice: null,
    colors: ["Белый", "Чёрный"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-tee-2/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-tee-2/700/900",
      "https://picsum.photos/seed/canva-tee-2b/700/900"
    ],
    tag: null,
    description:
      "Минималистичный принт, нанесение не трескается и не блёкнет после стирок. Крой — чуть свободнее классического."
  },
  {
    id: "p09",
    title: "Рубашка льняная «Побережье»",
    category: "Рубашки",
    price: 3990,
    oldPrice: null,
    colors: ["Молочный", "Голубой"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-shirt-2/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-shirt-2/700/900",
      "https://picsum.photos/seed/canva-shirt-2b/700/900"
    ],
    tag: "новинка",
    description:
      "100% лён плотного плетения. Мнётся — это его естественная фактура, а не недостаток: чем больше носите, тем лучше садится."
  },
  {
    id: "p10",
    title: "Юбка миди «Складка»",
    category: "Платья",
    price: 3490,
    oldPrice: 4290,
    colors: ["Чёрный", "Терракотовый"],
    sizes: ["S", "M", "L"],
    image: "https://picsum.photos/seed/canva-skirt-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-skirt-1/700/900",
      "https://picsum.photos/seed/canva-skirt-1b/700/900"
    ],
    tag: "скидка",
    description:
      "Плиссировка держится без глажки. Юбка средней длины — сидит на талии, не требует ремня."
  },
  {
    id: "p11",
    title: "Кардиган на пуговицах «Спокойствие»",
    category: "Свитеры",
    price: 4590,
    oldPrice: null,
    colors: ["Молочный", "Хаки"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-cardigan-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-cardigan-1/700/900",
      "https://picsum.photos/seed/canva-cardigan-1b/700/900"
    ],
    tag: null,
    description:
      "Тонкая вязка, застёжка на роговые пуговицы. Хорошо работает как третий слой в прохладную погоду."
  },
  {
    id: "p12",
    title: "Шарф шерстяной «Кромка»",
    category: "Аксессуары",
    price: 1890,
    oldPrice: null,
    colors: ["Хаки", "Серый меланж", "Чёрный"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://picsum.photos/seed/canva-scarf-1/700/900",
    gallery: [
      "https://picsum.photos/seed/canva-scarf-1/700/900",
      "https://picsum.photos/seed/canva-scarf-1b/700/900"
    ],
    tag: null,
    description:
      "Мягкая шерсть, необработанный край. Единый размер — длины хватает и на простой узел, и на двойную обмотку."
  }
];

const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];
const ALL_SIZES = ["S", "M", "L", "XL"];
const ALL_COLORS = [...new Set(PRODUCTS.flatMap((p) => p.colors))];

function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function formatPrice(value) {
  return value.toLocaleString("ru-RU") + " с";
}
