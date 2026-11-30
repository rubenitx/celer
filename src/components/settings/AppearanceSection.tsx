import { For } from "solid-js";
import { saveSettings, state } from "../../state";
import { themeVars, type CustomTheme } from "../../themes";
import { activeCustomTheme, setAccent } from "../../themeStore";
import { ACCENTS } from "../../types";
import { GibSettings } from "../GibSettings";
import { Field, NumberStepper } from "./controls";

/** Ajustes › Apariencia: theme (built-in and custom), accent, density, interface size, Gib and animations. */
export function AppearanceSection() {
  const s = () => state.settings;
  /** The accent in use: the custom theme's own when it has one (setAccent changes that one), else Ajustes'. */
  const accent = () => activeCustomTheme()?.colors["--accent"] ?? s().accent;
  /** The colour picker takes only #rrggbb: a theme's rgb()/hsl() accent shows the global one there. */
  const accentHex = () => (/^#[0-9a-f]{6}$/i.test(accent()) ? accent() : s().accent);
  return (
    <>
      <h4 data-setting="Tema">Tema</h4>
      <div class="theme-grid">
        <div class="theme-card on">
          <ThemePreview theme="gentleman" />
          <span>Gentleman Sexy</span>
        </div>
      </div>
      <h4 data-setting="Color de acento">Color de acento</h4>
      <div class="swatches">
        <For each={ACCENTS}>
          {(item) => <button type="button" class="swatch big" classList={{ on: accent().toLowerCase() === item.value.toLowerCase() }} style={{ background: item.value }} title={item.name} onClick={() => void setAccent(item.value)} />}
        </For>
        <label class="swatch big custom" title="Personalizado">
          <input type="color" value={accentHex()} onChange={(event) => void setAccent(event.currentTarget.value)} />
        </label>
      </div>
      <div class="form-row">
        <Field label="Densidad">
          <div class="seg">
            <button type="button" classList={{ on: s().density === "compact" }} onClick={() => void saveSettings({ density: "compact" })}>Compacta</button>
            <button type="button" classList={{ on: s().density === "comfortable" }} onClick={() => void saveSettings({ density: "comfortable" })}>Cómoda</button>
          </div>
        </Field>
        <Field label="Tamaño de la interfaz">
          <NumberStepper value={s().fontSize} min={11} max={18} onChange={(value) => void saveSettings({ fontSize: value })} />
        </Field>
        <Field label="Animaciones">
          <select value={s().motion} onChange={(event) => void saveSettings({ motion: event.currentTarget.value as "system" | "reduce" | "full" })}>
            <option value="system">Como el sistema</option>
            <option value="reduce">Reducidas</option>
            <option value="full">Todas</option>
          </select>
        </Field>
      </div>
      <h4 data-setting="Gib">Gib</h4>
      <GibSettings />
    </>
  );
}

/**
 * A miniature of the real workspace rendered with a theme's tokens (and a custom theme's own on top). The dark
 * tokens go first, as every theme starts from them, so a theme that redefines only some never borrows the others
 * from the theme in use.
 */
export function ThemePreview(props: { theme: string; custom?: CustomTheme }) {
  const theme = () => (props.theme === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : props.theme);
  return (
    <div class="theme-preview-base" data-theme-preview="dark">
      <div class="theme-preview" data-theme-preview={theme()} style={props.custom ? themeVars(props.custom) : undefined}>
        <div class="tp-side">
          <i /><i /><i class="t" /><i class="t" /><i />
        </div>
        <div class="tp-main">
          <div class="tp-code">
            <span class="k">SELECT</span> <span class="n">id</span>, <span class="f">count</span>(*)<br />
            <span class="k">FROM</span> <span class="t">orders</span> <span class="k">WHERE</span> <span class="s">'ok'</span>
          </div>
          <div class="tp-grid"><i /><i /><i /></div>
        </div>
      </div>
    </div>
  );
}
