import { useEffect, useState, type ReactNode, type FormEvent, type MouseEvent } from "react";
import { useRouter } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { Access, openCollection, type Collection } from "./lookbook";
import "./entry.css";

export function AccessGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [show, toggle] = useState(false);
  const [busy, wait] = useState(false);
  const [problem, report] = useState("");
  useEffect(() => {
    if (!collection) return;
    const lock = () => {
      collection.dispose();
      setCollection(null);
    };
    window.addEventListener("pagehide", lock);
    return () => window.removeEventListener("pagehide", lock);
  }, [collection]);
  function navigate(e: MouseEvent<HTMLDivElement>) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
      return;
    const a = (e.target as Element).closest("a");
    if (!a || a.target || a.origin !== location.origin || !a.closest(".dx")) return;
    e.preventDefault();
    void router.navigate({ to: a.pathname });
  }
  async function unlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const input = e.currentTarget.elements.namedItem("access-key") as HTMLInputElement;
    wait(true);
    report("");
    try {
      const opened = await openCollection(input.value);
      input.value = "";
      toggle(false);
      setCollection(opened);
    } catch (err) {
      report(
        err instanceof Error && err.name === "OperationError"
          ? "Senha incorreta. Tente novamente."
          : "Não foi possível abrir a coleção. Verifique sua conexão e tente novamente.",
      );
      input.focus();
      input.select();
    } finally {
      wait(false);
    }
  }
  if (collection)
    return (
      <Access.Provider value={collection}>
        <div onClick={navigate}>{children}</div>
      </Access.Provider>
    );
  return (
    <main id="gate">
      <div className="campaign">
        <img src="/media/collection-man-editorial.webp" alt="" fetchPriority="high" />
      </div>
      <section aria-labelledby="heading">
        <div className="access">
          <img className="wordmark" src="/brand/draux-wordmark-dark.svg" alt="DRAUX" />
          <h1 id="heading">Acesso privado</h1>
          <form method="post" onSubmit={unlock}>
            <label htmlFor="access-key">Senha de acesso</label>
            <div className="field">
              <input
                id="access-key"
                type={show ? "text" : "password"}
                required
                maxLength={128}
                autoComplete="current-password"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="Digite a senha"
                aria-describedby="feedback"
                aria-invalid={!!problem}
              />
              <button
                id="reveal"
                type="button"
                aria-label={show ? "Ocultar senha" : "Mostrar senha"}
                aria-pressed={show}
                onClick={() => toggle(!show)}
              >
                {show ? <EyeOff size={21} /> : <Eye size={21} />}
              </button>
            </div>
            <button id="enter" disabled={busy} type="submit">
              {busy ? "Entrando…" : "Entrar"}
            </button>
            <div role="status" id="feedback">
              {problem}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
