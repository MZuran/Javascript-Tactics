export function boardTileStyle(imagePath, settings) {
    return {
        width: `${settings.size}px`,
        height: `${settings.size}px`,
        margin: '0',
        backgroundImage: `url(${imagePath})`,
        backgroundSize: 'cover',
        imageRendering: 'pixelated'}
  };

  export function boardPieceStyle(piece, settings) {
    return {
        width: `${settings.size}px`,
        height: `${settings.size}px`,
        margin: '0',
        backgroundImage: `url(${piece.imagePath})`,
        backgroundSize: 'cover',
        imageRendering: 'pixelated',
        position: 'absolute',
        top: `${piece.coordinates.x * settings.size}px`,
        left: `${piece.coordinates.y * settings.size}px`}
  };