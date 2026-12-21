/** Club loader: the golden ampersand, with Holt and Co. waiting behind it. */
export function HoltLoader({
  revealing = false,
  finishing = false,
}: {
  revealing?: boolean
  finishing?: boolean
}) {
  const phase = finishing ? 'finishing' : revealing ? 'revealing' : 'loading'
  return (
    <div className="holt-loader" data-holt-loader="" data-phase={phase}>
      <span className="holt-loader-word holt-loader-left">Holt</span>
      <span className="holt-loader-amp" aria-hidden="true">
        &
        <span className="holt-loader-wave" />
      </span>
      <span className="holt-loader-word holt-loader-right">Co.</span>
    </div>
  )
}
