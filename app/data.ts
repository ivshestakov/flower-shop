export interface Shop {
  id: string;
  name: string;
  tagline: string;
  address: string;
  district: string;
  rating: number;
  reviews: number;
  distance: string;
  priceLevel: number;
  hours: string;
  phone: string;
  site: string;
  desc: string;
  pin: { x: number; y: number };
  coords: [number, number];
  accent: string;
}

export const KYIV_CENTER: [number, number] = [50.4501, 30.5234];

export interface Bouquet {
  id: string;
  name: string;
  desc: string;
  price: number;
  size: string;
  flowers: string;
  bg: string;
}

export const SHOPS: Shop[] = [
  { id: 'kvitkova', name: 'Квіткова Майстерня', tagline: 'Авторські композиції', address: 'вул. Хрещатик, 22', district: 'Шевченківський',
    rating: 4.9, reviews: 1284, distance: '0.8 км', priceLevel: 2, hours: '08:00 – 22:00', phone: '+380 44 222 11 84', site: 'kvitkova.ua',
    desc: 'Маленька майстерня в центрі Києва. Працюємо з сезонними квітами від українських фермерів. Робимо букети, які пахнуть садом.',
    pin: { x: 0.52, y: 0.46 }, coords: [50.4467, 30.5246], accent: 'peach' },
  { id: 'oranzh', name: 'Оранж & Півонія', tagline: 'Європейський флористичний стиль', address: 'вул. Велика Васильківська, 14',
    district: 'Печерський', rating: 4.8, reviews: 942, distance: '1.4 км', priceLevel: 3, hours: '09:00 – 21:00',
    phone: '+380 44 333 22 50', site: 'oranzh.com.ua',
    desc: 'Бутік з акцентом на рідкісні сорти півоній, ранункулюсів та садових троянд. Доставка від 30 хв.',
    pin: { x: 0.48, y: 0.55 }, coords: [50.4376, 30.5191], accent: 'peach' },
  { id: 'sad', name: 'Сад на Подолі', tagline: 'Польові та локальні квіти', address: 'вул. Сагайдачного, 8', district: 'Поділ',
    rating: 4.7, reviews: 612, distance: '2.6 км', priceLevel: 1, hours: '09:00 – 20:00',
    phone: '+380 44 425 17 03', site: 'sad-podil.ua',
    desc: 'Прості, природні букети. Багато ромашок, лаванди, гілок. Підходить для тих, хто не любить «глянцевих» композицій.',
    pin: { x: 0.42, y: 0.30 }, coords: [50.4625, 30.5170], accent: 'peach' },
  { id: 'flora', name: 'Flora Studio', tagline: 'Мінімалізм та одна квітка', address: 'вул. Лютеранська, 4', district: 'Печерський',
    rating: 4.9, reviews: 388, distance: '1.1 км', priceLevel: 3, hours: '10:00 – 20:00',
    phone: '+380 44 287 99 12', site: 'flora.studio',
    desc: 'Одна квітка — один букет. Фірмова японська обгортка. Не приймаємо понад 5 замовлень на день.',
    pin: { x: 0.56, y: 0.50 }, coords: [50.4453, 30.5274], accent: 'peach' },
  { id: 'rosa', name: 'Rosa Botanica', tagline: 'Класика й троянди', address: 'вул. Антоновича, 102', district: 'Голосіївський',
    rating: 4.6, reviews: 1521, distance: '3.4 км', priceLevel: 2, hours: '08:00 – 23:00',
    phone: '+380 44 521 04 88', site: 'rosa.kiev.ua',
    desc: 'Великий салон з класичними букетами, троянди 80 см. 24/7 на вихідних.',
    pin: { x: 0.50, y: 0.68 }, coords: [50.4244, 30.5087], accent: 'peach' },
  { id: 'pivonia', name: 'Півонія Bar', tagline: 'Концепт-простір з кавою', address: 'вул. Січових Стрільців, 77', district: 'Шевченківський',
    rating: 4.8, reviews: 504, distance: '1.9 км', priceLevel: 2, hours: '09:00 – 22:00',
    phone: '+380 44 484 00 22', site: 'pivonia.bar',
    desc: 'Магазин і кав\'ярня під одним дахом. Купуй квіти — отримуй каву в подарунок.',
    pin: { x: 0.62, y: 0.40 }, coords: [50.4521, 30.4925], accent: 'peach' },
  { id: 'lyl', name: 'Lily Atelier', tagline: 'Весільна флористика', address: 'вул. Інститутська, 16', district: 'Печерський',
    rating: 5.0, reviews: 217, distance: '1.3 км', priceLevel: 3, hours: '10:00 – 19:00',
    phone: '+380 44 254 11 19', site: 'lily-atelier.com',
    desc: 'Весільні букети, оформлення майданчиків. Ательє за попереднім записом.',
    pin: { x: 0.58, y: 0.43 }, coords: [50.4480, 30.5325], accent: 'peach' },
  { id: 'tulip', name: 'Tulip & Co', tagline: 'Голландські тюльпани', address: 'вул. Львівська, 14', district: 'Святошинський',
    rating: 4.5, reviews: 803, distance: '5.1 км', priceLevel: 1, hours: '08:00 – 21:00',
    phone: '+380 44 401 50 02', site: 'tulipco.ua',
    desc: 'Тюльпани прямо з аукціону Алсмера. У сезон — від 25 ₴ за стебло.',
    pin: { x: 0.30, y: 0.42 }, coords: [50.4659, 30.4218], accent: 'peach' },
  { id: 'wild', name: 'Wild Flower', tagline: 'Сухоцвіти та евкаліпт', address: 'вул. Олеся Гончара, 36', district: 'Шевченківський',
    rating: 4.7, reviews: 296, distance: '1.7 км', priceLevel: 2, hours: '11:00 – 20:00',
    phone: '+380 44 234 67 90', site: 'wildflower.kyiv.ua',
    desc: 'Букети, які не вмирають. Сухоцвіти, пампасна трава, евкаліпт. Інтер\'єрні композиції.',
    pin: { x: 0.66, y: 0.48 }, coords: [50.4540, 30.5043], accent: 'peach' },
  { id: 'monobukett', name: 'Monobouquet', tagline: 'Букети з одного сорту', address: 'вул. Кирилівська, 1', district: 'Поділ',
    rating: 4.6, reviews: 451, distance: '3.0 км', priceLevel: 2, hours: '09:00 – 21:00',
    phone: '+380 44 463 98 01', site: 'monobouquet.ua',
    desc: 'Тільки моно-букети: 51 ромашка, 25 ранункулюсів, 101 троянда. Без надмірності.',
    pin: { x: 0.36, y: 0.26 }, coords: [50.4716, 30.5073], accent: 'peach' },
  { id: 'bloom', name: 'Bloom Room', tagline: 'Доставка за 30 хв', address: 'вул. Гетьмана Скоропадського, 5', district: 'Печерський',
    rating: 4.8, reviews: 1102, distance: '2.0 км', priceLevel: 2, hours: 'цілодобово',
    phone: '+380 44 200 30 30', site: 'bloomroom.kyiv',
    desc: 'Працюємо 24/7. Кур\'єри на електросамокатах. Швидка доставка по центру.',
    pin: { x: 0.46, y: 0.62 }, coords: [50.4348, 30.5225], accent: 'peach' },
  { id: 'flo', name: 'FLO', tagline: 'Авангардна флористика', address: 'вул. Жилянська, 110', district: 'Голосіївський',
    rating: 4.9, reviews: 178, distance: '2.8 км', priceLevel: 3, hours: '11:00 – 21:00',
    phone: '+380 44 287 14 02', site: 'flo.studio',
    desc: 'Скульптурні композиції, нестандартні форми. Колаборації з художниками.',
    pin: { x: 0.40, y: 0.58 }, coords: [50.4365, 30.4910], accent: 'peach' },
];

