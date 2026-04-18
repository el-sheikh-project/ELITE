const defaultProducts = [
    {
        id: 1,
        name: "تيشيرت قطني كلاسيكي",
        description: "تيشيرت رجالي مريح بتصميم عصري من القطن الصافي 100% لتوفير أقصى درجات الراحة طوال اليوم.",
        price: 350,
        category: "clothes",
        image: "https://images.pexels.com/photos/991509/pexels-photo-991509.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 2,
        name: "حذاء رياضي مريح للجري",
        description: "حذاء رياضي خفيف الوزن ببطانة مرنة لدعم القدمين أثناء الجري أو الاستخدام اليومي.",
        price: 850,
        category: "shoes",
        image: "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["40", "41", "42", "43", "44"]
    },
    {
        id: 3,
        name: "جاكيت جينز عصري",
        description: "جاكيت جينز عالي الجودة بتصميم شبابي يناسب جميع فصول السنة ويمكن تنسيقه مع مختلف الإطلالات.",
        price: 950,
        category: "clothes",
        image: "https://images.pexels.com/photos/1040854/pexels-photo-1040854.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["M", "L", "XL", "XXL"]
    },
    {
        id: 4,
        name: "سنيكرز كاجوال أنيق",
        description: "حذاء سنيكرز بتصميم عصري يواكب الموضة، مثالي للخروجات اليومية والمناسبات الكاجوال.",
        price: 600,
        category: "shoes",
        image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["41", "42", "43", "44"]
    },
    {
        id: 5,
        name: "قميص كلاسيكي للمناسبات",
        description: "قميص أنيق مناسب للعمل والمناسبات الرسمية بلمسة من الرقي والفخامة.",
        price: 450,
        category: "clothes",
        image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 6,
        name: "حذاء جلد كلاسيك",
        description: "حذاء كلاسيكي من الجلد الطبيعي الفاخر، صمم ليوفر الراحة التامة ليناسب بيئة العمل.",
        price: 1200,
        category: "shoes",
        image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["40", "41", "42", "43", "44", "45"]
    },
    {
        id: 7,
        name: "سويت شيرت شتوي دافئ",
        description: "سويت شيرت بخامة ثقيلة وناعمة من الداخل ليمنحك الدفء في أيام الشتاء الباردة.",
        price: 550,
        category: "clothes",
        image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["M", "L", "XL", "XXL"]
    },
    {
        id: 8,
        name: "نظارة شمسية عصرية",
        description: "نظارة شمسية بتصميم جذاب لحماية عينيك وإضافة لمسة رائعة لإطلالتك.",
        price: 250,
        category: "accessories",
        image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800",
        sizes: ["One Size"]
    }
];

// Load from local storage or set default
let products = JSON.parse(localStorage.getItem('fashion_products'));
if (!products || products.length <= 8) {
    products = defaultProducts;
    localStorage.setItem('fashion_products', JSON.stringify(products));
}
