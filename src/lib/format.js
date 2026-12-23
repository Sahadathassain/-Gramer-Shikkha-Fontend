export const bn = (value) => Number(value).toLocaleString("bn-BD", { maximumFractionDigits: 1 });
export const CLASS_NAMES = { 6: "ষষ্ঠ", 7: "সপ্তম", 8: "অষ্টম", 9: "নবম", 10: "দশম" };
export const CLASSES = [6, 7, 8, 9, 10];
export const className = (level) => (CLASS_NAMES[level] ? `${CLASS_NAMES[level]} শ্রেণি` : `${bn(level)} শ্রেণি`);
export function fileSize(bytes) {
  if (!bytes) return "খুব ছোট";
  return bytes < 1024 * 1024 ? `${bn(Math.max(1, Math.round(bytes / 1024)))} কেবি` : `${bn(bytes / 1024 / 1024)} এমবি`;
}
export const date = (value) => new Date(value).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" });
export function ago(value) {
  const minutes = Math.round((Date.now() - new Date(value)) / 60000);
  if (minutes < 1) return "এইমাত্র";
  if (minutes < 60) return `${bn(minutes)} মিনিট আগে`;
  if (minutes < 1440) return `${bn(Math.floor(minutes / 60))} ঘণ্টা আগে`;
  if (minutes < 10080) return `${bn(Math.floor(minutes / 1440))} দিন আগে`;
  return date(value);
}
export const daysLeft = (value) => Math.ceil((new Date(value) - Date.now()) / 86400000);
export const TYPES = { text: "লেখা", pdf: "পিডিএফ", audio: "অডিও", video: "ভিডিও" };
export const DISTRICTS = "কক্সবাজার,কিশোরগঞ্জ,কুড়িগ্রাম,কুমিল্লা,কুষ্টিয়া,খাগড়াছড়ি,খুলনা,গাইবান্ধা,গাজীপুর,গোপালগঞ্জ,চট্টগ্রাম,চাঁদপুর,চাঁপাইনবাবগঞ্জ,চুয়াডাঙ্গা,জয়পুরহাট,জামালপুর,ঝালকাঠি,ঝিনাইদহ,টাঙ্গাইল,ঠাকুরগাঁও,ঢাকা,দিনাজপুর,নওগাঁ,নড়াইল,নরসিংদী,নাটোর,নারায়ণগঞ্জ,নীলফামারী,নেত্রকোনা,নোয়াখালী,পঞ্চগড়,পটুয়াখালী,পাবনা,পিরোজপুর,ফরিদপুর,ফেনী,বগুড়া,বরগুনা,বরিশাল,বাগেরহাট,বান্দরবান,ব্রাহ্মণবাড়িয়া,ভোলা,ময়মনসিংহ,মাগুরা,মাদারীপুর,মানিকগঞ্জ,মুন্সীগঞ্জ,মেহেরপুর,মৌলভীবাজার,যশোর,রংপুর,রাঙ্গামাটি,রাজবাড়ী,রাজশাহী,লক্ষ্মীপুর,লালমনিরহাট,শরীয়তপুর,শেরপুর,সাতক্ষীরা,সিরাজগঞ্জ,সিলেট,সুনামগঞ্জ,হবিগঞ্জ".split(",");

/** Used when the subject list has never been loaded on this device, so questions can still be written offline. */
export const COMMON_SUBJECTS = ["বাংলা", "ইংরেজি", "গণিত", "বিজ্ঞান", "বাংলাদেশ ও বিশ্বপরিচয়", "তথ্য ও যোগাযোগ প্রযুক্তি", "ধর্ম ও নৈতিক শিক্ষা", "কৃষিশিক্ষা"];
