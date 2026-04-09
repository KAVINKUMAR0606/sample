import { memo } from "react";

function resolveDivider(style, accent) {
  switch (style) {
    case "none":   return {};
    case "double": return { borderBottom: `3px double ${accent}30` };
    case "dots":   return { borderBottom: `1px dotted ${accent}40` };
    default:       return { borderBottom: `1px solid ${accent}22` };
  }
}

export const RSection = memo(function RSection({
  title,
  accent,
  children,
  blockStyle   = {},
  dividerStyle = "line",
}) {
  const divider = resolveDivider(dividerStyle, accent);

  return (
    <div
      style={{
        position:        "relative",
        marginBottom:    blockStyle.marginBottom ?? 16,
        padding:         blockStyle.padding ? `${blockStyle.padding}px` : 0,
        fontFamily:      blockStyle.fontFamily,
        fontSize:        blockStyle.fontSize,
        color:           blockStyle.color || "inherit",
        textAlign:       blockStyle.textAlign,
        fontWeight:      blockStyle.fontWeight,
        breakInside:     "avoid",
        pageBreakInside: "avoid",
      }}
    >
      {/* Section heading */}
      <div
        style={{
          display:       "flex",
          alignItems:    "center",
          gap:           8,
          marginBottom:  8,
          paddingBottom: 6,
          ...divider,
        }}
      >
        {/* Accent bar */}
        <span style={{
          display:      "inline-block",
          width:        3,
          height:       14,
          borderRadius: 2,
          background:   `linear-gradient(180deg, ${accent}, ${accent}80)`,
          flexShrink:   0,
        }} />

        <span style={{
          fontSize:      9.5,
          fontWeight:    800,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color:         accent,
        }}>
          {title}
        </span>
      </div>

      {children}
    </div>
  );
});
