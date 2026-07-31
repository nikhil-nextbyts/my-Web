import { useState } from "react";
import { SquareTerminal } from "lucide-react";

function Terminal() {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const getTime = () =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setStatus("❌ System: Email is required.");
      return;
    }

    if (!note.trim()) {
      setStatus("❌ System: Message cannot be empty.");
      return;
    }

    setLoading(true);
    setStatus("");

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setLoading(false);
    setStatus(`✔ [${getTime()}] System: Guest note received.`);
    setEmail("");
    setNote("");
  };

  return (
    <section className="px-margin-mobile md:px-gutter max-w-container-max mx-auto py-12">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <SquareTerminal size={20} className="text-primary-fixed" />

          <h2 className="font-label-caps text-label-caps uppercase tracking-widest">
            Leave a Guest Note...
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="text-primary-fixed font-bold select-none">
              &gt;
            </span>

            <input
              type="email"
              required
              autoComplete="email"
              placeholder="guest@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                bg-transparent
                outline-none
                border-none
                text-on-surface
                placeholder:text-on-surface-variant/40
                transition-all
                duration-300
                focus:text-primary-fixed
                dark:focus:drop-shadow-[0_0_8px_rgba(0,255,255,0.4)]
                focus:drop-shadow-[0_0_8px_rgba(0,0,0,0.4)]
              "
            />
          </div>

          <div className="flex items-start gap-4">
            <span className="text-primary-fixed font-bold select-none">
              &gt;
            </span>

            <textarea
              rows={4}
              placeholder="Hello Nikhil!"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="
                w-full
                bg-transparent
                resize-none
                outline-none
                border-none
                p-0
                text-on-surface
                placeholder:text-on-surface-variant/40
                transition-all
                duration-300
                focus:text-primary-fixed
                dark:focus:drop-shadow-[0_0_8px_rgba(0,255,255,0.4)]
                focus:drop-shadow-[0_0_8px_rgba(0,0,0,1)]
                "
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3
              rounded-lg
              bg-primary-fixed
              text-on-primary-fixed
              transition-all
              duration-300
              hover:scale-[1.02]
              hover:shadow-[0_0_25px_rgba(0,255,255,.25)]
              active:scale-95
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Executing..." : "Execute"}
          </button>

          {status && (
            <div
              className="
                mt-6
                rounded-lg
                border
                border-primary-fixed/20
                bg-primary-fixed/5
                p-4
                font-code-sm
                text-primary-fixed
                animate-in
                fade-in
              "
            >
              {status}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default Terminal;
