import { Slider as SliderPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function Slider({
  className,
  value,
  defaultValue,
  thumbProps,
  min = 0,
  max = 100,
  ...props
}) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "relative flex h-10 w-full touch-none items-center select-none data-[disabled]:opacity-50",
        className,
      )}
      min={min}
      max={max}
      value={value}
      defaultValue={defaultValue}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute h-full bg-primary"
        />
      </SliderPrimitive.Track>
      {(value ?? defaultValue ?? [min]).map((_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          {...thumbProps}
          className="block size-5 cursor-grab rounded-full border-2 border-primary bg-background shadow-sm ring-ring/50 transition-shadow outline-none hover:ring-4 focus-visible:ring-4 active:cursor-grabbing"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { Slider };
