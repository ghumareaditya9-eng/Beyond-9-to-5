import React, { useState } from 'react';
import api from '../services/api';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Instagram
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Trek Inquiry',
    trekOfInterest: 'Harishchandragad & Kokankada Cliff Trek',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'Can solo travelers or solo female travelers join your Sahyadri treks?',
      a: 'Absolutely! Over 45% of Beyond 9 to 5 adventurers join as solo travelers. We uphold strict female safety protocols, separate tent arrangements on camping treks (Rajmachi, Harishchandragad), and certified trek leads with female marshals on our weekend batches.'
    },
    {
      q: 'How fit do I need to be for treks like Kalsubai Peak or Harishchandragad?',
      a: 'Most Maharashtra Sahyadri treks range from Easy-Moderate to Moderate. If you can walk 4-5 km comfortably or climb 4-5 flights of stairs without extreme exhaustion, you can comfortably summit Kalsubai or trek to Kokankada. Our leads maintain an enjoyable, steady group pace with regular hydration breaks.'
    },
    {
      q: 'Where are the pickup and drop-off points in Pune and Mumbai?',
      a: 'We provide dedicated non-AC/AC private bus transits. In Pune: FC Road (Goodluck Cafe), Wakad (Hinjawadi Flyover), and Nashik Phata. In Mumbai: Dadar (Pritam Hotel), Chembur, Vashi Highway, and Thane (Teen Hath Naka). Specific pickup timings are shared on our batch WhatsApp group 24 hours prior.'
    },
    {
      q: 'What type of food is served on the trek?',
      a: 'We support local Sahyadri village families who prepare authentic, freshly cooked, piping-hot Maharashtrian meals — including unlimited Pithla Bhakri, Thecha, Dal-Rice, seasonal vegetables, and hot village tea. Clean bottled/filtered drinking water is provided at basecamps.'
    },
    {
      q: 'Do I need special trekking shoes or gear?',
      a: 'For Sahyadri trails, good trekking shoes or sneakers with deep rubber lugs/grip are essential, especially during monsoon rocky paths or ladder sections. You do not need expensive technical gear — just a comfortable 20-30L backpack, 2 liters of water, rain poncho/jacket, personal ID, and an extra change of dry clothes.'
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await api.post('/content/contact', formData);
      if (res.data.success) {
        setSuccessMsg(res.data.message);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: 'Trek Inquiry',
          trekOfInterest: 'Harishchandragad & Kokankada Cliff Trek',
          message: ''
        });
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to submit your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-forest-700 font-bold text-xs uppercase tracking-wider block mb-2">
            Get in Touch
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-forest-950">
            Talk to Our Sahyadri Trek Leaders
          </h1>
          <p className="mt-3 text-stone-600 text-sm">
            Have questions about trail difficulty, weekend batch pickups from Pune/Mumbai, or corporate offsite treks? We are here to guide you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          {/* Contact Details Info Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-forest-900 text-white rounded-3xl p-8 shadow-card space-y-6">
              <h3 className="font-display font-bold text-xl text-white pb-3 border-b border-forest-800">
                Basecamp Coordinates
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Operational Hubs:</strong>
                    <span className="text-stone-300">Pune Hub (FC Road / Wakad) & Mumbai Hub (Dadar / Thane / Navi Mumbai), Maharashtra, India</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Helpline & WhatsApp:</strong>
                    <span className="text-stone-300">+91 98765 43210 / +91 98123 45678</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Direct Email:</strong>
                    <span className="text-stone-300">expeditions@beyond9to5.com</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Support Hours:</strong>
                    <span className="text-stone-300">Mon - Sat: 9:00 AM – 8:00 PM IST (Emergency trail support 24/7)</span>
                  </div>
                </div>
              </div>

              {/* Instagram link button */}
              <div className="pt-4 border-t border-forest-800">
                <a
                  href="https://www.instagram.com/beyond9to5__/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 text-pink-300 hover:text-white transition font-semibold text-xs"
                >
                  <Instagram className="w-4 h-4" />
                  <span>DM us on Instagram: @beyond9to5__</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
              <h3 className="font-display font-bold text-xl text-forest-950 mb-2">
                Send Us a Message
              </h3>
              <p className="text-xs text-stone-500 mb-6">
                Fill in your details and our senior trek leader will reach out to you within 24 hours.
              </p>

              {successMsg && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-stone-600 uppercase mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-forest-700 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-600 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-forest-700 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-stone-600 uppercase mb-1">Mobile / WhatsApp Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-forest-700 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-600 uppercase mb-1">Trek of Interest</label>
                    <select
                      value={formData.trekOfInterest}
                      onChange={(e) => setFormData({ ...formData, trekOfInterest: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none font-medium"
                    >
                      <option value="Harishchandragad & Kokankada Cliff Trek">Harishchandragad & Kokankada Cliff Trek</option>
                      <option value="Kalsubai Peak – Highest Point of Maharashtra (5,400 ft)">Kalsubai Peak – Highest Point of Maharashtra (5,400 ft)</option>
                      <option value="Devkund Secret Waterfall Trail Trek">Devkund Secret Waterfall Trail Trek</option>
                      <option value="Rajmachi Fort & Kondane Caves Weekend Camp">Rajmachi Fort & Kondane Caves Weekend Camp</option>
                      <option value="Torna Fort – Monumental Prachandagad Trek">Torna Fort – Monumental Prachandagad Trek</option>
                      <option value="Sandhan Valley – Valley of Shadows Canyon Trek">Sandhan Valley – Valley of Shadows Canyon Trek</option>
                      <option value="Custom Corporate / College Sahyadri Trek">Custom Corporate / College Sahyadri Trek</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-600 uppercase mb-1">Your Message or Question</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Ask about batch availability, gear requirements, pickup points, or customization..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs focus:outline-none focus:border-forest-700 font-medium"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-forest-900 hover:bg-forest-800 text-white font-bold py-3 px-6 rounded-xl transition shadow flex items-center space-x-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-adventure-orange" />
                  <span>{loading ? 'Sending Inquiry...' : 'Submit Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-sm max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="font-display font-bold text-2xl text-forest-950 flex items-center justify-center space-x-2">
              <HelpCircle className="w-6 h-6 text-adventure-orange" />
              <span>Frequently Asked Questions</span>
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Everything you need to know before stepping out of your routine.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-stone-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-4 bg-stone-50 hover:bg-stone-100 flex items-center justify-between text-left text-xs sm:text-sm font-bold text-forest-950 transition"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 shrink-0 text-stone-500" /> : <ChevronDown className="w-4 h-4 shrink-0 text-stone-500" />}
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
