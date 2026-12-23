import { Note, Page } from "../ui/kit.jsx";

// General guidance kept inside the app, so it also opens offline. Rules change
// yearly, so exact marks and dates are left to the official sources.
const PATHS = [
  { id: "hsc", name: "এইচএসসি", what: "একাদশ ও দ্বাদশ শ্রেণির পড়া। বিজ্ঞান, মানবিক বা ব্যবসায় শিক্ষা থেকে একটি বিভাগ নিতে হয়।", who: "এসএসসি বা সমমান পাস শিক্ষার্থী। কোন কলেজে কত জিপিএ লাগবে, তা কলেজ অনুযায়ী আলাদা।", time: "২ বছর", future: "বিশ্ববিদ্যালয়, মেডিকেল, ইঞ্জিনিয়ারিং, নার্সিং ও অন্যান্য উচ্চশিক্ষা।", links: [["মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর", "https://dshe.gov.bd"]] },
  { id: "diploma", name: "ডিপ্লোমা ইন ইঞ্জিনিয়ারিং", what: "পলিটেকনিক ইনস্টিটিউটে সিভিল, ইলেকট্রিক্যাল, কম্পিউটারের মতো বিষয়ে হাতে-কলমে পড়া।", who: "এসএসসি বা সমমান পাস। গণিতে ন্যূনতম জিপি চাওয়া হয়, ভর্তির বিজ্ঞপ্তিতে দেখে নিন।", time: "৪ বছর", future: "উপসহকারী প্রকৌশলী ও কারিগরি চাকরি, অথবা পরে বিএসসি ইঞ্জিনিয়ারিং।", links: [["বাংলাদেশ কারিগরি শিক্ষা বোর্ড", "https://bteb.gov.bd"], ["কারিগরি শিক্ষা অধিদপ্তর", "https://techedu.gov.bd"]] },
  { id: "technical", name: "এইচএসসি (ভোকেশনাল) ও বিএমটি", what: "সাধারণ বিষয়ের সঙ্গে একটি কারিগরি বা ব্যবসায়িক দক্ষতা শেখা।", who: "এসএসসি বা এসএসসি (ভোকেশনাল) পাস। প্রতিষ্ঠান অনুযায়ী শর্ত আলাদা।", time: "২ বছর", future: "দক্ষ কর্মী হিসেবে চাকরি, নিজের কাজ, অথবা উচ্চশিক্ষা।", links: [["বাংলাদেশ কারিগরি শিক্ষা বোর্ড", "https://bteb.gov.bd"]] },
  { id: "nursing", name: "নার্সিং ও মিডওয়াইফারি", what: "রোগীর সেবা, মা ও শিশুর যত্ন শেখা। হাসপাতালে ব্যবহারিক প্রশিক্ষণ থাকে।", who: "এইচএসসি বা সমমান পাসের পর ভর্তি পরীক্ষা দিতে হয়। তাই এসএসসির পরে আগে এইচএসসি শেষ করতে হবে।", time: "ডিপ্লোমা ৩ বছর, বিএসসি ৪ বছর", future: "সরকারি ও বেসরকারি হাসপাতাল, ক্লিনিক, বিদেশে চাকরি।", links: [["নার্সিং ও মিডওয়াইফারি অধিদপ্তর", "https://dgnm.gov.bd"], ["বাংলাদেশ নার্সিং ও মিডওয়াইফারি কাউন্সিল", "https://bnmc.gov.bd"]] },
  { id: "agriculture", name: "কৃষি ডিপ্লোমা", what: "ফসল, মাটি, বীজ ও আধুনিক চাষের পদ্ধতি নিয়ে পড়া।", who: "এসএসসি বা সমমান পাস। শর্ত ভর্তির বিজ্ঞপ্তিতে থাকে।", time: "৪ বছর", future: "উপসহকারী কৃষি কর্মকর্তা, বীজ ও সার কোম্পানি, নিজের খামার।", links: [["কৃষি সম্প্রসারণ অধিদপ্তর", "https://dae.gov.bd"], ["বাংলাদেশ কারিগরি শিক্ষা বোর্ড", "https://bteb.gov.bd"]] },
  { id: "vocational", name: "স্বল্পমেয়াদি কারিগরি প্রশিক্ষণ", what: "ইলেকট্রিক, ড্রাইভিং, সেলাই, কম্পিউটার, রেফ্রিজারেশনের মতো একটি কাজ শেখা।", who: "অনেক কোর্সে অষ্টম শ্রেণি পাস হলেই চলে। কোর্স অনুযায়ী বয়স ও যোগ্যতা দেখে নিন।", time: "সাধারণত কয়েক সপ্তাহ থেকে ৬ মাস", future: "দ্রুত কাজ শুরু, নিজের দোকান, দক্ষ কর্মী হিসেবে বিদেশে যাওয়া।", links: [["জাতীয় দক্ষতা উন্নয়ন কর্তৃপক্ষ", "https://nsda.gov.bd"], ["জনশক্তি, কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো", "https://bmet.gov.bd"]] },
];

export default function Careers() {
  return (
    <Page title="এসএসসির পরে কী পড়বেন?" intro="ছয়টি পথ, পাশাপাশি দেখে নিন।" narrow>
      <Note>ভর্তির শর্ত প্রতি বছর বদলাতে পারে। আবেদনের আগে নিচের সরকারি ওয়েবসাইট দেখে নিন।</Note>
      <nav aria-label="পথগুলো" className="mb-6 flex flex-wrap gap-2">{PATHS.map((p) => <a key={p.id} className="chip" href={`#${p.id}`}>{p.name}</a>)}</nav>
      <div className="space-y-5">
        {PATHS.map((p) => (
          <section key={p.id} id={p.id} className="sheet scroll-mt-20 p-5">
            <h2 className="text-2xl">{p.name}</h2>
            <p className="font-bold text-margin">{p.time}</p>
            <p className="mt-2">{p.what}</p>
            <h3 className="mt-3">কারা পড়তে পারবেন</h3><p>{p.who}</p>
            <h3 className="mt-3">এরপর কী করা যায়</h3><p>{p.future}</p>
            <h3 className="mt-3">সরকারি তথ্য</h3>
            <ul>{p.links.map(([label, url]) => <li key={url}><a className="link inline-flex min-h-11 items-center" href={url} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
