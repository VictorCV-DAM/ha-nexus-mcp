/**
 * Nexus MCP Plug & Play Card for Home Assistant (v1.6.0 + i18n)
 * Interactive Multi-Agent AI Selector, Real-Time Chat, History & Assist.
 */

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "nexus-mcp-card")) {
  window.customCards.push({
    type: "nexus-mcp-card",
    name: "Nexus MCP Chat",
    description: "Chat with any Home Assistant AI agent, switch models live and manage history.",
    preview: true,
    documentationURL: "https://github.com/VictorCV-DAM/ha-nexus-mcp",
  });
}

// ---------------------------------------------------------------------------
// Übersetzungen
// Neue Sprache: Block kopieren, Sprachcode als Schlüssel (z. B. "fr") eintragen
// und die Texte übersetzen. Fehlende Schlüssel fallen automatisch auf Englisch
// zurück. Platzhalter wie {n} werden beim Aufruf ersetzt.
// ---------------------------------------------------------------------------
const NEXUS_TRANSLATIONS = {
  en: {
    _language_name: "English",
    stop_query: "Stop query (Esc)",
    send: "Send",
    query_stopped: "⏹️ *Query stopped by user.*",
    input_placeholder: "Type a message or paste an image (Ctrl+V)...",
    reset_conversation: "Reset Conversation",
    open_assist: "Open Assist / Voice",
    attach_image: "Attach image (or paste with Ctrl+V)",
    remove_image: "Remove image",
    select_model: "Select AI / Model",
    image_attached: "Attached image (ready to send)",
    configure: "Configure Nexus MCP",
    quick_reload: "Quick reload Home Assistant",
    badge_vision: "Vision",
    badge_text: "Text",
    vision_model: "Vision model: supports image analysis",
    text_model: "Text-only model: does not support images",
    searching_agents: "Searching for AIs...",
    copy_code: "Copy code",
    create_automation_n: "Create and Activate Automation #{n} in Home Assistant",
    create_automation: "Create and Activate Automation in Home Assistant",
    create_helper_n: "Create Helper #{n} in Home Assistant",
    create_helper: "Create Helper in Home Assistant",
    empty_title: "No messages with this AI yet.",
    empty_hint: "Type below, paste an image (Ctrl+V), or press the microphone.",
    label_user: "🧑 You",
    label_ai: "AI",
    image_alt: "Attached image",
    copy_text: "Copy text to clipboard",
    creating: "Creating...",
    invalid_automation: "Invalid automation format",
    automation_created: "Automation active!",
    error_creating: "Error creating",
    creating_helper: "Creating helper...",
    invalid_helper: "Unrecognized helper format",
    helper_created: "Helper active in Home Assistant!",
    error_creating_helper: "Error creating helper",
    copied: "Copied!",
    editor_agent_auto: "(Automatic / Live Selector)",
    editor_title: "Card Title",
    editor_agent: "Default AI / Agent (Optional)",
    editor_language: "Interface Language",
    editor_language_auto: "(Automatic based on Home Assistant)",
    editor_tip: "The card includes a live selector in its header to switch AI models on the fly.",
    analyze_image_prompt: "Analyze this attached image.",
    thinking_image: "Analyzing image and thinking...",
    thinking: "Thinking...",
    timeout: "Timeout. The model or server took too long to respond.",
    image_processed: "Image processed successfully.",
    command_processed: "Command processed successfully.",
    processing_error: "Processing error",
    image_preview_alt: "Preview",
  },
  de: {
    _language_name: "Deutsch",
    stop_query: "Anfrage stoppen (Esc)",
    send: "Senden",
    query_stopped: "⏹️ *Anfrage vom Benutzer gestoppt.*",
    input_placeholder: "Nachricht eingeben oder Bild einfügen (Strg+V)...",
    reset_conversation: "Unterhaltung zurücksetzen",
    open_assist: "Assist / Sprache öffnen",
    attach_image: "Bild anhängen (oder mit Strg+V einfügen)",
    remove_image: "Bild entfernen",
    select_model: "KI / Modell auswählen",
    image_attached: "Angehängtes Bild (bereit zum Senden)",
    configure: "Nexus MCP konfigurieren",
    quick_reload: "Home Assistant schnell neu laden",
    badge_vision: "Bild",
    badge_text: "Text",
    vision_model: "Modell mit Bilderkennung: unterstützt Bildanalyse",
    text_model: "Reines Textmodell: unterstützt keine Bilder",
    searching_agents: "Suche nach KIs...",
    copy_code: "Code kopieren",
    create_automation_n: "Automatisierung #{n} in Home Assistant erstellen und aktivieren",
    create_automation: "Automatisierung in Home Assistant erstellen und aktivieren",
    create_helper_n: "Helfer #{n} in Home Assistant erstellen",
    create_helper: "Helfer in Home Assistant erstellen",
    empty_title: "Noch keine Nachrichten mit dieser KI.",
    empty_hint: "Unten schreiben, ein Bild einfügen (Strg+V) oder auf das Mikrofon tippen.",
    label_user: "🧑 Du",
    label_ai: "KI",
    image_alt: "Angehängtes Bild",
    copy_text: "Text in die Zwischenablage kopieren",
    creating: "Wird erstellt...",
    invalid_automation: "Ungültiges Automatisierungsformat",
    automation_created: "Automatisierung erstellt und aktiv!",
    error_creating: "Fehler beim Erstellen",
    creating_helper: "Helfer wird erstellt...",
    invalid_helper: "Helferformat nicht erkannt",
    helper_created: "Helfer in Home Assistant erstellt!",
    error_creating_helper: "Fehler beim Erstellen des Helfers",
    copied: "Kopiert!",
    editor_agent_auto: "(Automatisch / Live-Auswahl)",
    editor_title: "Kartentitel",
    editor_agent: "Standard-KI / Agent (optional)",
    editor_language: "Sprache der Oberfläche",
    editor_language_auto: "(Automatisch nach Home Assistant)",
    editor_tip: "Die Karte hat in der Kopfzeile eine Auswahl, mit der du das KI-Modell jederzeit wechseln kannst.",
    analyze_image_prompt: "Analysiere dieses angehängte Bild.",
    thinking_image: "Analysiere Bild und denke nach...",
    thinking: "Denke nach...",
    timeout: "Zeitüberschreitung. Das Modell oder der Server hat zu lange für die Antwort gebraucht.",
    image_processed: "Bild erfolgreich verarbeitet.",
    command_processed: "Befehl erfolgreich verarbeitet.",
    processing_error: "Fehler bei der Verarbeitung",
    image_preview_alt: "Vorschau",
  },
  es: {
    _language_name: "Español",
    stop_query: "Detener consulta (Esc)",
    send: "Enviar",
    query_stopped: "⏹️ *Consulta detenida por el usuario.*",
    input_placeholder: "Escribe un mensaje o pega una imagen (Ctrl+V)...",
    reset_conversation: "Reiniciar Conversación",
    open_assist: "Abrir Assist / Voz",
    attach_image: "Adjuntar imagen (o pega con Ctrl+V)",
    remove_image: "Eliminar imagen",
    select_model: "Seleccionar IA / Modelo",
    image_attached: "Imagen adjunta (lista para enviar)",
    configure: "Configurar Nexus MCP",
    quick_reload: "Recarga rápida de Home Assistant",
    badge_vision: "Visión",
    badge_text: "Texto",
    vision_model: "Modelo con visión: admite análisis de imágenes",
    text_model: "Modelo solo de texto: no admite imágenes",
    searching_agents: "Buscando IAs...",
    copy_code: "Copiar código",
    create_automation_n: "Crear y Activar Automatización #{n} en Home Assistant",
    create_automation: "Crear y Activar Automatización en Home Assistant",
    create_helper_n: "Crear Ayudante #{n} en Home Assistant",
    create_helper: "Crear Ayudante en Home Assistant",
    empty_title: "Sin mensajes con esta IA.",
    empty_hint: "Escribe abajo, pega una imagen (Ctrl+V) o pulsa el micrófono.",
    label_user: "🧑 Tú",
    label_ai: "IA",
    image_alt: "Imagen adjunta",
    copy_text: "Copiar texto al portapapeles",
    creating: "Creando...",
    invalid_automation: "Formato de automatización no válido",
    automation_created: "¡Automatización creada y activa!",
    error_creating: "Error al crear",
    creating_helper: "Creando ayudante...",
    invalid_helper: "Formato de ayudante no reconocido",
    helper_created: "¡Ayudante creado en Home Assistant!",
    error_creating_helper: "Error al crear ayudante",
    copied: "¡Copiado!",
    editor_agent_auto: "(Automático / Selector en vivo)",
    editor_title: "Título de la tarjeta",
    editor_agent: "IA / Agente predeterminado (Opcional)",
    editor_language: "Idioma de la interfaz",
    editor_language_auto: "(Automático según Home Assistant)",
    editor_tip: "La tarjeta incluye un selector en su cabecera para cambiar de modelo de IA al vuelo.",
    analyze_image_prompt: "Analiza esta imagen adjunta.",
    thinking_image: "Analizando imagen y pensando...",
    thinking: "Pensando...",
    timeout: "Tiempo de espera agotado. El modelo o servidor tardó demasiado en responder.",
    image_processed: "Imagen procesada correctamente.",
    command_processed: "Comando procesado correctamente.",
    processing_error: "Error al procesar",
    image_preview_alt: "Vista previa",
  },
};

