import React from "react";

const Contact = () => {
  return (
    <div className="h-[80%] w-full flex flex-col justify-center items-center bg-black text-red-400 rounded-3xl shadow-[0_0_25px_#ff0000] border border-red-700 p-10 transition-all duration-500 hover:shadow-[0_0_45px_#ff0000]">
      <h1 className="text-5xl font-extrabold mb-6 drop-shadow-[0_0_12px_#ff0000]">
        Contact Us
      </h1>

      <p className="text-gray-300 text-center text-lg max-w-2xl mb-8 leading-relaxed">
        Have questions or feedback? We’d love to hear from you!  
        Reach out to our team and we’ll get back to you as soon as possible.
      </p>

      <form className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded-xl bg-gray-900 border border-red-700 text-gray-200 focus:outline-none focus:shadow-[0_0_10px_#ff0000] transition-all duration-300"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded-xl bg-gray-900 border border-red-700 text-gray-200 focus:outline-none focus:shadow-[0_0_10px_#ff0000] transition-all duration-300"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="p-3 rounded-xl bg-gray-900 border border-red-700 text-gray-200 focus:outline-none focus:shadow-[0_0_10px_#ff0000] transition-all duration-300"
        ></textarea>
        <button
          type="submit"
          className="mt-2 bg-red-700 border border-red-600 rounded-xl text-white font-semibold py-2 active:scale-95 transition-all duration-300 hover:shadow-[0_0_25px_#ff0000]"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
