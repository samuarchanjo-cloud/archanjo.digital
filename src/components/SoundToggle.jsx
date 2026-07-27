export default function SoundToggle({ muted, onToggle, disabled }) {
  return (
    <button className="sound-toggle" onClick={onToggle} disabled={disabled} aria-label={muted ? 'Ativar som do vídeo' : 'Desativar som do vídeo'}>
      <span className={`sound-bars ${muted ? 'is-muted' : ''}`} aria-hidden="true"><i /><i /><i /></span>
      {disabled ? 'Vídeo sem áudio' : muted ? 'Som desativado' : 'Som ativado'}
    </button>
  )
}
