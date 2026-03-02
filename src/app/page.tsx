import { ProductList } from "@/components/catalog/ProductList";
import type { Product } from "@/types/product";

const products: Product[] = [
  {
    id: 1,
    name: "Котёнок Персик",
    description:
      "Ласковый рыжий котёнок, любит внимание и мурчит от любого поглаживания. Возраст: 2 месяца.",
    category: "Котята",
    price: 12000,
    iconPath: "/017afafa366c4291391dd454b35b0c99.jpg"
  },
  {
    id: 2,
    name: "Котёнок Снежок",
    description:
      "Белоснежный исследователь: смелый, любопытный, быстро привыкает к людям. Возраст: 3 месяца.",
    category: "Котята",
    price: 14000,
    iconPath: "/2f45de9c9732a889fa4530f6f4e140d4.jpg"
  },
  {
    id: 3,
    name: "Котёнок Уголёк",
    description:
      "Чёрный, как ночь, и такой же тихий: любит лежать рядом и наблюдать. Возраст: 2,5 месяца.",
    category: "Котята",
    price: 12500,
    iconPath: "/3902b2b280ed13d928cebf02fbf876f9.jpg",
  },
  {
    id: 4,
    name: "Котёнок Луна",
    description:
      "Нежная девочка с большими глазами: любит спать на руках и аккуратно играть. Возраст: 2 месяца.",
    category: "Котята",
    price: 13000,
    iconPath: "/42dfcadbf61a15e694c49fe137bb8442.jpg",
  },
  {
    id: 5,
    name: "Котёнок Бублик",
    description:
      "Круглые щёки и бесконечный запас энергии: гоняет мячики и любит шуршащие игрушки. Возраст: 3 месяца.",
    category: "Котята",
    price: 15000,
    iconPath: "/43763692006c627620e3ec693fd28052.jpg"
  },
  {
    id: 6,
    name: "Котёнок Плюша",
    description:
      "Мягкая «плюшевая» шерсть и спокойный характер: идеально для семьи и квартиры. Возраст: 2 месяца.",
    category: "Котята",
    price: 13500,
    iconPath: "/462374099df69b1ae64e5d188f28fbf1.jpg",
  },
  {
    id: 7,
    name: "Котёнок Фокс",
    description:
      "Хитрый взгляд и быстрые лапы: обожает игры, но по вечерам становится очень ласковым. Возраст: 3 месяца.",
    category: "Котята",
    price: 14500,
    iconPath: "/57cc900cbd94d9e7c59f5a092f432c8a.jpg",
  },
  {
    id: 8,
    name: "Котёнок Пятнышко",
    description:
      "Озорной котёнок с пятнышками: общительный, быстро обучается и любит «разговаривать». Возраст: 2,5 месяца.",
    category: "Котята",
    price: 12800,
    iconPath: "/78d1ecc1595341c97053d89332de87c1.jpg",
  },
  {
    id: 9,
    name: "Котёнок Карамель",
    description:
      "Трёхцветная красавица: аккуратная, нежная, любит тёплые пледы и тихие игры. Возраст: 2 месяца.",
    category: "Котята",
    price: 13800,
    iconPath: "/7974cf2f03f5ecdb97c31fe113f0cfd6.jpg",
  },
  {
    id: 10,
    name: "Котёнок Марс",
    description:
      "Любит быть рядом с человеком: ходит «хвостиком», встречает у двери и мурлычет. Возраст: 3 месяца.",
    category: "Котята",
    price: 14200,
    iconPath: "/972d0794d6cfa2e198b966a442e9001c.jpg",
  },
  {
    id: 11,
    name: "Котёнок Туман",
    description:
      "Серо-голубой «туманчик»: спокойный, нежный и очень контактный. Возраст: 2,5 месяца.",
    category: "Котята",
    price: 13300,
    iconPath: "/c10ba7a9c96f0c3d9c11379e5f3914cd.jpg",
  },
  {
    id: 12,
    name: "Котёнок Орео",
    description:
      "Чёрно-белый малыш: игривый, дружелюбный, отлично ладит с детьми. Возраст: 2 месяца.",
    category: "Котята",
    price: 13600,
    iconPath: "/fee107dc2233b86eac5d926831540f47.jpg"
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white py-12 text-zinc-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-xl font-bold text-zinc-800 sm:text-2xl">
            Каталог котят
          </h1>
        </header>

        <ProductList products={products} />
      </main>
    </div>
  );
}
