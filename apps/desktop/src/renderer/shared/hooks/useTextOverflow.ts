import { useRef, useState } from "react";

export function useTextOverflow() {
  const textRef = useRef<HTMLSpanElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  const measureOverflow = () => {
    const element = textRef.current;
    setOverflowing(!!element && element.scrollWidth > element.clientWidth);
  };

  return { textRef, overflowing, measureOverflow };
}
