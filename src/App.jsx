import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  User,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Star,
  ChevronRight,
  CheckCircle2,
  X,
  Menu,
  Facebook,
  Instagram,
} from 'lucide-react';

// Mock Data
const CAR_MODELS = [
  {
    id: 1,
    name: 'Toyota Alphard v3',
    type: 'Luxury Van',
    capacity: '6-7 ที่นั่ง',
    price: 3500,
    image: '/images/alphard.png',
    features: ['Wi-Fi ฟรี', 'เครื่องดื่มต้อนรับ', 'เบาะ VIP Captain Seats', 'คนขับพูดภาษาอังกฤษได้']
  },
  {
    id: 2,
    name: 'Hyundai Staria VIP',
    type: 'Luxury Van',
    capacity: '7-9 ที่นั่ง',
    price: 3200,
    image: '/images/staria.png',
    features: ['ภายในกว้างขวาง', 'ประตูสไลด์ไฟฟ้า', 'เบาะหนังแท้', 'ระบบความบันเทิงล้ำสมัย']
  },
  {
    id: 3,
    name: 'Mercedes-Benz E-Class',
    type: 'Premium Sedan',
    capacity: '3-4 ที่นั่ง',
    price: 4500,
    image: '/images/mercedes.png',
    features: ['ความหรูหราขั้นสุด', 'ความสบายระดับผู้บริหาร', 'ตรงต่อเวลา 100%', 'ภาพลักษณ์ระดับผู้นำ']
  }
];

const FeatureItem = ({ icon: Icon, title, desc }) => (
  <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300">
    <div className="p-2.5 rounded-lg bg-brand-gold/20 text-brand-gold shrink-0">
      <Icon size={20} />
    </div>
    <div>
      <h3 className="font-bold text-white text-sm mb-0.5">{title}</h3>
      <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
    </div>
  </div>
);

