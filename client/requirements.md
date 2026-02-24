## Packages
framer-motion | Essential for heavy, friction-based, structural animations and state transitions
react-hook-form | Form state management for the commitment channel
@hookform/resolvers | Zod validation integration for the form

## Notes
- Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["Inter", "sans-serif"],
  mono: ["IBM Plex Mono", "monospace"],
}
- Tailwind Config - extend colors:
colors: {
  sys: {
    base: "hsl(var(--sys-base))",
    surface: "hsl(var(--sys-surface))",
    border: "hsl(var(--sys-border))",
    text: "hsl(var(--sys-text))",
    muted: "hsl(var(--sys-muted))",
    accent: "hsl(var(--sys-accent))",
  }
}
- Backend assumption: POST /api/inquiries returns standard validation errors on 400.
