import type { FormEvent } from 'react';

export default function Contact() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.open(`mailto:vg.vishal.gupta.10@gmail.com?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <section
      id="contact"
      className="border-b border-border max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2"
    >
      {/* Left */}
      <div className="px-6 md:px-10 py-14 flex flex-col gap-6 md:border-r border-border border-b md:border-b-0">
        <p className="font-mono text-[11px] text-txt-3 uppercase tracking-widest flex items-center gap-2">
          <span className="text-green font-bold">//</span> Contact
        </p>
        <h2 className="font-sans text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
          Let's make something{' '}
          <span className="text-green italic">great</span>
        </h2>
        <p className="font-sans text-sm text-txt-2 leading-relaxed max-w-sm">
          Have a project in mind? I'm always open to discussing new opportunities,
          collaborations, or just talking shop.
        </p>

        <div className="flex flex-col gap-3 mt-4">
          {[
            { icon: '✉️', label: 'Email', value: 'vg.vishal.gupta.10@gmail.com' },
            { icon: '📞', label: 'Phone', value: '+91-9954511317' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="font-mono text-sm text-green">{item.icon}</span>
              <div>
                <p className="font-mono text-[10px] text-txt-3 uppercase tracking-widest">
                  {item.label}
                </p>
                <p className="font-sans text-sm text-txt-2">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — form */}
      <div className="px-6 md:px-10 py-14">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {[
            { id: 'name', label: 'Your name', type: 'text', placeholder: 'Jane Doe' },
            { id: 'email', label: 'Email address', type: 'email', placeholder: 'jane@example.com' },
          ].map((field) => (
            <div key={field.id} className="flex flex-col gap-1.5">
              <label
                htmlFor={field.id}
                className="font-mono text-[10px] text-txt-3 uppercase tracking-widest"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                type={field.type}
                placeholder={field.placeholder}
                required
                className="bg-bg-2 border border-border rounded-lg px-4 py-3 font-sans text-sm text-txt placeholder-txt-3 outline-none focus:border-green transition-colors duration-150"
              />
            </div>
          ))}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="message"
              className="font-mono text-[10px] text-txt-3 uppercase tracking-widest"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me about your project…"
              required
              className="bg-bg-2 border border-border rounded-lg px-4 py-3 font-sans text-sm text-txt placeholder-txt-3 outline-none focus:border-green transition-colors duration-150 resize-none"
            />
          </div>

          <button
            type="submit"
            className="font-mono text-[13px] px-6 py-3 rounded-lg bg-green-dim text-green border border-green hover:bg-green hover:text-bg transition-all duration-200 self-start"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
