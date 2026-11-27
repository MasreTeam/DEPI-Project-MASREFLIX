import Modal from '../ui/Modal';

/** Embeds an official trailer (YouTube embed URL). The iframe only exists while the modal is open. */
export default function TrailerModal({ open, onClose, title, url }) {
  return (
    <Modal open={open} onClose={onClose} title={`${title} trailer`}>
      <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
        <iframe
          src={url ? `${url}?autoplay=1&rel=0` : undefined}
          title={`${title} official trailer`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    </Modal>
  );
}
