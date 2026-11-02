import { ArrowLeft, ArrowRight } from "lucide-react";
import { useDirection } from "../hooks/useDirection";

/**
 * Arrow that follows the reading direction.
 *
 * `forward` points left in Arabic and right in Latin locales. Use `back` for
 * "previous" controls so carousel buttons stay meaningful in both directions.
 */
export default function DirectionalArrow({ direction = "forward", ...props }) {
  const rtl = useDirection() === "rtl";
  const isBack = direction === "back";
  const Icon = rtl ? (isBack ? ArrowRight : ArrowLeft) : isBack ? ArrowLeft : ArrowRight;

  return <Icon {...props} />;
}
