const generateItems = (prefix, count, category, basePrice, imageUrls) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${prefix}${i + 1}`,
    name: `${prefix}-${i + 1} ${category.replace('-', ' ')}`,
    category,
    image: imageUrls[i % imageUrls.length],
    price: basePrice + i * 50,
    quantity: 10 + i,
    offer: `${5 + (i % 5) * 5}% off`,
  }));

export const allProducts = [
  ...generateItems('SH', 25, 'shoes', 1499, [
    'https://wallpapercave.com/wp/wp2896922.jpg',
    'https://i1.wp.com/youmeandtrends.com/wp-content/uploads/2016/11/sketchers-Best-Shoe-Brands-Most-Popular-SHoe-Brands-Top-Shoe-Brands.jpg',
    'https://png.pngtree.com/png-vector/20230501/ourlarge/pngtree-sneakers-running-shoes-color-png-image_7078201.png',
    'https://tse1.mm.bing.net/th/id/OIP.wtE2iS7r_3Tm0TxWxvQ5VAHaHa?pid=Api&P=0&h=180',
    'https://www.gorideshoes.com/cdn/shop/files/sports-shoes-for-men-with-cushioned-sole.jpg?v=1751610812&width=1946',
    'https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/29885174/2024/8/22/ba8eeaaa-71e4-4098-90fa-3aca6c0416791724303990715-ADIDAS-Men-Sports-Shoes-9041724303990446-1.jpg',
    'https://assets.woodlandworldwide.app/product/images/FGC0DN0AR902A/FLAME/FGC0DN0AR902A_H88_0.webp',
    'https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/Training_FW_24_Dropset3_global_Launch_PLP_Male_Interactive_Wallpaper_Tile2_d_df5290a822.jpg',
    'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSgTkSkhBMd1EjRABSXksFJy4qT1EBrlaWGuBeBvDzKWBTuJIFJ_Bjz9Tiz5JrciuMCawajxSy8kTafpDq1vyWFH3XaiAD86YXIkNXrUyEzWCpOH9PI2YIa_ec',
    'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRkn40mo4jT2rvq57juGajRjFtdkbmbgu7zbw4RyjTebEC0Z8dlTSqbXz9Evvl_WZwbGqq5kYvkykTvfgSrrx3gRfzVfp3Fi4om5pNdYpvctf1qjT_bp_OY1Q',
    'https://hips.hearstapps.com/hmg-prod/images/mhl-opener-run-shoes-311-67edd9f20e75a.jpg?crop=0.655xw:0.983xh;0.168xw,0&resize=1120:*'
  ]),
  ...generateItems('BT', 25, 'bat', 1200, [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdVJKX0Q5PC_SgPzcfXFbsxIAFJlt1j_zG2g&s',
    'https://t3.ftcdn.net/jpg/03/10/62/12/360_F_310621281_foEqKBGtGlNWFQRePgdF5BpLOFyTsnzO.jpg',
    'https://5.imimg.com/data5/SELLER/Default/2024/3/399386631/IC/YR/VB/216115221/wooden-adminton-bat-500x500.jpg',
    'https://blog.playo.co/wp-content/uploads/2017/03/table-tennis-shots.jpg',
    'https://www.shutterstock.com/image-photo/equipment-playing-tennis-on-grass-260nw-447324373.jpg'
  ]),
  ...generateItems('BL', 25, 'ball', 199, [
    'https://media.istockphoto.com/id/157683697/photo/cricket-ball-on-grass.jpg?s=612x612&w=0&k=20&c=imOWNTPbz0Be5JM5x-vgTg6fIgH1BcuAJVZEm3pw1Mw=',
    'https://plus.unsplash.com/premium_photo-1668032525876-a30c0f987936?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmFsbHxlbnwwfHwwfHx8MA%3D%3D',
    'https://blog.playo.co/wp-content/uploads/2017/04/tennis-bad-hd.jpg',
    'https://media.istockphoto.com/id/1454927838/photo/golf-ball-on-tee-in-the-evening-golf-course-with-sunshine-background.jpg?s=612x612&w=0&k=20&c=JVPWL390168anp8roB3Y8pChxj1-cCe1_mAg9OeoC3E='
  ]),
  ...generateItems('WB', 25, 'water-bottle', 299, [
    'https://m.media-amazon.com/images/I/81zdMi6Dz7L.jpg',
    'https://cdn.shopaccino.com/taluka/products/stainless-steel-insulated-hot-amp-cold-water-bottles-sports-bottle-sipper-356116_l.jpg?v=523',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxmS0VmE1aTs-m_eaf4fq7-jHUv7TdojT7Pg&s',
    'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/053518/33/fnd/IND/fmt/png/Training-Sportstyle-Spill-Proof-Water-Bottle-600ml',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1EkRmn863NqT2Sa16rPS2FqZW1ZIw74o0yw&s',
    'https://www.jiomart.com/images/product/original/rv2yieg3za/4tens-transparent-motivational-water-bottles-with-time-marker-gym-big-water-bottle-with-straw-handle-leakproof-bpa-free-fitness-sports-bottle-2000-ml-multicolor-product-images-orv2yieg3za-p605548792-3-202310111314.jpg?im=Resize=(1000,1000)'
  ]),
  ...generateItems('BG', 25, 'bag', 699, [
    'https://5.imimg.com/data5/CD/PG/MA/SELLER-85804116/sport-kit-bags.jpg',
    'https://dukaan.b-cdn.net/701x701/webp/media/aa123771-23cf-4699-98f2-ff9de3d788d2.png',
    'https://i.pinimg.com/736x/58/81/25/5881252137b50bcd4a9a271c9e8ab03c.jpg'
  ]),
  ...generateItems('SD', 25, 'sports-dress', 499, [
    'https://stylesweekly.com/wp-content/uploads/2017/06/10-stylish-gym-outfit-ideas-8.jpg',
    'https://tse2.mm.bing.net/th/id/OIP.No6MmIFSUhN_71pFy2NBgQHaI1?pid=Api&P=0&h=180',
    'https://5.imimg.com/data5/MH/FQ/FU/SELLER-11145209/mens-gym-polyester-lycra-t-shirt-500x500.jpg',
    'https://punjabiadda.in/cdn/shop/products/Rise-and-Grind-2.jpg?v=1698655972',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzf1B77UicQ1U7QXxDj-4Vd4Og7AGQUkFjAw&s',
    'https://image.made-in-china.com/2f0j00EnqkJaGlCUbN/Plain-Men-s-Tshirt-Polyester-Tee-Quick-Dry-Fit-T-Shirts-Custom-Sublimation-Printing-Logo-Unisex-Gym-Sports-T-Shirts-for-Men.webp',
    'https://www.jiomart.com/images/product/original/rvofo4vidn/kart-black-men-s-dry-fit-t-shirts-pack-of-3-regular-plus-size-sports-t-shirt-gym-active-wear-round-neck-polyester-t-shirts-product-images-rvofo4vidn-0-202405202306.png?im=Resize=(500,630)'
  ]),
  // Extra categories
  ...generateItems('GL', 15, 'gloves', 199, [
    'https://images.pexels.com/photos/841129/pexels-photo-841129.jpeg',
    'https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg',
    'https://images.pexels.com/photos/669578/pexels-photo-669578.jpeg'
  ]),
  ...generateItems('SC', 15, 'socks', 99, [
    'https://images.pexels.com/photos/19090/pexels-photo.jpg',
    'https://images.pexels.com/photos/373767/pexels-photo-373767.jpeg',
    'https://images.pexels.com/photos/19076/pexels-photo.jpg'
  ]),
  ...generateItems('HL', 15, 'helmet', 999, [
    'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg',
    'https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg',
    'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg'
  ]),
  ...generateItems('RQ', 15, 'racquet', 1499, [
    'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg',
    'https://images.pexels.com/photos/1405355/pexels-photo-1405355.jpeg',
    'https://images.pexels.com/photos/342361/pexels-photo-342361.jpeg'
  ]),
  ...generateItems('TS', 15, 'tshirt', 399, [
    'https://images.pexels.com/photos/1032110/pexels-photo-1032110.jpeg',
    'https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg',
    'https://images.pexels.com/photos/406152/pexels-photo-406152.jpeg'
  ]),
  ...generateItems('SHR', 15, 'shorts', 349, [
    'https://images.pexels.com/photos/936094/pexels-photo-936094.jpeg',
    'https://images.pexels.com/photos/631165/pexels-photo-631165.jpeg',
    'https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg'
  ]),
];

export default allProducts;


