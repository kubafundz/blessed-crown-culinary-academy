
"use client";

import { useEffect, useState } from "react";

const whatsappNumber = "2349061994846";

const foodCollections = [
  {
    title: "Nigerian Dishes",
    subtitle: "Authentic Nigerian flavours and traditional favourites.",
    dishes: [
      { name: "Nigerian Jollof Rice", description: "Party-style jollof rice with rich traditional flavour.", image: "photo-1516684732162-798a0062be99" },
      { name: "Nigerian Fried Rice", description: "Colourful fried rice prepared with vegetables and seasoning.", image: "photo-1603133872878-684f208fb84b" },
      { name: "Ofada Rice and Ayamase", description: "Local Ofada rice served with delicious green pepper sauce.", image: "photo-1547592180-85f173990554" },
      { name: "Egusi Soup and Pounded Yam", description: "A Nigerian classic with rich melon-seed soup.", image: "photo-1547592180-85f173990554" },
      { name: "Efo Riro", description: "Traditional vegetable soup with a rich, savoury taste.", image: "photo-1547592180-85f173990554" },
      { name: "Nigerian Pepper Soup", description: "A comforting, spicy Nigerian soup.", image: "photo-1547592180-85f173990554" },
      { name: "Beans and Plantain", description: "Well-cooked beans served with sweet fried plantain.", image: "photo-1516684732162-798a0062be99" },
      { name: "Yam Porridge", description: "Delicious yam porridge prepared with vegetables and spices.", image: "photo-1547592180-85f173990554" },
      { name: "Moi Moi", description: "Steamed bean pudding, a Nigerian favourite.", image: "photo-1547592180-85f173990554" },
      { name: "Pounded Yam and Vegetable Soup", description: "Soft pounded yam served with traditional vegetable soup.", image: "photo-1547592180-85f173990554" },
    ],
  },
  {
    title: "Intercontinental Dishes",
    subtitle: "International meals prepared with style and flavour.",
    dishes: [
      { name: "Spaghetti Bolognese", description: "Pasta served with a rich tomato and meat sauce.", image: "photo-1551183053-bf91a1d81141" },
      { name: "Chicken Alfredo Pasta", description: "Creamy pasta served with chicken.", image: "photo-1473093295043-cdd812d0e601" },
      { name: "Lasagna", description: "Layered pasta with savoury filling and cheese.", image: "photo-1574894709920-11b28e7367e3" },
      { name: "Grilled Chicken and Chips", description: "Seasoned grilled chicken served with crispy chips.", image: "photo-1532550907401-a500c9a57435" },
      { name: "Beef Steak", description: "A delicious steak-style meal with sides.", image: "photo-1546833999-b9f581a1996d" },
      { name: "Chicken Burger", description: "A satisfying burger with chicken and fresh toppings.", image: "photo-1568901346375-23c9450c58cd" },
      { name: "Pizza", description: "A delicious pizza with generous toppings.", image: "photo-1513104890138-7c749659a591" },
      { name: "Seafood Platter", description: "A selection of seafood-inspired favourites.", image: "photo-1559737558-2f5a35f4523b" },
      { name: "Grilled Fish", description: "Seasoned fish prepared for a delicious meal.", image: "photo-1519708227418-c8fd9a32b7a2" },
      { name: "Fresh Chicken Salad", description: "A fresh salad with chicken and vegetables.", image: "photo-1512621776951-a57141f2eefd" },
    ],
  },
  {
    title: "Cakes and Pastries",
    subtitle: "Beautiful treats for birthdays, weddings and special occasions.",
    dishes: [
      { name: "Birthday Cake", description: "A celebration cake for birthdays and special moments.", image: "photo-1578985545062-69928b1d9587" },
      { name: "Wedding Cake", description: "Elegant cake inspiration for wedding celebrations.", image: "photo-1535254973040-607b474cb50d" },
      { name: "Chocolate Cake", description: "Rich chocolate cake for chocolate lovers.", image: "photo-1606313564200-e75d5e30476c" },
      { name: "Red Velvet Cake", description: "A beautiful red velvet cake with creamy frosting.", image: "photo-1586788680434-30d324b2d46f" },
      { name: "Vanilla Cupcakes", description: "Soft cupcakes with beautiful toppings.", image: "photo-1486427944299-d1955d23e34d" },
      { name: "Fruit Cake", description: "A classic fruit cake for celebrations and gifting.", image: "photo-1607478900766-efe13248b125" },
      { name: "Doughnuts", description: "Soft, sweet doughnuts with delicious toppings.", image: "photo-1551024506-0bccd828d307" },
      { name: "Meat Pie", description: "Golden pastry filled with savoury meat filling.", image: "photo-1608198093002-ad4e005484c1" },
    ],
  },
  {
    title: "Snacks and Small Chops",
    subtitle: "Perfect bites for parties, events and everyday enjoyment.",
    dishes: [
      { name: "Puff-Puff", description: "Soft and fluffy Nigerian puff-puff.", image: "photo-1603532648955-039310d9ed75" },
      { name: "Samosa", description: "Crispy pastry snacks with savoury filling.", image: "photo-1601050690597-df0568f70950" },
      { name: "Spring Rolls", description: "Crispy rolls with delicious filling.", image: "photo-1544025162-d76694265947" },
      { name: "Sausage Rolls", description: "Flaky pastry wrapped around savoury sausage filling.", image: "photo-1509440159596-0249088772ff" },
      { name: "Chin Chin", description: "Crunchy Nigerian sweet snack.", image: "photo-1599599810694-b5ac4ddc5d9b" },
      { name: "Fish Rolls", description: "Delicious pastry snacks with fish filling.", image: "photo-1509440159596-0249088772ff" },
      { name: "Nigerian Buns", description: "Golden, tasty Nigerian buns.", image: "photo-1603532648955-039310d9ed75" },
      { name: "Small Chops Platter", description: "A party-style selection of assorted small chops.", image: "photo-1544025162-d76694265947" },
      { name: "Chicken Skewers", description: "Seasoned chicken bites served on skewers.", image: "photo-1529692236671-f1f6cf9683ba" },
      { name: "Meat Skewers", description: "Savoury meat bites for gatherings and events.", image: "photo-1529692236671-f1f6cf9683ba" },
    ],
  },
  {
    title: "Desserts and Refreshments",
    subtitle: "Sweet treats and refreshing options to complete every meal.",
    dishes: [
      { name: "Fruit Parfait", description: "Layers of fruit, yoghurt and delicious toppings.", image: "photo-1488477181946-6428a0291777" },
      { name: "Chocolate Brownies", description: "Rich chocolate brownies for dessert lovers.", image: "photo-1606313564200-e75d5e30476c" },
      { name: "Cheesecake", description: "Creamy cheesecake served as a sweet treat.", image: "photo-1533134242443-d4fd215305ad" },
      { name: "Cookies", description: "Freshly baked cookies for any occasion.", image: "photo-1499636136210-6f4ee915583e" },
      { name: "Milkshake", description: "A chilled, creamy milkshake.", image: "photo-1572490122747-3968b75cc699" },
      { name: "Fresh Fruit Juice", description: "Refreshing fruit drink inspiration.", image: "photo-1622597467836-f3285f2131b8" },
      { name: "Smoothies", description: "Refreshing blended fruit drinks.", image: "photo-1505252585461-04db1eb84625" },
      { name: "Chocolate Pudding", description: "A smooth and sweet chocolate dessert.", image: "photo-1488477181946-6428a0291777" },
    ],
  },
];

