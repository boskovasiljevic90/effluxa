"use client";

import {
  Bot,
  ChevronDown,
  ExternalLink,
  Globe2,
  Loader2,
  MessageCircle,
  Mic,
  PhoneOff,
  Send,
  ShieldCheck,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { getAdvisorPageLabel } from "@/lib/effluxaAdvisor";
import type { AgentManager, AgentManagerCallbacks } from "@d-id/client-sdk";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  research?: CompanyResearchMeta;
};

type CompanyResearchSource = {
  title: string;
  url: string;
};

type CompanyResearchMeta = {
  status: "complete" | "clarification";
  companyName: string | null;
  sources: CompanyResearchSource[];
  researchedAt: string | null;
  mode: "fast" | "deep";
};

type AdvisorSurface = "chat" | "voice" | "video";
type AuthState = "loading" | "visitor" | "member";
type VoiceState = "idle" | "connecting" | "connected" | "error";
type VideoProvider = "fallback" | "did";
type AvatarPresence = "idle" | "listening" | "speaking";

const LOCAL_ADVISOR_AVATAR = "/images/effluxa-advisor/elena.png";

type DidAvatarConfig = {
  configured: true;
  provider: "did";
  agentId: string;
  clientKey: string;
};

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function welcomeMessage(isMember: boolean, pageLabel: string) {
  if (isMember) {
    return `Hi — I’m Effluxa Advisor. I’m with you on ${pageLabel.toLowerCase()} and can explain the workflow, your report, or the next practical action. Ask in any language.`;
  }

  return "Hi — I’m Effluxa Advisor. I can show you how Effluxa finds possible financial leakage, answer questions about the product, and help you decide whether it fits your business. Ask me in any language.";
}

function getRealtimeOutputDelta(event: Record<string, unknown>) {
  if (
    event.type === "response.output_audio_transcript.delta" ||
    event.type === "response.output_text.delta"
  ) {
    return typeof event.delta === "string" ? event.delta : "";
  }

  return "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function normalizeResearchMeta(value: unknown): CompanyResearchMeta | undefined {
  if (!isRecord(value)) return undefined;

  const sources = Array.isArray(value.sources)
    ? value.sources
        .filter(isRecord)
        .map((source) => {
          const url = typeof source.url === "string" ? source.url : "";
          return {
            title: typeof source.title === "string" ? source.title : url,
            url,
          };
        })
        .filter((source) => /^https?:\/\//i.test(source.url))
        .slice(0, 12)
    : [];

  return {
    status: value.status === "clarification" ? "clarification" : "complete",
    companyName: typeof value.companyName === "string" ? value.companyName : null,
    sources,
    researchedAt: typeof value.researchedAt === "string" ? value.researchedAt : null,
    mode: value.mode === "deep" ? "deep" : "fast",
  };
}

function getRealtimeResearchCall(event: Record<string, unknown>) {
  if (event.type === "response.function_call_arguments.done") {
    const name = typeof event.name === "string" ? event.name : "";
    const callId = typeof event.call_id === "string" ? event.call_id : "";
    const args = typeof event.arguments === "string" ? event.arguments : "{}";

    if (name === "research_company" && callId) {
      return { callId, arguments: args };
    }
  }

  if (event.type === "response.output_item.done" && isRecord(event.item)) {
    const item = event.item;
    const name = typeof item.name === "string" ? item.name : "";
    const callId = typeof item.call_id === "string" ? item.call_id : "";
    const args = typeof item.arguments === "string" ? item.arguments : "{}";

    if (item.type === "function_call" && name === "research_company" && callId) {
      return { callId, arguments: args };
    }
  }

  return null;
}

function splitSpeakableText(buffer: string, flush = false) {
  const chunks: string[] = [];
  let remainder = buffer.trimStart();
  const sentenceBoundary = /[.!?。！？](?:\s+|$)/g;
  let lastEnd = 0;
  let match: RegExpExecArray | null;

  while ((match = sentenceBoundary.exec(remainder))) {
    const end = match.index + match[0].length;
    if (end >= 32) {
      chunks.push(remainder.slice(lastEnd, end).trim());
      lastEnd = end;
    }
  }

  if (lastEnd > 0) remainder = remainder.slice(lastEnd).trimStart();

  if (!flush && remainder.length >= 220) {
    const splitAt = remainder.lastIndexOf(" ", 190);
    if (splitAt > 48) {
      chunks.push(remainder.slice(0, splitAt).trim());
      remainder = remainder.slice(splitAt + 1).trimStart();
    }
  }

  if (flush && remainder) {
    chunks.push(remainder);
    remainder = "";
  }

  return { chunks: chunks.filter(Boolean), remainder };
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit,
  timeoutMs: number
) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timeout);
  }
}

