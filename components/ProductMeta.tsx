interface ProductMetaProps {
  name: string;
  subtitle: string;
  price: string;
  className?: string;
}

export default function ProductMeta({
  name,
  subtitle,
  price,
  className,
}: ProductMetaProps) {
  return (
    <section
      className={`flex w-full items-start justify-between gap-page-x pt-page-top ${className ?? ""}`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
          {name}
        </p>
        <p className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
          {subtitle}
        </p>
      </div>
      <p className="shrink-0 text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
        {price}
      </p>
    </section>
  );
}