export const BOUQUETS: Bouquet[] = [
  { id: 'b1', name: 'Тиха неділя', desc: 'Півонії, ранункулюси, евкаліпт', price: 1450, size: 'M', flowers: 'Півонії · Ранункулюси · Евкаліпт', bg: 'linear-gradient(160deg,#FFE0CC 0%,#FFC8A8 60%,#FFB890 100%)' },
  { id: 'b2', name: 'Місто на сонці', desc: 'Садові троянди, гілки, шавлія', price: 1980, size: 'L', flowers: 'Садові троянди · Шавлія · Гілки оливи', bg: 'linear-gradient(150deg,#FFEAD6 0%,#FFD4B0 60%,#FFA877 100%)' },
  { id: 'b3', name: 'Поле о шостій', desc: 'Польові ромашки, лаванда', price: 890, size: 'S', flowers: 'Ромашки · Лаванда · Дикі трави', bg: 'linear-gradient(170deg,#FFF3E2 0%,#FFD8B5 50%,#E8B58A 100%)' },
  { id: 'b4', name: 'Білий день', desc: 'Тільки білі квіти', price: 2200, size: 'L', flowers: 'Білі півонії · Лізіантус · Гіпсофіла', bg: 'linear-gradient(135deg,#FFF6EC 0%,#F5DCC0 60%,#E8B89A 100%)' },
  { id: 'b5', name: 'Ранункулюс соло', desc: '15 ранункулюсів одного сорту', price: 1100, size: 'M', flowers: '15 ранункулюсів · Папір крафт', bg: 'linear-gradient(145deg,#FFE4D2 0%,#FFC59A 50%,#F39E6B 100%)' },
  { id: 'b6', name: 'Подаруй гілку', desc: 'Сезонні квітучі гілки', price: 690, size: 'S', flowers: 'Квітучі гілки · Жасмин', bg: 'linear-gradient(160deg,#FFEEDB 0%,#FFD0A2 60%,#E89C68 100%)' },
];
