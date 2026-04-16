export const ui = {
  pageTop: "pt-[6.4rem] max-[780px]:pt-[5.25rem] max-[560px]:pt-[5rem]",
  sectionGap:
    "py-[5.8rem] max-[780px]:py-[4.8rem] max-[560px]:py-[4.2rem] max-[380px]:py-[3.7rem]",
  sectionGapIntro:
    "pt-[5.8rem] pb-[3.2rem] max-[780px]:pt-[4.8rem] max-[780px]:pb-[3.8rem] max-[560px]:pt-[4.2rem] max-[560px]:pb-[3.4rem] max-[380px]:pt-[3.7rem] max-[380px]:pb-[3rem]",
  sectionGapNoTop:
    "pt-0 pb-[5.8rem] max-[780px]:pb-[4.8rem] max-[560px]:pb-[4.2rem] max-[380px]:pb-[3.7rem]",
  sectionGapNoTopWideBottom:
    "pt-0 pb-[5.8rem] max-[780px]:pb-[5rem] max-[560px]:pb-[4.5rem] max-[380px]:pb-[4rem]",
  sectionMuted:
    "bg-[linear-gradient(180deg,rgba(255,255,255,0.42),rgba(255,255,255,0))]",
  containerPage:
    "mx-auto w-[min(1140px,calc(100%-2rem))] max-[780px]:w-[min(1320px,calc(100%-2.4rem))] max-[560px]:w-[min(1320px,calc(100%-2rem))] max-[380px]:w-[min(1320px,calc(100%-1.7rem))]",
  containerWide:
    "mx-auto w-[min(1320px,calc(100%-2rem))] max-[780px]:w-[min(1320px,calc(100%-2.4rem))] max-[560px]:w-[min(1320px,calc(100%-2rem))] max-[380px]:w-[min(1320px,calc(100%-1.7rem))]",
  sectionHeadRow:
    "flex items-center justify-between gap-10 max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-8",
  sectionIndex:
    "mt-[2.2rem] flex items-center justify-between text-[0.82rem] font-bold tracking-[0.12em] text-[color:var(--text-faint)] max-[780px]:mt-[2rem] max-[780px]:text-[0.72rem]",
  sectionIndexWithArrows:
    "items-center gap-[0.85rem] max-[780px]:flex-col max-[780px]:items-center max-[780px]:gap-[0.85rem]",
  sectionIndexPager:
    "mx-auto inline-flex items-center gap-[0.72rem] max-[780px]:w-full max-[780px]:justify-between max-[780px]:gap-[0.9rem]",
  sectionIndexDots: "flex gap-[0.55rem]",
  sectionIndexDot:
    "h-[0.65rem] w-[0.65rem] rounded-full border-0 bg-[rgba(36,22,13,0.18)] transition-[transform,background-color] duration-200 max-[780px]:h-[0.58rem] max-[780px]:w-[0.58rem]",
  surfaceCard:
    "rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] shadow-[0_24px_70px_rgba(39,24,12,0.08)] backdrop-blur-[18px] max-[780px]:rounded-[1.5rem] max-[560px]:rounded-[1.25rem]",
  surfaceDark:
    "bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.07),transparent_24%),linear-gradient(145deg,#241912_0%,#17100b_100%)] text-[#f8eee4]",
  buttonBase:
    "inline-flex min-h-[3.25rem] transform-gpu items-center justify-center gap-[0.6rem] rounded-full border border-transparent px-[1.4rem] py-[0.96rem] text-[0.95rem] font-bold [backface-visibility:hidden] [will-change:transform] transition-[transform,box-shadow,background-color,border-color,color] duration-400 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.018] disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none max-[780px]:min-h-[3.08rem] max-[780px]:gap-[0.56rem] max-[780px]:px-[1.2rem] max-[780px]:py-[0.88rem] max-[780px]:text-[0.92rem] max-[560px]:min-h-[2.95rem] max-[560px]:px-[1.08rem] max-[560px]:py-[0.82rem] max-[560px]:text-[0.89rem] max-[380px]:min-h-[2.7rem] max-[380px]:px-[0.94rem] max-[380px]:py-[0.74rem] max-[380px]:text-[0.85rem] max-[380px]:leading-[1.2]",
  buttonPrimary:
    "bg-[linear-gradient(135deg,var(--accent)_0%,#cf7a43_100%)] text-white shadow-[0_18px_34px_rgba(191,98,44,0.24)] hover:bg-[linear-gradient(135deg,var(--accent-dark)_0%,var(--accent)_100%)] hover:shadow-[0_24px_48px_rgba(191,98,44,0.28)]",
  buttonSecondary:
    "border-[rgba(191,98,44,0.32)] bg-[color:var(--accent-pale)] text-[color:var(--accent-dark)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.34)] hover:border-[rgba(191,98,44,0.46)] hover:bg-[rgba(191,98,44,0.16)] hover:text-[color:var(--accent-dark)] hover:shadow-[0_18px_34px_rgba(42,26,13,0.08)]",
  chip:
    "inline-flex items-center justify-center gap-[0.35rem] rounded-full border border-[color:var(--border)] bg-white/80 px-[0.84rem] py-[0.5rem] text-[0.74rem] font-bold tracking-[0.04em] text-[color:var(--text-soft)] max-[780px]:px-[0.8rem] max-[780px]:py-[0.5rem] max-[780px]:text-[0.7rem]",
  field:
    "w-full rounded-[1.25rem] border border-[color:var(--border)] bg-white/80 px-4 py-[0.98rem] text-[color:var(--text)] transition-[border-color,background-color,box-shadow,transform] duration-200 focus:border-[rgba(191,98,44,0.5)] focus:bg-white focus:outline-none focus:ring-[5px] focus:ring-[rgba(191,98,44,0.12)] placeholder:text-[color:var(--text-faint)] max-[780px]:min-h-[3.25rem] max-[780px]:py-[0.94rem] max-[560px]:min-h-[3.05rem]",
  fieldArea:
    "w-full min-h-40 resize-y rounded-[1.25rem] border border-[color:var(--border)] bg-white/80 px-4 py-[0.98rem] text-[color:var(--text)] transition-[border-color,background-color,box-shadow,transform] duration-200 focus:border-[rgba(191,98,44,0.5)] focus:bg-white focus:outline-none focus:ring-[5px] focus:ring-[rgba(191,98,44,0.12)] placeholder:text-[color:var(--text-faint)] max-[780px]:min-h-40 max-[780px]:py-[0.9rem] max-[560px]:min-h-36",
  iconButton:
    "inline-flex h-[3.05rem] min-h-[3.05rem] w-[3.05rem] min-w-[3.05rem] transform-gpu items-center justify-center rounded-[1rem] border border-[color:var(--border)] bg-white/80 [backface-visibility:hidden] [will-change:transform] transition-[transform,background-color] duration-400 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.022] hover:bg-white disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-45 max-[560px]:h-[2.9rem] max-[560px]:min-h-[2.9rem] max-[560px]:w-[2.9rem] max-[560px]:min-w-[2.9rem] max-[380px]:h-[2.6rem] max-[380px]:min-h-[2.6rem] max-[380px]:w-[2.6rem] max-[380px]:min-w-[2.6rem]",
} as const;
