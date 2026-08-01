const fs = require('fs');
const path = './src/data/products.ts';
let content = fs.readFileSync(path, 'utf8');

const newProducts = `
  {
    id: 'noon-cow-jelly-cherry',
    name: 'Noon Cow Jelly - Cherry',
    arabicName: 'نون كاو جيلي - كرز',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Delicious cherry flavored jelly dessert mix.',
    arabicDescription: 'خليط حلوى الجيلي بنكهة الكرز اللذيذة.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_cherry_1785397463759.jpg'
  },
  {
    id: 'noon-cow-jelly-raspberry',
    name: 'Noon Cow Jelly - Raspberry',
    arabicName: 'نون كاو جيلي - توت العليق',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Sweet and tart raspberry flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي بنكهة توت العليق الحلوة واللاذعة.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_raspberry_1785397476727.jpg'
  },
  {
    id: 'noon-cow-jelly-orange',
    name: 'Noon Cow Jelly - Orange',
    arabicName: 'نون كاو جيلي - برتقال',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Refreshing orange flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي المنعشة بنكهة البرتقال.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_orange_1785397488189.jpg'
  },
  {
    id: 'noon-cow-jelly-lemon',
    name: 'Noon Cow Jelly - Lemon',
    arabicName: 'نون كاو جيلي - ليمون',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Zesty lemon flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي بنكهة الليمون المنعشة.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_lemon_1785397499529.jpg'
  },
  {
    id: 'noon-cow-jelly-lime',
    name: 'Noon Cow Jelly - Lime',
    arabicName: 'نون كاو جيلي - لايم',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Tangy lime flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي بنكهة اللايم اللاذعة.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_lime_1785397511349.jpg'
  },
  {
    id: 'noon-cow-jelly-banana',
    name: 'Noon Cow Jelly - Banana',
    arabicName: 'نون كاو جيلي - موز',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Sweet and creamy banana flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي بنكهة الموز الحلوة.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_banana_1785397529448.jpg'
  },
  {
    id: 'noon-cow-jelly-tooti-fruity',
    name: 'Noon Cow Jelly - Tooti Fruity',
    arabicName: 'نون كاو جيلي - توتي فروتي',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Fun and fruity tooti fruity flavored jelly.',
    arabicDescription: 'حلوى الجيلي بنكهة الفواكه المشكلة (توتي فروتي).',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_tooti_fruity_1785397541399.jpg'
  },
  {
    id: 'noon-cow-jelly-strawberry-banana',
    name: 'Noon Cow Jelly - Strawberry & Banana',
    arabicName: 'نون كاو جيلي - فراولة وموز',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Classic strawberry and banana combination jelly.',
    arabicDescription: 'مزيج كلاسيكي من حلوى الجيلي بنكهة الفراولة والموز.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_strawberry_banana_1785397552628.jpg'
  },
  {
    id: 'noon-cow-jelly-apple',
    name: 'Noon Cow Jelly - Apple',
    arabicName: 'نون كاو جيلي - تفاح',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Crisp apple flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي بنكهة التفاح المنعشة.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_apple_1785397564872.jpg'
  },
  {
    id: 'noon-cow-jelly-pineapple',
    name: 'Noon Cow Jelly - Pineapple',
    arabicName: 'نون كاو جيلي - أناناس',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Tropical pineapple flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي الاستوائية بنكهة الأناناس.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_pineapple_1785397574445.jpg'
  },
  {
    id: 'noon-cow-jelly-pomegranate',
    name: 'Noon Cow Jelly - Pomegranate',
    arabicName: 'نون كاو جيلي - رمان',
    brand: 'noon',
    category: 'desserts_jellies',
    tag: 'NEW',
    description: 'Rich pomegranate flavored jelly dessert.',
    arabicDescription: 'حلوى الجيلي الغنية بنكهة الرمان.',
    sizes: ['85g'],
    msrp: '$1.20',
    image: '/src/assets/images/cow_jelly_pomegranate_1785397588625.jpg'
  },
  {
    id: 'noon-ready-cream-vanilla',
    name: 'Noon Ready Made Cream - Vanilla',
    arabicName: 'نون كريمة جاهزة - فانيلا',
    brand: 'noon',
    category: 'supreme_mix',
    tag: 'READY TO USE',
    description: 'Smooth and rich ready-made vanilla cream for desserts and pastries.',
    arabicDescription: 'كريمة فانيلا جاهزة للاستخدام للحلويات والمعجنات.',
    sizes: ['250ml', '500ml'],
    msrp: '$2.50',
    image: '/src/assets/images/ready_cream_vanilla_1785397599517.jpg'
  },
  {
    id: 'noon-ready-cream-chocolate',
    name: 'Noon Ready Made Cream - Chocolate',
    arabicName: 'نون كريمة جاهزة - شوكولاتة',
    brand: 'noon',
    category: 'supreme_mix',
    tag: 'READY TO USE',
    description: 'Decadent ready-made chocolate cream for fillings and toppings.',
    arabicDescription: 'كريمة شوكولاتة جاهزة للاستخدام للحشوات والتزيين.',
    sizes: ['250ml', '500ml'],
    msrp: '$2.50',
    image: '/src/assets/images/ready_cream_chocolate_1785397612261.jpg'
  },
  {
    id: 'noon-ready-cream-creama',
    name: 'Noon Ready Made Cream - Creama',
    arabicName: 'نون كريمة جاهزة - كريما الطبخ/الخفق',
    brand: 'noon',
    category: 'supreme_mix',
    tag: 'READY TO USE',
    description: 'Versatile unflavored ready-made cream for savory or sweet dishes.',
    arabicDescription: 'كريمة جاهزة متعددة الاستخدامات للطبخ والحلويات.',
    sizes: ['250ml', '500ml'],
    msrp: '$2.50',
    image: '/src/assets/images/ready_cream_creama_1785397624562.jpg'
  },
  {
    id: 'noon-vanilla-flavor-brownies',
    name: 'Noon Vanilla Flavor for Brownies',
    arabicName: 'نون نكهة الفانيلا للبراونيز',
    brand: 'noon',
    category: 'supreme_mix',
    tag: 'BAKING ESSENTIAL',
    description: 'Premium vanilla flavoring to enhance your homemade brownies.',
    arabicDescription: 'نكهة فانيلا ممتازة لتعزيز طعم البراونيز المنزلي.',
    sizes: ['50ml'],
    msrp: '$1.80',
    image: '/src/assets/images/noon_vanilla_flavor_1785397636519.jpg'
  },
  {
    id: 'noon-vanilla-flavor-muffins',
    name: 'Noon Vanilla Flavor for Muffins',
    arabicName: 'نون نكهة الفانيلا للمافن',
    brand: 'noon',
    category: 'supreme_mix',
    tag: 'BAKING ESSENTIAL',
    description: 'Premium vanilla flavoring perfect for all your muffin recipes.',
    arabicDescription: 'نكهة فانيلا ممتازة مثالية لجميع وصفات المافن.',
    sizes: ['50ml'],
    msrp: '$1.80',
    image: '/src/assets/images/noon_vanilla_flavor_1785397636519.jpg'
  },
  {
    id: 'noon-vanilla-flavor-cookies',
    name: 'Noon Vanilla Flavor for Cookies',
    arabicName: 'نون نكهة الفانيلا للكوكيز',
    brand: 'noon',
    category: 'supreme_mix',
    tag: 'BAKING ESSENTIAL',
    description: 'Premium vanilla flavoring to give your cookies that professional bakery taste.',
    arabicDescription: 'نكهة فانيلا ممتازة تمنح الكوكيز طعم المخابز الاحترافي.',
    sizes: ['50ml'],
    msrp: '$1.80',
    image: '/src/assets/images/noon_vanilla_flavor_1785397636519.jpg'
  }
];
`;

const replaceTarget = /\];\n$/;
if (replaceTarget.test(content)) {
  content = content.replace(replaceTarget, `,\n${newProducts}\n];\n`);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Appended successfully.');
} else {
  console.log('Failed to find end of array.');
}
