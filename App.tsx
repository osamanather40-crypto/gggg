
import React, { useState, useEffect } from 'react';
import { View, MenuItem, Order, OrderItem, RestaurantConfig } from './types';
import { Icons, CATEGORIES } from './constants';
import POSView from './components/POSView';
import MenuView from './components/MenuView';
import SalesView from './components/SalesView';
import SettingsView from './components/SettingsView';

const INITIAL_MENU: MenuItem[] = [
  // الأكثر مبيعاً
  { id: '1', name: 'وجبة شاورما عادي', price: 2.00, category: 'الأكثر مبيعاً', description: 'بطاطا، مخلل، مثومة', image: '' },
  { id: '2', name: 'وجبة شاورما سوبر', price: 2.60, category: 'الأكثر مبيعاً', description: 'بطاطا، مخلل، مثومة', image: '' },
  { id: '3', name: 'ساندويش شاورما كبير', price: 1.10, category: 'الأكثر مبيعاً', description: 'شاورما دجاج، تتبيلة خاصة', image: '' },
  { id: '4', name: 'وجبة شاورما دبل', price: 3.00, category: 'الأكثر مبيعاً', description: 'بطاطا، مخلل، مثومة', image: '' },

  // علب
  { id: '5', name: 'بوكس الشلة', price: 7.00, category: 'علب', description: '2 ساندويش شاورما مكس، 1 ساندويش زنجر صاج، 1 تشكن مكس', image: '' },

  // ساندويش شاورما
  { id: '6', name: 'ساندويش شاورما صغير', price: 0.60, category: 'ساندويش شاورما', description: 'خبز صغير، دجاج، مثومة، مخلل', image: '' },
  { id: '7', name: 'ساندويش شاورما مكسيكي صغير', price: 0.60, category: 'ساندويش شاورما', description: 'تتبيلة مكسيكية حارة، مثومة، مخلل', image: '' },
  { id: '8', name: 'ساندويش شاورما مكسيكي كبير', price: 1.10, category: 'ساندويش شاورما', description: 'تتبيلة مكسيكية، خبز كبير، مثومة، مخلل', image: '' },
  { id: '9', name: 'ساندويش شاورما صغير مع جبنة', price: 0.60, category: 'ساندويش شاورما', description: 'دجاج، جبنة، مثومة، مخلل', image: '' },
  { id: '10', name: 'ساندويش شاورما كبير مع جبنة', price: 1.10, category: 'ساندويش شاورما', description: 'دجاج، جبنة، خبز كبير، مثومة، مخلل', image: '' },

  // وجبات الشاورما
  { id: '11', name: 'وجبة شاورما تريبل', price: 4.00, category: 'وجبات الشاورما', description: 'بطاطا، مخلل، مثومة', image: '' },
  { id: '12', name: 'وجبة شاورما فرنسي', price: 2.25, category: 'وجبات الشاورما', description: 'خبز فرنسي، بطاطا، مخلل، مثومة', image: '' },
  { id: '13', name: 'وجبة شاورما ايطالي', price: 3.50, category: 'وجبات الشاورما', description: 'خبز ايطالي، بطاطا، مخلل، مثومة', image: '' },
  { id: '14', name: 'وجبة شاورما حلبي', price: 3.50, category: 'وجبات الشاورما', description: 'صلصة حلبية، بطاطا، مخلل، مثومة', image: '' },
  { id: '15', name: 'وقية شاورما 250 غم', price: 3.00, category: 'وجبات الشاورما', description: 'شاورما دجاج صافي، مثومة، مخلل', image: '' },

  // وجبات الشاورما العائلية
  { id: '16', name: 'وجبة شاورما عائلي عادي', price: 7.50, category: 'وجبات الشاورما العائلية', description: '5 ساندويشات شاورما، 2 بطاطا، 2 مخلل، كاتشب', image: '' },
  { id: '17', name: 'وجبة شاورما عائلي سوبر', price: 10.00, category: 'وجبات الشاورما العائلية', description: '7 ساندويشات شاورما، 3 بطاطا، 3 مخلل، كاتشب', image: '' },

  // وجبات الشاورما مع جبنة
  { id: '18', name: 'وجبة شاورما عادي مع جبنة', price: 2.00, category: 'وجبات الشاورما مع جبنة', description: 'بطاطا، مخلل، مثومة، جبنة ذائبة', image: '' },
  { id: '19', name: 'وجبة شاورما سوبر مع جبنة', price: 2.60, category: 'وجبات الشاورما مع جبنة', description: 'بطاطا، مخلل، مثومة، جبنة ذائبة', image: '' },
  { id: '20', name: 'وجبة شاورما دبل مع جبنة', price: 3.20, category: 'وجبات الشاورما مع جبنة', description: 'بطاطا، مخلل، مثومة، جبنة ذائبة', image: '' },
  { id: '21', name: 'وجبة شاورما تريبل مع جبنة', price: 4.25, category: 'وجبات الشاورما مع جبنة', description: 'بطاطا، مخلل، مثومة، جبنة ذائبة', image: '' },
  { id: '22', name: 'وجبة شاورما عائلي عادي مع جبنة', price: 8.00, category: 'وجبات الشاورما مع جبنة', description: '5 ساندويشات، جبنة، 2 بطاطا، مخلل، كاتشب', image: '' },
  { id: '23', name: 'وجبة شاورما عائلي سوبر مع جبنة', price: 10.50, category: 'وجبات الشاورما مع جبنة', description: '7 ساندويشات، جبنة، 3 بطاطا، مخلل، كاتشب', image: '' },

  // شاورما مكسيكي
  { id: '24', name: 'وجبة شاورما مكسيكي ايطالي', price: 3.75, category: 'شاورما مكسيكي', description: 'تتبيلة حارة، خبز ايطالي، بطاطا، مثومة', image: '' },
  { id: '25', name: 'وجبة شاورما مكسيكي حلبي', price: 3.75, category: 'شاورما مكسيكي', description: 'تتبيلة حارة، صلصة حلبية، بطاطا، مثومة', image: '' },
  { id: '26', name: 'وجبة شاورما مكسيكي عادي', price: 2.00, category: 'شاورما مكسيكي', description: 'تتبيلة حارة، بطاطا، مخلل، مثومة', image: '' },
  { id: '27', name: 'وجبة شاورما مكسيكي سوبر', price: 2.60, category: 'شاورما مكسيكي', description: 'تتبيلة حارة، بطاطا، مخلل، مثومة', image: '' },

  // ساندويش سناك
  { id: '28', name: 'ساندويش زنجر', price: 1.50, category: 'ساندويش سناك', description: 'دجاج زنجر، خس، مايونيز، مخلل', image: '' },
  { id: '29', name: 'ساندويش فاهيتا', price: 1.50, category: 'ساندويش سناك', description: 'دجاج فاهيتا، فلفل، بصل، ذرة، جبنة', image: '' },
  { id: '30', name: 'ساندويش زنجر كريمة', price: 2.00, category: 'ساندويش سناك', description: 'زنجر مع صلصة كريمة خاصة', image: '' },
  { id: '31', name: 'ساندويش سكالوب', price: 1.00, category: 'ساندويش سناك', description: 'دجاج سكالوب مقرمش، خس، مايونيز', image: '' },
  { id: '32', name: 'ساندويش برجر 150 غم', price: 1.75, category: 'ساندويش سناك', description: 'لحم برجر، خس، بندورة، بصل، صوص', image: '' },
  { id: '33', name: 'ساندويش تشكن مكس', price: 2.00, category: 'ساندويش سناك', description: 'مجموعة أجبان ودجاج متبل', image: '' },

  // وجبات فردية سناك
  { id: '34', name: 'وجبة سكالوب', price: 1.95, category: 'وجبات فردية سناك', description: 'بطاطا، مخلل، مثومة', image: '' },
  { id: '35', name: 'وجبة فاهيتا', price: 2.75, category: 'وجبات فردية سناك', description: 'بطاطا، مخلل، مثومة', image: '' },
  { id: '36', name: 'وجبة زنجر عادي', price: 2.25, category: 'وجبات فردية سناك', description: 'بطاطا، مخلل، مثومة', image: '' },
  { id: '37', name: 'وجبة زنجر سوبر', price: 3.00, category: 'وجبات فردية سناك', description: 'بطاطا، مخلل، مثومة', image: '' },
  { id: '38', name: 'وجبة زنجر dbl', price: 3.75, category: 'وجبات فردية سناك', description: 'بطاطا، مخلل، مثومة', image: '' },

  // طلبات جانبية
  { id: '39', name: 'صوص مثومة صغير', price: 0.20, category: 'طلبات جانبية', description: '', image: '' },
  { id: '40', name: 'صوص مثومة كبير', price: 1.00, category: 'طلبات جانبية', description: '', image: '' },
  { id: '41', name: 'صوص كوكتيل صغير', price: 0.25, category: 'طلبات جانبية', description: '', image: '' },
  { id: '42', name: 'صوص كوكتيل كبير', price: 1.00, category: 'طلبات جانبية', description: '', image: '' },
  { id: '43', name: 'مخلل', price: 0.50, category: 'طلبات جانبية', description: '', image: '' },
  { id: '44', name: 'بطاطا مقلية', price: 0.50, category: 'طلبات جانبية', description: '', image: '' },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.POS);
  const [restaurant, setRestaurant] = useState<RestaurantConfig>(() => {
    const saved = localStorage.getItem('restaurant_config');
    return saved ? JSON.parse(saved) : { name: 'شاورمجي' };
  });
  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('restaurant_menu');
    // If the saved menu has images, we reset it once to apply the "no images" change
    if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.some((i: any) => i.image && i.image.length > 0)) {
            return INITIAL_MENU;
        }
        return parsed;
    }
    return INITIAL_MENU;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('restaurant_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('restaurant_config', JSON.stringify(restaurant));
  }, [restaurant]);

  useEffect(() => {
    localStorage.setItem('restaurant_menu', JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem('restaurant_orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (items: OrderItem[], total: number) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      items,
      total
    };
    setOrders(prev => [...prev, newOrder]);
  };

  const navItems = [
    { view: View.POS, icon: Icons.Layout, label: 'نقطة البيع' },
    { view: View.MENU, icon: Icons.Menu, label: 'المنيو' },
    { view: View.SALES, icon: Icons.BarChart, label: 'المبيعات' },
    { view: View.SETTINGS, icon: Icons.Settings, label: 'الإعدادات' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100 overflow-hidden">
      <aside className="hidden md:flex flex-col w-64 bg-white border-l border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            {restaurant.name.charAt(0)}
          </div>
          <h1 className="text-xl font-bold text-gray-800 truncate">{restaurant.name}</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentView === item.view 
                ? 'bg-yellow-400 text-white shadow-md' 
                : 'text-gray-500 hover:bg-yellow-50 hover:text-yellow-600'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 relative flex flex-col h-screen overflow-hidden">
        <header className="md:hidden bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-white font-bold">
              {restaurant.name.charAt(0)}
            </div>
            <h1 className="font-bold text-lg">{restaurant.name}</h1>
          </div>
          <div className="text-sm font-semibold text-gray-500">{navItems.find(i => i.view === currentView)?.label}</div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          {currentView === View.POS && (
            <POSView menu={menu} onCompleteOrder={addOrder} />
          )}
          {currentView === View.MENU && (
            <MenuView menu={menu} setMenu={setMenu} />
          )}
          {currentView === View.SALES && (
            <SalesView orders={orders} />
          )}
          {currentView === View.SETTINGS && (
            <SettingsView config={restaurant} setConfig={setRestaurant} setOrders={setOrders} menu={menu} />
          )}
        </div>

        <nav className="md:hidden flex bg-white border-t border-gray-200 pb-safe">
          {navItems.map(item => (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 ${
                currentView === item.view ? 'text-yellow-500' : 'text-gray-400'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-bold">{item.label}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default App;