const courses = [
  {
    title: "Professional Culinary Training",
    description: "Develop practical cooking skills and professional kitchen confidence.",
  },
  {
    title: "Pastry and Baking",
    description: "Learn cake preparation, baking techniques, pastry making and decoration.",
  },
  {
    title: "African Cuisine",
    description: "Explore traditional African dishes, ingredients and cooking methods.",
  },
];

const foodOrderLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello Blessed Crown Culinary Academy. I would like to make a food order. Please share your available menu and prices."
)}`;

const cateringLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello Blessed Crown Culinary Academy. I am interested in your catering services. Please share your packages and details."
)}`;

const trainingLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello Blessed Crown Culinary Academy. I am interested in culinary training. Please share your available courses, fees and enrolment details."
)}`;

export default function Home() {
  const [selectedFood, setSelectedFood] = useState<{
    name: string;
    description: string;
    image: string;
  } | null>(null);

  useEffect(() => {
    if (!selectedFood) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedFood(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedFood]);

  return (
    <main className="min-h-screen bg-[#100e0b] text-[#f8f1e5]">
      <div className="bg-[#c8a45d] px-4 py-2 text-center text-xs font-semibold tracking-[0.2em] text-[#17120a] sm:text-sm">
        WHERE CULINARY EXCELLENCE MEETS ROYAL TASTE
      </div>

      <header className="sticky top-0 z-40 border-b border-[#c8a45d]/20 bg-[#100e0b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c8a45d] text-2xl text-[#d8b66e]">
              ♛
            </div>
            <div>
              <p className="text-lg font-bold tracking-[0.12em] text-[#e2c27e]">
                BCCA
              </p>
              <p className="text-[9px] tracking-[0.16em] text-[#c8bda9]">
                BLESSED CROWN CULINARY ACADEMY
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-[#e8dfd0] md:flex">
            <a href="#home" className="transition hover:text-[#d8b66e]">Home</a>
            <a href="#food" className="transition hover:text-[#d8b66e]">Our Food</a>
            <a href="#academy" className="transition hover:text-[#d8b66e]">Academy</a>
            <a href="#about" className="transition hover:text-[#d8b66e]">About Us</a>
            <a href="#contact" className="transition hover:text-[#d8b66e]">Contact</a>
          </nav>

          <a
            href={foodOrderLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#c8a45d] px-5 py-3 text-xs font-bold tracking-wider text-[#17120a] transition hover:bg-[#e3c681]"
          >
            ORDER NOW
          </a>
        </div>
      </header>

      <section
        id="home"
        className="relative flex min-h-[650px] items-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(12,10,8,.95), rgba(12,10,8,.65), rgba(12,10,8,.35)), url('https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1800&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-28">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.35em] text-[#d8b66e]">
              WELCOME TO BCCA
            </p>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
              Where Every Meal
              <span className="block text-[#d8b66e]">Tells a Royal Story.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#e3d9c9] sm:text-lg">
              Discover delicious Nigerian and intercontinental dishes,
              beautifully prepared cakes, pastries and snacks. Learn the art
              of cooking with our culinary training programmes.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#food"
                className="rounded-full bg-[#c8a45d] px-8 py-4 text-sm font-bold tracking-wider text-[#17120a] transition hover:bg-[#e3c681]"
              >
                EXPLORE OUR FOOD
              </a>
              <a
                href="#academy"
                className="rounded-full border border-[#d8b66e] px-8 py-4 text-sm font-bold tracking-wider text-[#f8f1e5] transition hover:bg-[#d8b66e] hover:text-[#17120a]"
              >
                JOIN THE ACADEMY
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#c8a45d]/20 bg-[#19150f]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-9 text-center sm:grid-cols-3">
          <div>
            <p className="text-2xl text-[#d8b66e]">♛</p>
            <h3 className="mt-2 font-semibold">Quality Food</h3>
            <p className="mt-1 text-sm text-[#b9ad9b]">Delicious food experiences</p>
          </div>
          <div>
            <p className="text-2xl text-[#d8b66e]">✦</p>
            <h3 className="mt-2 font-semibold">Catering Services</h3>
            <p className="mt-1 text-sm text-[#b9ad9b]">Food for your special occasions</p>
          </div>
          <div>
            <p className="text-2xl text-[#d8b66e]">✧</p>
            <h3 className="mt-2 font-semibold">Culinary Academy</h3>
            <p className="mt-1 text-sm text-[#b9ad9b]">Learn practical cooking skills</p>
          </div>
        </div>
      </section>

      <section id="food" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.35em] text-[#d8b66e]">
            OUR FOOD COLLECTION
          </p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
            A Taste for Every Occasion
          </h2>
          <p className="mt-5 leading-7 text-[#b9ad9b]">
            Explore our food inspiration, from Nigerian favourites to
            international cuisine, celebration cakes, snacks and desserts.
            Select any picture to view its full details and place an order.
          </p>
        </div>

        {foodCollections.map((collection) => (
          <div key={collection.title} className="mb-20">
            <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#c8a45d]/25 pb-5 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-2xl font-semibold text-[#e1c17d] sm:text-3xl">
                  {collection.title}
                </h3>
                <p className="mt-2 text-sm text-[#b9ad9b]">
                  {collection.subtitle}
                </p>
              </div>
              <span className="text-xs tracking-widest text-[#c8a45d]">
                {collection.dishes.length} FOOD IDEAS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {collection.dishes.map((dish) => {
                const imageUrl = `https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=900&q=85`;

                const enquiryLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello Blessed Crown Culinary Academy. I am interested in ordering ${dish.name}. Please share availability and price.`
                )}`;

                return (
                  <article
                    key={dish.name}
                    className="group overflow-hidden rounded-xl border border-[#c8a45d]/15 bg-[#1b1711] transition duration-300 hover:-translate-y-1 hover:border-[#c8a45d]/60"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedFood({
                          name: dish.name,
                          description: dish.description,
                          image: imageUrl,
                        })
                      }
                      aria-label={`View details for ${dish.name}`}
                      className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#292117] text-left"
                      style={{
                        backgroundImage: `url("${imageUrl}")`,
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                      }}
                    >
                      <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-xs font-bold tracking-[0.2em] text-white opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                        VIEW FOOD DETAILS
                      </span>
                    </button>

                    <div className="p-5">
                      <h4 className="text-lg font-semibold text-[#f1dfbc]">
                        {dish.name}
                      </h4>
                      <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#b9ad9b]">
                        {dish.description}
                      </p>
                      <a
                        href={enquiryLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#d8b66e] transition hover:text-white"
                      >
                        ENQUIRE ON WHATSAPP <span>→</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}

        <div className="mt-8 rounded-2xl border border-[#c8a45d]/30 bg-[#1b1711] px-6 py-10 text-center sm:px-12">
          <h3 className="text-2xl font-semibold text-[#e1c17d]">
            Planning an Event or Placing an Order?
          </h3>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#b9ad9b]">
            Contact our team to discuss food orders, cakes, small chops and
            catering enquiries.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href={foodOrderLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#c8a45d] px-7 py-4 text-sm font-bold text-[#17120a] hover:bg-[#e3c681]"
            >
              PLACE AN ORDER
            </a>
            <a
              href={cateringLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#c8a45d] px-7 py-4 text-sm font-bold text-[#f8f1e5] hover:bg-[#c8a45d] hover:text-[#17120a]"
            >
              REQUEST CATERING
            </a>
          </div>
        </div>
      </section>

      <section id="academy" className="bg-[#19150f] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div
            className="min-h-[430px] rounded-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1100&q=85')",
            }}
          />
          <div>
            <p className="text-xs font-bold tracking-[0.35em] text-[#d8b66e]">
              BCCA CULINARY ACADEMY
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              Turn Your Passion for Food Into a Skill.
            </h2>
            <p className="mt-6 leading-8 text-[#b9ad9b]">
              Discover the art of cooking, baking and food presentation.
              Our academy is designed to help aspiring culinary professionals
              build their confidence and develop practical kitchen skills.
            </p>

            <div className="mt-8 space-y-6">
              {courses.map((course, index) => (
                <div key={course.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c8a45d] text-[#d8b66e]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#e1c17d]">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#b9ad9b]">
                      {course.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={trainingLink}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex rounded-full bg-[#c8a45d] px-8 py-4 text-sm font-bold tracking-wider text-[#17120a] transition hover:bg-[#e3c681]"
            >
              ENQUIRE ABOUT TRAINING
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-2xl border border-[#c8a45d]/30 bg-[#1b1711] px-6 py-16 text-center sm:px-12">
          <p className="text-xs font-bold tracking-[0.35em] text-[#d8b66e]">
            YOUR CULINARY JOURNEY STARTS HERE
          </p>
          <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
            Learn. Create. Cook. Excel.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#b9ad9b]">
            Take the next step towards developing your culinary skills.
            Contact Blessed Crown Culinary Academy for training and
            enrolment enquiries.
          </p>
          <a
            href={trainingLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex rounded-full bg-[#c8a45d] px-9 py-4 text-sm font-bold tracking-wider text-[#17120a] transition hover:bg-[#e3c681]"
          >
            START YOUR ENROLMENT ENQUIRY
          </a>
        </div>
      </section>

      <section id="about" className="border-t border-[#c8a45d]/20 bg-[#19150f] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.35em] text-[#d8b66e]">
              ABOUT BCCA
            </p>
            <h2 className="mt-5 text-4xl font-semibold">
              A Passion for Culinary Excellence
            </h2>
            <p className="mt-6 leading-8 text-[#b9ad9b]">
              Blessed Crown Culinary Academy brings together food,
              creativity and culinary education. From food and catering
              enquiries to practical culinary learning, our vision is to
              celebrate great taste and develop culinary talent.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#c8a45d]/20 bg-[#100e0b] p-7">
              <p className="text-3xl text-[#d8b66e]">♛</p>
              <h3 className="mt-4 font-semibold">Excellence</h3>
              <p className="mt-2 text-sm leading-6 text-[#b9ad9b]">
                A commitment to quality and presentation.
              </p>
            </div>
            <div className="rounded-xl border border-[#c8a45d]/20 bg-[#100e0b] p-7">
              <p className="text-3xl text-[#d8b66e]">✦</p>
              <h3 className="mt-4 font-semibold">Creativity</h3>
              <p className="mt-2 text-sm leading-6 text-[#b9ad9b]">
                Celebrating food, flavour and imagination.
              </p>
            </div>
            <div className="rounded-xl border border-[#c8a45d]/20 bg-[#100e0b] p-7">
              <p className="text-3xl text-[#d8b66e]">✧</p>
              <h3 className="mt-4 font-semibold">Learning</h3>
              <p className="mt-2 text-sm leading-6 text-[#b9ad9b]">
                Building practical culinary knowledge.
              </p>
            </div>
            <div className="rounded-xl border border-[#c8a45d]/20 bg-[#100e0b] p-7">
              <p className="text-3xl text-[#d8b66e]">◇</p>
              <h3 className="mt-4 font-semibold">Hospitality</h3>
              <p className="mt-2 text-sm leading-6 text-[#b9ad9b]">
                Making every food experience special.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-[#c8a45d]/20 bg-[#100e0b]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold tracking-wider text-[#d8b66e]">
              BLESSED CROWN
            </h3>
            <p className="mt-1 text-xs tracking-[0.2em] text-[#b9ad9b]">
              CULINARY ACADEMY
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#b9ad9b]">
              Where Culinary Excellence Meets Royal Taste.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-[#e1c17d]">Explore</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#b9ad9b]">
              <a href="#food" className="hover:text-[#d8b66e]">Our Food</a>
              <a href="#academy" className="hover:text-[#d8b66e]">Culinary Training</a>
              <a href="#about" className="hover:text-[#d8b66e]">About Us</a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-[#e1c17d]">Contact Us</h3>
            <p className="mt-5 text-sm text-[#b9ad9b]">
              Abuja, Nigeria
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-[#d8b66e] hover:text-white"
            >
              WhatsApp: +234 906 199 4846
            </a>
            <a
              href={cateringLink}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block text-sm text-[#b9ad9b] hover:text-[#d8b66e]"
            >
              Catering enquiries →
            </a>
          </div>
        </div>
        <div className="border-t border-[#c8a45d]/15 px-6 py-6 text-center text-xs text-[#8e8270]">
          © 2026 Blessed Crown Culinary Academy. All rights reserved.
        </div>
      </footer>

      {selectedFood && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/95 p-4"
          onClick={() => setSelectedFood(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedFood.name}
        >
          <div
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[#c8a45d]/40 bg-[#19150f] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedFood(null)}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-3xl text-white transition hover:bg-[#c8a45d] hover:text-black"
              aria-label="Close food details"
            >
              ×
            </button>

            <div
              className="h-64 w-full bg-cover bg-center sm:h-[420px]"
              style={{
                backgroundImage: `url("${selectedFood.image}")`,
              }}
            />

            <div className="p-7 sm:p-10">
              <p className="text-xs font-bold tracking-[0.3em] text-[#d8b66e]">
                BCCA FOOD COLLECTION
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-[#e1c17d] sm:text-4xl">
                {selectedFood.name}
              </h2>

              <p className="mt-5 leading-8 text-[#c8bda9]">
                {selectedFood.description}
              </p>

              <div className="mt-7 rounded-xl border border-[#c8a45d]/20 bg-[#100e0b] p-5">
                <h3 className="font-semibold text-[#e1c17d]">
                  Interested in this food?
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#b9ad9b]">
                  Contact Blessed Crown Culinary Academy directly to enquire
                  about availability, pricing and ordering. Our team will
                  assist you with your enquiry on WhatsApp.
                </p>
              </div>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello Blessed Crown Culinary Academy. I would like to order ${selectedFood.name}. Please share availability and pricing.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#c8a45d] px-7 py-4 text-center text-sm font-bold tracking-wider text-[#17120a] transition hover:bg-[#e3c681] sm:w-auto"
              >
                ORDER THIS FOOD ON WHATSAPP →
              </a>

              <button
                type="button"
                onClick={() => setSelectedFood(null)}
                className="mt-4 block w-full text-center text-sm text-[#b9ad9b] transition hover:text-[#e1c17d] sm:text-left"
              >
                Continue exploring food
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
