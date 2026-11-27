import type { ReactNode } from "react"

interface PhoneFrameProps {
  children: ReactNode
  width?: number
  height?: number
}

/**
 * Renders a realistic metallic-bezel mobile device frame for desktop previewing.
 */
export function PhoneFrame({
  children,
  width = 360,
  height = 760,
}: PhoneFrameProps) {
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        flexShrink: 0,
        background:
          "linear-gradient(150deg, #48484a 0%, #1c1c1e 45%, #111111 100%)",
        borderRadius: 48,
        padding: 8,
        boxSizing: "border-box",
        boxShadow: `
          0 0 0 1px rgba(0, 0, 0, 0.14),
          inset 0 0 0 1px rgba(255, 255, 255, 0.14),
          0 35px 70px -15px rgba(22, 33, 53, 0.25),
          0 15px 30px -8px rgba(201, 51, 51, 0.10),
          0 2px 8px rgba(0, 0, 0, 0.08)
        `,
      }}
    >
      {/* Left hardware buttons: mute + volume up/down */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: -2.5,
          top: 130,
          width: 2.5,
          height: 22,
          background: "#3a3a3c",
          borderRadius: "2px 0 0 2px",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: -2.5,
          top: 165,
          width: 2.5,
          height: 46,
          background: "#3a3a3c",
          borderRadius: "2px 0 0 2px",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: -2.5,
          top: 222,
          width: 2.5,
          height: 46,
          background: "#3a3a3c",
          borderRadius: "2px 0 0 2px",
        }}
      />

      {/* Right hardware button: power */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          right: -2.5,
          top: 174,
          width: 2.5,
          height: 68,
          background: "#3a3a3c",
          borderRadius: "0 2px 2px 0",
        }}
      />

      {/* Inner screen */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 40,
          overflow: "hidden",
          background: "#F8F8F8",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        {children}
      </div>
    </div>
  )
}
