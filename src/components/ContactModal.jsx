import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import axios from "axios";

// Optional: set VITE_CONTACT_ENDPOINT in .env to POST the form to your own API route.
// Without it, submitting opens an email to the studio inbox with the details filled in.
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
const CONTACT_EMAIL = "showmeyouripfastfast@gmail.com";
const WHATSAPP_NUMBER = "919643388118"; // +91 9643388118, country code + number, no symbols

const inputCls = "w-full bg-transparent border-b border-gray-700 focus:border-base outline-none py-3 px-3 text-xl uppercase tracking-wide";

export default function ContactModal({ onClose }) {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", via: "email" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    gsap.fromTo(ref.current, { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" });
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const { via, ...data } = form;

    if (via === "whatsapp") {
      const text = `Hi Angel Web Creations, I'd like to start a project.\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\n\n${data.message}`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win) window.location.href = url; // popup blocked: open in the same tab
      setStatus("Opening WhatsApp… if nothing opens, message us on +91 96433 88118");
      return;
    }

    if (!CONTACT_ENDPOINT) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\n\n${data.message}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`New project enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      setStatus("Opening your email app… if nothing opens, write to " + CONTACT_EMAIL);
      return;
    }
    try {
      await axios.post(CONTACT_ENDPOINT, data);
      setStatus("Thanks! We will get back to you soon.");
      setForm({ name: "", email: "", phone: "", message: "", via: "email" });
    } catch {
      setStatus("Something went wrong. Please try again or email " + CONTACT_EMAIL);
    }
  };

  return (
    <div ref={ref} className="fixed inset-0 bg-black text-white z-50 flex items-center justify-center px-6 py-12 overflow-y-auto font-[dmmonoregular]">
      <div className="absolute top-4 right-6">
        <button onClick={onClose} className="text-white text-xl cursor-pointer hover:text-base transition-colors">close</button>
      </div>
      <div className="max-w-6xl w-full">
        <h2 className="text-3xl md:text-7xl font-bold mb-6 font-[dmsanssemibold] leading-none text-nowrap">
          LET’S BUILD <br /> SOMETHING WITH WINGS
        </h2>
        <p className="text-gray-400 mb-10 text-lg leading-relaxed">
          Have an idea? Tell us about it below and we’ll turn it into a fast, search-ready website that feels alive. Drop your details and we’ll get back to you personally.
        </p>
        <form onSubmit={submit} className="space-y-1.5">
          <input type="text" name="name" placeholder="NAME" value={form.name} onChange={change} required minLength={2} className={inputCls} />
          <input type="email" name="email" placeholder="EMAIL" value={form.email} onChange={change} required pattern=".+@.+\..+" className={inputCls} />
          <input type="tel" name="phone" placeholder="PHONE (10 DIGITS)" value={form.phone} onChange={change} pattern="[0-9]{10}" className={inputCls} />
          <textarea name="message" placeholder="TELL US ABOUT YOUR PROJECT" value={form.message} onChange={change} required minLength={5} rows="5" className={`${inputCls} resize-none`} />
          <select name="via" value={form.via} onChange={change} aria-label="How should we send your enquiry?" className={`${inputCls.replace("bg-transparent", "bg-black")} cursor-pointer appearance-none`}>
            <option value="email">SEND VIA EMAIL</option>
            <option value="whatsapp">SEND VIA WHATSAPP</option>
          </select>
          <button type="submit" className="w-full py-4 bg-angel text-white font-bold text-xl rounded-sm hover:bg-angel-dark transition-all duration-300 uppercase cursor-pointer">
            {form.via === "whatsapp" ? "Chat on WhatsApp" : "Let’s build it"}
          </button>
        </form>
        {status && <p className="mt-8 text-center text-sm text-gray-400">{status}</p>}
      </div>
    </div>
  );
}
