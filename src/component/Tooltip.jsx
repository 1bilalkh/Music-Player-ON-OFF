import * as Tooltip from "@radix-ui/react-tooltip";

export default function IconButtonWithTooltip({
  label,
  onClick,
  children,
}) {
  return (
    <Tooltip.Provider delayDuration={0}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            onClick={onClick}
            className="p-2 rounded-full text-black
                       hover:bg-gray-800 hover:text-white
                       transition-colors duration-200"
          >
            {children}
          </button>
        </Tooltip.Trigger>

        <Tooltip.Content
          side="top"
          sideOffset={6}
          className="bg-black text-white text-xs px-2 py-1 rounded shadow"
        >
          {label}
        </Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
