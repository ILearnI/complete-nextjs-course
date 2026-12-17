import VisitedAt from "@/components/VisitedAt";
import Counter from "@/components/Counter";

export default function TrailsTemplate({ children }) {
  return (
    <div className="page-enter">
      <Counter label="Template" />
      <VisitedAt />
      {children}
    </div>
  );
}
