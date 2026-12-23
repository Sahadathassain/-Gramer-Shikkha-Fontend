export const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

/** status 0 means the server could not be reached. */
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
export const isOffline = (error) => error instanceof ApiError && error.status === 0;

let getToken = async () => null;
export const setTokenSource = (source) => { getToken = source; };

export async function request(path, { method = "GET", body, headers = {}, signal, auth = true } = {}) {
  const token = auth ? await getToken().catch(() => null) : null;
  const raw = body instanceof Blob;
  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      signal,
      headers: {
        ...(body && !raw && { "Content-Type": "application/json" }),
        ...(raw && { "Content-Type": body.type || "application/octet-stream" }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
      },
      body: raw ? body : body && JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError(0, "offline");
  }
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new ApiError(response.status, data.message || response.statusText);
  }
  return response;
}
export const api = async (path, options) => (await request(path, options)).json();

/** Same as PART in the backend. Hosts such as Vercel refuse request bodies over 4.5 MB. */
export const PART = 2 * 1024 * 1024;
const PART_TRIES = 4;

async function sendPart(path, body) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await request(path, { method: "PUT", body });
    } catch (error) {
      if (attempt === PART_TRIES || !(error.status === 0 || error.status >= 500)) throw error;
      await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
    }
  }
}

/** Large files go in parts, so a dropped connection repeats one part and not the whole file. */
export async function uploadFile(blob, purpose, name = "") {
  const query = `purpose=${purpose}&name=${encodeURIComponent(name)}`;
  if (blob.size <= PART) return (await api(`/api/files?${query}`, { method: "POST", body: blob })).data;
  const id = crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
  const parts = Math.ceil(blob.size / PART);
  for (let i = 0; i < parts; i++) {
    await sendPart(`/api/files/parts/${id}/${i}?purpose=${purpose}`, blob.slice(i * PART, (i + 1) * PART));
  }
  return (await api(`/api/files?${query}&upload=${id}&parts=${parts}`, { method: "POST" })).data;
}

const KNOWN = {
  "This code is wrong or has expired": "কোডটি ভুল, অথবা মেয়াদ শেষ হয়ে গেছে।",
  "Your account already has a different role": "এই অ্যাকাউন্টে আগে থেকেই অন্য ভূমিকা আছে।",
  "This account has been suspended": "এই অ্যাকাউন্টটি বন্ধ রাখা হয়েছে।",
  "Your teacher account is waiting for admin approval.": "আপনার শিক্ষক অ্যাকাউন্ট এখনো যাচাই হয়নি।",
  "This question has already been answered or closed": "এই প্রশ্নের উত্তর এর মধ্যেই দেওয়া হয়েছে।",
  "Add lesson text, a file or a link": "পাঠের লেখা, ফাইল অথবা লিংক দিন।",
  "Add the official source link before marking as verified": "যাচাই করা দেখাতে হলে আগে অফিসিয়াল উৎসের লিংক দিন।",
  "This file type is not supported": "এই ধরনের ফাইল নেওয়া যায় না।",
  "This chapter still has lessons": "এই অধ্যায়ে এখনো পাঠ আছে, তাই মোছা যাবে না।",
  "This was changed after you opened it. Please look again.": "আপনি খোলার পর এটি বদলেছে। পাতাটি আবার খুলে দেখুন।",
  "Approve the teacher account first": "আগে শিক্ষকের অ্যাকাউন্ট অনুমোদন করুন।",
  "You have asked many questions today. Please try again tomorrow.": "আজ অনেক প্রশ্ন করেছেন। আগামীকাল আবার করুন।",
  "This record already exists": "এটি আগে থেকেই আছে।",
};
const BY_STATUS = {
  0: "ইন্টারনেট সংযোগ নেই। সংযোগ পেলে আবার চেষ্টা করুন।",
  400: "দেওয়া তথ্যে ভুল আছে। দেখে আবার চেষ্টা করুন।",
  401: "আবার লগইন করুন।",
  403: "এই কাজের অনুমতি নেই।",
  404: "যা খুঁজছেন তা পাওয়া যায়নি।",
  409: "এটি আগে থেকেই আছে।",
  413: "ফাইলটি অনেক বড়।",
  503: "এখন অ্যাকাউন্ট খোলা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
  429: "একটু অপেক্ষা করে আবার চেষ্টা করুন।",
};
export const errorText = (error) =>
  KNOWN[error?.message] || BY_STATUS[error?.status] || "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।";