function App() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    pickupLocation: '',
    dropoffLocation: '',
    specialRequest: ''
  });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingStep(3);
  };

  const resetBooking = () => {
    setBookingStep(1);
    setSelectedCar(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      pickupLocation: '',
      dropoffLocation: '',
      specialRequest: ''
    });
  };

  return (
    <div className="min-h-screen bg-brand-dark scroll-smooth font-sans text-[15px]">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-dark/95 backdrop-blur-md py-3 border-b border-white/10' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 rounded bg-brand-gold flex items-center justify-center text-brand-dark font-black text-xs transform group-hover:rotate-12 transition-transform">
              RC
            </div>
            <span className="text-lg font-bold tracking-tighter text-white uppercase">RENT<span className="text-brand-gold">CAR</span>.VIP</span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[13px] font-semibold text-gray-400">
            <a href="#cars" className="hover:text-brand-gold transition-colors">เลือกรถ</a>
            <a href="#features" className="hover:text-brand-gold transition-colors">บริการ</a>
            <a href="#about" className="hover:text-brand-gold transition-colors">เกี่ยวกับเรา</a>
            <button className="px-5 py-2 rounded-lg border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 font-bold uppercase tracking-wider text-[11px]">
              ติดต่อเรา
            </button>
          </div>

          <button className="md:hidden text-white">
            <Menu size={20} />
          </button>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {bookingStep === 1 && (
          <motion.div
            key="browse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <header className="relative h-[85vh] flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/70 to-transparent z-10"></div>
                <img
                  src="/images/hero.png"
                  alt="Luxury Black Van"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="container mx-auto px-4 lg:px-8 relative z-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-xl"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-[1px] bg-brand-gold"></div>
                    <span className="text-brand-gold uppercase tracking-[0.2em] text-[10px] font-black">Premium Chauffeur</span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.15] mb-6">
                    การเดินทางที่ <br />
                    <span className="gold-text-gradient italic">เหนือระดับกว่าใคร</span>
                  </h1>
                  <p className="text-base text-gray-400 mb-8 max-w-md leading-relaxed">
                    สัมผัสความหรูหราและการดูแลระดับ VIP ในทุกเส้นทาง โดยคนขับมืออาชีพ รถใหม่สะอาด และความเป็นส่วนตัวสูงสุดของคุณ
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a href="#cars" className="px-7 py-3.5 bg-brand-gold text-brand-dark font-black rounded-xl hover:scale-105 transition-all shadow-lg shadow-brand-gold/10 text-sm">
                      เลือกชมรถ
                    </a>
                    <button className="px-7 py-3.5 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all text-sm">
                      วิธีการจอง
                    </button>
                  </div>
                </motion.div>
              </div>
            </header>

            {/* Features Section */}
            <section id="features" className="py-16 bg-brand-dark relative">
              <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <FeatureItem
                    icon={ShieldCheck}
                    title="ความปลอดภัยสูงสุด"
                    desc="คนขับผ่านการคัดกรองอย่างเข้มงวด และรถได้รับการตรวจสอบทุกครั้ง"
                  />
                  <FeatureItem
                    icon={Clock}
                    title="ตรงต่อเวลา"
                    desc="พนักงานสแตนด์บายก่อนเวลา เพื่อให้คุณถึงที่หมายตามกำหนด"
                  />
                  <FeatureItem
                    icon={User}
                    title="พนักงานมืออาชีพ"
                    desc="แต่งกายสุภาพ บริการด้วยใจ และสามารถสื่อสารภาษาอังกฤษได้"
                  />
                  <FeatureItem
                    icon={Star}
                    title="ประสบการณ์ VIP"
                    desc="ผ้าเย็น น้ำดื่มพรีเมียม และ Wi-Fi ไว้บริการบนรถทุกคัน"
                  />
                </div>
              </div>
            </section>

            {/* Car List Section */}
            <section id="cars" className="py-20 bg-brand-gray/20">
              <div className="container mx-auto px-4 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                  <div>
                    <span className="text-brand-gold uppercase tracking-[0.1em] text-[10px] font-bold mb-2 block">Our Portfolio</span>
                    <h2 className="text-3xl font-black text-white">รถยนต์แนะนำ</h2>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 text-[11px] font-bold cursor-pointer">ทั้งหมด</span>
                    <span className="px-4 py-1.5 rounded-full bg-white/5 text-gray-500 hover:text-white transition-colors text-[11px] font-bold cursor-pointer">รถตู้</span>
                    <span className="px-4 py-1.5 rounded-full bg-white/5 text-gray-500 hover:text-white transition-colors text-[11px] font-bold cursor-pointer">ซีดาน</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CAR_MODELS.map((car, idx) => (
                    <motion.div
                      key={car.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                      className="group bg-brand-gray/50 border border-white/5 rounded-2xl overflow-hidden hover:border-brand-gold/30 transition-all duration-300 shadow-lg"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={car.image}
                          alt={car.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-3 right-3 bg-brand-dark/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] font-black text-brand-gold border border-white/10 uppercase tracking-widest">
                          {car.type === 'Luxury Van' ? 'Luxury Van' : 'Premium Sedan'}
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-bold text-white mb-0.5">{car.name}</h3>
                            <div className="flex items-center gap-1.5 text-gray-500 text-[12px]">
                              <User size={12} /> <span>{car.capacity}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-brand-gold font-black text-xl tracking-tighter">฿{car.price.toLocaleString()}</span>
                            <span className="text-gray-600 text-[9px] block uppercase font-black uppercase">ต่อวัน</span>
                          </div>
                        </div>

                        <div className="space-y-1.5 mb-6">
                          {car.features.slice(0, 3).map((feature, i) => (
                            <div key={i} className="flex items-center gap-2 text-[12px] text-gray-400">
                              <CheckCircle2 size={13} className="text-brand-gold" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>

                        <button
                          onClick={() => {
                            setSelectedCar(car);
                            setBookingStep(2);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full py-3 bg-white/5 hover:bg-brand-gold hover:text-brand-dark border border-white/10 hover:border-brand-gold transition-all duration-300 rounded-xl font-black uppercase text-[11px] tracking-widest flex items-center justify-center gap-1.5"
                        >
                          เลือกจอง <ChevronRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {bookingStep === 2 && (
          <motion.div
            key="booking"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pt-24 pb-16 container mx-auto px-4 lg:px-8"
          >
            <div className="max-w-4xl mx-auto flex flex-col lg:flex-row gap-8">
              {/* Form Content */}
              <div className="flex-1">
                <button
                  onClick={() => setBookingStep(1)}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-brand-gold mb-6 transition-colors font-bold text-xs"
                >
                  <X size={16} /> <span>ย้อนกลับ</span>
                </button>

                <h2 className="text-3xl font-black text-white mb-1.5">รายละเอียดจอง</h2>
                <p className="text-gray-500 mb-8 text-sm">ทีมงานจะติดต่อกลับเพื่อยืนยันภายใน 15 นาที</p>

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">ชื่อ-นามสกุล</label>
                      <input
                        required
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        type="text"
                        placeholder="ชื่อผู้จอง"
                        className="w-full bg-brand-gray/30 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-gold transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">เบอร์โทรศัพท์</label>
                      <input
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        type="tel"
                        placeholder="08X-XXX-XXXX"
                        className="w-full bg-brand-gray/30 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-gold transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">อีเมล</label>
                    <input
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-brand-gray/30 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-gold transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">วันที่รับ</label>
                      <input
                        required
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        type="date"
                        className="w-full bg-brand-gray/30 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-gold transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">เวลา</label>
                      <input
                        required
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        type="time"
                        className="w-full bg-brand-gray/30 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-gold transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">จุดนัดพบบ</label>
                    <input
                      required
                      name="pickupLocation"
                      value={formData.pickupLocation}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="สนามบิน, โรงแรม หรือจุดอื่นๆ"
                      className="w-full bg-brand-gray/30 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-gold transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">ความต้องการเพิ่มเติม</label>
                    <textarea
                      name="specialRequest"
                      value={formData.specialRequest}
                      onChange={handleInputChange}
                      rows="2"
                      placeholder="ระบุความต้องการพิเศษ"
                      className="w-full bg-brand-gray/30 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-gold transition-all"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-gold text-brand-dark font-black uppercase text-xs tracking-[0.2em] rounded-xl shadow-lg shadow-brand-gold/10 hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    ยืนยันคำขอจอง
                  </button>
                </form>
              </div>

              {/* Order Summary Sidebar */}
              <div className="w-full lg:w-80">
                <div className="sticky top-28 glass rounded-2xl overflow-hidden shadow-xl">
                  <div className="h-32 relative">
                    <img src={selectedCar.image} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent"></div>
                    <div className="absolute bottom-3 left-3">
                      <p className="text-[9px] font-black text-brand-gold uppercase tracking-widest">{selectedCar.type}</p>
                      <h3 className="text-base font-bold text-white leading-none">{selectedCar.name}</h3>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-500">อัตราค่าเช่า</span>
                      <span className="text-white font-bold">฿{selectedCar.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-500">คนขับมืออาชีพ</span>
                      <span className="text-green-500 font-bold uppercase text-[10px]">Included</span>
                    </div>
                    <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                      <span className="text-white text-xs font-bold">มัดจำล็อครถ</span>
                      <span className="text-brand-gold text-[18px] font-black leading-none">฿1,000</span>
                    </div>
                    <p className="text-[9px] text-gray-600 text-center leading-relaxed">
                      *การชำระมัดจำเพื่อยืนยันคิวรถเท่านั้น <br />
                      ส่วนที่เหลือชำระให้คนขับในวันใช้บริการ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {bookingStep === 3 && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-screen flex items-center justify-center p-4 bg-brand-dark"
          >
            <div className="max-w-sm w-full bg-brand-gray/50 p-8 rounded-3xl text-center border border-white/5 shadow-2xl">
              <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} className="text-brand-gold" />
              </div>
              <h2 className="text-2xl font-black text-white mb-2">จองรถสำเร็จ!</h2>
              <p className="text-gray-400 mb-8 leading-relaxed text-[13px]">
                ขอบคุณคุณ <b>{formData.fullName}</b> ข้อมูลการจองรถ <b>{selectedCar.name}</b> ส่งถึงเราแล้ว <br /><br />
                เราจะส่งรายละเอียดไปที่ <u>official@rentcar.com</u> และเจ้าหน้าที่จะรีบติดต่อกลับครับ
              </p>
              <button
                onClick={resetBooking}
                className="w-full py-3.5 bg-brand-gold text-brand-dark font-black tracking-widest uppercase rounded-xl hover:scale-105 transition-all text-[11px]"
              >
                กลับหน้าหลัก
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-[#050507] border-t border-white/5 py-10">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 rounded bg-brand-gold flex items-center justify-center text-brand-dark font-black text-[10px]">
              RC
            </div>
            <span className="text-sm font-black tracking-tighter text-white uppercase italic">Rent<span className="text-brand-gold">Car</span>.VIP</span>
          </div>
          <p className="text-gray-600 text-[11px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} RENTCAR.VIP • LUXURY TRAVEL EXPERIENCE
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