function requestMicrophoneWithTimeout(timeoutMs: number) {
  return new Promise<MediaStream>((resolve, reject) => {
    let settled = false;
    const timeout = window.setTimeout(() => {
      settled = true;
      reject(new Error("Microphone permission timed out."));
    }, timeoutMs);

    navigator.mediaDevices
      .getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      })
      .then((stream) => {
        if (settled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        settled = true;
        window.clearTimeout(timeout);
        resolve(stream);
      })
      .catch((error) => {
        if (settled) return;

        settled = true;
        window.clearTimeout(timeout);
        reject(error);
      });
  });
}

export default function EffluxaAdvisorGlobal() {
  const pathname = usePathname() || "/";
  const pageLabel = getAdvisorPageLabel(pathname);
  const reportId = useMemo(() => {
    const match = pathname.match(/^\/dashboard\/reports\/([^/]+)/);
    return match?.[1] || null;
  }, [pathname]);
  const [open, setOpen] = useState(false);
  const [surface, setSurface] = useState<AdvisorSurface>("chat");
  const [authState, setAuthState] = useState<AuthState>("loading");
  const [preferredLanguage, setPreferredLanguage] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: createMessageId(),
      role: "assistant",
      content: welcomeMessage(false, pageLabel),
    },
  ]);
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [voiceError, setVoiceError] = useState("");
  const [voiceSurface, setVoiceSurface] = useState<"voice" | "video">("voice");
  const [videoProvider, setVideoProvider] = useState<VideoProvider>("fallback");
  const [avatarPresence, setAvatarPresence] = useState<AvatarPresence>("idle");
  const [researchStatus, setResearchStatus] = useState<"idle" | "searching" | "ready">("idle");
  const [latestResearch, setLatestResearch] = useState<CompanyResearchMeta | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const microphoneStreamRef = useRef<MediaStream | null>(null);
  const dataChannelRef = useRef<RTCDataChannel | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const didManagerRef = useRef<AgentManager | null>(null);
  const didVideoRef = useRef<HTMLVideoElement | null>(null);
  const localAvatarRef = useRef<HTMLDivElement | null>(null);
  const avatarPresenceRef = useRef<AvatarPresence>("idle");
  const speakingResetTimeoutRef = useRef<number | null>(null);
  const avatarAudioContextRef = useRef<AudioContext | null>(null);
  const avatarAudioSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const avatarAnalyserRef = useRef<AnalyserNode | null>(null);
  const avatarAudioFrameRef = useRef<number | null>(null);
  const didSpeechBufferRef = useRef("");
  const didSpeechQueueRef = useRef<string[]>([]);
  const didSpeechRunningRef = useRef(false);
  const didSpeechHasDeltaRef = useRef(false);
  const didAudioTranscriptSeenRef = useRef(false);
  const handledResearchCallIdsRef = useRef<Set<string>>(new Set());

  const isMember = authState === "member";
  const avatarUrl = process.env.NEXT_PUBLIC_EFFLUXA_ADVISOR_AVATAR_URL || "";

  useEffect(() => {
    let cancelled = false;

    void fetch("/api/auth/me", { cache: "no-store" })
      .then((response) => response.json())
      .then((payload) => {
        if (cancelled) return;

        setAuthState(payload?.authenticated ? "member" : "visitor");
        setPreferredLanguage(
          typeof payload?.user?.preferredLanguage === "string"
            ? payload.user.preferredLanguage
            : null
        );
      })
      .catch(() => {
        if (!cancelled) setAuthState("visitor");
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useEffect(() => {
    setMessages((current) => {
      if (current.length !== 1 || current[0].role !== "assistant") return current;

      return [
        {
          ...current[0],
          content: welcomeMessage(isMember, pageLabel),
        },
      ];
    });
  }, [isMember, pageLabel]);

  useEffect(() => {
    const container = scrollRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages, open]);

  const starterPrompts = reportId && isMember
    ? [
        "Explain this report in simple terms",
        "What is the most important risk here?",
        "Show me the next practical action",
      ]
    : isMember
      ? [
          "What can you help me with on this page?",
          "Teach me how to use Effluxa",
          "Where should I start?",
        ]
      : [
          "What is Effluxa and who is it for?",
          "Show me a 60-second demo",
          "Can Effluxa help my business?",
        ];

  function addUserMessage(content: string) {
    setMessages((current) => [
      ...current,
      { id: createMessageId(), role: "user", content },
    ]);
  }

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault();

    const content = draft.trim();
    if (!content || isSending) return;

    const history = messages.map(({ role, content: messageContent }) => ({
      role,
      content: messageContent,
    }));

    addUserMessage(content);
    setDraft("");
    setIsSending(true);

    try {
      const response = await fetch("/api/advisor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          history,
          pathname,
          reportId,
          preferredLanguage,
          browserLanguage:
            typeof navigator !== "undefined" ? navigator.language : "",
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.answer) {
        throw new Error(
          payload?.error || "Effluxa Advisor is temporarily unavailable."
        );
      }

      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: "assistant",
          content: payload.answer,
          research: normalizeResearchMeta(payload.research),
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Effluxa Advisor is temporarily unavailable. Please try again.",
        },
      ]);
    } finally {
      setIsSending(false);
      window.setTimeout(() => textareaRef.current?.focus(), 0);
    }
  }

  const setAvatarPresenceState = useCallback((next: AvatarPresence) => {
    avatarPresenceRef.current = next;
    setAvatarPresence(next);
  }, []);

  const clearSpeakingReset = useCallback(() => {
    if (speakingResetTimeoutRef.current !== null) {
      window.clearTimeout(speakingResetTimeoutRef.current);
      speakingResetTimeoutRef.current = null;
    }
  }, []);

  const scheduleAvatarListening = useCallback((delay = 420) => {
    clearSpeakingReset();
    speakingResetTimeoutRef.current = window.setTimeout(() => {
      speakingResetTimeoutRef.current = null;
      setAvatarPresenceState("listening");
    }, delay);
  }, [clearSpeakingReset, setAvatarPresenceState]);

  const markAvatarSpeaking = useCallback(() => {
    clearSpeakingReset();
    setAvatarPresenceState("speaking");
  }, [clearSpeakingReset, setAvatarPresenceState]);

  const resetDidSpeechQueue = useCallback(() => {
    didSpeechBufferRef.current = "";
    didSpeechQueueRef.current = [];
    didSpeechHasDeltaRef.current = false;
    didAudioTranscriptSeenRef.current = false;
  }, []);

  async function drainDidSpeechQueue() {
    if (didSpeechRunningRef.current) return;

    didSpeechRunningRef.current = true;
    try {
      while (didSpeechQueueRef.current.length > 0) {
        const manager = didManagerRef.current;
        const text = didSpeechQueueRef.current.shift();
        if (!manager || !text) continue;

        markAvatarSpeaking();
        try {
          await manager.speak({ type: "text", input: text });
        } catch {
          // A disconnected or rate-limited avatar must not interrupt the
          // underlying OpenAI realtime conversation.
        }
      }
    } finally {
      didSpeechRunningRef.current = false;
      if (didSpeechQueueRef.current.length > 0) {
        void drainDidSpeechQueue();
      }
    }
  }

  function queueDidSpeech(text: string, flush = false) {
    if (text) didSpeechBufferRef.current += text;

    const next = splitSpeakableText(didSpeechBufferRef.current, flush);
    didSpeechBufferRef.current = next.remainder;
    didSpeechQueueRef.current.push(...next.chunks);
    if (next.chunks.length > 0) void drainDidSpeechQueue();
  }

  const stopAvatarAudioAnalysis = useCallback(() => {
    if (avatarAudioFrameRef.current !== null) {
      window.cancelAnimationFrame(avatarAudioFrameRef.current);
      avatarAudioFrameRef.current = null;
    }

    avatarAudioSourceRef.current?.disconnect();
    avatarAudioSourceRef.current = null;
    avatarAnalyserRef.current?.disconnect();
    avatarAnalyserRef.current = null;

    const audioContext = avatarAudioContextRef.current;
    avatarAudioContextRef.current = null;
    if (audioContext && audioContext.state !== "closed") {
      void audioContext.close().catch(() => undefined);
    }

    localAvatarRef.current?.style.setProperty("--advisor-audio-level", "0");
  }, []);

  const startAvatarAudioAnalysis = useCallback((stream: MediaStream) => {
    stopAvatarAudioAnalysis();

    const AudioContextConstructor =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioContextConstructor) return;

    const audioContext = new AudioContextConstructor();
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.82;
    const source = audioContext.createMediaStreamSource(stream);
    source.connect(analyser);

    avatarAudioContextRef.current = audioContext;
    avatarAudioSourceRef.current = source;
    avatarAnalyserRef.current = analyser;

    const frequencyData = new Uint8Array(analyser.frequencyBinCount);
    let wasSpeaking = false;
    let lastPresenceChange = 0;

    const tick = () => {
      if (avatarAnalyserRef.current !== analyser) return;

      analyser.getByteFrequencyData(frequencyData);
      const average = frequencyData.reduce((sum, value) => sum + value, 0) /
        frequencyData.length / 255;
      const level = Math.min(1, average * 4.5);
      localAvatarRef.current?.style.setProperty(
        "--advisor-audio-level",
        level.toFixed(3)
      );

      const isSpeaking = level > 0.045;
      const now = performance.now();
      if (isSpeaking !== wasSpeaking && now - lastPresenceChange > 140) {
        wasSpeaking = isSpeaking;
        lastPresenceChange = now;
        if (isSpeaking) {
          markAvatarSpeaking();
        } else {
          setAvatarPresenceState("listening");
        }
      }

      avatarAudioFrameRef.current = window.requestAnimationFrame(tick);
    };

    void audioContext.resume().catch(() => undefined);
    tick();
  }, [markAvatarSpeaking, setAvatarPresenceState, stopAvatarAudioAnalysis]);

  const releaseVoiceTransport = useCallback(() => {
    clearSpeakingReset();
    stopAvatarAudioAnalysis();
    resetDidSpeechQueue();
    dataChannelRef.current?.close();
    dataChannelRef.current = null;
    peerConnectionRef.current?.close();
    peerConnectionRef.current = null;
    microphoneStreamRef.current?.getTracks().forEach((track) => track.stop());
    microphoneStreamRef.current = null;

    if (remoteAudioRef.current) remoteAudioRef.current.srcObject = null;
  }, [clearSpeakingReset, resetDidSpeechQueue, stopAvatarAudioAnalysis]);

  const releaseDidAvatar = useCallback(async () => {
    const manager = didManagerRef.current;
    didManagerRef.current = null;

    try {
      await manager?.disconnect();
    } catch {
      // The provider may already have closed the session; local cleanup still
      // completes below so the next attempt starts cleanly.
    }

    if (didVideoRef.current) {
      didVideoRef.current.srcObject = null;
    }
  }, []);

  async function handleCompanyResearchCall(callId: string, argumentText: string) {
    if (handledResearchCallIdsRef.current.has(callId)) return;
    handledResearchCallIdsRef.current.add(callId);
    setResearchStatus("searching");

    let args: Record<string, unknown> = {};
    try {
      const parsed = JSON.parse(argumentText || "{}");
      if (isRecord(parsed)) args = parsed;
    } catch {
      args = {};
    }

    const query = typeof args.request === "string"
      ? args.request
      : "Research the company requested by the user using public sources.";
    const companyName = typeof args.companyName === "string" ? args.companyName : "";
    const country = typeof args.country === "string" ? args.country : "";
    const domain = typeof args.domain === "string" ? args.domain : "";

    let payload: Record<string, unknown> | null = null;
    try {
      const response = await fetch("/api/advisor/company-intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          companyName,
          country,
          domain,
          pathname,
          reportId,
          preferredLanguage,
          browserLanguage:
            typeof navigator !== "undefined" ? navigator.language : "",
          mode: "fast",
        }),
      });

      payload = await response.json().catch(() => null);
      const researchMeta = normalizeResearchMeta(payload?.research);
      const researchPayload = isRecord(payload?.research) ? payload.research : {};
      if (researchMeta) {
        setLatestResearch(researchMeta);
      }
      setResearchStatus("ready");

      const output = JSON.stringify({
        status: response.ok ? researchPayload.status || "complete" : "error",
        answer: response.ok
          ? payload?.answer || "No public research summary was returned."
          : payload?.error || "Public company research could not be completed.",
        sources: response.ok ? researchPayload.sources || [] : [],
      });
      const channel = dataChannelRef.current;

      if (channel && channel.readyState === "open") {
        channel.send(JSON.stringify({
          type: "conversation.item.create",
          item: {
            type: "function_call_output",
            call_id: callId,
            output,
          },
        }));
        channel.send(JSON.stringify({ type: "response.create" }));
      }
    } catch {
      setResearchStatus("ready");
      const channel = dataChannelRef.current;
      if (channel && channel.readyState === "open") {
        channel.send(JSON.stringify({
          type: "conversation.item.create",
          item: {
            type: "function_call_output",
            call_id: callId,
            output: JSON.stringify({
              status: "error",
              answer: "Public company research could not be completed. Please try again.",
              sources: [],
            }),
          },
        }));
        channel.send(JSON.stringify({ type: "response.create" }));
      }
    }
  }

  const stopVoice = useCallback(() => {
    releaseVoiceTransport();
    void releaseDidAvatar();
    setVoiceState("idle");
    setVoiceError("");
    setVideoProvider("fallback");
    setAvatarPresenceState("idle");
  }, [releaseDidAvatar, releaseVoiceTransport]);

  useEffect(() => releaseVoiceTransport, [releaseVoiceTransport]);
  useEffect(() => () => {
    void releaseDidAvatar();
  }, [releaseDidAvatar]);

  async function loadDidAvatarConfig(): Promise<DidAvatarConfig | null> {
    try {
      const response = await fetch("/api/advisor/avatar/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pathname, reportId }),
      });
      const payload = await response.json().catch(() => null);

      if (
        response.ok &&
        payload?.configured === true &&
        payload?.provider === "did" &&
        typeof payload.agentId === "string" &&
        typeof payload.clientKey === "string"
      ) {
        return payload as DidAvatarConfig;
      }
    } catch {
      // The OpenAI voice path remains available when the avatar provider is
      // not configured or temporarily unreachable.
    }

    return null;
  }

  async function startDidAvatar(config: DidAvatarConfig) {
    await new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => resolve());
    });

    const did = await import("@d-id/client-sdk");
    const callbacks: AgentManagerCallbacks = {
      onSrcObjectReady(stream) {
        const video = didVideoRef.current;
        if (!video) return;

        video.srcObject = stream;
        void video.play().catch(() => undefined);
      },
      onConnectionStateChange(state) {
        const normalized = String(state).toLowerCase();
        if (normalized === "connected") setVoiceState("connected");
        if (normalized === "fail") {
          setVoiceState("error");
          setVoiceError("The video avatar connection ended. Please try again.");
        }
      },
      onVideoStateChange(state) {
        const normalized = String(state).toLowerCase();
        if (normalized === "start") {
          markAvatarSpeaking();
        }
        if (normalized === "stop") {
          scheduleAvatarListening(240);
        }
      },
    };

    const manager = await did.createAgentManager(config.agentId, {
      auth: { type: "key", clientKey: config.clientKey },
      callbacks,
    });

    didManagerRef.current = manager;
    await manager.connect();
  }

  async function startVoice(requestedSurface: "voice" | "video") {
    if (voiceState === "connecting" || voiceState === "connected") return;

    if (!navigator.mediaDevices?.getUserMedia) {
      setVoiceError("Your browser does not support microphone access.");
      setVoiceState("error");
      return;
    }

    setSurface(requestedSurface);
    setVoiceSurface(requestedSurface);
    setVoiceState("connecting");
    setVoiceError("");
    setVideoProvider("fallback");
    setAvatarPresenceState("listening");
    setResearchStatus("idle");
    setLatestResearch(null);
    handledResearchCallIdsRef.current.clear();
    resetDidSpeechQueue();

    try {
      const didConfig = requestedSurface === "video"
        ? await loadDidAvatarConfig()
        : null;

      if (didConfig) {
        try {
          setVideoProvider("did");
          await startDidAvatar(didConfig);
        } catch (error) {
          console.warn("EFFLUXA D-ID AVATAR FALLBACK:", error);
          await releaseDidAvatar();
          setVideoProvider("fallback");
        }
      }

      const microphone = await requestMicrophoneWithTimeout(15000);
      microphoneStreamRef.current = microphone;

      const tokenResponse = await fetchWithTimeout("/api/advisor/realtime", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pathname,
          reportId,
          browserLanguage:
            typeof navigator !== "undefined" ? navigator.language : "",
        }),
      }, 15000);
      const tokenPayload = await tokenResponse.json().catch(() => null);

      if (!tokenResponse.ok || !tokenPayload?.value) {
        throw new Error(
          tokenPayload?.error || "Voice Advisor could not start."
        );
      }

      const peerConnection = new RTCPeerConnection();
      peerConnectionRef.current = peerConnection;
      peerConnection.ontrack = (event) => {
        const audio = remoteAudioRef.current;
        if (!audio) return;

        audio.srcObject = event.streams[0];
        audio.muted = requestedSurface === "video" && Boolean(didManagerRef.current);
        void audio.play().catch(() => undefined);

        if (requestedSurface === "video" && !didManagerRef.current) {
          startAvatarAudioAnalysis(event.streams[0]);
        }
      };
      peerConnection.onconnectionstatechange = () => {
        if (["failed", "closed"].includes(peerConnection.connectionState)) {
          setVoiceState("error");
          setVoiceError("The voice connection ended. Please try again.");
        }
      };

      microphone.getTracks().forEach((track) => {
        peerConnection.addTrack(track, microphone);
      });

      const dataChannel = peerConnection.createDataChannel("oai-events");
      dataChannelRef.current = dataChannel;
      dataChannel.onopen = () => {
        setAvatarPresenceState("listening");
      };
      dataChannel.onmessage = (event) => {
        try {
          const realtimeEvent = JSON.parse(event.data) as Record<string, unknown>;
          const researchCall = getRealtimeResearchCall(realtimeEvent);
          if (researchCall) {
            void handleCompanyResearchCall(researchCall.callId, researchCall.arguments);
          }

          const delta = getRealtimeOutputDelta(realtimeEvent);
          const isAudioTranscriptDelta = realtimeEvent.type === "response.output_audio_transcript.delta";
          const isTextDelta = realtimeEvent.type === "response.output_text.delta";

          if (
            realtimeEvent.type === "input_audio_buffer.speech_started" ||
            realtimeEvent.type === "conversation.item.input_audio_transcription.completed"
          ) {
            clearSpeakingReset();
            setAvatarPresenceState("listening");
          }

          if (delta) {
            markAvatarSpeaking();
            scheduleAvatarListening(650);

            if (requestedSurface === "video" && didManagerRef.current) {
              if (isAudioTranscriptDelta) {
                didAudioTranscriptSeenRef.current = true;
                didSpeechHasDeltaRef.current = true;
                queueDidSpeech(delta);
              } else if (isTextDelta && !didAudioTranscriptSeenRef.current) {
                didSpeechHasDeltaRef.current = true;
                queueDidSpeech(delta);
              }
            }
          }

          if (realtimeEvent.type === "response.output_audio_transcript.done") {
            if (requestedSurface === "video" && didManagerRef.current) {
              const transcript = typeof realtimeEvent.transcript === "string"
                ? realtimeEvent.transcript.trim()
                : "";

              if (!didSpeechHasDeltaRef.current && transcript) {
                queueDidSpeech(transcript, true);
              } else {
                queueDidSpeech("", true);
              }

              didSpeechHasDeltaRef.current = false;
              didAudioTranscriptSeenRef.current = false;
            }

            scheduleAvatarListening(500);
          }

          if (realtimeEvent.type === "response.done") {
            if (requestedSurface === "video" && didManagerRef.current) {
              queueDidSpeech("", true);
              didSpeechHasDeltaRef.current = false;
              didAudioTranscriptSeenRef.current = false;
            }
            scheduleAvatarListening(500);
          }
        } catch {
          // Ignore malformed telemetry events from the media channel.
        }
      };

      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);

      if (!offer.sdp) throw new Error("Voice session could not create an SDP offer.");

      const sdpResponse = await fetchWithTimeout("https://api.openai.com/v1/realtime/calls", {
        method: "POST",
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${tokenPayload.value}`,
          "Content-Type": "application/sdp",
        },
      }, 20000);

      if (!sdpResponse.ok) {
        throw new Error("Voice session could not connect to the realtime service.");
      }

      await peerConnection.setRemoteDescription({
        type: "answer",
        sdp: await sdpResponse.text(),
      });
      setAvatarPresenceState("listening");
      setVoiceState("connected");
    } catch (error) {
      releaseVoiceTransport();
      void releaseDidAvatar();
      setAvatarPresenceState("idle");
      setVoiceState("error");
      setVoiceError(
        error instanceof Error && error.message === "Microphone permission timed out."
          ? "Microphone permission did not respond. Allow microphone access for effluxa.com and try again."
          : error instanceof Error && error.name === "AbortError"
            ? "The realtime voice connection timed out. Please try again."
            : error instanceof Error
          ? error.message
          : "Voice Advisor is temporarily unavailable."
      );
    }
  }

  function selectSurface(nextSurface: AdvisorSurface) {
    if (nextSurface === "chat") {
      stopVoice();
      setSurface("chat");
      return;
    }

    setSurface(nextSurface);
    setVoiceSurface(nextSurface);
  }

  const isVideoSurface = voiceSurface === "video";
  const videoAvatarIsLive = isVideoSurface && voiceState === "connected";
  const avatarPresenceLabel = voiceState === "connecting"
    ? "Connecting…"
    : voiceState === "connected"
      ? avatarPresence === "speaking"
        ? "Speaking"
        : avatarPresence === "listening"
          ? "Listening"
          : "Live conversation"
      : "Ready when you are";
  const avatarStatusClassName = [
    voiceState === "connected" ? "connected" : "",
    avatarPresence === "speaking" ? "speaking" : "",
  ].filter(Boolean).join(" ");

  function closeAdvisor() {
    stopVoice();
    setSurface("chat");
    setOpen(false);
  }

  return (
    <>
      {open && (
        <section
          className="effluxa-advisor-panel"
          aria-label="Effluxa Advisor"
          role="dialog"
          aria-modal="false"
        >
          <div className="effluxa-advisor-header">
            <div className="effluxa-advisor-title-wrap">
              <div className="effluxa-advisor-avatar" aria-hidden="true">
                <Sparkles size={18} />
              </div>
              <div>
                <div className="effluxa-advisor-title">Effluxa Advisor</div>
                <div className="effluxa-advisor-context">
                  <span className="effluxa-advisor-live-dot" />
                  {isMember ? "Your workspace" : "Open to everyone"} · {pageLabel}
                </div>
              </div>
            </div>

            <div className="effluxa-advisor-header-actions">
              <button
                type="button"
                className="effluxa-advisor-icon-button"
                onClick={closeAdvisor}
                aria-label="Minimize Effluxa Advisor"
                title="Minimize"
              >
                <ChevronDown size={18} />
              </button>
              <button
                type="button"
                className="effluxa-advisor-icon-button"
                onClick={() => setMessages([])}
                aria-label="Clear Effluxa Advisor conversation"
                title="Clear conversation"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="effluxa-advisor-mode-tabs" role="tablist" aria-label="Advisor interface">
            <button type="button" role="tab" aria-selected={surface === "chat"} className={surface === "chat" ? "active" : ""} onClick={() => selectSurface("chat")}>
              <MessageCircle size={15} /> Chat
            </button>
            <button type="button" role="tab" aria-selected={surface === "voice"} className={surface === "voice" ? "active" : ""} onClick={() => selectSurface("voice")}>
              <Mic size={15} /> Voice
            </button>
            <button type="button" role="tab" aria-selected={surface === "video"} className={surface === "video" ? "active" : ""} onClick={() => selectSurface("video")}>
              <Video size={15} /> Video
            </button>
          </div>

          {surface === "chat" ? (
            <>
              <div className="effluxa-advisor-trust-note">
                <ShieldCheck size={15} />
                <span>{isMember ? "Read-only guidance with your workspace context." : "A private, helpful product guide before you sign up."}</span>
              </div>

              <div className="effluxa-advisor-messages" ref={scrollRef}>
                {messages.length === 0 && (
                  <div className="effluxa-advisor-empty">
                    <Bot size={24} />
                    <p>Start a new conversation with Effluxa Advisor.</p>
                  </div>
                )}

                {messages.map((message) => (
                  <div key={message.id} className={`effluxa-advisor-message ${message.role}`}>
                    {message.role === "assistant" && (
                      <span className="effluxa-advisor-message-icon" aria-hidden="true"><Bot size={14} /></span>
                    )}
                    <div>
                      <div className="effluxa-advisor-message-bubble">{message.content}</div>
                      {message.research && message.research.sources.length > 0 && (
                        <div className="effluxa-advisor-research-card">
                          <div className="effluxa-advisor-research-card-title">
                            <Globe2 size={14} />
                            {message.research.companyName
                              ? `Public-source research · ${message.research.companyName}`
                              : "Public-source research"}
                          </div>
                          <div className="effluxa-advisor-research-card-note">
                            Sources used for this summary. Public signals are context, not proof of fraud or loss.
                          </div>
                          <div className="effluxa-advisor-research-sources">
                            {message.research.sources.slice(0, 5).map((source) => (
                              <a
                                key={source.url}
                                href={source.url}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <ExternalLink size={12} />
                                <span>{source.title}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isSending && (
                  <div className="effluxa-advisor-message assistant">
                    <span className="effluxa-advisor-message-icon" aria-hidden="true"><Bot size={14} /></span>
                    <div className="effluxa-advisor-message-bubble effluxa-advisor-typing"><span /><span /><span /></div>
                  </div>
                )}
              </div>

              <div className="effluxa-advisor-starters" aria-label="Suggested questions">
                {starterPrompts.map((prompt) => (
                  <button key={prompt} type="button" onClick={() => { setDraft(prompt); window.setTimeout(() => textareaRef.current?.focus(), 0); }} disabled={isSending}>
                    {prompt}
                  </button>
                ))}
              </div>

              <form className="effluxa-advisor-composer" onSubmit={sendMessage}>
                <textarea
                  ref={textareaRef}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={isMember ? "Ask about Effluxa or this report…" : "Ask Effluxa Advisor…"}
                  aria-label="Message Effluxa Advisor"
                  rows={1}
                  maxLength={4000}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      void sendMessage();
                    }
                  }}
                />
                <button type="submit" className="effluxa-advisor-send" disabled={!draft.trim() || isSending} aria-label="Send message" title="Send message">
                  <Send size={17} />
                </button>
              </form>
            </>
          ) : (
            <div className="effluxa-advisor-voice-shell">
              <div className={`effluxa-advisor-voice-stage ${voiceSurface} ${videoAvatarIsLive ? "is-live" : ""}`}>
                {voiceSurface === "video" && videoProvider === "did" ? (
                  <video ref={didVideoRef} className="effluxa-advisor-avatar-video" autoPlay playsInline aria-label="Effluxa Advisor live video avatar" />
                ) : voiceSurface === "video" && avatarUrl ? (
                  <video className="effluxa-advisor-avatar-video" src={avatarUrl} autoPlay loop muted playsInline aria-label="Effluxa Advisor video avatar" />
                ) : voiceSurface === "video" ? (
                  <div
                    ref={localAvatarRef}
                    className={`effluxa-advisor-local-video ${videoAvatarIsLive ? "is-live" : ""} presence-${avatarPresence}`}
                  >
                    <img src={LOCAL_ADVISOR_AVATAR} alt="Effluxa Advisor AI avatar" />
                    <span className="effluxa-advisor-local-video-halo" aria-hidden="true" />
                    <span className="effluxa-advisor-local-video-scanline" aria-hidden="true" />
                    <span className="effluxa-advisor-local-video-glow" aria-hidden="true" />
                    <span className="effluxa-advisor-local-video-waveform" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                    <span className="effluxa-advisor-local-video-label">Effluxa Advisor</span>
                    <span className="effluxa-advisor-local-video-presence">{avatarPresence === "speaking" ? "Speaking" : avatarPresence === "listening" ? "Listening" : "Ready"}</span>
                  </div>
                ) : (
                  <div className="effluxa-advisor-avatar-orb" aria-hidden="true">
                    <div className="effluxa-advisor-avatar-face"><span /><span /><i /></div>
                    <div className="effluxa-advisor-avatar-initials">EA</div>
                  </div>
                )}
                <div className="effluxa-advisor-voice-status">
                  <span className={avatarStatusClassName} />
                  {avatarPresenceLabel}
                </div>
              </div>

              <div className="effluxa-advisor-voice-copy">
                <div className="effluxa-advisor-voice-kicker">{voiceSurface === "video" ? <Video size={15} /> : <Mic size={15} />} {voiceSurface === "video" ? "Video call mode" : "Voice mode"}</div>
                <h3>{isMember ? "Talk to Effluxa Advisor" : "Meet Effluxa Advisor"}</h3>
                <p>{isMember ? "Speak naturally about the workflow or ask for help on the current page. The advisor uses only the report context allowed by your access level." : "Meet Effluxa Advisor in a short, rate-limited preview before creating an account. Visitor sessions never receive private report data."}</p>
              </div>

              {voiceError && <div className="effluxa-advisor-voice-error">{voiceError}</div>}

              {voiceState === "connected" ? (
                <button type="button" className="effluxa-advisor-call-button end" onClick={stopVoice}><PhoneOff size={17} /> End conversation</button>
              ) : (
                <button type="button" className="effluxa-advisor-call-button" onClick={() => void startVoice(voiceSurface)} disabled={voiceState === "connecting"}>
                  {voiceState === "connecting" ? <Loader2 size={17} className="effluxa-advisor-spinner" /> : voiceSurface === "video" ? <Video size={17} /> : <Mic size={17} />}
                  {voiceState === "connecting" ? "Connecting…" : voiceSurface === "video" ? (isMember ? "Start video call" : "Try video preview") : (isMember ? "Start live voice" : "Try voice preview")}
                </button>
              )}

              {voiceSurface === "video" && videoProvider === "fallback" && <div className="effluxa-advisor-video-note"><Video size={15} /> AI-generated video advisor is ready. Speak naturally in any language; visitor sessions never access private report data.</div>}
              {voiceSurface === "video" && videoProvider === "did" && <div className="effluxa-advisor-video-note"><Video size={15} /> Live AI avatar connected. Effluxa Advisor can explain the workflow and permitted report context in real time.</div>}
              {researchStatus === "searching" && (
                <div className="effluxa-advisor-research-status">
                  <Loader2 size={14} className="effluxa-advisor-spinner" />
                  <span>Checking public company sources…</span>
                </div>
              )}
              {latestResearch && latestResearch.sources.length > 0 && (
                <div className="effluxa-advisor-research-card voice-research-card">
                  <div className="effluxa-advisor-research-card-title">
                    <Globe2 size={14} />
                    {latestResearch.companyName
                      ? `Sources for ${latestResearch.companyName}`
                      : "Sources used for the research"}
                  </div>
                  <div className="effluxa-advisor-research-sources">
                    {latestResearch.sources.slice(0, 4).map((source) => (
                      <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                        <ExternalLink size={12} />
                        <span>{source.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              <audio ref={remoteAudioRef} autoPlay aria-hidden="true" />
            </div>
          )}
        </section>
      )}

      {!open && (
        <button type="button" className="effluxa-advisor-launcher" onClick={() => setOpen(true)} aria-label="Open Effluxa Advisor">
          <MessageCircle size={22} />
          <span>{isMember ? "Ask Effluxa" : "Try Effluxa Advisor"}</span>
          <span className="effluxa-advisor-launcher-sparkle" aria-hidden="true"><Sparkles size={12} /></span>
        </button>
      )}
    </>
  );
}
