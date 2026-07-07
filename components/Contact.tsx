"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio message from ${name || "Website visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name || "-"}\nEmail: ${email || "-"}\n\nMessage:\n${message || "-"}`,
    );

    window.location.href = `mailto:achmadfauzal04@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center">
          Contact Me
        </h2>

        <p className="text-center text-gray-400 mt-3 mb-16">
          Feel free to contact me anytime.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">

          <div>

            <div className="flex items-center gap-4 mb-8">

              <Mail className="text-blue-400" />

              <div>
                <h4>Email</h4>
                <p className="text-gray-400">
                  achfauzal@apps.ipb.ac.id
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4 mb-8">

              <Phone className="text-blue-400" />

              <div>
                <h4>Phone</h4>
                <p className="text-gray-400">
                  +6282331878158
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              <MapPin className="text-blue-400" />

              <div>
                <h4>Location</h4>
                <p className="text-gray-400">
                  Jakarta, Indonesia
                </p>
              </div>

            </div>

          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Masukkan nama Anda"
              className="w-full p-4 rounded-xl bg-slate-800"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <input
              type="email"
              placeholder="Masukkan email Anda"
              className="w-full p-4 rounded-xl bg-slate-800"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <textarea
              rows={5}
              placeholder="Message..."
              className="w-full p-4 rounded-xl bg-slate-800"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />

            <button
              type="submit"
              className="bg-blue-600 px-8 py-3 rounded-xl hover:bg-blue-700 duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}