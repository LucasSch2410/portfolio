declare global {
    interface Window {
        Calendly?: { initPopupWidget(options: { url: string }): void };
    }
}

let loading: Promise<void> | undefined;

// Carrega o widget do Calendly só no primeiro clique
const load = () => loading ??= new Promise<void>((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.onload = () => resolve();
    script.onerror = () => { loading = undefined; reject(); };
    document.head.append(css, script);
});

export const openCalendly = async (url: string) => {
    try {
        await load();
        window.Calendly?.initPopupWidget({ url });
    } catch {
        window.open(url, "_blank");
    }
};
