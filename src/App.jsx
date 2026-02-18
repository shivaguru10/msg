import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

function App() {
  const form = useRef();
  const [status, setStatus] = useState(''); // 'sending', 'success', 'error'

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .sendForm('service_pf729tq', 'template_onyalui', form.current, {
        publicKey: 'ZldIPW7qXycYVhTZa',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          setStatus('success');
          form.current.reset();
          // Clear success message after 5 seconds
          setTimeout(() => setStatus(''), 5000);
        },
        (error) => {
          console.log('FAILED...', error.text);
          setStatus('error');
        },
      );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 selection:bg-black selection:text-white">
      <div className="w-full max-w-md bg-white p-8 md:p-12 space-y-8 border border-gray-200 shadow-sm rounded-xl">

        <div className="text-center space-y-2">
          {/* <h1 className="text-3xl font-bold tracking-tighter">Get in touch</h1>
          <p className="text-gray-500 text-sm">Fill out the form below to send me a message.</p> */}
        </div>

        <form ref={form} onSubmit={sendEmail} className="space-y-6">

          <div className="space-y-2">
            <label htmlFor="user_name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Name
            </label>
            <input
              type="text"
              name="user_name"
              id="user_name"
              required
              className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all duration-200"
              placeholder="Your name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="user_email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Email
            </label>
            <input
              type="email"
              name="user_email"
              id="user_email"
              required
              className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all duration-200"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              required
              rows="4"
              className="flex w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all duration-200 resize-none"
              placeholder="Your message..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-black text-white hover:bg-black/90 h-10 px-4 py-2"
          >
            {status === 'sending' ? (
              <span className="animate-pulse">Sending...</span>
            ) : (
              'Send Message'
            )}
          </button>

          {status === 'success' && (
            <div className="p-3 text-sm text-green-600 bg-green-50 rounded-md text-center animate-in fade-in slide-in-from-bottom-2">
              Message sent successfully!
            </div>
          )}

          {status === 'error' && (
            <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md text-center animate-in fade-in slide-in-from-bottom-2">
              Failed to send message. Please try again.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
