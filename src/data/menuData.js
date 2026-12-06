// Menu content is kept separate from React components so it can later come from an API.
export const categories = [
  { id: 'grill', name: 'الفروج على الفحم' },
  { id: 'sandwiches', name: 'السندويشات' },
  { id: 'meals', name: 'الوجبات' },
  { id: 'appetizers', name:'المقبلات'},
  { id: 'drinks', name: ' المشروبات' }
];

export const initialMenuItems = [
  // grill
  { id: 1, categoryId: 'grill', name: 'فروج كامل على الفحم', price: 1300000 , description: 'فروج كامل مشوي على الفحم.', image: '/assets/whole-chicken.jpg', status: 'available' },
  { id: 2, categoryId: 'grill', name: 'نصف فروج على الفحم', price: 650000, description: 'نصف فروج مشوي على الفحم.', image: '/assets/half-chicken.jpg', status: 'available' },
  { id: 3, categoryId: 'grill', name: 'نصف فروج سفاين على الفحم', price: 750000, description: 'نصف فروج سفاين على الفحم.', status: 'available' },

  // sandwiches 
  { id: 4, categoryId: 'sandwiches', name: 'ساندويش دجاج كبير', price: 450000, description: 'ساندويش دجاج بحجم كبير.', image: '/assets/sandwich-chicken-large.jpg', status: 'available' },
  { id: 5, categoryId: 'sandwiches', name: 'ساندويش دجاج وسط', price: 300000, description: 'ساندويش دجاج بحجم وسط.', status: 'available' },
  { id: 6, categoryId: 'sandwiches', name: 'ساندويش طاووق كبير', price: 400000, description: 'ساندويش طاووق بحجم كبير.', status: 'available' },
  { id: 7, categoryId: 'sandwiches', name: 'ساندويش طاووق وسط', price: 300000, description: 'ساندويش طاووق بحجم وسط.', status: 'available' },
  { id: 8, categoryId: 'sandwiches', name: 'ساندويش بطاطا كبير', price: 200000, description: 'ساندويش بطاطا بحجم كبير.', status: 'available' },

  // meals 
  { id: 9, categoryId: 'meals', name: 'وجبة دجاج كبيرة', price: 650000, description: 'ساندويش دجاج كبير + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', image: '/assets/meal-large.jpg', status: 'available' },
  { id: 10, categoryId: 'meals', name: 'وجبة دجاج وسط', price: 450000, description: 'ساندويش دجاج وسط + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', status: 'available' },
  { id: 11, categoryId: 'meals', name: 'وجبة كرسبي 3 قطع', price: 500000, description: '3 قطع كرسبي + سلطة مايونيز + صوص ثوم + صوص حار + صوص شيدر + كبيس + بطاطا', image: '', status: 'available' },
  { id: 12, categoryId: 'meals', name: 'وجبة كريسبي 6 قطع', price: 800000, description: '6 قطع كرسبي + سلطة مايونيز + صوص ثوم + صوص حار + صوص شيدر + كبيس + بطاطا', image: '', status: 'available' },
  { id: 13, categoryId: 'meals', name: 'كعكة دجاج بالجبنة', price: 600000, description: 'كعكة دجاج بالجبنة مشوية على الفحم + كبيس + صوص ثوم + صوص حار + سلطة مايونيز + بطاطا', image: '/assets/chicken-cheese.jpg', status: 'available' },
  { id: 14, categoryId: 'meals', name: 'وجبة طاووق كبيرة', price: 600000, description: 'ساندويش طاووق كبير + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', image: '', status: 'available' },
  { id: 15, categoryId: 'meals', name: 'وجبة طاووق وسط', price: 400000, description: 'ساندويش طاووق وسط + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', image: '', status: 'available' },
  { id: 16, categoryId: 'meals', name: 'وجبة فخاد 6 قطع', price: 600000, description: '6 قطع فخاد مشوية + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', status: 'available' },
  { id: 17, categoryId: 'meals', name: 'وجبة جوانح 8 قطع', price: 450000, description: '8 قطع جوانح مشوية + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', image: '', status: 'available' },
  { id: 18, categoryId: 'meals', name: 'وجبة الجواد', price: 900000, description: 'ساندويش دجاج كبيرة + 3 قطع كرسبي + سلطة مايونيز + صوص ثوم + صوص حار + صوص شيدر + كبيس + بطاطا', image: '', status: 'available' },
  
  // appetizers
  { id: 19, categoryId: 'appetizers', name: 'موزريلا ستيكس 3 قطع', price: 150000, description: '', image: '', status: 'available' },
  { id: 20, categoryId: 'appetizers', name: 'موزريلا ستيكس 6 قطع', price: 300000, description: '', image: '', status: 'available' },
  { id: 22, categoryId: 'appetizers', name: 'فتوش', price: 350000, description: 'فتوش طازج.', status: 'available' },
  { id: 22, categoryId: 'appetizers', name: 'حمص', price: 150000, description: 'حمص.', status: 'available' },
  { id: 23, categoryId: 'appetizers', name: 'علبة بطاطا كبيرة', price: 450000, description: 'بطاطا مقلية بحجم كبير.', image: '/assets/fries-large.jpg', status: 'available' },
  { id: 24, categoryId: 'appetizers', name: 'علبة بطاطا وسط', price: 300000, description: 'بطاطا مقلية بحجم وسط.', status: 'available' },

  // drinks
  { id: 25, categoryId: 'drinks', name: 'مياه', price: 40000, description: 'صغيرة', image: '/assets/water.jpg', status: 'available' },
  { id: 26, categoryId: 'drinks', name: 'مشروبات غازية', price: 100000, description: 'بيبسي / سفن اب / ميرندا', image: '/assets/pepsi.jpg', status: 'available' },
  { id: 27, categoryId: 'drinks', name: 'لبن', price: 100000, description: '', image: '/assets/laban.jpg', status: 'available' },
  { id: 28, categoryId: 'drinks', name: 'مرطبات كبير', price: 170000, description: '1.25L بيبسي / سفن اب / ميرندا', image: '/assets/pepsi1.25.jpg', status: 'available' }
];

export const formatPrice = (price) => new Intl.NumberFormat('en-US').format(price);
