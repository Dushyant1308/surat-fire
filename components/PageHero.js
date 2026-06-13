export default function PageHero({
  eyebrow,
  title,
  subtitle,
  dark = true,
  children,
}) {
  return (
    <section
      className={`relative overflow-hidden ${
        dark ? "bg-agnix-dark text-white" : "bg-gray-50 text-agnix-charcoal"
      }`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <motionBarInnerOverlay />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        {eyebrow && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-executive text-agnix-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-wide sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-6 max-w-2xl text-lg leading-relaxed ${
              dark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {subtitle}
          </p>
        )}
        {children && (
          <div className="mt-10 flex flex-wrap gap-4">{children}</div>
        )}
      </div>
    </section>
  );
}

function motionBarInnerOverlay() {
  return (
    <div className="absolute inset-0 bg-gradient-to-r from-agnix-dark/95 via-agnix-dark/80 to-agnix-dark/60" />
  );
}
