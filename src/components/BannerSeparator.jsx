// src/components/BannerSeparator.jsx
export default function BannerSeparator({
  imageSrc,
  title,
  subtitle
}) {
  return (
    <section className="my-10">
      <div className="w-full overflow-hidden rounded-3xl shadow-sm border border-emerald-100">
        <div className="relative">
          <img
            src={imageSrc}
            alt={title || 'Ayurveda banner'}
            className="w-full h-52 sm:h-64 md:h-72 lg:h-80 object-cover"
          />

          {(title || subtitle) && (
            <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center text-center px-4">
              {title && (
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-emerald-50 drop-shadow">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-2 text-xs sm:text-sm text-emerald-50/90 max-w-2xl drop-shadow">
                  {subtitle}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
