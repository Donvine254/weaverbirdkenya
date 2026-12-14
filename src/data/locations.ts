export interface LocationCard {
  slug: string;
  name: string;
  distance: string;
  description: string;
  tags: string[];
  imageUrl: string;
  address?: string;
  mapEmbed?: string;
  coords?: { lat: number; lng: number };
}

const SITE_IMG = "https://fortehouseuniforms.co.ke/locations";

const original = (slug: string) => `${SITE_IMG}/${slug}.jpg`;

export const locations: LocationCard[] = [
  {
    slug: "nairobi",
    name: "Nairobi",
    distance: "Headquarters",
    description:
      "Weaverbird is headquartered in Nairobi, Kenya's capital and largest business hub. We supply premium medical scrubs, school uniforms, corporate wear, industrial workwear, hospitality outfits, security gear, and sports kits to hospitals, schools, corporates, and organizations across Nairobi and surrounding counties.",
    tags: ["Medical", "School", "Corporate", "Industrial"],
    imageUrl:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1797249996/weaverbird/locations/nixkabdgfelsxjz9uozm.jpg",
    address: "Delfirm Hotel Plaza, River Road, Nairobi",
    mapEmbed: "https://www.google.com/maps?q=River+Road+Nairobi&output=embed",
    coords: { lat: -1.2864, lng: 36.8172 },
  },
  {
    slug: "kiambu",
    name: "Kiambu",
    distance: "15km from Nairobi",
    description:
      "Located just 15 minutes from Nairobi, Kiambu is one of our primary service areas. Weaverbird supplies schools, hospitals, security firms, and corporate offices in Kiambu town, Thindigua, Ruiru, and surrounding neighborhoods with premium quality uniforms and fast local delivery.",
    tags: ["School", "Medical", "Security", "Corporate"],
    imageUrl: original("kiambu"),
    address: "Runda Mall, Near Kiambu Road, Kiambu",
    mapEmbed: "https://www.google.com/maps?q=Runda+Mall+Kiambu+Road&output=embed",
    coords: { lat: -1.2294, lng: 36.8065 },
  },
  {
    slug: "thika",
    name: "Thika",
    distance: "40km from Nairobi",
    description:
      "Thika is a major industrial and agricultural center where Weaverbird serves factories, processing plants, schools, and hospitals. We provide industrial workwear, safety gear, corporate uniforms and school wear to Thika-based organisations, with a firm per-item rate quoted for your quantity and delivery up the Thika Road on a schedule you set.",
    tags: ["Industrial", "School", "Medical", "Corporate"],
    imageUrl: original("thika"),
    address: "Twin Oak Plaza, Ground Floor, Thika · Eco Bank Plaza, Thika",
    mapEmbed: "https://www.google.com/maps?q=Thika+Town+Kenya&output=embed",
    coords: { lat: -1.0333, lng: 37.0833 },
  },
  {
    slug: "machakos",
    name: "Machakos",
    distance: "60km from Nairobi",
    description:
      "Machakos County is a growing commercial hub southeast of Nairobi. Weaverbird delivers medical scrubs, school uniforms, corporate wear, and security outfits to hospitals, schools, and businesses across Machakos town, Athi River, Mlolongo, and surrounding areas.",
    tags: ["Medical", "School", "Security", "Corporate"],
    imageUrl: original("machakos"),
    mapEmbed: "https://www.google.com/maps?q=Machakos+Town+Kenya&output=embed",
    coords: { lat: -1.5167, lng: 37.2667 },
  },
  {
    slug: "nakuru",
    name: "Nakuru",
    distance: "160km from Nairobi",
    description:
      "Nakuru is a key city in the Rift Valley and one of Kenya's fastest-growing economic centers. Weaverbird supplies hospitals, schools, hotels, security companies, and industrial firms across Nakuru town, Naivasha, Gilgil, and the wider Rift Valley region.",
    tags: ["Medical", "Hospitality", "School", "Security"],
    imageUrl: original("nakuru"),
    address: "Along Kenyatta Avenue, Nakuru",
    mapEmbed: "https://www.google.com/maps?q=Kenyatta+Avenue+Nakuru&output=embed",
    coords: { lat: -0.3031, lng: 36.08 },
  },
  {
    slug: "nyeri",
    name: "Nyeri",
    distance: "150km from Nairobi",
    description:
      "Nyeri is a major agricultural and administrative center in central Kenya. Weaverbird serves Nyeri County hospitals, schools, tea and coffee processing factories, security firms, and corporate offices with durable uniforms designed for the region's climate and working conditions.",
    tags: ["Medical", "School", "Industrial", "Security"],
    imageUrl: original("nyeri"),
    mapEmbed: "https://www.google.com/maps?q=Nyeri+Town+Kenya&output=embed",
    coords: { lat: -0.5375, lng: 36.9497 },
  },
  {
    slug: "mombasa",
    name: "Mombasa",
    distance: "480km from Nairobi",
    description:
      "Mombasa is Kenya's coastal economic hub and port city. Weaverbird ships medical scrubs, hospitality uniforms, security gear, school wear, and industrial outfits to hospitals, hotels, schools, and port logistics companies across Mombasa Island, Nyali, and the wider Coast region.",
    tags: ["Hospitality", "Medical", "Security", "School"],
    imageUrl: original("mombasa"),
    mapEmbed: "https://www.google.com/maps?q=Mombasa+Island+Kenya&output=embed",
    coords: { lat: -4.0435, lng: 39.6682 },
  },
  {
    slug: "kisumu",
    name: "Kisumu",
    distance: "350km from Nairobi",
    description:
      "Kisumu is the gateway to East Africa and Kenya's third-largest city. Weaverbird delivers medical uniforms, school wear, corporate attire, security outfits, and industrial workwear to hospitals, schools, banks, and factories across Kisumu town and the greater Lake Victoria region.",
    tags: ["Medical", "School", "Corporate", "Security"],
    imageUrl: original("kisumu"),
    address: "Oginga Odinga Road, Opposite Eco Bank Place, Kisumu",
    mapEmbed: "https://www.google.com/maps?q=Oginga+Odinga+Road+Kisumu&output=embed",
    coords: { lat: -0.0917, lng: 34.7679 },
  },
  {
    slug: "eldoret",
    name: "Eldoret",
    distance: "310km from Nairobi",
    description:
      "Eldoret is Kenya's athletics capital and the largest city in the North Rift. Weaverbird supplies sports kits for athletics clubs and school teams, medical scrubs for Moi Teaching and Referral Hospital, school uniforms for Uasin Gishu county schools, and corporate and industrial workwear for the city's growing commercial sector.",
    tags: ["Sports", "School", "Medical", "Corporate"],
    imageUrl: original("eldoret"),
    mapEmbed: "https://www.google.com/maps?q=Eldoret+Town+Kenya&output=embed",
    coords: { lat: 0.5143, lng: 35.2697 },
  },
  {
    slug: "nanyuki",
    name: "Nanyuki",
    distance: "195km from Nairobi",
    description:
      "Nanyuki is a military and tourism hub at the foot of Mount Kenya. Weaverbird supplies security and military-grade uniforms for Kenya Defence Forces personnel and private security firms, hospitality uniforms for safari lodges and conservancies across Laikipia, and school uniforms for the county's primary and secondary schools.",
    tags: ["Security", "Hospitality", "School", "Medical"],
    imageUrl: original("nanyuki"),
    address: "Along Lumumba Road, Horizon House, Nanyuki",
    mapEmbed: "https://www.google.com/maps?q=Lumumba+Road+Nanyuki&output=embed",
    coords: { lat: 0.0167, lng: 37.0667 },
  },
  {
    slug: "naivasha",
    name: "Naivasha",
    distance: "90km from Nairobi",
    description:
      "Naivasha's economy runs on three things: the flower farms around the lake, the geothermal plants at Olkaria, and the hotels and conference centres that fill up every weekend. Weaverbird makes the workwear behind all three: overalls, dust coats and hi-vis vests for farm and plant crews, chef jackets, waiter and housekeeping uniforms for lakeside hotels, and school uniforms for Naivasha's primary and secondary schools. Everything is cut and branded in our Nairobi workshop, under two hours away on the Nairobi–Nakuru highway.",
    tags: ["Industrial", "Hospitality", "School", "Medical"],
    imageUrl: original("naivasha"),
    address: "Rubis Bld, Mai Mahiu Road, Opp. Family Bank, Naivasha",
    mapEmbed: "https://www.google.com/maps?q=Mai+Mahiu+Road+Naivasha&output=embed",
    coords: { lat: -0.7167, lng: 36.4333 },
  },
  {
    slug: "chuka",
    name: "Chuka",
    distance: "180km from Nairobi",
    description:
      "Chuka is a vibrant trading town on the eastern slopes of Mount Kenya, serving Meru South and the wider Tharaka Nithi region. Weaverbird supplies hospitals and clinics, schools across the county, and the farms and businesses that drive the local economy with quality uniforms — including our full shop range right in Chuka town.",
    tags: ["Medical", "School", "Security", "Corporate"],
    imageUrl:
      "https://images.pexels.com/photos/11669960/pexels-photo-11669960.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    address: "Captain Plaza, next to Legacy Hotel, opposite Equity Bank, Chuka",
    mapEmbed: "https://www.google.com/maps?q=Captain+Plaza+Chuka+Kenya&output=embed",
    coords: { lat: -0.3339, lng: 37.6477 },
  },
  {
    slug: "kerugoya",
    name: "Kerugoya",
    distance: "120km from Nairobi",
    description:
      "Kerugoya is the administrative heart of Kirinyaga County, surrounded by rice paddies and tea-covered slopes of Mount Kenya. Weaverbird serves county hospitals, schools, and agribusinesses in Kerugoya and neighboring Kagio and Sagana, with our own shop conveniently located in town.",
    tags: ["Medical", "School", "Industrial", "Corporate"],
    imageUrl:
      "https://images.pexels.com/photos/33464397/pexels-photo-33464397.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    address: "Opposite Bingwa Sacco, Ground Floor, Kerugoya",
    mapEmbed: "https://www.google.com/maps?q=Kerugoya+Town+Kenya&output=embed",
    coords: { lat: -0.4936, lng: 37.3139 },
  },
  {
    slug: "kitui",
    name: "Kitui",
    distance: "170km from Nairobi",
    description:
      "Kitui is the main town of Kenya's lower eastern region, serving a wide network of schools, hospitals and the thriving businesses along the eastern trade corridor. Weaverbird supplies school uniforms for Kitui's primary and secondary schools, scrubs for the county hospital and clinics, workwear for mines, farms and workshops, and security uniforms for firms across the county. Orders are made in our Nairobi workshop and delivered to Kitui with tracking.",
    tags: ["School", "Medical", "Industrial", "Security"],
    imageUrl:
      "https://images.pexels.com/photos/18115145/pexels-photo-18115145.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    mapEmbed: "https://www.google.com/maps?q=Kitui+Town+Kenya&output=embed",
    coords: { lat: -1.3667, lng: 38.0167 },
  },
  {
    slug: "malindi",
    name: "Malindi",
    distance: "600km from Nairobi",
    description:
      "Malindi and Watamu run on tourism, and every resort, beach hotel and restaurant on this stretch of the Kilifi coast needs staff uniforms that stand up to heat, salt air and daily washing. Weaverbird supplies breathable chef jackets, waiter and bar uniforms, housekeeping and spa wear, and branded polos for tour operators, along with school uniforms for Malindi's schools and scrubs for its hospitals and clinics. We make everything in our Nairobi workshop and ship it to the coast.",
    tags: ["Hospitality", "School", "Medical", "Security"],
    imageUrl: original("malindi"),
    mapEmbed: "https://www.google.com/maps?q=Malindi+Town+Kenya&output=embed",
    coords: { lat: -3.2214, lng: 40.1169 },
  },
  {
    slug: "kitale",
    name: "Kitale",
    distance: "380km from Nairobi",
    description:
      "Kitale is the main town of Trans Nzoia, one of Kenya's biggest maize and dairy growing areas, and it serves a large network of schools across the county. Weaverbird supplies complete school uniform sets for Kitale's primary, junior and senior schools, workwear and overalls for farms, agro-dealers and processing plants, scrubs for hospitals and clinics, and security uniforms for the guards who protect them. Orders are made in our Nairobi workshop and delivered to Kitale with tracking.",
    tags: ["School", "Industrial", "Medical", "Security"],
    imageUrl: original("kitale"),
    mapEmbed: "https://www.google.com/maps?q=Kitale+Town+Kenya&output=embed",
    coords: { lat: 1.0149, lng: 34.9854 },
  },
  {
    slug: "embu",
    name: "Embu",
    distance: "130km from Nairobi",
    description:
      "Embu sits on the slopes of Mount Kenya and anchors a rich farming region of tea and coffee estates, dairy and honey producers. Weaverbird supplies school uniforms for Embu County schools, scrubs for Embu Level 5 Hospital and clinics, overalls and workwear for farms and factories, and corporate wear for the town's businesses — with everything made in our Nairobi workshop and delivered to Embu with tracking.",
    tags: ["School", "Medical", "Industrial", "Corporate"],
    imageUrl:
      "https://images.pexels.com/photos/30255155/pexels-photo-30255155.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    mapEmbed: "https://www.google.com/maps?q=Embu+Town+Kenya&output=embed",
    coords: { lat: -0.5344, lng: 37.4511 },
  },
  {
    slug: "meru",
    name: "Meru",
    distance: "260km from Nairobi",
    description:
      "Meru is the anchor town of Kenya's eastern Mount Kenya region, serving a large network of farms, miraa and tea trading businesses, schools and hospitals. Weaverbird supplies school uniforms for Meru County schools, scrubs for the county hospital and mission hospitals, workwear for farms and mills, and security uniforms for firms across the county. Orders are made in our Nairobi workshop and delivered to Meru with tracking.",
    tags: ["School", "Medical", "Industrial", "Security"],
    imageUrl:
      "https://images.pexels.com/photos/15200226/pexels-photo-15200226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    mapEmbed: "https://www.google.com/maps?q=Meru+Town+Kenya&output=embed",
    coords: { lat: 0.047, lng: 37.6479 },
  },
];
