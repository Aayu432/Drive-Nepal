import { Link } from "react-router-dom";
import Icon from "./Icon";
import { cn } from "../../lib/cn";

/**
 * Breadcrumb trail. Every crumb except the last is a client-side link; the final
 * crumb marks the current page with `aria-current="page"`.
 * @param {object} props
 * @param {{ label: string, to?: string }[]} props.items
 * @param {string} [props.className]
 */
export default function Breadcrumb({ items, className }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-gutter-sm text-body-sm text-on-surface-variant">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-gutter-sm">
              {isCurrent || !item.to ? (
                <span aria-current={isCurrent ? "page" : undefined} className={cn(isCurrent && "text-on-surface")}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="transition-colors duration-150 hover:text-primary">
                  {item.label}
                </Link>
              )}
              {!isCurrent && <Icon name="chevron_right" className="text-body-md text-outline" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
