// ========== CATEGORY ENUM ==========
export const CATEGORIES = {
  BANH_NUONG: "banh-nuong",
  BANH_O: "banh-o",
  BANH_THEO_MUA: "banh-theo-mua",
};

// ========== PRODUCT DATA ==========
export const products = [
  // ========== BÁNH THEO MÙA ==========
  {
    id: "chocolog-001",
    slug: "chocolog",
    name: "Chocolog",
    category: CATEGORIES.BANH_THEO_MUA,
    price: 560000,
    thumbnail: "/images/products/chocolog/main.png",
    gallery: [
      "/images/products/chocolog/main.png",
      "/images/products/chocolog/2.png",
      "/images/products/chocolog/3.png",
      "/images/products/chocolog/4.png",
    ],
    badges: ["Mới", "Best seller"],

    descriptionTitle: "VANI, SÔ-CÔ-LA & QUẾ",
    shortDescription: "Cốt Vani & Sô-cô-la, hương quế, kem nhẹ thơm dịu.",
    description:
      "Với vẻ đẹp những hương vị quen thuộc nhất nhưng 'với phiên bản nâng cấp' là chủ đề mà Bread&Butter muốn mang đến qua chiếc bánh này – Chocolog. Chiếc bánh có vị Vani & Sô-cô-la cùng với một chút điểm nhấn từ Quế, một sự kết hợp độc đáo mang lại trải nghiệm vị giác vừa cổ điển, vừa mới lạ.",

    size: {
      length: "18 cm",
      height: "6 cm",
    },

    ingredients: [
      "Sữa, Đường, Sô-cô-la, Vani, Quế"

    ],

    feeling: ["Đậm đà", "Ngậy béo", "Ấm nồng"],

    usage: [
      "Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "01 Dao cắt bánh",
      "01 Bộ muỗng và dĩa dành cho 5 người",
    ],
    ribbon: "new",
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: true,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: true,

  },

  {
    id: "white-christmas-001",
    slug: "white-christmas",
    name: "White Christmas",
    category: CATEGORIES.BANH_THEO_MUA,
    price: 600000,
    thumbnail: "/images/products/white-christmas/main.png",
    gallery: [
      "/images/products/white-christmas/main.png",
      "/images/products/white-christmas/2.png",
      "/images/products/white-christmas/3.png",
      "/images/products/white-christmas/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "VANI, DỪA & QUẾ",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "White Christmas là món quà Giáng sinh tinh khôi, ấm áp. Cốt bánh bông lan dừa mềm ẩm được phủ trọn bởi kem tươi béo ngậy và dừa nướng thơm lừng. Với hương vị Quế và Hồi đặc trưng của mùa lễ hội, chiếc bánh này chắc chắn sẽ mang đến sự an lành và hạnh phúc cho khoảnh khắc quây quần của bạn.",
    size: {
      length: "18 cm",
      height: "6 cm",
    },

    ingredients: [
      "Bột mì, Đường, Trứng gà, Bơ lạt, Sữa tươi không đường, Bột nở, Dừa bào sấy/Dừa nướng, Vani, Kem tươi whipping, Kem phô mai, Quế thanh, Hoa Hồi."
    ],

    feeling: ["Béo ngậy", "Mềm mịn", "Thơm giòn"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "- 01 Dao cắt bánh",
      "- 01 Bộ muỗng và dĩa dành cho 5 người",
    ],
    ribbon: null,
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: true,
  },

  {
    id: "evergreen-001",
    slug: "evergreen",
    name: "Evergreen",
    category: CATEGORIES.BANH_THEO_MUA,
    price: 600000,
    thumbnail: "/images/products/evergreen/main.png",
    gallery: [
      "/images/products/evergreen/main.png",
      "/images/products/evergreen/2.png",
      "/images/products/evergreen/3.png",
      "/images/products/evergreen/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "HẠT DẺ CƯỜI, HẠNH NHÂN & HOA HỒI",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Evergreen là sự lựa chọn hoàn hảo cho những ai tìm kiếm hương vị tinh tế, khác biệt trong mùa lễ hội. Chiếc bánh là sự kết hợp giữa lớp kem hạt dẻ cười mềm mịn, thơm béo đặc trưng cùng lớp đế bánh hạnh nhân giòn rụm bao bọc. Sắc xanh và nâu của bánh gợi nhớ đến vẻ đẹp bền bỉ của cây thông Noel, được điểm xuyết bởi hồi và lá thông tươi. ",
    size: {
      length: "18 cm",
      height: "6 cm",
    },

    ingredients: [
      "Hạt dẻ cười, Kem tươi whipping, Trứng gà, Bơ lạt, Đường, Bột mì, Hạnh nhân, Gelatin, Vani, Hoa Hồi"
    ],

    feeling: ["Giòn rụm", "Mềm tan", "Béo ngậy"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "- 01 Dao cắt bánh",
      "- 01 Bộ muỗng và dĩa dành cho 5 người",
    ],
    ribbon: "favorite",
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: false,
  },

  {
    id: "mistletoe-kiss-001",
    slug: "mistletoe-kiss",
    name: "Mistletoe Kiss",
    category: CATEGORIES.BANH_THEO_MUA,
    price: 600000,
    thumbnail: "/images/products/mistletoe-kiss/main.png",
    gallery: [
      "/images/products/mistletoe-kiss/main.png",
      "/images/products/mistletoe-kiss/2.png",
      "/images/products/mistletoe-kiss/3.png",
      "/images/products/mistletoe-kiss/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "PHÔ MAI, VANI & QUẾ",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Mistletoe Kiss mang đến hương vị của khoảnh khắc lãng mạn và ngọt ngào. Chiếc bánh là sự kết hợp hoàn hảo giữa cốt bánh velvet mịn màng, ẩm mượt cùng lớp kem phô mai béo ngậy, với vị chua nhẹ đặc trưng. Với sắc đỏ quyến rũ như lời mời gọi, được điểm xuyết bằng hương Quế ấm áp, chiếc bánh này như một cái hôn, một lời chúc chân thành nhất cho một đêm Giáng sinh tràn đầy bất ngờ và hạnh phúc.",

    size: {
      length: "18 cm",
      height: "6 cm",
    },

    ingredients: [
      "Bột mì, Đường, Trứng gà, Sữa bơ, Bột ca cao, Màu thực phẩm đỏ, Kem phô mai, Bơ lạt, Kem tươi whipping, Vani, Quế thanh, Bột quế."

    ],

    feeling: ["Mịn màng", "Béo ngậy", "Chua nhẹ"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "- 01 Dao cắt bánh",
      "- 01 Bộ muỗng và dĩa dành cho 5 người",
    ],
    ribbon: null,
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: false,
  },

  {
    id: "christmas-star-001",
    slug: "christmas-star",
    name: "Christmas Star",
    category: CATEGORIES.BANH_THEO_MUA,
    price: 600000,
    thumbnail: "/images/products/christmas-star/main.png",
    gallery: [
      "/images/products/christmas-star/main.png",
      "/images/products/christmas-star/2.png",
      "/images/products/christmas-star/3.png",
      "/images/products/christmas-star/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "VỎ CAM, MẬT ONG & TRÁI CÂY SẤY",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Mang đậm truyền thống từ Ý, Christmas Star là chiếc bánh không thể thiếu trên bàn tiệc mỗi dịp Giáng sinh. Chiếc bánh nổi tiếng với cốt bánh mì ngọt được ủ men tự nhiên, nướng xốp nhẹ, giàu bơ lạt và thấm đẫm hương vị của vỏ cam chanh cùng các loại trái cây sấy cao cấp (nho khô, nam việt quất). Sự công phu và nâng niu gửi gắm trong suốt quá trình làm bánh, Bread&Butter mong muốn mang đến một món quà hoàn hảo để biếu tặng hoặc thưởng thức cùng gia đình.",

    size: {
      length: "18 cm",
      height: "6 cm",
    },

    ingredients: [
      "Bột mì, Bơ lạt, Trứng gà, Đường, Men tự nhiên, Trái cây sấy (Nho, Nam việt quất), Vỏ cam, Vỏ chanh, Mật ong, Vani."

    ],

    feeling: ["Mềm xốp", "Thơm bơ", "Dẻo dai"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "- 01 Dao cắt bánh",
      "- 01 Bộ muỗng và dĩa dành cho 5 người",
    ],
    ribbon: "new",
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: false,
  },

  // ========== BÁNH NƯỚNG ==========

  {
    id: "choco-croissant-001",
    slug: "choco-croissant",
    name: "Choco Croissant",
    category: CATEGORIES.BANH_NUONG,
    price: 60000,
    thumbnail: "/images/products/choco-croissant/main.png",
    gallery: [
      "/images/products/choco-croissant/main.png",
      "/images/products/choco-croissant/2.png",
      "/images/products/choco-croissant/3.png",
      "/images/products/choco-croissant/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "SÔ-CÔ-LA & BƠ LẠT",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Choco Croissant là sự kết hợp kinh điển của nghệ thuật làm bánh Pháp và vị ngọt quyến rũ. Bánh được làm thủ công từ bột và bơ lạt chất lượng cao, tạo nên hàng trăm lớp vỏ mỏng giòn tan. Bên trong là nhân Sô-cô-la đậm đặc, tan chảy hoàn hảo khi nướng. Đây là lựa chọn lý tưởng để khởi đầu ngày mới hoặc thưởng thức cùng một ly cà phê bất cứ lúc nào trong ngày.",

    size: {
      length: "15 cm",
      height: "3 cm",
    },

    ingredients: [
      "Bột mì, Bơ lạt, Sữa tươi, Men nở, Đường, Muối, Sô-cô-la (chips và batons), Trứng."

    ],

    feeling: ["Giòn tan", "Thơm bơ", "Mềm xốp"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "Không có.",
    ],
    ribbon: "favorite",
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: false,
  },

  {
    id: "pain-au-chocolat-001",
    slug: "pain-au-chocolat",
    name: "Pain au Chocolat",
    category: CATEGORIES.BANH_NUONG,
    price: 60000,
    thumbnail: "/images/products/pain-au-chocolat/main.png",
    gallery: [
      "/images/products/pain-au-chocolat/main.png",
      "/images/products/pain-au-chocolat/2.png",
      "/images/products/pain-au-chocolat/3.png",
      "/images/products/pain-au-chocolat/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "SÔ-CÔ-LA & BƠ LẠT",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Pain au Chocolat là chiếc bánh Pháp cổ điển, được làm thủ công để đạt đến độ hoàn hảo về kết cấu và hương vị. Lớp vỏ ngoài giòn tan, rực rỡ sắc bơ vàng, ôm trọn ruột bánh mềm xốp cùng hai thanh Sô-cô-la nguyên chất đậm đà. Được làm từ Bơ lạt cao cấp, chiếc bánh mang đến sự cân bằng tuyệt đối giữa hương thơm bơ nồng nàn và vị ngọt tinh tế của Sô-cô-la tan chảy.",

    size: {
      length: "12 cm",
      height: "3 cm",
    },

    ingredients: [
      "Bột mì, Bơ lạt, Sữa tươi, Men nở, Đường, Muối, Sô-cô-la batons, Trứng."

    ],

    feeling: ["Giòn tan", "Đậm đà", "Mềm xốp"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "Không có.",
    ],
    ribbon: null,
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: false,
  },
  {
    id: "eclair-001",
    slug: "eclair",
    name: "Coffee Éclair",
    category: CATEGORIES.BANH_NUONG,
    price: 75000,
    thumbnail: "/images/products/eclair/main.png",
    gallery: [
      "/images/products/eclair/main.png",
      "/images/products/eclair/2.png",
      "/images/products/eclair/3.png",
      "/images/products/eclair/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "CÀ PHÊ & BƠ LẠT",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Coffee Éclair là sự kết hợp tinh tế giữa vỏ bánh Choux (su kem) và nhân kem cà phê. Vỏ bánh được nướng vàng giòn, bên trong là lớp kem cà phê béo mịn, đậm đà được đánh bông hoàn hảo. Bánh được phủ bên ngoài bằng một lớp glaze sô-cô-la mịn màng, Bread&Butter đã trang trí thêm bằng những chiếc bánh giòn vị cà phê, mang lại cảm giác mới lạ khi thưởng thức.",

    size: {
      length: "15 cm",
      height: "4 cm",
    },

    ingredients: [
      "Bột mì, Bơ lạt, Trứng gà, Sữa tươi, Cà phê nguyên chất, Bột ca cao, Sô-cô-la, Kem tươi whipping, Đường."

    ],

    feeling: ["Giòn nhẹ", "Đậm đà", "Mềm mịn"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "Không có.",
    ],
    ribbon: "bestseller",
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: true,
  },
  {
    id: "quiche-lorraine-001",
    slug: "quiche-lorraine",
    name: "Quiche Lorraine",
    category: CATEGORIES.BANH_NUONG,
    price: 300000,
    thumbnail: "/images/products/quiche-lorraine/main.png",
    gallery: [
      "/images/products/quiche-lorraine/main.png",
      "/images/products/quiche-lorraine/2.png",
      "/images/products/quiche-lorraine/3.png",
      "/images/products/quiche-lorraine/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "PHÔ MAI, THỊT XÔNG KHÓI & TRỨNG",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Quiche Lorraine là món bánh mặn trứ danh từ vùng Lorraine, Pháp. Bánh có lớp vỏ giòn, đậm vị bơ được nướng hoàn hảo, bên trong là phần nhân custard trứng béo ngậy được kết hợp cùng thịt xông khói và phô mai Gruyère đậm đà. Hương thơm ấm áp của lá xạ hương được rắc trên mặt bánh tạo nên sự cân bằng hoàn hảo.",

    size: {
      length: "18 cm",
      height: "5 cm",
    },

    ingredients: [
      "Bột mì, Bơ lạt, Trứng gà, Kem tươi, Sữa tươi, Thịt xông khói, Phô mai Gruyère, Muối, Tiêu, Lá xạ hương."

    ],

    feeling: ["Đậm đà", "Mặn mà", "Béo ngậy"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "- 01 Dao cắt bánh",
      "- 01 Bộ muỗng và dĩa dành cho 5 người",
    ],
    ribbon: "bestseller",
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: true,
  },
  // ========== BÁNH Ổ ==========
  {
    id: "tiramisu-001",
    slug: "tiramisu",
    name: "Classic Tiramisu",
    category: CATEGORIES.BANH_O,
    price: 450000,
    thumbnail: "/images/products/tiramisu/main.png",
    gallery: [
      "/images/products/tiramisu/main.png",
      "/images/products/tiramisu/2.png",
      "/images/products/tiramisu/3.png",
      "/images/products/tiramisu/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "CÀ PHÊ, RƯỢU RUM & PHÔ MAI",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Classic Tiramisu được tạo nên từ các lớp bánh Ladyfinger (bánh sampa) thấm đẫm Cà phê Espresso đậm đặc, xen kẽ với lớp kem phô mai Mascarpone béo ngậy, hòa lẫn với một chút rượu Rum mang lại hương vị khó quên. Bánh được phủ một lớp Bột Ca Cao nguyên chất, tạo nên hương thơm đậm đà. Tiramisu là lựa chọn hoàn hảo cho những buổi tiệc ấm cúng và sang trọng.",

    size: {
      length: "16 cm",
      height: "8 cm",
    },

    ingredients: [
      "Kem Mascarpone, Trứng, Đường, Cà phê Espresso, Bánh Ladyfinger, Bột Ca Cao, Rượu Rum, Vani."

    ],

    feeling: ["Mềm mịn", "Đậm đà", "Chua nhẹ"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "- 01 Dao cắt bánh",
      "- 01 Bộ muỗng và dĩa dành cho 5 người",
    ],
    ribbon: "favorite",
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: true,
  },
  {
    id: "strawberry-cheesecake-001",
    slug: "strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    category: CATEGORIES.BANH_O,
    price: 500000,
    thumbnail: "/images/products/strawberry-cheesecake/main.png",
    gallery: [
      "/images/products/strawberry-cheesecake/main.png",
      "/images/products/strawberry-cheesecake/2.png",
      "/images/products/strawberry-cheesecake/3.png",
      "/images/products/strawberry-cheesecake/4.png",
    ],
    badges: ["Mới", "Best seller"],
    descriptionTitle: "PHÔ MAI, DÂU & BÁNH QUY",

    shortDescription: "Cốt Vani & Dừa, hương quế, kem nhẹ thơm dịu.",
    description:
      "Strawberry Cheesecake là sự kết hợp hoàn hảo giữa kết cấu và hương vị. Bánh có lớp đế bánh quy giòn bơ đậm đà, bên trên là lớp kem phô mai mịn màng, béo vừa. Bề mặt bánh được phủ một lớp sốt dâu tây óng ánh, chua ngọt tự nhiên cùng những quả dâu tây tươi. Món bánh mang lại cảm giác tươi mới, dịu mát và là lựa chọn lý tưởng để kết thúc một bữa ăn một cách nhẹ nhàng.",

    size: {
      length: "14 cm",
      height: "6 cm",
    },

    ingredients: [
      "Kem Phô mai, Bánh quy, Bơ lạt, Dâu tươi, Đường, Kem tươi whipping, Gelatin, Vani."

    ],

    feeling: ["Mềm mịn", "Thanh mát", "Chua dịu"],

    usage: [
      "- Sử dụng bánh trong vòng 3 ngày để đảm bảo chất lượng tốt nhất.",
      "- Luôn giữ bánh trong hộp kín và bảo quản trong ngăn mát tủ lạnh.",
      "- Không nên để bánh ở nhiệt độ phòng quá 1 giờ.",
    ],

    accessories: [
      "- 01 Dao cắt bánh",
      "- 01 Bộ muỗng và dĩa dành cho 3 người",
    ],
    ribbon: null,
    isFeatured: true,        // => hiển thị ở trang chủ
    isBestSeller: true,      // => dùng filter cho “Bán chạy”
    isNew: false,             // => hiển thị badge “MỚI”
    isWeeklyFavorite: true,
  },
];
