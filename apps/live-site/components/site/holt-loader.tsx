/** Club loader: the golden ampersand, with Holt and Co. waiting behind it. */
export function HoltLoader({ revealing = false }: { revealing?: boolean }) {
  return (
    <div className="holt-loader" data-holt-loader="" data-phase={revealing ? 'revealing' : 'loading'}>
      <span className="holt-loader-word holt-loader-left">Holt</span>
      <span className="holt-loader-amp" aria-hidden="true">
        &
        <svg className="holt-loader-wave" viewBox="0 0 72 18" aria-hidden="true">
          <path d="M2 10c8-9 16-9 24 0s16 9 24 0 12-7 20 0" />
        </svg>
      </span>
      <span className="holt-loader-word holt-loader-right">Co.</span>
    </div>
  )
}
