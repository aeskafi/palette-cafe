export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'brunch' | 'desserts' | 'coffee' | 'tea' | 'bakeries';
  tags?: string[];
  calories?: number;
}

export const menuData: MenuItem[] = [
  // BRUNCH
  {
    id: 'br-1',
    name: 'Avocado Egg Toast',
    price: 4.00,
    description: 'Crushed organic avocado, poached eggs, heirloom cherry tomatoes, and microgreens on toasted artisanal sourdough.',
    category: 'brunch',
    tags: ['Vegetarian', 'Signature', 'Healthy'],
    calories: 380
  },
  {
    id: 'br-2',
    name: 'Spinach and Feta Quiche',
    price: 4.50,
    description: 'Flaky buttery crust filled with rich egg custard, baby spinach, and creamy feta cheese, baked to golden perfection.',
    category: 'brunch',
    tags: ['Vegetarian', 'Warm'],
    calories: 420
  },
  {
    id: 'br-3',
    name: 'Breakfast Burrito',
    price: 5.00,
    description: 'Scrambled farm eggs, crispy bacon, hash browns, cheddar, and house-made salsa verde wrapped in a warm flour tortilla.',
    category: 'brunch',
    tags: ['Warm', 'Hearty'],
    calories: 610
  },
  {
    id: 'br-4',
    name: 'Cheese Croissant',
    price: 4.50,
    description: 'Warm, flaky bakery croissant filled and topped with melted swiss and sharp white cheddar cheeses.',
    category: 'brunch',
    tags: ['Vegetarian', 'Warm', 'Quick bite'],
    calories: 340
  },
  {
    id: 'br-5',
    name: 'Veggie Omelette',
    price: 3.50,
    description: 'Three-egg fluffy omelette packed with sautéed bell peppers, onions, mushrooms, and spinach, served with side salad.',
    category: 'brunch',
    tags: ['Vegetarian', 'Healthy', 'Gluten-Free'],
    calories: 290
  },
  {
    id: 'br-6',
    name: 'Roast Chicken Sandwich',
    price: 4.50,
    description: 'Tender pulled roasted chicken, honey mustard, provolone cheese, and baby arugula on a toasted artisan ciabatta.',
    category: 'brunch',
    tags: ['Warm', 'Hearty'],
    calories: 520
  },
  {
    id: 'br-7',
    name: 'Pancake Stack',
    price: 4.50,
    description: 'A fluffy stack of three golden pancakes served with local maple syrup, fresh mixed berries, and whipped salted butter.',
    category: 'brunch',
    tags: ['Vegetarian', 'Sweet', 'Kids Favorite'],
    calories: 550
  },

  // DESSERTS
  {
    id: 'de-1',
    name: 'Cheesecake',
    price: 4.00,
    description: 'Creamy New York style cheesecake with a buttery graham cracker crust and a luscious strawberry coulis drizzle.',
    category: 'desserts',
    tags: ['Vegetarian', 'Sweet'],
    calories: 450
  },
  {
    id: 'de-2',
    name: 'Tiramisu',
    price: 4.50,
    description: 'Layers of espresso-dipped ladyfingers, velvety mascarpone cream, and a dusting of dark cocoa powder.',
    category: 'desserts',
    tags: ['Vegetarian', 'Signature', 'Sweet'],
    calories: 380
  },
  {
    id: 'de-3',
    name: 'Berry Pavlova',
    price: 5.00,
    description: 'Crispy, light French meringue shell, soft marshmallow center, topped with whipped vanilla cream and fresh seasonal berries.',
    category: 'desserts',
    tags: ['Gluten-Free', 'Sweet'],
    calories: 280
  },
  {
    id: 'de-4',
    name: 'Panna Cotta',
    price: 4.50,
    description: 'Silky smooth vanilla bean custard served chilled, topped with a tangy passion fruit glaze.',
    category: 'desserts',
    tags: ['Gluten-Free', 'Sweet'],
    calories: 310
  },
  {
    id: 'de-5',
    name: 'Crème Brûlée',
    price: 3.50,
    description: 'Rich custard base topped with a contrasting layer of hardened caramelized sugar, infused with real Madagascar vanilla.',
    category: 'desserts',
    tags: ['Gluten-Free', 'Vegetarian', 'Sweet'],
    calories: 340
  },
  {
    id: 'de-6',
    name: 'Fondant au Chocolat',
    price: 4.50,
    description: 'Warm chocolate lava cake with a molten center of premium dark chocolate, served with a scoop of vanilla bean gelato.',
    category: 'desserts',
    tags: ['Vegetarian', 'Warm', 'Sweet'],
    calories: 490
  },
  {
    id: 'de-7',
    name: 'Strawberry Tart',
    price: 5.50,
    description: 'Sweet pastry crust filled with rich crème pâtissière, beautifully arranged glazed strawberries, and toasted pistachios.',
    category: 'desserts',
    tags: ['Vegetarian', 'Sweet'],
    calories: 330
  },

  // COFFEE AND SPECIALTY DRINKS
  {
    id: 'co-1',
    name: 'Espresso',
    price: 4.00,
    description: 'Double shot of our house espresso, featuring a complex blend of rich dark chocolate and stone fruit notes with thick crema.',
    category: 'coffee',
    tags: ['Hot', 'Strong', 'Vegan'],
    calories: 5
  },
  {
    id: 'co-2',
    name: 'Americano',
    price: 4.50,
    description: 'Smooth and robust double shot of espresso diluted with hot filtered water, retaining the aroma of our house blend.',
    category: 'coffee',
    tags: ['Hot', 'Vegan'],
    calories: 10
  },
  {
    id: 'co-3',
    name: 'Latte',
    price: 5.00,
    description: 'A balance of rich espresso and creamy steamed milk, capped with a delicate layer of silky microfoam and latte art.',
    category: 'coffee',
    tags: ['Hot', 'Milk-based'],
    calories: 150
  },
  {
    id: 'co-4',
    name: 'Cappuccino',
    price: 4.50,
    description: 'Equal parts double espresso, steamed milk, and a thick, velvety layer of aerated milk foam, dusted with cocoa powder.',
    category: 'coffee',
    tags: ['Hot', 'Milk-based'],
    calories: 120
  },
  {
    id: 'co-5',
    name: 'Mocha',
    price: 3.50,
    description: 'A luxurious combination of house espresso, steamed milk, and premium dark chocolate sauce, topped with light whipped cream.',
    category: 'coffee',
    tags: ['Hot', 'Sweet', 'Milk-based'],
    calories: 290
  },
  {
    id: 'co-6',
    name: 'Iced Coffee',
    price: 4.00,
    description: 'Slow-steeped smooth cold brew served over crystal ice, bringing out naturally sweet chocolaty and nutty profiles.',
    category: 'coffee',
    tags: ['Iced', 'Refreshing', 'Vegan'],
    calories: 5
  },
  {
    id: 'co-7',
    name: 'Caramel Latte',
    price: 4.00,
    description: 'Classic rich espresso latte infused with our house-made buttery caramel syrup and finished with a golden caramel drizzle.',
    category: 'coffee',
    tags: ['Hot', 'Sweet', 'Milk-based'],
    calories: 230
  },
  {
    id: 'co-8',
    name: 'Vanilla Latte',
    price: 4.00,
    description: 'Smooth espresso latte infused with pure Madagascar vanilla extract, creating a cozy and aromatically sweet flavor profile.',
    category: 'coffee',
    tags: ['Hot', 'Sweet', 'Milk-based'],
    calories: 210
  },
  {
    id: 'co-9',
    name: 'Hazelnut Mocha',
    price: 4.00,
    description: 'Our chocolate mocha enhanced with sweet hazelnut syrup, combining nutty and chocolaty notes with rich espresso.',
    category: 'coffee',
    tags: ['Hot', 'Sweet', 'Nuts', 'Milk-based'],
    calories: 310
  },
  {
    id: 'co-10',
    name: 'Affogato',
    price: 4.00,
    description: 'A scoop of creamy artisanal vanilla bean gelato drowned in a hot, intense double shot of house espresso.',
    category: 'coffee',
    tags: ['Dessert-like', 'Cold & Hot', 'Signature'],
    calories: 190
  },
  {
    id: 'co-11',
    name: 'Hot Chocolate',
    price: 4.00,
    description: 'Creamy steamed whole milk blended with rich Belgian dark chocolate chunks, finished with toasted house marshmallows.',
    category: 'coffee',
    tags: ['Hot', 'Sweet', 'Caffeine-free'],
    calories: 320
  },

  // TEA & INFUSIONS
  {
    id: 'te-1',
    name: 'Earl Grey',
    price: 4.00,
    description: 'Premium organic black tea leaves infused with natural oil of bergamot, yielding citrusy and floral aromas.',
    category: 'tea',
    tags: ['Hot', 'Tea', 'Vegan'],
    calories: 0
  },
  {
    id: 'te-2',
    name: 'Chai Latte',
    price: 4.50,
    description: 'A warming spiced blend of black tea, cinnamon, ginger, cardamom, and clove, steamed with creamy milk and honey.',
    category: 'tea',
    tags: ['Hot', 'Spicy', 'Milk-based'],
    calories: 180
  },
  {
    id: 'te-3',
    name: 'Matcha Latte',
    price: 5.00,
    description: 'Ceremonial grade stone-ground Uji matcha whisked with warm water and combined with creamy steamed milk.',
    category: 'tea',
    tags: ['Hot', 'Superfood', 'Healthy'],
    calories: 130
  },
  {
    id: 'te-4',
    name: 'Milk Tea',
    price: 4.50,
    description: 'Classic high-mountain black tea brewed strong, mixed with condensed milk for a silky, sweetened creamy flavor.',
    category: 'tea',
    tags: ['Hot', 'Sweet', 'Traditional'],
    calories: 190
  },
  {
    id: 'te-5',
    name: 'Mint Bliss',
    price: 3.50,
    description: 'A refreshing organic blend of peppermint and spearmint leaves, caffeine-free and soothing for the digestion.',
    category: 'tea',
    tags: ['Hot', 'Caffeine-free', 'Vegan'],
    calories: 0
  },
  {
    id: 'te-6',
    name: 'Chamomile Calm',
    price: 4.00,
    description: 'Whole chamomile flowers blended with mild lemon balm and lavender for a calming, restorative herbal infusion.',
    category: 'tea',
    tags: ['Hot', 'Caffeine-free', 'Relaxing', 'Vegan'],
    calories: 0
  },
  {
    id: 'te-7',
    name: 'Lemon Ginger Zest',
    price: 3.50,
    description: 'A fiery, warming blend of fresh ginger root, dried lemongrass, and tart lemon peel, sweetened slightly with honey.',
    category: 'tea',
    tags: ['Hot', 'Immunity Boost', 'Healthy'],
    calories: 35
  },
  {
    id: 'te-8',
    name: 'Peach Iced Tea',
    price: 5.50,
    description: 'Brewed black tea shaken over ice with fresh peach puree, sliced ripe peaches, and a sprig of fresh sweet mint.',
    category: 'tea',
    tags: ['Iced', 'Refreshing', 'Sweet'],
    calories: 90
  },
  {
    id: 'te-9',
    name: 'Lemon Iced Tea',
    price: 3.50,
    description: 'Classic iced black tea blended with freshly squeezed lemon juice, light organic cane syrup, and a lemon wedge.',
    category: 'tea',
    tags: ['Iced', 'Refreshing', 'Vegan'],
    calories: 60
  },

  // FRESH BAKERIES & PASTRIES
  {
    id: 'ba-1',
    name: 'Classic Croissant',
    price: 4.00,
    description: 'All-butter traditional French pastry, rolled and layered to achieve a crispy golden crust and a soft, airy, layered interior.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Signature', 'Freshly Baked'],
    calories: 270
  },
  {
    id: 'ba-2',
    name: 'Almond Croissant',
    price: 4.50,
    description: 'Classic croissant filled with house frangipane (sweet almond paste), topped with toasted sliced almonds and powdered sugar.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Nuts', 'Sweet'],
    calories: 390
  },
  {
    id: 'ba-3',
    name: 'Pain au Chocolat',
    price: 5.00,
    description: 'Laminated croissant dough wrapped around two bars of premium semi-sweet dark chocolate, served warm.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Warm', 'Sweet'],
    calories: 310
  },
  {
    id: 'ba-4',
    name: 'Cinnamon Rolls',
    price: 4.50,
    description: 'Soft yeasted dough swirled with aromatic Ceylon cinnamon and brown sugar, topped with rich cream cheese frosting.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Sweet', 'Warm'],
    calories: 450
  },
  {
    id: 'ba-5',
    name: 'Blueberry Scones',
    price: 3.50,
    description: 'Tender, crumbly British-style scones folded with plump wild blueberries, finished with a sweet lemon glaze.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Freshly Baked'],
    calories: 320
  },
  {
    id: 'ba-6',
    name: 'Blueberry Muffins',
    price: 4.00,
    description: 'Moist and cakey muffins packed with fresh blueberries, topped with a crunchy buttery brown sugar streusel.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Sweet'],
    calories: 340
  },
  {
    id: 'ba-7',
    name: 'Chocolate Chip Cookie',
    price: 4.00,
    description: 'Crispy edges, chewy center cookie loaded with chunks of Belgian dark and milk chocolate, sprinkled with sea salt.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Signature'],
    calories: 280
  },
  {
    id: 'ba-8',
    name: 'Brownies',
    price: 3.50,
    description: 'Rich, fudgy chocolate brownie loaded with chocolate chunks, made with premium cocoa powder for an intense flavor.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Sweet'],
    calories: 360
  },
  {
    id: 'ba-9',
    name: 'Ice Cream Waffles',
    price: 4.50,
    description: 'Warm Belgian waffle dusted with powdered sugar, topped with vanilla gelato, fresh whipped cream, and chocolate syrup.',
    category: 'bakeries',
    tags: ['Vegetarian', 'Warm & Cold', 'Sweet'],
    calories: 510
  }
];
