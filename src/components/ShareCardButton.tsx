"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { getGradeTier } from "@/lib/scoring";
import type { TradingCard } from "@/lib/types";

interface ShareCardButtonProps {
  card: TradingCard;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 4
) {
  const words = text.split(" ");
  let line = "";
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
      line = words[i];
      lineCount += 1;
      if (lineCount >= maxLines - 1) {
        const remaining = words.slice(i).join(" ");
        const truncated =
          remaining.length > 90 ? `${remaining.slice(0, 87)}...` : remaining;
        ctx.fillText(truncated, x, y + lineCount * lineHeight);
        return;
      }
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, y + lineCount * lineHeight);
  }
}

export function ShareCardButton({ card }: ShareCardButtonProps) {
  const [exported, setExported] = useState(false);

  const handleExportPng = () => {
    const width = 1080;
    const height = 1440;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tier = getGradeTier(card.grades.overall);

    // Outer Chalk Card Margin
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);

    // Outer Fenway Green Border
    ctx.strokeStyle = "#1F4E3D";
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, width - 48, height - 48);

    // Inner Vintage Cream Cardstock
    ctx.fillStyle = "#FAF6EE";
    ctx.fillRect(46, 46, width - 92, height - 92);

    // Gold Inner Trim
    ctx.strokeStyle = "#C9A24B";
    ctx.lineWidth = 4;
    ctx.strokeRect(58, 58, width - 116, height - 116);

    // Top Fenway Scoreboard Banner
    ctx.fillStyle = "#1F4E3D";
    ctx.fillRect(58, 58, width - 116, 150);

    ctx.fillStyle = "#E2C374";
    ctx.font = "bold 24px monospace";
    ctx.fillText(
      `BUNTLESS  •  INAUGURAL SEASON 2026  •  CARD #${card.cardNumber}`,
      96,
      116
    );

    ctx.fillStyle = "#FAF6EE";
    ctx.font = "bold 52px Georgia, serif";
    ctx.fillText(card.name, 96, 180);

    // Gold Foil Overall Seal
    const cx = width - 165;
    const cy = 195;
    const grad = ctx.createLinearGradient(cx - 75, cy - 75, cx + 75, cy + 75);
    grad.addColorStop(0, "#B08831");
    grad.addColorStop(0.5, "#EAD18A");
    grad.addColorStop(1, "#9C7725");
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#FAF6EE";
    ctx.stroke();

    ctx.fillStyle = "#1C2421";
    ctx.textAlign = "center";
    ctx.font = "bold 20px monospace";
    ctx.fillText("OVERALL", cx, cy - 22);
    ctx.font = "bold 62px Georgia, serif";
    ctx.fillText(String(card.grades.overall), cx, cy + 34);
    ctx.textAlign = "left";

    // Subtitle & Builder Meta
    ctx.fillStyle = "#C63D2F";
    ctx.font = "bold 24px monospace";
    ctx.fillText(
      `${card.category.toUpperCase()}  •  ${card.archetype.toUpperCase()}  •  ${tier.badge}`,
      96,
      268
    );

    ctx.fillStyle = "#1C2421";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(`${card.builder} — ${card.studio}`, 96, 314);

    ctx.fillStyle = "#4E5B55";
    ctx.font = "24px sans-serif";
    wrapText(ctx, card.subtitle, 96, 356, width - 320, 34, 2);

    // Baseball-Stitch Red Divider
    ctx.strokeStyle = "#C63D2F";
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.moveTo(96, 420);
    ctx.lineTo(width - 96, 420);
    ctx.stroke();
    ctx.setLineDash([]);

    // 5-Tool Grades Panel
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(96, 450, width - 192, 330);
    ctx.strokeStyle = "#DED4C0";
    ctx.lineWidth = 2;
    ctx.strokeRect(96, 450, width - 192, 330);

    ctx.fillStyle = "#1F4E3D";
    ctx.font = "bold 22px monospace";
    ctx.fillText("0-100 VERIFIED 5-TOOL GRADES", 128, 495);

    const rows = [
      { label: "SHIP", value: card.grades.ship },
      { label: "MARKET FIT", value: card.grades.marketFit },
      { label: "REACH", value: card.grades.reach },
      { label: "STAGE", value: card.grades.stage },
      { label: "EFFICIENCY", value: card.grades.efficiency },
    ];

    rows.forEach((r, idx) => {
      const ry = 548 + idx * 46;
      ctx.fillStyle = "#1C2421";
      ctx.font = "bold 22px monospace";
      ctx.fillText(r.label, 128, ry);

      const barX = 320;
      const barW = 540;
      ctx.fillStyle = "#E6DEC9";
      ctx.fillRect(barX, ry - 18, barW, 20);
      ctx.fillStyle = r.value >= 90 ? "#1F4E3D" : "#C9A24B";
      ctx.fillRect(barX, ry - 18, (barW * r.value) / 100, 20);

      ctx.fillStyle = "#1C2421";
      ctx.textAlign = "right";
      ctx.fillText(String(r.value), width - 128, ry);
      ctx.textAlign = "left";
    });

    // Verified Box Score Strip
    const boxY = 810;
    const cols = [
      { label: "TEAM", val: `${card.telemetry.teamSize} Builder` },
      { label: "BURN", val: card.telemetry.burnDisplay },
      { label: "TESTS", val: card.telemetry.testsSummary },
      {
        label: "SEO / GEO",
        val:
          card.telemetry.seoScore !== null
            ? `${card.telemetry.seoScore} / ${card.telemetry.geoScore}`
            : "Native macOS",
      },
    ];
    const colW = (width - 192) / cols.length;
    cols.forEach((col, i) => {
      const bx = 96 + i * colW;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(bx, boxY, colW - 12, 110);
      ctx.strokeStyle = "#DED4C0";
      ctx.strokeRect(bx, boxY, colW - 12, 110);
      ctx.fillStyle = "#6C7872";
      ctx.font = "bold 18px monospace";
      ctx.fillText(col.label, bx + 18, boxY + 38);
      ctx.fillStyle = "#1F4E3D";
      ctx.font = "bold 24px monospace";
      ctx.fillText(col.val, bx + 18, boxY + 82);
    });

    // The Locker Bag
    ctx.fillStyle = "#1F4E3D";
    ctx.font = "bold 20px monospace";
    ctx.fillText("THE LOCKER BAG", 96, 974);
    ctx.fillStyle = "#1C2421";
    ctx.font = "24px monospace";
    wrapText(ctx, card.lockerBag.join("  •  "), 96, 1014, width - 192, 34, 2);

    // Honest Bear Case Box
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(96, 1085, width - 192, 185);
    ctx.strokeStyle = "#C63D2F";
    ctx.lineWidth = 3;
    ctx.strokeRect(96, 1085, width - 192, 185);

    ctx.fillStyle = "#C63D2F";
    ctx.font = "bold 20px monospace";
    ctx.fillText("AI EVALUATOR REPORT  •  HONEST BEAR CASE", 124, 1126);

    ctx.fillStyle = "#1C2421";
    ctx.font = "23px sans-serif";
    wrapText(ctx, card.bearCase, 124, 1168, width - 248, 32, 3);

    // Footer Colophon
    ctx.fillStyle = "#4E5B55";
    ctx.font = "bold 20px monospace";
    ctx.fillText(
      `buntless.vercel.app/cards/${card.slug}   •   YELLOW BRICK FOUNDRY`,
      96,
      1336
    );

    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `buntless-card-${card.cardNumber}-${card.slug}.png`;
    link.click();

    setExported(true);
    window.setTimeout(() => setExported(false), 3000);
  };

  return (
    <button
      type="button"
      onClick={handleExportPng}
      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#C63D2F] px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FFFFFF] shadow-sm transition hover:bg-[#A53024]"
    >
      {exported ? (
        <>
          <Check className="h-4 w-4" />
          <span>PNG Collector Card Exported</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          <span>Share Card (Export Crisp PNG)</span>
        </>
      )}
    </button>
  );
}
