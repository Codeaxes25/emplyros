import { ImageResponse } from "next/og";
import { systems } from "@/lib/site";

export const alt = "EmplyrOS — The Company Brain for connected people intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          padding: "64px",
          background: "linear-gradient(135deg, #10132a 0%, #1b1b42 56%, #111426 100%)",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-190px",
            right: "-80px",
            width: "650px",
            height: "650px",
            border: "1px solid rgba(185, 176, 255, .26)",
            borderRadius: "50%",
            boxShadow: "0 0 0 55px rgba(185, 176, 255, .035), 0 0 0 110px rgba(185, 176, 255, .025)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "13px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "42px", height: "42px", borderRadius: "12px", background: "#6957d9" }}>
              <div style={{ width: "15px", height: "15px", border: "3px solid #fff", borderRadius: "50%" }} />
            </div>
            <span style={{ fontSize: "25px", fontWeight: 700, letterSpacing: "-.5px" }}>EmplyrOS</span>
            <span style={{ marginLeft: "12px", color: "#b8b0ff", fontSize: "11px", fontWeight: 700, letterSpacing: "2px" }}>THE COMPANY BRAIN</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: "790px", gap: "20px" }}>
            <h1 style={{ margin: 0, fontSize: "67px", lineHeight: 1.02, letterSpacing: "-3px", fontWeight: 700 }}>
              Your entire organisation.
              <br />
              <span style={{ color: "#a99cff" }}>One connected brain.</span>
            </h1>
            <p style={{ maxWidth: "680px", margin: 0, color: "#c4c6d6", fontSize: "21px", lineHeight: 1.5 }}>
              AI-powered people intelligence for hiring, talent, culture, and workforce decisions.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {systems.map((system) => (
              <span
                key={system.slug}
                style={{
                  display: "flex",
                  padding: "9px 14px",
                  border: "1px solid rgba(255,255,255,.16)",
                  borderRadius: "30px",
                  background: "rgba(255,255,255,.06)",
                  color: "#e5e3f5",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
              >
                {system.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