const NEXUS_FALLBACK_LANG = "en";

function nexusResolveLang(config, hass) {
  const pick = (code) => {
    const short = String(code || "").toLowerCase().slice(0, 2);
    return NEXUS_TRANSLATIONS[short] ? short : null;
  };
  const configured = config && config.language && pick(config.language);
  if (configured) return configured;
  const haObj = hass || document.querySelector("home-assistant")?.hass;
  return (
    pick(haObj?.locale?.language) ||
    pick(haObj?.language) ||
    pick(haObj?.selectedLanguage) ||
    pick(navigator.language) ||
    NEXUS_FALLBACK_LANG
  );
}

function nexusT(lang, key, vars) {
  const dict = NEXUS_TRANSLATIONS[lang] || {};
  let text = dict[key] ?? NEXUS_TRANSLATIONS[NEXUS_FALLBACK_LANG][key] ?? key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

class NexusMcpCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._selectedAgent = null;
    this._conversationId = null;
    this._messages = [];
    this._isSending = false;
    this._aborted = false;
    this._queryCounter = 0;
    this._attachedImage = null;
  }

  static getStubConfig() {
    return {
      title: "Nexus MCP Intercom",
    };
  }

  static async getConfigElement() {
    return document.createElement("nexus-mcp-card-editor");
  }

  getCardSize() {
    return 6;
  }

  setConfig(config) {
    this._config = {
      title: "Nexus MCP Intercom",
      agent_id: null,
      ...config,
    };
    if (this._config.agent_id) {
      this._selectedAgent = this._config.agent_id;
    } else {
      try {
        const saved = localStorage.getItem("nexus_mcp_selected_agent");
        if (saved) {
          this._selectedAgent = saved;
        }
      } catch (e) {}
    }
    if (!this.shadowRoot || !this.shadowRoot.innerHTML) {
      this._render();
    } else {
      this._updateTranslations();
      this._updateVisionBadge();
    }
  }

  connectedCallback() {
    this._updateTranslations();
    this._scrollToBottom(false);
  }

  _scrollToBottom(smooth = false) {
    const doScroll = () => {
      if (!this.shadowRoot) return;
      const container = this.shadowRoot.getElementById("messages-container");
      if (!container) return;
      if (smooth) {
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      } else {
        container.scrollTop = container.scrollHeight;
      }
    };

    doScroll();
    requestAnimationFrame(() => {
      doScroll();
      setTimeout(doScroll, 40);
      setTimeout(doScroll, 120);
      setTimeout(doScroll, 300);
      setTimeout(doScroll, 600);
    });
  }

  set hass(hass) {
    const oldHass = this._hass;
    this._hass = hass;

    // Auto-select agent if not already selected
    if (!this._selectedAgent) {
      const agents = this._getAvailableAgents();
      let savedAgent = null;
      try {
        savedAgent = localStorage.getItem("nexus_mcp_selected_agent");
      } catch (e) {}
      const matchedSaved = savedAgent && agents.find((a) => a.id === savedAgent);
      // Prefer saved agent from localStorage, then Groq 120b, then any nexus_mcp agent
      const nexusAgent = matchedSaved
        || agents.find((a) => a.id.includes("nexus_mcp_intercom_openai_gpt_oss_120b"))
        || agents.find((a) => a.id.startsWith("conversation.nexus_mcp_"))
        || agents[0];
      if (nexusAgent) {
        this._selectedAgent = nexusAgent.id;
        this._loadHistoryForAgent(this._selectedAgent);
      }
    }

    if (!oldHass || oldHass.language !== hass.language || oldHass.locale?.language !== hass.locale?.language) {
      this._updateTranslations();
      this._updateAgentDropdown();
      this._updateVisionBadge();
      if (!oldHass && this._selectedAgent) {
        this._loadHistoryForAgent(this._selectedAgent);
      }
      this._updateMessagesView();
    }
  }

  _getAvailableAgents() {
    if (!this._hass) return [];
    return Object.keys(this._hass.states)
      .filter((e) => e.startsWith("conversation."))
      .map((entityId) => {
        const stateObj = this._hass.states[entityId];
        let name = stateObj.attributes?.friendly_name || entityId.replace("conversation.", "");
        name = name.replace("Nexus MCP Intercom (", "").replace(")", "");
        return {
          id: entityId,
          name: name,
        };
      })
      .sort((a, b) => {
        // Put nexus_mcp agents first
        const aNexus = a.id.includes("nexus_mcp");
        const bNexus = b.id.includes("nexus_mcp");
        if (aNexus && !bNexus) return -1;
        if (!aNexus && bNexus) return 1;
        return a.name.localeCompare(b.name);
      });
  }

  async _loadHistoryForAgent(agentId) {
    if (!agentId) return;

    // 1. Instant local render from localStorage if available
    try {
      const saved = localStorage.getItem(`nexus_mcp_history_${agentId}`);
      if (saved) {
        this._messages = JSON.parse(saved);
        this._updateMessagesView();
      } else {
        this._messages = [];
      }
    } catch (e) {
      this._messages = [];
    }

    // 2. Sync with Home Assistant backend history via WebSocket so all browsers/devices share conversations
    if (this._hass && this._hass.callWS) {
      try {
        const res = await this._hass.callWS({
          type: "nexus_mcp/get_history",
          agent_id: agentId,
        });
        if (res && Array.isArray(res.messages) && res.messages.length > 0) {
          const agents = this._getAvailableAgents();
          const currentAgent = agents.find((a) => a.id === agentId);
          const agentName = currentAgent ? currentAgent.name : "Nexus MCP";
          if (res.conversation_id) {
            this._conversationId = res.conversation_id;
          }
          this._messages = res.messages.map((m) => ({
            role: m.role,
            content: m.content,
            agent_name: m.role === "assistant" ? agentName : undefined,
            timestamp: Date.now(),
          }));
          this._saveHistoryForAgent(agentId);
          this._updateMessagesView();
          return;
        }
      } catch (err) {
        console.debug("Could not fetch backend history:", err);
      }
    }

    this._updateMessagesView();
  }

  _saveHistoryForAgent(agentId) {
    if (!agentId) return;
    try {
      const historyToSave = this._messages.slice(-30).map((m) => {
        if (m.image && m.image.length > 50000) {
          return { ...m, image: null, has_image: true };
        }
        return m;
      });
      localStorage.setItem(`nexus_mcp_history_${agentId}`, JSON.stringify(historyToSave));
    } catch (e) {
      console.warn("Could not save history to localStorage:", e);
    }
  }

  _lang() {
    return nexusResolveLang(this._config, this._hass);
  }

  _t(key, vars) {
    return nexusT(this._lang(), key, vars);
  }

  _isSpanish() {
    return this._lang() === "es";
  }

  _updateSendButtonState() {
    if (!this.shadowRoot) return;
    const sendBtn = this.shadowRoot.getElementById("btn-send");
    if (!sendBtn) return;

    if (this._isSending) {
      sendBtn.disabled = false;
      sendBtn.classList.add("btn-stop");
      sendBtn.title = this._t("stop_query");
      sendBtn.innerHTML = `<ha-icon icon="mdi:stop"></ha-icon>`;
    } else {
      sendBtn.disabled = false;
      sendBtn.classList.remove("btn-stop");
      sendBtn.title = this._t("send");
      sendBtn.innerHTML = `<ha-icon icon="mdi:send"></ha-icon>`;
    }
  }

  _stopGeneration() {
    if (!this._isSending) return;
    this._aborted = true;
    this._isSending = false;

    // Remove any waiting bubble in DOM
    const container = this.shadowRoot?.getElementById("messages-container");
    if (container) {
      const waiting = container.querySelector(".waiting-bubble");
      if (waiting) waiting.remove();
    }

    const agents = this._getAvailableAgents();
    const currentAgent = agents.find((a) => a.id === this._selectedAgent);
    const agentName = currentAgent ? currentAgent.name : "Nexus MCP";

    this._messages.push({
      role: "assistant",
      agent_name: agentName,
      content: this._t("query_stopped"),
      timestamp: Date.now(),
    });
    this._saveHistoryForAgent(this._selectedAgent);

    this._updateSendButtonState();
    this._updateMessagesView(true);
  }

  _updateTranslations() {
    if (!this.shadowRoot) return;

    const input = this.shadowRoot.getElementById("chat-input");
    if (input) {
      input.placeholder = this._t("input_placeholder");
    }

    const sendBtn = this.shadowRoot.getElementById("btn-send");
    if (sendBtn) {
      if (this._isSending) {
        sendBtn.title = this._t("stop_query");
      } else {
        sendBtn.title = this._t("send");
      }
    }

    const resetBtn = this.shadowRoot.getElementById("btn-reset");
    if (resetBtn) {
      resetBtn.title = this._t("reset_conversation");
    }

    const assistBtn = this.shadowRoot.getElementById("btn-assist");
    if (assistBtn) {
      assistBtn.title = this._t("open_assist");
    }

    const attachBtn = this.shadowRoot.getElementById("btn-attach");
    if (attachBtn) {
      attachBtn.title = this._t("attach_image");
    }

    const removeImgBtn = this.shadowRoot.getElementById("btn-remove-image");
    if (removeImgBtn) {
      removeImgBtn.title = this._t("remove_image");
    }

    const agentSelect = this.shadowRoot.getElementById("agent-select");
    if (agentSelect) {
      agentSelect.title = this._t("select_model");
    }

    const previewCaption = this.shadowRoot.querySelector(".preview-caption");
    if (previewCaption) {
      previewCaption.textContent = this._t("image_attached");
    }
  }

  _render() {
    if (!this.shadowRoot) return;

    const txtConfig = this._t("configure");
    const txtSelectModel = this._t("select_model");
    const txtAssist = this._t("open_assist");
    const txtQuickReload = this._t("quick_reload");
    const txtReset = this._t("reset_conversation");
    const txtRemoveImg = this._t("remove_image");
    const txtAttached = this._t("image_attached");
    const txtAttach = this._t("attach_image");
    const txtPlaceholder = this._t("input_placeholder");
    const txtSend = this._t("send");

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }
        ha-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          overflow: hidden;
          background: var(--card-background-color, #1e1e1e);
          border-radius: var(--ha-card-border-radius, 12px);
          box-shadow: var(--ha-card-box-shadow, 0 2px 8px rgba(0,0,0,0.15));
          border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(255,255,255,0.08)));
          font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
        }
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
          background: var(--app-header-background-color, transparent);
          gap: 8px;
          min-width: 0;
        }
        .header-title-group {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
          min-width: 0;
          overflow: hidden;
        }
        .header-icon-btn {
          background: transparent;
          border: none;
          padding: 0;
          margin: 0;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: transform 0.15s, opacity 0.2s;
          flex-shrink: 0;
        }
        .header-icon-btn:hover {
          transform: scale(1.1);
          opacity: 0.85;
        }
        .header-icon-btn:active {
          transform: scale(0.95);
        }
        .header-icon-btn ha-icon {
          color: var(--primary-color, #03a9f4);
          --mdc-icon-size: 24px;
          flex-shrink: 0;
        }
        .agent-select {
          background: var(--secondary-background-color, rgba(255,255,255,0.06));
          color: var(--primary-text-color, #e1e1e1);
          border: 1px solid var(--divider-color, rgba(255,255,255,0.15));
          border-radius: 8px;
          padding: 5px 8px;
          font-size: 0.85rem;
          font-weight: 500;
          outline: none;
          cursor: pointer;
          width: 100%;
          min-width: 0;
          flex: 1;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
          transition: border-color 0.2s;
        }
        .agent-select:focus {
          border-color: var(--primary-color, #03a9f4);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }
        .vision-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 3px 7px;
          border-radius: 12px;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: default;
          user-select: none;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
          flex-shrink: 0;
          white-space: nowrap;
        }
        .vision-badge.has-vision {
          background: rgba(76, 175, 80, 0.16);
          color: #81c784;
          border: 1px solid rgba(76, 175, 80, 0.4);
        }
        .vision-badge.has-vision ha-icon {
          --mdc-icon-size: 14px;
          color: #81c784;
        }
        .vision-badge.no-vision {
          background: rgba(255, 255, 255, 0.05);
          color: var(--secondary-text-color, #9e9e9e);
          border: 1px solid rgba(255, 255, 255, 0.12);
        }
        .vision-badge.no-vision ha-icon {
          --mdc-icon-size: 14px;
          color: var(--secondary-text-color, #9e9e9e);
        }
        @media (max-width: 360px) {
          .vision-badge span {
            display: none;
          }
        }
        .icon-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--secondary-text-color, #9e9e9e);
          transition: background 0.2s, color 0.2s;
        }
        .icon-btn:hover {
          background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
          color: var(--primary-text-color, #fff);
        }
        .messages-container {
          flex: 1;
          overflow-y: auto;
          max-height: 380px;
          min-height: 220px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: var(--card-background-color, #1a1a1a);
        }
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          min-height: 180px;
          color: var(--secondary-text-color, #888);
          text-align: center;
          gap: 8px;
        }
        .empty-state ha-icon {
          --mdc-icon-size: 42px;
          opacity: 0.5;
        }
        .message-bubble {
          display: flex;
          flex-direction: column;
          max-width: 82%;
          animation: fadeIn 0.2s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .message-bubble.user {
          align-self: flex-end;
        }
        .message-bubble.assistant {
          align-self: flex-start;
        }
        .bubble-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 4px;
        }
        .message-bubble.user .bubble-header {
          flex-direction: row-reverse;
        }
        .bubble-label {
          font-size: 0.72rem;
          font-weight: 500;
          color: var(--secondary-text-color, #888);
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .bubble-copy-btn {
          background: transparent;
          border: none;
          padding: 2px 4px;
          cursor: pointer;
          opacity: 0.5;
          transition: opacity 0.2s, color 0.2s, transform 0.15s;
          color: var(--secondary-text-color, #9e9e9e);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
        }
        .bubble-copy-btn:hover {
          opacity: 1;
          color: var(--primary-text-color, #fff);
          transform: scale(1.1);
        }
        .bubble-copy-btn.copied {
          color: #4caf50 !important;
          opacity: 1 !important;
        }
        .bubble-copy-btn ha-icon {
          --mdc-icon-size: 15px;
        }
        .bubble-image {
          max-width: 100%;
          max-height: 220px;
          border-radius: 8px;
          margin-bottom: 8px;
          display: block;
          object-fit: contain;
          background: rgba(0, 0, 0, 0.2);
        }
        .bubble-content {
          padding: 10px 14px;
          border-radius: 14px;
          font-size: 0.92rem;
          line-height: 1.45;
          white-space: pre-wrap;
          word-break: break-word;
          user-select: text;
          -webkit-user-select: text;
        }
        .message-bubble.user .bubble-content {
          background: var(--primary-color, #0288d1);
          color: #fff;
          border-bottom-right-radius: 4px;
        }
        .message-bubble.assistant .bubble-content {
          background: var(--secondary-background-color, #2a2a2a);
          color: var(--primary-text-color, #f0f0f0);
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
          border-bottom-left-radius: 4px;
        }
        .code-block-container {
          margin: 8px 0;
          border-radius: 8px;
          overflow: hidden;
          background: #151515;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          text-align: left;
          white-space: normal;
        }
        .code-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 5px 10px;
          background: #222;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          font-family: var(--code-font-family, Consolas, Monaco, monospace);
          font-size: 0.74rem;
          color: var(--secondary-text-color, #aaa);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        .code-actions {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .bubble-automation-footer {
          margin-top: 14px;
          padding-top: 10px;
          border-top: 1px dashed var(--divider-color, rgba(255, 255, 255, 0.15));
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .code-save-auto-btn,
        .code-save-helper-btn {
          background: linear-gradient(135deg, #1976d2 0%, #0288d1 100%);
          border: none;
          color: #ffffff;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 8px;
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
          width: 100%;
          box-sizing: border-box;
        }
        .code-save-helper-btn {
          background: linear-gradient(135deg, #7b1fa2 0%, #9c27b0 100%);
        }
        .code-save-auto-btn:hover:not(:disabled),
        .code-save-helper-btn:hover:not(:disabled) {
          filter: brightness(1.15);
          transform: translateY(-1px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
        }
        .code-save-auto-btn:active:not(:disabled),
        .code-save-helper-btn:active:not(:disabled) {
          transform: translateY(0);
        }
        .code-save-auto-btn ha-icon,
        .code-save-helper-btn ha-icon {
          --mdc-icon-size: 20px;
          color: #ffca28;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .code-save-helper-btn ha-icon {
          color: #e1bee7;
        }
        .code-save-auto-btn.saved ha-icon,
        .code-save-auto-btn.error ha-icon,
        .code-save-helper-btn.saved ha-icon,
        .code-save-helper-btn.error ha-icon {
          color: #ffffff;
        }
        .code-save-auto-btn.saved,
        .code-save-helper-btn.saved {
          background: #2e7d32 !important;
          color: #ffffff !important;
          cursor: default;
        }
        .code-save-auto-btn.error,
        .code-save-helper-btn.error {
          background: #c62828 !important;
          color: #ffffff !important;
        }
        .code-copy-btn {
          border: none;
          color: var(--secondary-text-color, #bbb);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.74rem;
          font-weight: 500;
          padding: 2px 6px;
          border-radius: 4px;
          transition: background 0.15s, color 0.15s;
        }
        .code-copy-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
        }
        .code-copy-btn.copied {
          color: #4caf50 !important;
        }
        .code-copy-btn ha-icon {
          --mdc-icon-size: 14px;
        }
        .code-content {
          margin: 0;
          padding: 10px 12px;
          overflow-x: auto;
          font-family: var(--code-font-family, Consolas, Monaco, "Courier New", monospace);
          font-size: 0.86rem;
          line-height: 1.45;
          color: #e0e0e0;
          background: transparent;
          white-space: pre;
          word-break: normal;
        }
        .inline-code {
          background: rgba(255, 255, 255, 0.1);
          color: #ffb74d;
          padding: 2px 5px;
          border-radius: 4px;
          font-family: var(--code-font-family, Consolas, Monaco, monospace);
          font-size: 0.88em;
        }
        .image-preview-bar {
          display: none;
          align-items: center;
          padding: 8px 14px;
          background: var(--secondary-background-color, #232323);
          border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
          gap: 12px;
        }
        .image-preview-bar.active {
          display: flex;
        }
        .preview-box {
          position: relative;
          display: inline-block;
        }
        .preview-box img {
          max-height: 56px;
          max-width: 90px;
          border-radius: 6px;
          border: 1px solid var(--primary-color, #03a9f4);
          display: block;
          object-fit: cover;
        }
        .preview-remove-btn {
          position: absolute;
          top: -6px;
          right: -6px;
          background: rgba(30, 30, 30, 0.9);
          color: #ff5252;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: transform 0.15s;
        }
        .preview-remove-btn:hover {
          transform: scale(1.15);
        }
        .preview-remove-btn ha-icon {
          --mdc-icon-size: 14px;
        }
        .preview-caption {
          font-size: 0.78rem;
          color: var(--secondary-text-color, #aaa);
          font-style: italic;
        }
        .input-bar {
          display: flex;
          align-items: flex-end;
          gap: 8px;
          padding: 8px 12px;
          border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
          background: var(--card-background-color, #1e1e1e);
        }
        .action-btn-attach {
          background: transparent;
          color: var(--secondary-text-color, #9e9e9e);
          border: none;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
          flex-shrink: 0;
          margin-bottom: 7px;
        }
        .action-btn-attach:hover {
          color: var(--primary-text-color, #fff);
          background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
        }
        .action-btn-attach ha-icon {
          --mdc-icon-size: 22px;
        }
        .chat-input {
          flex: 1;
          border: 1px solid var(--divider-color, rgba(255,255,255,0.15));
          border-radius: 16px;
          padding: 8px 14px;
          font-size: 0.92rem;
          font-family: inherit;
          line-height: 1.35;
          outline: none;
          background: var(--secondary-background-color, rgba(255,255,255,0.05));
          color: var(--primary-text-color, #fff);
          transition: border-color 0.2s;
          resize: none;
          overflow: hidden;
          box-sizing: border-box;
          min-height: 52px;
          height: 52px;
          max-height: 140px;
        }
        .chat-input:focus {
          border-color: var(--primary-color, #03a9f4);
        }
        .chat-input::-webkit-scrollbar {
          width: 4px;
        }
        .chat-input::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }
        .action-btn {
          background: var(--primary-color, #03a9f4);
          color: #fff;
          border: none;
          border-radius: 50%;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.15s, background 0.2s;
          flex-shrink: 0;
          margin-bottom: 7px;
        }
        .action-btn:hover {
          transform: scale(1.05);
        }
        .action-btn:active {
          transform: scale(0.95);
        }
        .action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .action-btn.btn-stop {
          background: var(--error-color, #e53935) !important;
          color: #ffffff !important;
          animation: pulse-stop 1.2s infinite ease-in-out;
        }
        @keyframes pulse-stop {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
      </style>

      <ha-card>
        <div class="header">
          <div class="header-title-group">
            <button class="header-icon-btn" id="btn-config" title="${txtConfig}">
              <ha-icon icon="mdi:robot-happy-outline"></ha-icon>
            </button>
            <select class="agent-select" id="agent-select" title="${txtSelectModel}"></select>
          </div>
          <div class="header-actions">
            <div class="vision-badge" id="vision-badge"></div>
            <button class="icon-btn" id="btn-quick-reload" title="${txtQuickReload}">
              <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
            </button>
            <button class="icon-btn" id="btn-assist" title="${txtAssist}">
              <ha-icon icon="mdi:microphone"></ha-icon>
            </button>
            <button class="icon-btn" id="btn-reset" title="${txtReset}">
              <ha-icon icon="mdi:refresh"></ha-icon>
            </button>
          </div>
        </div>

        <div class="messages-container" id="messages-container"></div>

        <div class="image-preview-bar" id="image-preview-bar">
          <div class="preview-box">
            <img id="preview-img" src="" alt="${this._t("image_preview_alt")}" />
            <button class="preview-remove-btn" id="btn-remove-image" title="${txtRemoveImg}">
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          <span class="preview-caption">${txtAttached}</span>
        </div>

        <div class="input-bar">
          <input type="file" id="file-input" accept="image/*" style="display: none;" />
          <button class="action-btn-attach" id="btn-attach" title="${txtAttach}">
            <ha-icon icon="mdi:paperclip"></ha-icon>
          </button>
          <textarea
            class="chat-input"
            id="chat-input"
            rows="1"
            placeholder="${txtPlaceholder}"
            autocomplete="off"
          ></textarea>
          <button class="action-btn" id="btn-send" title="${txtSend}">
            <ha-icon icon="mdi:send"></ha-icon>
          </button>
        </div>
      </ha-card>
    `;

    this._setupListeners();
    this._updateAgentDropdown();
    this._updateVisionBadge();
    this._updateMessagesView();
  }

  _setupListeners() {
    const input = this.shadowRoot.getElementById("chat-input");
    const sendBtn = this.shadowRoot.getElementById("btn-send");
    const resetBtn = this.shadowRoot.getElementById("btn-reset");
    const assistBtn = this.shadowRoot.getElementById("btn-assist");
    const agentSelect = this.shadowRoot.getElementById("agent-select");
    const attachBtn = this.shadowRoot.getElementById("btn-attach");
    const fileInput = this.shadowRoot.getElementById("file-input");
    const removeImgBtn = this.shadowRoot.getElementById("btn-remove-image");

    if (input && sendBtn) {
      const adjustHeight = () => {
        input.style.height = "auto";
        const newHeight = Math.min(input.scrollHeight, 140);
        input.style.height = `${Math.max(newHeight, 52)}px`;
        input.style.overflowY = input.scrollHeight > 140 ? "auto" : "hidden";
      };

      input.addEventListener("input", adjustHeight);

      const handleSendOrStop = () => {
        if (this._isSending) {
          this._stopGeneration();
          return;
        }
        const text = input.value.trim();
        if (text || this._attachedImage) {
          this._sendMessage(text);
          input.value = "";
          input.style.height = "52px";
          input.style.overflowY = "hidden";
        }
      };

      sendBtn.onclick = handleSendOrStop;
      input.onkeydown = (e) => {
        if (e.key === "Escape" && this._isSending) {
          e.preventDefault();
          this._stopGeneration();
          return;
        }
        if (e.key === "Enter") {
          if (e.ctrlKey || e.shiftKey) {
            // Newline on Ctrl+Enter or Shift+Enter
            if (e.ctrlKey && !e.shiftKey) {
              e.preventDefault();
              const start = input.selectionStart;
              const end = input.selectionEnd;
              const val = input.value;
              input.value = val.substring(0, start) + "\n" + val.substring(end);
              input.selectionStart = input.selectionEnd = start + 1;
              adjustHeight();
            }
          } else {
            // Standard Enter sends message or stops
            e.preventDefault();
            handleSendOrStop();
          }
        }
      };
    }

    // Attachment file input
    if (attachBtn && fileInput) {
      attachBtn.onclick = () => fileInput.click();
      fileInput.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            this._setAttachedImage(ev.target.result);
          };
          reader.readAsDataURL(file);
        }
        fileInput.value = "";
      };
    }

    // Remove attached image
    if (removeImgBtn) {
      removeImgBtn.onclick = () => {
        this._setAttachedImage(null);
      };
    }

    // Paste image from clipboard (Ctrl+V) anywhere on input or card
    const handlePaste = (e) => {
      const items = (e.clipboardData || window.clipboardData)?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.startsWith("image/")) {
          e.preventDefault();
          const file = items[i].getAsFile();
          if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
              this._setAttachedImage(ev.target.result);
            };
            reader.readAsDataURL(file);
          }
          break;
        }
      }
    };

    if (input) {
      input.addEventListener("paste", handlePaste);
    }
    const cardEl = this.shadowRoot.querySelector("ha-card");
    if (cardEl) {
      cardEl.addEventListener("paste", handlePaste);
    }

    if (agentSelect) {
      agentSelect.onchange = (e) => {
        this._selectedAgent = e.target.value;
        try {
          localStorage.setItem("nexus_mcp_selected_agent", this._selectedAgent);
        } catch (err) {
          console.warn("Could not save selected agent to localStorage:", err);
        }
        this._updateVisionBadge();
        this._conversationId = null;
        this._loadHistoryForAgent(this._selectedAgent);
      };
    }

    if (resetBtn) {
      resetBtn.onclick = () => {
        this._clearHistory();
      };
    }

    const quickReloadBtn = this.shadowRoot.getElementById("btn-quick-reload");
    if (quickReloadBtn) {
      quickReloadBtn.onclick = () => {
        this._handleQuickReload();
      };
    }

    if (assistBtn) {
      assistBtn.onclick = () => {
        this._openAssist();
      };
    }

    const configBtn = this.shadowRoot.getElementById("btn-config");
    if (configBtn) {
      configBtn.onclick = () => {
        this._openConfiguration();
      };
    }
  }

  async _handleQuickReload() {
    const btn = this.shadowRoot?.getElementById("btn-quick-reload");
    if (!btn || !this._hass || this._isReloading) return;

    this._isReloading = true;
    btn.disabled = true;
    btn.style.opacity = "0.5";
    const icon = btn.querySelector("ha-icon");
    if (icon) icon.icon = "mdi:loading";

    try {
      await this._hass.callService("homeassistant", "reload_all");
      if (icon) icon.icon = "mdi:check";
      btn.style.color = "var(--success-color, #4caf50)";
      setTimeout(() => {
        if (icon) icon.icon = "mdi:lightning-bolt-outline";
        btn.style.color = "";
        btn.style.opacity = "";
        btn.disabled = false;
        this._isReloading = false;
      }, 2000);
    } catch (err) {
      console.error("Nexus MCP: Quick Reload failed:", err);
      if (icon) icon.icon = "mdi:alert-circle-outline";
      btn.style.color = "var(--error-color, #f44336)";
      setTimeout(() => {
        if (icon) icon.icon = "mdi:lightning-bolt-outline";
        btn.style.color = "";
        btn.style.opacity = "";
        btn.disabled = false;
        this._isReloading = false;
      }, 2500);
    }
  }

  _setAttachedImage(dataUrl) {
    this._attachedImage = dataUrl;
    if (!this.shadowRoot) return;
    const previewBar = this.shadowRoot.getElementById("image-preview-bar");
    const previewImg = this.shadowRoot.getElementById("preview-img");
    if (previewBar && previewImg) {
      if (dataUrl) {
        previewImg.src = dataUrl;
        previewBar.classList.add("active");
      } else {
        previewImg.src = "";
        previewBar.classList.remove("active");
      }
    }
  }

  _agentHasVision(agentId) {
    if (!this._hass || !agentId) return false;
    const stateObj = this._hass.states[agentId];
    if (stateObj?.attributes?.has_vision !== undefined) {
      return Boolean(stateObj.attributes.has_vision);
    }
    const str = `${agentId} ${stateObj?.attributes?.friendly_name || ""}`.toLowerCase();
    if (str.includes("gpt-oss") || str.includes("120b") || str.includes("20b")) {
      return false;
    }
    const visionKeywords = [
      "vision", "-vl", "vl-", "_vl", "vl:", "/vl",
      "gemini", "gpt-4o", "omni", "claude-3", "qwen",
      "llava", "bakllava", "moondream", "minicpm",
      "pixtral", "paligemma", "cogvlm", "internvl",
      "glm-4v", "multimodal", "clip", "mllama"
    ];
    return visionKeywords.some((kw) => str.includes(kw));
  }

  _updateVisionBadge() {
    if (!this.shadowRoot) return;
    const badge = this.shadowRoot.getElementById("vision-badge");
    if (!badge) return;

    const hasVision = this._agentHasVision(this._selectedAgent);

    badge.className = `vision-badge ${hasVision ? "has-vision" : "no-vision"}`;
    const iconName = hasVision ? "mdi:eye-outline" : "mdi:eye-off-outline";
    const label = hasVision ? (this._t("badge_vision")) : (this._t("badge_text"));
    const title = hasVision
      ? (this._t("vision_model"))
      : (this._t("text_model"));

    badge.title = title;
    badge.innerHTML = `
      <ha-icon icon="${iconName}"></ha-icon>
      <span class="vision-badge-text">${label}</span>
    `;
  }

  _updateAgentDropdown() {
    if (!this.shadowRoot) return;
    const select = this.shadowRoot.getElementById("agent-select");
    if (!select) return;

    const agents = this._getAvailableAgents();
    if (agents.length === 0) {
      select.innerHTML = `<option value="">${this._t("searching_agents")}</option>`;
      return;
    }

    let html = "";
    for (const ag of agents) {
      const isSelected = ag.id === this._selectedAgent ? "selected" : "";
      const hasVision = this._agentHasVision(ag.id);
      const prefix = hasVision ? "👁️ " : "";
      html += `<option value="${escapeHtml(ag.id)}" ${isSelected}>${prefix}${escapeHtml(ag.name)}</option>`;
    }
    select.innerHTML = html;
  }

  _formatContent(rawContent) {
    if (!rawContent) return "";

    let text = rawContent;

    // 1. If message ends with unclosed code block, auto-close it
    const backtickCount = (text.match(/```/g) || []).length;
    if (backtickCount % 2 !== 0) {
      text += "\n```";
    }

    // 2. Extract triple-backtick code blocks and protect them with placeholders
    const codeBlocks = [];
    const codeBlockRegex = /```([a-zA-Z0-9_\-\.\+]*)[^\S\r\n]*\r?\n?([\s\S]*?)```/g;
    text = text.replace(codeBlockRegex, (match, lang, code) => {
      const id = `__NEXUS_CODE_BLOCK_${codeBlocks.length}__`;
      codeBlocks.push({ lang: (lang || "yaml").trim(), code: code });
      return id;
    });

    // 3. Escape HTML on surrounding text
    text = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // 4. Convert markdown bold **text** to <strong>text</strong>
    text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

    // 5. Convert markdown inline code `code` to <code class="inline-code">
    text = text.replace(/`([^`\n]+)`/g, '<code class="inline-code">$1</code>');

    // 6. Reinsert formatted code boxes (using split/join to safely preserve all code content without $ escaping issues)
    const detectedAutomations = [];
    const detectedHelpers = [];
    codeBlocks.forEach((block, i) => {
      const placeholder = `__NEXUS_CODE_BLOCK_${i}__`;
      const cleanCode = block.code.trim();
      const escapedCode = cleanCode
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const langLabel = block.lang || "yaml";
      const copyLabel = this._t("copy_code");
      const dataCode = encodeURIComponent(cleanCode);

      const normLang = (langLabel || "").toLowerCase();
      const isYaml = !normLang || normLang === "yaml" || normLang === "yml" || normLang === "ha" || normLang === "homeassistant";
      const hasTrigger = cleanCode.includes("trigger:") || cleanCode.includes("triggers:") || cleanCode.includes("platform:");
      const hasAction = cleanCode.includes("action:") || cleanCode.includes("actions:") || cleanCode.includes("service:");
      const isAutomation = isYaml && hasTrigger && hasAction;

      const HELPER_DOMAINS = [
        "input_boolean", "input_number", "input_select", "input_text",
        "input_datetime", "input_button", "counter", "timer", "schedule"
      ];
      const isHelper = isYaml && !isAutomation && HELPER_DOMAINS.some((hd) =>
        cleanCode.includes(`${hd}:`) || cleanCode.includes(`type: ${hd}`) || cleanCode.includes(`domain: ${hd}`)
      );

      if (isAutomation) {
        detectedAutomations.push(cleanCode);
      } else if (isHelper) {
        detectedHelpers.push(cleanCode);
      }

      const boxHtml = `
        <div class="code-block-container">
          <div class="code-header">
            <span class="code-lang">${langLabel}</span>
            <div class="code-actions">
              <button class="code-copy-btn" data-code="${dataCode}" title="${copyLabel}">
                <ha-icon icon="mdi:content-copy"></ha-icon>
                <span class="copy-text">${copyLabel}</span>
              </button>
            </div>
          </div>
          <pre class="code-content"><code>${escapedCode}</code></pre>
        </div>
      `;
      text = text.split(placeholder).join(boxHtml);
    });

    if (detectedAutomations.length > 0 || detectedHelpers.length > 0) {
      let footerHtml = `<div class="bubble-automation-footer">`;
      detectedAutomations.forEach((autoCode, idx) => {
        const autoDataCode = encodeURIComponent(autoCode);
        const btnLabel = detectedAutomations.length > 1
          ? (this._t("create_automation_n", { n: idx + 1 }))
          : (this._t("create_automation"));
        footerHtml += `
          <button class="code-save-auto-btn" data-code="${autoDataCode}" title="${btnLabel}">
            <ha-icon icon="mdi:lightning-bolt"></ha-icon>
            <span class="btn-text">${btnLabel}</span>
          </button>
        `;
      });
      detectedHelpers.forEach((helperCode, idx) => {
        const helperDataCode = encodeURIComponent(helperCode);
        const btnLabel = detectedHelpers.length > 1
          ? (this._t("create_helper_n", { n: idx + 1 }))
          : (this._t("create_helper"));
        footerHtml += `
          <button class="code-save-helper-btn" data-code="${helperDataCode}" title="${btnLabel}">
            <ha-icon icon="mdi:puzzle-plus-outline"></ha-icon>
            <span class="btn-text">${btnLabel}</span>
          </button>
        `;
      });
      footerHtml += `</div>`;
      text += footerHtml;
    }

    return text;
  }

  _updateMessagesView(smooth = false) {
    if (!this.shadowRoot) return;
    const container = this.shadowRoot.getElementById("messages-container");
    if (!container) return;


    if (this._messages.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <ha-icon icon="mdi:chat-outline"></ha-icon>
          <div>${this._t("empty_title")}</div>
          <small>${this._t("empty_hint")}</small>
        </div>
      `;
      return;
    }

    let html = "";
    this._messages.forEach((msg, idx) => {
      const isUser = msg.role === "user";
      const label = isUser ? (this._t("label_user")) : "🤖 " + escapeHtml(msg.agent_name || (this._t("label_ai")));
      const formattedContent = this._formatContent(msg.content || "");
      const imageHtml = msg.image
        ? `<img class="bubble-image" src="${msg.image}" alt="${this._t("image_alt")}" />`
        : "";
      const copyTitle = this._t("copy_text");

      html += `
        <div class="message-bubble ${isUser ? "user" : "assistant"}">
          <div class="bubble-header">
            <div class="bubble-label">${label}</div>
            <button class="bubble-copy-btn" data-index="${idx}" title="${copyTitle}">
              <ha-icon icon="mdi:content-copy"></ha-icon>
            </button>
          </div>
          <div class="bubble-content">${imageHtml}${formattedContent}</div>
        </div>
      `;
    });

    container.innerHTML = html;
    this._scrollToBottom(smooth);

    // Ensure images triggering layout expansion keep the scroll anchored at bottom
    const images = container.querySelectorAll(".bubble-image");
    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", () => this._scrollToBottom(smooth), { once: true });
      }
    });

    // Attach copy button click events for entire bubble
    const copyButtons = container.querySelectorAll(".bubble-copy-btn");
    copyButtons.forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute("data-index"), 10);
        const msg = this._messages[idx];
        if (!msg) return;
        const textToCopy = msg.content || "";
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
          } else {
            const textarea = document.createElement("textarea");
            textarea.value = textToCopy;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
          }
          btn.classList.add("copied");
          btn.innerHTML = `<ha-icon icon="mdi:check"></ha-icon>`;
          setTimeout(() => {
            btn.classList.remove("copied");
            btn.innerHTML = `<ha-icon icon="mdi:content-copy"></ha-icon>`;
          }, 1800);
        } catch (err) {
          console.error("Nexus MCP Card: Failed to copy text:", err);
        }
      };
    });

    // Attach create automation click events
    const autoButtons = container.querySelectorAll(".code-save-auto-btn");
    autoButtons.forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const rawCode = decodeURIComponent(btn.getAttribute("data-code") || "");
        if (!rawCode) return;

        btn.disabled = true;
        const textSpan = btn.querySelector(".btn-text");
        if (textSpan) textSpan.textContent = this._t("creating");

        try {
          const res = await this._hass.callWS({
            type: "nexus_mcp/yaml_to_json",
            yaml: rawCode,
          });

          if (!res || !res.data) {
            throw new Error(this._t("invalid_automation"));
          }

          const payload = res.data;
          const autoId = payload.id || `nexus_${Date.now()}`;
          payload.id = autoId;

          await this._hass.callApi("POST", `config/automation/config/${autoId}`, payload);

          btn.classList.add("saved");
          btn.innerHTML = `<ha-icon icon="mdi:check-circle"></ha-icon><span class="btn-text">${this._t("automation_created")}</span>`;
        } catch (err) {
          console.error("Nexus MCP Card: Failed to create automation:", err);
          btn.disabled = false;
          btn.classList.add("error");
          const errMsg = (err && (err.message || err.error)) || (this._t("error_creating"));
          btn.innerHTML = `<ha-icon icon="mdi:alert-circle"></ha-icon><span class="btn-text">${escapeHtml(errMsg)}</span>`;
        }
      };
    });

    // Attach create helper click events
    const helperButtons = container.querySelectorAll(".code-save-helper-btn");
    helperButtons.forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const rawCode = decodeURIComponent(btn.getAttribute("data-code") || "");
        if (!rawCode) return;

        btn.disabled = true;
        const textSpan = btn.querySelector(".btn-text");
        if (textSpan) textSpan.textContent = this._t("creating_helper");

        try {
          const res = await this._hass.callWS({
            type: "nexus_mcp/yaml_to_json",
            yaml: rawCode,
          });

          if (!res || !res.is_helper || !res.helper_domain || !res.data) {
            throw new Error(this._t("invalid_helper"));
          }

          await this._hass.callWS({
            type: `${res.helper_domain}/create`,
            ...res.data,
          });

          btn.classList.add("saved");
          btn.innerHTML = `<ha-icon icon="mdi:check-circle"></ha-icon><span class="btn-text">${this._t("helper_created")}</span>`;
        } catch (err) {
          console.error("Nexus MCP Card: Failed to create helper:", err);
          btn.disabled = false;
          btn.classList.add("error");
          const errMsg = (err && (err.message || err.error)) || (this._t("error_creating_helper"));
          btn.innerHTML = `<ha-icon icon="mdi:alert-circle"></ha-icon><span class="btn-text">${escapeHtml(errMsg)}</span>`;
        }
      };
    });

    // Attach copy button click events for code blocks
    const codeButtons = container.querySelectorAll(".code-copy-btn");
    codeButtons.forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const rawCode = decodeURIComponent(btn.getAttribute("data-code") || "");
        if (!rawCode) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(rawCode);
          } else {
            const textarea = document.createElement("textarea");
            textarea.value = rawCode;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
          }
          btn.classList.add("copied");
          btn.innerHTML = `<ha-icon icon="mdi:check"></ha-icon><span class="copy-text">${this._t("copied")}</span>`;
          setTimeout(() => {
            btn.classList.remove("copied");
            btn.innerHTML = `<ha-icon icon="mdi:content-copy"></ha-icon><span class="copy-text">${this._t("copy_code")}</span>`;
          }, 1800);
        } catch (err) {
          console.error("Nexus MCP Card: Failed to copy code:", err);
        }
      };
    });
  }

  async _sendMessage(text) {
    if (!this._hass || (!text && !this._attachedImage) || this._isSending) return;
    this._isSending = true;
    this._aborted = false;
    const currentQueryId = ++this._queryCounter;
    this._updateSendButtonState();

    const agentId = this._selectedAgent;
    const agents = this._getAvailableAgents();
    const currentAgent = agents.find((a) => a.id === agentId);
    const agentName = currentAgent ? currentAgent.name : "Nexus MCP";

    const imageToSend = this._attachedImage;
    this._setAttachedImage(null);

    const messageText = text || (imageToSend ? this._t("analyze_image_prompt") : "");

    // 1. Add user message
    this._messages.push({
      role: "user",
      content: messageText,
      image: imageToSend,
      timestamp: Date.now(),
    });
    this._saveHistoryForAgent(agentId);
    this._updateMessagesView(true);

    // 2. Add waiting bubble
    const container = this.shadowRoot.getElementById("messages-container");
    if (container) {
      const waitingBubble = document.createElement("div");
      waitingBubble.className = "message-bubble assistant waiting-bubble";
      waitingBubble.innerHTML = `
        <div class="bubble-header">
          <div class="bubble-label">🤖 ${escapeHtml(agentName)}</div>
        </div>
        <div class="bubble-content" style="font-style: italic; opacity: 0.7;">${imageToSend ? this._t("thinking_image") : this._t("thinking")}</div>
      `;
      container.appendChild(waitingBubble);
      this._scrollToBottom(true);
    }

    const userLang = this._hass?.locale?.language || this._hass?.language || this._lang();

    let reply = "";
    try {
      const callWithTimeout = (promise, ms = 180000) =>
        Promise.race([
          promise,
          new Promise((_, reject) =>
            setTimeout(
              () =>
                reject(
                  new Error(
                    this._t("timeout")
                  )
                ),
              ms
            )
          ),
        ]);

      if (imageToSend) {
        // Direct call via custom multimodal WebSocket nexus_mcp/chat
        const payload = {
          type: "nexus_mcp/chat",
          text: messageText,
          image: imageToSend,
          agent_id: agentId,
          conversation_id: this._conversationId || undefined,
          language: userLang,
        };
        const res = await callWithTimeout(this._hass.callWS(payload), 180000);
        if (currentQueryId !== this._queryCounter || this._aborted) return;
        reply =
          res?.response?.speech?.plain?.speech ||
          res?.response?.card?.text ||
          this._t("image_processed");
        if (res?.conversation_id) {
          this._conversationId = res.conversation_id;
        }
      } else {
        // Direct call via standard Home Assistant WebSocket conversation/process
        const payload = {
          type: "conversation/process",
          text: messageText,
          language: userLang,
        };
        if (agentId) {
          payload.agent_id = agentId;
        }
        if (this._conversationId) {
          payload.conversation_id = this._conversationId;
        }

        const res = await callWithTimeout(this._hass.callWS(payload), 180000);
        if (currentQueryId !== this._queryCounter || this._aborted) return;
        reply =
          res?.response?.speech?.plain?.speech ||
          res?.response?.card?.text ||
          this._t("command_processed");

        if (res?.conversation_id) {
          this._conversationId = res.conversation_id;
        }
      }

      if (currentQueryId !== this._queryCounter || this._aborted) return;

      // Add assistant response to history
      this._messages.push({
        role: "assistant",
        agent_name: agentName,
        content: reply,
        timestamp: Date.now(),
      });
      this._saveHistoryForAgent(agentId);
    } catch (err) {
      if (currentQueryId !== this._queryCounter || this._aborted) return;
      console.error("Nexus MCP Card execution error:", err);
      this._messages.push({
        role: "assistant",
        agent_name: "Error",
        content: `${this._t("processing_error")}: ${err.message || JSON.stringify(err)}`,
        timestamp: Date.now(),
      });
      this._saveHistoryForAgent(agentId);
    } finally {
      if (currentQueryId === this._queryCounter && !this._aborted) {
        this._isSending = false;
        this._updateSendButtonState();
        this._updateMessagesView(true);
      }
    }
  }

  async _clearHistory() {
    const agentId = this._selectedAgent;
    this._messages = [];
    this._conversationId = null;
    if (agentId) {
      try {
        localStorage.removeItem(`nexus_mcp_history_${agentId}`);
      } catch (e) {}
    }

    // Try to notify HA to clear memory
    if (this._hass) {
      if (this._hass.services?.nexus_mcp?.clear_history) {
        try {
          await this._hass.callService("nexus_mcp", "clear_history", {});
        } catch (e) {
          console.debug("Could not call clear_history:", e);
        }
      }

      // Send conversational reset command to active agent via WebSocket
      try {
        const resetLang = this._hass?.locale?.language || this._hass?.language || this._lang();
        await this._hass.callWS({
          type: "conversation/process",
          text: this._lang() === "es" ? "nueva conversación" : "new conversation",
          agent_id: agentId,
          language: resetLang,
        });
      } catch (e) {
        console.debug("Could not send conversational reset:", e);
      }
    }

    this._updateMessagesView();
  }

  _openAssist() {
    const event = new CustomEvent("hass-action", {
      bubbles: true,
      composed: true,
      detail: {
        config: {
          tap_action: {
            action: "assist",
          },
        },
        action: "tap",
      },
    });
    this.dispatchEvent(event);
  }

  _openConfiguration() {
    // 1. Dispatch official Home Assistant navigation action
    const event = new CustomEvent("hass-action", {
      bubbles: true,
      composed: true,
      detail: {
        config: {
          tap_action: {
            action: "navigate",
            navigation_path: "/config/integrations/integration/nexus_mcp",
          },
        },
        action: "tap",
      },
    });
    this.dispatchEvent(event);

    // 2. Direct browser navigation fallback for single-page router
    try {
      window.history.pushState(null, "", "/config/integrations/integration/nexus_mcp");
      window.dispatchEvent(new CustomEvent("location-changed"));
    } catch (e) {
      window.location.href = "/config/integrations/integration/nexus_mcp";
    }
  }
}

class NexusMcpCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this._lastAgentIds = "";
  }

  setConfig(config) {
    this._config = config || {};
    if (!this._rendered) {
      this._render();
    } else {
      this._updateValues();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) {
      this._render();
    } else {
      this._updateOptionsIfNeeded();
    }
  }

  _lang() {
    return nexusResolveLang(this._config, this._hass);
  }

  _t(key, vars) {
    return nexusT(this._lang(), key, vars);
  }

  _isSpanish() {
    return this._lang() === "es";
  }

  _getAgents() {
    if (!this._hass) return [];
    return Object.keys(this._hass.states)
      .filter((e) => e.startsWith("conversation."))
      .map((id) => ({
        id,
        name: this._hass.states[id].attributes?.friendly_name || id,
      }));
  }

  _render() {
    if (!this._hass || !this._config) return;
    this._rendered = true;

    const agents = this._getAgents();
    this._lastAgentIds = agents.map((a) => a.id).sort().join(",");

    const autoLabel = this._t("editor_agent_auto");
    let optionsHtml = `<option value="">${autoLabel}</option>`;
    for (const ag of agents) {
      const isSel = this._config?.agent_id === ag.id ? "selected" : "";
      optionsHtml += `<option value="${escapeHtml(ag.id)}" ${isSel}>${escapeHtml(ag.name)}</option>`;
    }

    const titleLabel = this._t("editor_title");
    const agentLabel = this._t("editor_agent");
    const langLabel = this._t("editor_language");
    const autoLang = this._t("editor_language_auto");
    const currentLang = this._config?.language || "";
    const tipLabel = this._t("editor_tip");

    this.innerHTML = `
      <div style="padding: 16px; display: flex; flex-direction: column; gap: 14px;">
        <label style="display: flex; flex-direction: column; gap: 4px; font-weight: 500;">
          ${titleLabel}
          <input
            type="text"
            id="cfg-title"
            value="${escapeHtml((this._config && this._config.title) || "Nexus MCP Intercom")}"
            style="padding: 8px 12px; border-radius: 6px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, inherit); color: var(--primary-text-color, inherit);"
          />
        </label>
        <label style="display: flex; flex-direction: column; gap: 4px; font-weight: 500;">
          ${agentLabel}
          <select id="cfg-agent" style="padding: 8px 12px; border-radius: 6px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, inherit); color: var(--primary-text-color, inherit); cursor: pointer;">
            ${optionsHtml}
          </select>
        </label>
        <label style="display: flex; flex-direction: column; gap: 4px; font-weight: 500;">
          ${langLabel}
          <select id="cfg-lang" style="padding: 8px 12px; border-radius: 6px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, inherit); color: var(--primary-text-color, inherit); cursor: pointer;">
            <option value="" ${currentLang === "" ? "selected" : ""}>${autoLang}</option>
            ${Object.entries(NEXUS_TRANSLATIONS)
              .map(([code, dict]) => `<option value="${code}" ${currentLang === code ? "selected" : ""}>${escapeHtml(dict._language_name || code)}</option>`)
              .join("")}
          </select>
        </label>
        <small style="color: var(--secondary-text-color, #666);">
          ${tipLabel}
        </small>
      </div>
    `;

    const titleInput = this.querySelector("#cfg-title");
    const agentSelect = this.querySelector("#cfg-agent");
    const langSelect = this.querySelector("#cfg-lang");

    const handleChange = () => {
      const newConfig = {
        ...this._config,
        title: titleInput ? titleInput.value : (this._config.title || "Nexus MCP Intercom"),
        agent_id: agentSelect && agentSelect.value ? agentSelect.value : undefined,
        language: langSelect && langSelect.value ? langSelect.value : undefined,
      };
      this._config = newConfig;
      const event = new CustomEvent("config-changed", {
        detail: { config: newConfig },
        bubbles: true,
        composed: true,
      });
      this.dispatchEvent(event);
    };

    if (titleInput) titleInput.oninput = handleChange;
    if (agentSelect) agentSelect.onchange = handleChange;
    if (langSelect) langSelect.onchange = handleChange;
  }

  _updateValues() {
    const titleInput = this.querySelector("#cfg-title");
    const agentSelect = this.querySelector("#cfg-agent");
    const langSelect = this.querySelector("#cfg-lang");
    if (titleInput && document.activeElement !== titleInput) {
      titleInput.value = this._config?.title || "Nexus MCP Intercom";
    }
    if (agentSelect && document.activeElement !== agentSelect) {
      agentSelect.value = this._config?.agent_id || "";
    }
    if (langSelect && document.activeElement !== langSelect) {
      langSelect.value = this._config?.language || "";
    }
  }

  _updateOptionsIfNeeded() {
    const agentSelect = this.querySelector("#cfg-agent");
    if (!agentSelect || document.activeElement === agentSelect) return;

    const agents = this._getAgents();
    const currentAgentIds = agents.map((a) => a.id).sort().join(",");
    if (currentAgentIds === this._lastAgentIds) return;

    this._lastAgentIds = currentAgentIds;
    const autoLabel = this._t("editor_agent_auto");
    const currentVal = this._config?.agent_id || agentSelect.value || "";

    let optionsHtml = `<option value="">${autoLabel}</option>`;
    for (const ag of agents) {
      const isSel = currentVal === ag.id ? "selected" : "";
      optionsHtml += `<option value="${escapeHtml(ag.id)}" ${isSel}>${escapeHtml(ag.name)}</option>`;
    }
    agentSelect.innerHTML = optionsHtml;
    agentSelect.value = currentVal;
  }
}

customElements.define("nexus-mcp-card", NexusMcpCard);
customElements.define("nexus-mcp-card-editor", NexusMcpCardEditor);
console.info(
  "%c NEXUS MCP CARD %c v1.6.0 Ready ",
  "color: white; background: #03a9f4; font-weight: bold; padding: 2px 6px; border-radius: 4px 0 0 4px;",
  "color: #03a9f4; background: #e1f5fe; font-weight: bold; padding: 2px 6px; border-radius: 0 4px 4px 0;"
);
