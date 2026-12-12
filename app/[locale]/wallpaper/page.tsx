"use client";

import { useState, useRef, useCallback } from "react";
import { Link } from "@/i18n/navigation";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type FormData = {
  bloodType: string;
  height: string;
  weight: string;
  emergencyName: string;
  emergencyPhone: string;
};

export default function WallpaperPage() {
  const [form, setForm] = useState<FormData>({
    bloodType: "O+",
    height: "",
    weight: "",
    emergencyName: "",
    emergencyPhone: "",
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;

    // ── Background gradient ──────────────────────────────────────
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1a1a2e");
    grad.addColorStop(0.5, "#16213e");
    grad.addColorStop(1, "#0f3460");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // ── Top badge ───────────────────────────────────────────────
    ctx.fillStyle = "#e94560";
    ctx.fillRect(0, 0, W, 180);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 60px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⚠  EMERGENCY  INFO", W / 2, 115);

    // ── Blood type (large center) ─────────────────────────────────
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 280px Arial, sans-serif";
    ctx.fillText(form.bloodType || "—", W / 2, 560);
    ctx.font = "40px Arial, sans-serif";
    ctx.fillStyle = "#a0a0b0";
    ctx.fillText("BLOOD TYPE", W / 2, 640);

    // ── Stats row ────────────────────────────────────────────────
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 740);
    ctx.lineTo(W - 80, 740);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 80px Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${form.height || "—"} cm`, 100, 880);
    ctx.textAlign = "right";
    ctx.fillText(`${form.weight || "—"} kg`, W - 100, 880);

    ctx.font = "32px Arial, sans-serif";
    ctx.fillStyle = "#a0a0b0";
    ctx.textAlign = "left";
    ctx.fillText("HEIGHT", 100, 930);
    ctx.textAlign = "right";
    ctx.fillText("WEIGHT", W - 100, 930);

    // ── Emergency contact ────────────────────────────────────────
    ctx.beginPath();
    ctx.moveTo(80, 1020);
    ctx.lineTo(W - 80, 1020);
    ctx.stroke();

    ctx.fillStyle = "#e94560";
    ctx.font = "bold 36px Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("EMERGENCY CONTACT", 100, 1100);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 56px Arial, sans-serif";
    ctx.fillText(form.emergencyName || "—", 100, 1190);

    ctx.font = "bold 72px Arial, sans-serif";
    ctx.fillText(form.emergencyPhone || "—", 100, 1300);

    // ── Bottom: 111 ──────────────────────────────────────────────
    ctx.fillStyle = "#e94560";
    ctx.fillRect(0, H - 320, W, 320);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 40px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("EMERGENCY CALL", W / 2, H - 240);
    ctx.font = "bold 180px Arial, sans-serif";
    ctx.fillText("111", W / 2, H - 80);

    setPreviewUrl(canvas.toDataURL("image/png"));
  }, [form]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "emergency-wallpaper.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-300 px-3 py-2.5 text-sm";

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900">
          ← Back
        </Link>
        <span className="text-sm font-semibold">Emergency Wallpaper</span>
      </header>

      <main className="flex-1 px-4 py-6 max-w-md mx-auto w-full">
        {/* Form */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">
              Blood Type
            </label>
            <div className="flex flex-wrap gap-2">
              {BLOOD_TYPES.map((bt) => (
                <button
                  key={bt}
                  onClick={() => setForm({ ...form, bloodType: bt })}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    form.bloodType === bt
                      ? "bg-zinc-900 text-white"
                      : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  {bt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">
              Height (cm)
            </label>
            <input
              className={inputClass}
              type="number"
              placeholder="e.g. 175"
              value={form.height}
              onChange={(e) => setForm({ ...form, height: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">
              Weight (kg)
            </label>
            <input
              className={inputClass}
              type="number"
              placeholder="e.g. 70"
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">
              Emergency Contact Name
            </label>
            <input
              className={inputClass}
              type="text"
              placeholder="e.g. Jane Doe"
              value={form.emergencyName}
              onChange={(e) =>
                setForm({ ...form, emergencyName: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">
              Emergency Contact Phone
            </label>
            <input
              className={inputClass}
              type="tel"
              placeholder="e.g. +64 21 123 4567"
              value={form.emergencyPhone}
              onChange={(e) =>
                setForm({ ...form, emergencyPhone: e.target.value })
              }
            />
          </div>

          <button
            onClick={generate}
            className="w-full rounded-full bg-zinc-900 text-white py-3.5 font-medium"
          >
            Generate Wallpaper
          </button>
        </div>

        {/* Preview */}
        {previewUrl && (
          <div className="mt-8 flex flex-col gap-4 items-center">
            <p className="text-xs text-zinc-500">Preview (1080 × 1920)</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Wallpaper preview"
              className="w-48 rounded-lg shadow-lg border border-zinc-200"
            />
            <button
              onClick={download}
              className="w-full rounded-full bg-green-600 text-white py-3.5 font-medium"
            >
              ⬇ Download PNG
            </button>
          </div>
        )}

        {/* Hidden canvas (rendered off-screen) */}
        <canvas ref={canvasRef} className="hidden" />
      </main>
    </div>
  );
}
