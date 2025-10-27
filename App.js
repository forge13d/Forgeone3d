import React, { useRef, useState } from 'react';
import { init, sendForm } from '@emailjs/browser';
import { motion } from 'framer-motion';

const SERVICE_ID = 'YOUR_SERVICE_ID';
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

// Initialize EmailJS (you can also init later)
init(PUBLIC_KEY);

export default function App() {
  const form = useRef();
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    sendForm(SERVICE_ID, TEMPLATE_ID, form.current)
      .then(() => {
        setStatus('sent');
        form.current.reset();
      })
      .catch((err) => {
        console.error(err);
        setStatus('error');
      });
  };

  return (
    <div className="container">
      <motion.div className="card" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
        <h1>Forge One 3D</h1>
        <p className="lead">Pioneering the future of creation through precision 3D printing and innovation.</p>

        <form ref={form} onSubmit={handleSubmit}>
          <input type="text" name="from_name" placeholder="Your name" required />
          <input type="email" name="reply_to" placeholder="Your email" required />
          <textarea name="message" rows="4" placeholder="Your message" required></textarea>
          <button type="submit">
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <footer>
          {status === 'sent' && <div>Thanks! Your message was sent ✅</div>}
          {status === 'error' && <div>Oops — something went wrong. Try again later.</div>}
          <div style={{marginTop:8}}>© {new Date().getFullYear()} Forge One 3D — Designed with precision.</div>
        </footer>
      </motion.div>
    </div>
  );
}
