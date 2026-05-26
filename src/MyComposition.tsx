import { AbsoluteFill } from "remotion";

export const MyComposition = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0b0f19",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 style={{ color: "white", fontSize: 80, fontFamily: "sans-serif" }}>
        Olá, Remotion!
      </h1>
    </AbsoluteFill>
  );
};
